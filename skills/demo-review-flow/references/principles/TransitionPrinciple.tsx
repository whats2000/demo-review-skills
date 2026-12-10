import { useState } from 'react';
import {
  Card,
  Typography,
  Tabs,
  Divider,
  Space,
  Button,
  List,
  Avatar,
  Collapse,
  Modal,
  Drawer,
  Progress,
  Spin,
  ConfigProvider,
} from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  PlayCircleOutlined,
  UserOutlined,
  FileTextOutlined,
  SettingOutlined,
  RightOutlined,
  LoadingOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

// Example 1: list expand animation
function ListExpandDemo() {
  const [showTransition, setShowTransition] = useState(true);
  const [expandedKeys, setExpandedKeys] = useState<string[]>([]);

  const items = [
    {
      key: '1',
      label: 'Project settings',
      icon: <SettingOutlined />,
      children: 'Detailed project settings, including the name, description, permissions and other options.',
    },
    {
      key: '2',
      label: 'Member management',
      icon: <UserOutlined />,
      children: 'Manage project members: add or remove members, or adjust their permissions.',
    },
    {
      key: '3',
      label: 'Document management',
      icon: <FileTextOutlined />,
      children: 'Manage project documents, with support for upload, download, preview and more.',
    },
  ];

  return (
    <Card title='List expand animation' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        When a list expands or collapses, a transition animation lets users see clearly where content appears from or disappears to.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showTransition ? 'primary' : 'default'}
          onClick={() => setShowTransition(true)}
          icon={<CheckCircleOutlined />}
        >
          With transition (correct)
        </Button>
        <Button
          type={!showTransition ? 'primary' : 'default'}
          onClick={() => setShowTransition(false)}
          icon={<CloseCircleOutlined />}
        >
          Without transition
        </Button>
      </Space>

      <Card
        size='small'
        style={{
          backgroundColor: showTransition ? '#f6ffed' : '#fff2f0',
          borderColor: showTransition ? '#b7eb8f' : '#ffccc7',
        }}
      >
        {showTransition ? (
          <Collapse
            activeKey={expandedKeys}
            onChange={(keys) => setExpandedKeys(keys as string[])}
            items={items.map((item) => ({
              key: item.key,
              label: (
                <Space>
                  {item.icon}
                  {item.label}
                </Space>
              ),
              children: <Text>{item.children}</Text>,
            }))}
          />
        ) : (
          <div>
            {items.map((item) => {
              const isExpanded = expandedKeys.includes(item.key);
              return (
                <div
                  key={item.key}
                  style={{
                    borderBottom: '1px solid #f0f0f0',
                  }}
                >
                  <div
                    onClick={() => {
                      setExpandedKeys(
                        isExpanded
                          ? expandedKeys.filter((k) => k !== item.key)
                          : [...expandedKeys, item.key],
                      );
                    }}
                    style={{
                      padding: '12px 16px',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <Space>
                      {item.icon}
                      {item.label}
                    </Space>
                    <RightOutlined
                      style={{
                        transform: isExpanded ? 'rotate(90deg)' : 'none',
                      }}
                    />
                  </div>
                  {isExpanded && (
                    <div style={{ padding: '0 16px 12px 40px' }}>
                      <Text>{item.children}</Text>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </Card>
  );
}

// Example 2: Modal/Drawer open animation
function ModalTransitionDemo() {
  const [showTransition, setShowTransition] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <Card title='Dialog open animation' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text> The open/close animations of a Modal and Drawer
        let users perceive changes in the interface layers.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showTransition ? 'primary' : 'default'}
          onClick={() => setShowTransition(true)}
          icon={<CheckCircleOutlined />}
        >
          With transition (correct)
        </Button>
        <Button
          type={!showTransition ? 'primary' : 'default'}
          onClick={() => setShowTransition(false)}
          icon={<CloseCircleOutlined />}
        >
          Without transition
        </Button>
      </Space>

      <Card
        size='small'
        style={{
          backgroundColor: showTransition ? '#f6ffed' : '#fff2f0',
          borderColor: showTransition ? '#b7eb8f' : '#ffccc7',
        }}
      >
        <Space>
          <Button type='primary' onClick={() => setModalOpen(true)}>
            Open Modal
          </Button>
          <Button onClick={() => setDrawerOpen(true)}>Open Drawer</Button>
        </Space>

        <ConfigProvider
          theme={!showTransition ? { token: { motion: false } } : undefined}
        >
          <Modal
            title='Modal title'
            open={modalOpen}
            onCancel={() => setModalOpen(false)}
            onOk={() => setModalOpen(false)}
          >
            <p>This is the Modal content area.</p>
            <p>Compare the animation when opening and closing.</p>
          </Modal>

          <Drawer
            title='Drawer title'
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
          >
            <p>This is the Drawer content area.</p>
            <p>Compare the slide-in and slide-out animation when opening and closing.</p>
          </Drawer>
        </ConfigProvider>
      </Card>
    </Card>
  );
}

// Example 3: loading state animation
function LoadingTransitionDemo() {
  const [showTransition, setShowTransition] = useState(true);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleLoad = () => {
    setLoading(true);
    setProgress(0);

    if (showTransition) {
      // With animation: progressive loading
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setLoading(false);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    } else {
      // Without animation: finish immediately
      setTimeout(() => {
        setProgress(100);
        setLoading(false);
      }, 2000);
    }
  };

  return (
    <Card title='Loading state animation' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        An animation during loading tells users the system is working and reduces waiting anxiety.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showTransition ? 'primary' : 'default'}
          onClick={() => setShowTransition(true)}
          icon={<CheckCircleOutlined />}
        >
          With loading animation (correct)
        </Button>
        <Button
          type={!showTransition ? 'primary' : 'default'}
          onClick={() => setShowTransition(false)}
          icon={<CloseCircleOutlined />}
        >
          Without loading animation
        </Button>
      </Space>

      <Card
        size='small'
        style={{
          backgroundColor: showTransition ? '#f6ffed' : '#fff2f0',
          borderColor: showTransition ? '#b7eb8f' : '#ffccc7',
        }}
      >
        <div style={{ textAlign: 'center', padding: 20 }}>
          <Button
            type='primary'
            onClick={handleLoad}
            disabled={loading}
            style={{ marginBottom: 24 }}
          >
            {loading ? 'Loading...' : 'Start loading data'}
          </Button>

          <div style={{ maxWidth: 400, margin: '0 auto' }}>
            {showTransition ? (
              loading ? (
                <div>
                  <Progress percent={progress} status='active' />
                  <div style={{ marginTop: 16 }}>
                    <Spin
                      indicator={
                        <LoadingOutlined style={{ fontSize: 24 }} spin />
                      }
                    />
                    <Text style={{ marginLeft: 12 }}>Loading data...</Text>
                  </div>
                </div>
              ) : progress === 100 ? (
                <div
                  style={{
                    padding: 20,
                    backgroundColor: '#f6ffed',
                    borderRadius: 8,
                  }}
                >
                  <CheckCircleOutlined
                    style={{ fontSize: 32, color: '#52c41a' }}
                  />
                  <div style={{ marginTop: 8 }}>
                    <Text strong>Loading complete!</Text>
                  </div>
                </div>
              ) : (
                <Text type='secondary'>Click the button to start loading</Text>
              )
            ) : loading ? (
              <Text type='secondary'>Processing, please wait...</Text>
            ) : progress === 100 ? (
              <Text>Done</Text>
            ) : (
              <Text type='secondary'>Click the button to start loading</Text>
            )}
          </div>
        </div>
      </Card>
    </Card>
  );
}

// Example 4: list item animation
function ListItemTransitionDemo() {
  const [showTransition, setShowTransition] = useState(true);
  const [items, setItems] = useState([
    { id: 1, name: 'Emma Wilson', email: 'emma@example.com' },
    { id: 2, name: 'Liam Carter', email: 'liam@example.com' },
    { id: 3, name: 'Zoe Parker', email: 'zoe@example.com' },
  ]);
  const [nextId, setNextId] = useState(4);

  const addItem = () => {
    const newItem = {
      id: nextId,
      name: `New member ${nextId}`,
      email: `member${nextId}@example.com`,
    };
    setItems([newItem, ...items]);
    setNextId(nextId + 1);
  };

  const removeItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <Card title='List item animation' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        When list items are added or removed, an animation lets users clearly follow the change.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showTransition ? 'primary' : 'default'}
          onClick={() => setShowTransition(true)}
          icon={<CheckCircleOutlined />}
        >
          With transition (correct)
        </Button>
        <Button
          type={!showTransition ? 'primary' : 'default'}
          onClick={() => setShowTransition(false)}
          icon={<CloseCircleOutlined />}
        >
          Without transition
        </Button>
      </Space>

      <Card
        size='small'
        style={{
          backgroundColor: showTransition ? '#f6ffed' : '#fff2f0',
          borderColor: showTransition ? '#b7eb8f' : '#ffccc7',
        }}
      >
        <Button type='primary' onClick={addItem} style={{ marginBottom: 16 }}>
          Add member
        </Button>

        <List
          itemLayout='horizontal'
          dataSource={items}
          renderItem={(item) => (
            <List.Item
              style={{
                transition: showTransition ? 'all 0.3s ease' : 'none',
              }}
              actions={[
                <Button type='link' danger onClick={() => removeItem(item.id)}>
                  Delete
                </Button>,
              ]}
            >
              <List.Item.Meta
                avatar={<Avatar icon={<UserOutlined />} />}
                title={item.name}
                description={item.email}
              />
            </List.Item>
          )}
        />
      </Card>
    </Card>
  );
}

// Main component
export default function TransitionPrinciple() {
  const items = [
    {
      key: '1',
      label: 'List expand',
      children: <ListExpandDemo />,
    },
    {
      key: '2',
      label: 'Dialog animation',
      children: <ModalTransitionDemo />,
    },
    {
      key: '3',
      label: 'Loading state',
      children: <LoadingTransitionDemo />,
    },
    {
      key: '4',
      label: 'List items',
      children: <ListItemTransitionDemo />,
    },
  ];

  return (
    <div>
      <Title level={2}>Transition Principle</Title>
      <Divider />

      <Card style={{ marginBottom: 24, backgroundColor: '#fff7e6' }}>
        <Title level={4}>
          <PlayCircleOutlined style={{ marginRight: 8 }} />
          Principle overview
        </Title>
        <Paragraph>
          <Text strong>The transition principle</Text>
          stresses that our brains naturally react to things in motion. Transitions aim to make an interface engaging and to strengthen communication.
        </Paragraph>
        <Paragraph>
          <Text strong>Design applications:</Text>
        </Paragraph>
        <ul>
          <li>
            <Text>Use smooth transition animations when expanding/collapsing content</Text>
          </li>
          <li>
            <Text>Use fade or slide animations for Modals, Drawers and other dialogs</Text>
          </li>
          <li>
            <Text>Use progress bars or loading animations during loading</Text>
          </li>
          <li>
            <Text>Use animation to track changes when list items are added/removed</Text>
          </li>
        </ul>
      </Card>

      <Tabs items={items} type='card' />
    </div>
  );
}
