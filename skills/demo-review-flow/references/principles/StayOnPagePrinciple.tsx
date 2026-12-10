import { useState } from 'react';
import {
  Card,
  Typography,
  Tabs,
  Divider,
  Space,
  Button,
  Table,
  Modal,
  Popconfirm,
  message,
  Alert,
  Input,
  Form,
  Drawer,
} from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  AimOutlined,
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  UndoOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

// Example 1: Delete operation comparison
function DeleteOperationDemo() {
  const [showIntuitive, setShowIntuitive] = useState(true);
  const [data, setData] = useState([
    { key: '1', name: 'Server A', status: 'Running', ip: '192.168.1.1' },
    { key: '2', name: 'Server B', status: 'Running', ip: '192.168.1.2' },
    { key: '3', name: 'Server C', status: 'Stopped', ip: '192.168.1.3' },
    { key: '4', name: 'Server D', status: 'Running', ip: '192.168.1.4' },
  ]);
  const [deletedItem, setDeletedItem] = useState<(typeof data)[0] | null>(null);
  const [showDeletedAlert, setShowDeletedAlert] = useState(false);

  // Wrong approach: redirect to a confirmation page
  const [showFullPageConfirm, setShowFullPageConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<(typeof data)[0] | null>(
    null,
  );

  const handleDelete = (record: (typeof data)[0]) => {
    setDeletedItem(record);
    setData(data.filter((item) => item.key !== record.key));
    setShowDeletedAlert(true);
    void message.success('The record was deleted');
  };

  const handleUndo = () => {
    if (deletedItem) {
      setData([...data, deletedItem]);
      setDeletedItem(null);
      setShowDeletedAlert(false);
      void message.info('Deletion undone');
    }
  };

  const handleFullPageDelete = () => {
    if (itemToDelete) {
      setData(data.filter((item) => item.key !== itemToDelete.key));
      setShowFullPageConfirm(false);
      setItemToDelete(null);
      void message.success('Deleted successfully');
    }
  };

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Status', dataIndex: 'status', key: 'status' },
    { title: 'IP address', dataIndex: 'ip', key: 'ip' },
    {
      title: 'Actions',
      key: 'action',
      render: (_: unknown, record: (typeof data)[0]) =>
        showIntuitive ? (
          <Popconfirm
            title='Delete this server?'
            onConfirm={() => handleDelete(record)}
            okText='OK'
            cancelText='Cancel'
          >
            <Button type='link' danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        ) : (
          <Button
            type='link'
            danger
            icon={<DeleteOutlined />}
            onClick={() => {
              setItemToDelete(record);
              setShowFullPageConfirm(true);
            }}
          >
            Delete
          </Button>
        ),
    },
  ];

  return (
    <Card title='Delete operation comparison' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text> Deletion should use a lightweight confirmation (such as
        Popconfirm) rather than navigating to a new page.
        After deleting, offer an undo option so users can recover quickly.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(true)}
          icon={<CheckCircleOutlined />}
        >
          Inline confirm + undo (correct)
        </Button>
        <Button
          type={!showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(false)}
          icon={<CloseCircleOutlined />}
        >
          Redirect to confirmation page (wrong)
        </Button>
      </Space>

      {showIntuitive && showDeletedAlert && (
        <Alert
          title={
            <span>
              The record was deleted.
              <Button
                type='link'
                onClick={handleUndo}
                style={{ padding: '0 4px' }}
              >
                <UndoOutlined /> Undo
              </Button>
            </span>
          }
          type='success'
          showIcon
          closable
          style={{ marginBottom: 16 }}
        />
      )}

      <Table
        columns={columns}
        dataSource={data}
        pagination={false}
        size='small'
      />

      {/* Wrong approach: full-page confirmation Modal */}
      <Modal
        open={showFullPageConfirm}
        title={null}
        footer={null}
        closable={false}
        centered
        width={500}
      >
        <div style={{ textAlign: 'center', padding: '40px 20px' }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: '#fff2f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
            }}
          >
            <DeleteOutlined style={{ fontSize: 36, color: '#ff4d4f' }} />
          </div>
          <Title level={4}>Are you sure you want to delete?</Title>
          <Paragraph type='secondary'>
            Once the record “{itemToDelete?.name}” is deleted, it cannot be restored to its original state.
          </Paragraph>
          <Space size='large' style={{ marginTop: 24 }}>
            <Button size='large' onClick={() => setShowFullPageConfirm(false)}>
              Cancel
            </Button>
            <Button
              type='primary'
              danger
              size='large'
              onClick={handleFullPageDelete}
            >
              OK
            </Button>
          </Space>
        </div>
      </Modal>
    </Card>
  );
}

// Example 2: Edit operation comparison
function EditOperationDemo() {
  const [showIntuitive, setShowIntuitive] = useState(true);
  const [data, setData] = useState([
    { key: '1', name: 'Item A', description: 'This is the description of Item A' },
    { key: '2', name: 'Item B', description: 'This is the description of Item B' },
    { key: '3', name: 'Item C', description: 'This is the description of Item C' },
  ]);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  // Drawer approach
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerItem, setDrawerItem] = useState<(typeof data)[0] | null>(null);
  const [drawerValue, setDrawerValue] = useState('');

  const handleInlineEdit = (record: (typeof data)[0]) => {
    setEditingKey(record.key);
    setEditValue(record.description);
  };

  const handleInlineSave = (key: string) => {
    setData(
      data.map((item) =>
        item.key === key ? { ...item, description: editValue } : item,
      ),
    );
    setEditingKey(null);
    void message.success('Saved successfully');
  };

  const handleDrawerEdit = (record: (typeof data)[0]) => {
    setDrawerItem(record);
    setDrawerValue(record.description);
    setDrawerOpen(true);
  };

  const handleDrawerSave = () => {
    if (drawerItem) {
      setData(
        data.map((item) =>
          item.key === drawerItem.key
            ? { ...item, description: drawerValue }
            : item,
        ),
      );
      setDrawerOpen(false);
      void message.success('Saved successfully');
    }
  };

  return (
    <Card title='Edit operation comparison' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Editing should prefer inline editing or a side drawer, so users stay in the context of the current page.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(true)}
          icon={<CheckCircleOutlined />}
        >
          Inline editing (correct)
        </Button>
        <Button
          type={!showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(false)}
          icon={<CloseCircleOutlined />}
        >
          Drawer editing (acceptable)
        </Button>
      </Space>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {data.map((item) => (
          <Card key={item.key} size='small'>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
              }}
            >
              <div style={{ flex: 1 }}>
                <Text strong>{item.name}</Text>
                <div style={{ marginTop: 8 }}>
                  {showIntuitive && editingKey === item.key ? (
                    <Space.Compact style={{ width: '100%' }}>
                      <Input
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onPressEnter={() => handleInlineSave(item.key)}
                        autoFocus
                      />
                      <Button
                        type='primary'
                        onClick={() => handleInlineSave(item.key)}
                      >
                        Save
                      </Button>
                      <Button onClick={() => setEditingKey(null)}>Cancel</Button>
                    </Space.Compact>
                  ) : (
                    <Text type='secondary'>{item.description}</Text>
                  )}
                </div>
              </div>
              {!(showIntuitive && editingKey === item.key) && (
                <Button
                  type='text'
                  icon={<EditOutlined />}
                  onClick={() =>
                    showIntuitive
                      ? handleInlineEdit(item)
                      : handleDrawerEdit(item)
                  }
                >
                  Edit
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Drawer editing */}
      <Drawer
        title={`Edit ${drawerItem?.name}`}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        size={400}
        extra={
          <Space>
            <Button onClick={() => setDrawerOpen(false)}>Cancel</Button>
            <Button type='primary' onClick={handleDrawerSave}>
              Save
            </Button>
          </Space>
        }
      >
        <Form layout='vertical'>
          <Form.Item label='Description'>
            <Input.TextArea
              value={drawerValue}
              onChange={(e) => setDrawerValue(e.target.value)}
              rows={4}
            />
          </Form.Item>
        </Form>
      </Drawer>

      <Card size='small' title='Comparison' style={{ marginTop: 16 }}>
        <Paragraph>
          <Text type={showIntuitive ? 'success' : 'warning'}>
            {showIntuitive
              ? 'Inline editing: users edit in place without leaving the current view, which is the most efficient.'
              : 'Drawer editing: a new panel opens, but the main page stays visible and users do not lose context. Better than navigating to a new page.'}
          </Text>
        </Paragraph>
      </Card>
    </Card>
  );
}

// Example 3: Add operation comparison
function AddOperationDemo() {
  const [showIntuitive, setShowIntuitive] = useState(true);
  const [items, setItems] = useState(['Item 1', 'Item 2', 'Item 3']);
  const [isAdding, setIsAdding] = useState(false);
  const [newItemValue, setNewItemValue] = useState('');

  // Modal approach
  const [modalOpen, setModalOpen] = useState(false);
  const [modalValue, setModalValue] = useState('');

  const handleInlineAdd = () => {
    if (newItemValue.trim()) {
      setItems([...items, newItemValue.trim()]);
      setNewItemValue('');
      setIsAdding(false);
      void message.success('Added successfully');
    }
  };

  const handleModalAdd = () => {
    if (modalValue.trim()) {
      setItems([...items, modalValue.trim()]);
      setModalValue('');
      setModalOpen(false);
      void message.success('Added successfully');
    }
  };

  return (
    <Card title='Add operation comparison' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Simple add operations should use inline adding, so users can add items quickly without interrupting their workflow.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(true)}
          icon={<CheckCircleOutlined />}
        >
          Inline add (correct)
        </Button>
        <Button
          type={!showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(false)}
          icon={<CloseCircleOutlined />}
        >
          Modal add (more disruptive)
        </Button>
      </Space>

      <Card size='small' style={{ backgroundColor: '#fafafa' }}>
        <Space vertical style={{ width: '100%' }}>
          {items.map((item, index) => (
            <div
              key={index}
              style={{
                padding: '8px 12px',
                backgroundColor: '#fff',
                borderRadius: 6,
                border: '1px solid #e8e8e8',
              }}
            >
              {item}
            </div>
          ))}

          {showIntuitive ? (
            isAdding ? (
              <Space.Compact style={{ width: '100%' }}>
                <Input
                  placeholder='Enter a new item name'
                  value={newItemValue}
                  onChange={(e) => setNewItemValue(e.target.value)}
                  onPressEnter={handleInlineAdd}
                  autoFocus
                />
                <Button type='primary' onClick={handleInlineAdd}>
                  Add
                </Button>
                <Button onClick={() => setIsAdding(false)}>Cancel</Button>
              </Space.Compact>
            ) : (
              <Button
                type='dashed'
                icon={<PlusOutlined />}
                onClick={() => setIsAdding(true)}
                block
              >
                Add item
              </Button>
            )
          ) : (
            <Button
              type='dashed'
              icon={<PlusOutlined />}
              onClick={() => setModalOpen(true)}
              block
            >
              Add item
            </Button>
          )}
        </Space>
      </Card>

      {/* Modal add */}
      <Modal
        title='Add item'
        open={modalOpen}
        onOk={handleModalAdd}
        onCancel={() => setModalOpen(false)}
        okText='OK'
        cancelText='Cancel'
      >
        <Form layout='vertical' style={{ marginTop: 16 }}>
          <Form.Item label='Item name'>
            <Input
              placeholder='Enter the item name'
              value={modalValue}
              onChange={(e) => setModalValue(e.target.value)}
              onPressEnter={handleModalAdd}
            />
          </Form.Item>
        </Form>
      </Modal>

      <Card size='small' title='Comparison' style={{ marginTop: 16 }}>
        <Paragraph>
          <Text type={showIntuitive ? 'success' : 'warning'}>
            {showIntuitive
              ? 'Inline add: the input appears right in the list, so users can add several items quickly and the workflow stays continuous.'
              : 'Modal add: every add opens a Modal, interrupting the line of sight and workflow.'}
          </Text>
        </Paragraph>
      </Card>
    </Card>
  );
}

// Example 4: Form submission comparison
function FormSubmitDemo() {
  const [showIntuitive, setShowIntuitive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Redirect to success page
  const [showSuccessPage, setShowSuccessPage] = useState(false);

  const handleInlineSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      void message.success('Submitted!');
      setTimeout(() => setSubmitted(false), 3000);
    }, 1000);
  };

  const handleRedirectSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowSuccessPage(true);
    }, 1000);
  };

  if (showSuccessPage) {
    return (
      <Card title='Form submission comparison' style={{ marginBottom: 24 }}>
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: '#f6ffed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
            }}
          >
            <CheckCircleOutlined style={{ fontSize: 40, color: '#52c41a' }} />
          </div>
          <Title level={3}>Submitted!</Title>
          <Paragraph type='secondary'>Your form was submitted successfully.</Paragraph>
          <Button type='primary' onClick={() => setShowSuccessPage(false)}>
            Back
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card title='Form submission comparison' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        After a form is submitted, the result should appear on the current page rather than on a separate success page.
        Solve most things on the same page, because page reloads and redirects interrupt the user's train of thought.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(true)}
          icon={<CheckCircleOutlined />}
        >
          Feedback in place (correct)
        </Button>
        <Button
          type={!showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(false)}
          icon={<CloseCircleOutlined />}
        >
          Redirect to success page (wrong)
        </Button>
      </Space>

      <Card size='small' style={{ maxWidth: 400 }}>
        <Form layout='vertical'>
          <Form.Item label='Name'>
            <Input placeholder='Enter your name' />
          </Form.Item>
          <Form.Item label='Email'>
            <Input placeholder='Enter your email' />
          </Form.Item>
          <Form.Item>
            {submitted ? (
              <Alert title='Submitted! Thank you for filling it in.' type='success' showIcon />
            ) : (
              <Button
                type='primary'
                loading={loading}
                onClick={
                  showIntuitive ? handleInlineSubmit : handleRedirectSubmit
                }
                block
              >
                Submit
              </Button>
            )}
          </Form.Item>
        </Form>
      </Card>

      <Card size='small' title='Comparison' style={{ marginTop: 16 }}>
        <Paragraph>
          <Text type={showIntuitive ? 'success' : 'danger'}>
            {showIntuitive
              ? 'Feedback in place: the success message appears where the user is, so they can confirm the result and carry on.'
              : 'Redirect to success page: navigating to a new page interrupts the train of thought and needs an extra click to go back.'}
          </Text>
        </Paragraph>
      </Card>
    </Card>
  );
}

// Main component
export default function StayOnPagePrinciple() {
  const items = [
    {
      key: '1',
      label: 'Delete',
      children: <DeleteOperationDemo />,
    },
    {
      key: '2',
      label: 'Edit',
      children: <EditOperationDemo />,
    },
    {
      key: '3',
      label: 'Add',
      children: <AddOperationDemo />,
    },
    {
      key: '4',
      label: 'Form submission',
      children: <FormSubmitDemo />,
    },
  ];

  return (
    <div>
      <Title level={2}>Stay on Page Principle</Title>
      <Divider />

      <Card style={{ marginBottom: 24, backgroundColor: '#fff7e6' }}>
        <Title level={4}>
          <AimOutlined style={{ marginRight: 8 }} />
          About the principle
        </Title>
        <Paragraph>
          <Text strong>The Stay on Page Principle</Text>
          holds that you should solve most things on the same page, because page reloads and redirects interrupt the user's train of thought.
        </Paragraph>
        <Paragraph>
          <Text strong>Design applications:</Text>
        </Paragraph>
        <ul>
          <li>
            <Text>Use lightweight components such as inline editing, Popconfirm and Drawer</Text>
          </li>
          <li>
            <Text>Offer an undo option after deleting instead of popping up a confirmation dialog</Text>
          </li>
          <li>
            <Text>Show the result in place after submitting a form instead of redirecting to a success page</Text>
          </li>
          <li>
            <Text>Avoid unnecessary page navigation to preserve the user's context</Text>
          </li>
        </ul>
      </Card>

      <Tabs items={items} type='card' />
    </div>
  );
}
