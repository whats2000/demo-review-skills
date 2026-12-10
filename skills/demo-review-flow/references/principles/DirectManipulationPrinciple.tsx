import { useState } from 'react';
import {
  Card,
  Typography,
  Tabs,
  Divider,
  Space,
  Button,
  Input,
  Upload,
  message,
} from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  AimOutlined,
  InboxOutlined,
  EditOutlined,
  SaveOutlined,
  CloseOutlined,
  HolderOutlined,
} from '@ant-design/icons';
import * as React from 'react';

const { Title, Text, Paragraph } = Typography;
const { Dragger } = Upload;

// Example 1: Inline editing
function InlineEditDemo() {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState('Click here to edit');
  const [tempValue, setTempValue] = useState(value);
  const [showIntuitive, setShowIntuitive] = useState(true);

  const handleSave = () => {
    setValue(tempValue);
    setIsEditing(false);
    void message.success('Saved successfully');
  };

  const handleCancel = () => {
    setTempValue(value);
    setIsEditing(false);
  };

  return (
    <Card title='Inline editing demo' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        As Alan Cooper put it: “Where there is output, there should be input.”
        When users see text content, they should be able to edit it right where it is, without navigating to another page.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(true)}
          icon={<CheckCircleOutlined />}
        >
          Direct manipulation (correct)
        </Button>
        <Button
          type={!showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(false)}
          icon={<CloseCircleOutlined />}
        >
          Indirect manipulation (wrong)
        </Button>
      </Space>

      <Card
        size='small'
        title={showIntuitive ? 'State 2: Click to edit' : 'Extra steps required'}
        style={{
          backgroundColor: showIntuitive ? '#f6ffed' : '#fff2f0',
          borderColor: showIntuitive ? '#b7eb8f' : '#ffccc7',
          marginBottom: 16,
        }}
      >
        {showIntuitive ? (
          <div style={{ padding: 16 }}>
            {!isEditing ? (
              <div
                onClick={() => {
                  setIsEditing(true);
                  setTempValue(value);
                }}
                style={{
                  padding: '8px 12px',
                  backgroundColor: '#fafafa',
                  borderRadius: 6,
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  border: '1px dashed #d9d9d9',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#1677ff';
                  e.currentTarget.style.backgroundColor = '#e6f4ff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#d9d9d9';
                  e.currentTarget.style.backgroundColor = '#fafafa';
                }}
              >
                <Text>{value}</Text>
                <Button type='text' size='small' icon={<EditOutlined />}>
                  Click to edit
                </Button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: 8 }}>
                <Input
                  value={tempValue}
                  onChange={(e) => setTempValue(e.target.value)}
                  autoFocus
                  onPressEnter={handleSave}
                />
                <Button
                  type='primary'
                  icon={<SaveOutlined />}
                  onClick={handleSave}
                >
                  Save
                </Button>
                <Button icon={<CloseOutlined />} onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            )}
            <Text
              type='secondary'
              style={{ fontSize: 12, marginTop: 8, display: 'block' }}
            >
              Last updated: 2024-01-15 14:30:00 ~ 2024-01-20 18:00:00
            </Text>
          </div>
        ) : (
          <div style={{ padding: 16 }}>
            <div
              style={{
                padding: '8px 12px',
                backgroundColor: '#fafafa',
                borderRadius: 6,
                marginBottom: 16,
              }}
            >
              <Text>{value}</Text>
            </div>
            <Text
              type='secondary'
              style={{ fontSize: 12, display: 'block', marginBottom: 16 }}
            >
              Last updated: 2024-01-15 14:30:00 ~ 2024-01-20 18:00:00
            </Text>
            <Text type='danger'>
              To edit, go to “Settings” → “Content Management” → “Edit” page
            </Text>
          </div>
        )}
      </Card>

      <Card size='small' title='Comparison'>
        <Paragraph>
          <Text type={showIntuitive ? 'success' : 'danger'}>
            {showIntuitive
              ? 'Direct manipulation: users can click to edit right where they see the content, following the WYSIWYG principle.'
              : 'Indirect manipulation: users must leave the current page and go through several steps before editing, which adds cognitive load.'}
          </Text>
        </Paragraph>
      </Card>
    </Card>
  );
}

// Example 2: Drag-and-drop upload
function DragUploadDemo() {
  const [showIntuitive, setShowIntuitive] = useState(true);

  const uploadProps = {
    name: 'file',
    multiple: true,
    action: '#',
    beforeUpload: () => {
      void message.success('File is ready to upload');
      return false;
    },
  };

  return (
    <Card title='Drag-and-drop upload demo' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        File upload should support drag and drop, so users can drag files straight onto the upload area instead of only clicking a button to pick files.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(true)}
          icon={<CheckCircleOutlined />}
        >
          Drag-and-drop upload (correct)
        </Button>
        <Button
          type={!showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(false)}
          icon={<CloseCircleOutlined />}
        >
          Button-only upload (limited)
        </Button>
      </Space>

      <Card
        size='small'
        title={showIntuitive ? 'Upload area with drag-and-drop' : 'Click-to-upload only'}
        style={{
          backgroundColor: showIntuitive ? '#f6ffed' : '#fffbe6',
          borderColor: showIntuitive ? '#b7eb8f' : '#ffe58f',
        }}
      >
        {showIntuitive ? (
          <Dragger {...uploadProps} style={{ backgroundColor: '#fff' }}>
            <p className='ant-upload-drag-icon'>
              <InboxOutlined style={{ fontSize: 48, color: '#1677ff' }} />
            </p>
            <p className='ant-upload-text'>Click or drag a file to this area to upload</p>
            <p className='ant-upload-hint'>
              Supports single or bulk upload. Supports formats such as jpg, png and pdf
            </p>
          </Dragger>
        ) : (
          <div style={{ padding: 24, textAlign: 'center' }}>
            <Upload {...uploadProps}>
              <Button type='primary'>Select file</Button>
            </Upload>
            <div style={{ marginTop: 12 }}>
              <Text type='secondary' style={{ fontSize: 12 }}>
                Files can only be selected by clicking the button
              </Text>
            </div>
          </div>
        )}
      </Card>

      <Card size='small' title='Comparison' style={{ marginTop: 16 }}>
        <Paragraph>
          <Text type={showIntuitive ? 'success' : 'warning'}>
            {showIntuitive
              ? 'Drag-and-drop upload: users can drag files straight onto the upload area, which is more intuitive and efficient.'
              : 'Button-only upload: users must click the button and then pick from the file explorer, which takes more steps.'}
          </Text>
        </Paragraph>
      </Card>
    </Card>
  );
}

// Example 3: Live preview
function LivePreviewDemo() {
  const [showIntuitive, setShowIntuitive] = useState(true);
  const [inputValue, setInputValue] = useState('Hello World');
  const [fontSize, setFontSize] = useState(24);
  const [color, setColor] = useState('#1677ff');

  // Preview state for the indirect mode
  const [previewValue, setPreviewValue] = useState('');
  const [previewFontSize, setPreviewFontSize] = useState(24);
  const [previewColor, setPreviewColor] = useState('#1677ff');
  const [showPreview, setShowPreview] = useState(false);

  const handlePreviewClick = () => {
    setPreviewValue(inputValue);
    setPreviewFontSize(fontSize);
    setPreviewColor(color);
    setShowPreview(true);
    void message.info('Preview updated');
  };

  return (
    <Card title='Live preview demo' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        When users adjust settings, they should see the result instantly, without clicking a “Preview” button.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showIntuitive ? 'primary' : 'default'}
          onClick={() => {
            setShowIntuitive(true);
            setShowPreview(false);
          }}
          icon={<CheckCircleOutlined />}
        >
          Live preview (correct)
        </Button>
        <Button
          type={!showIntuitive ? 'primary' : 'default'}
          onClick={() => {
            setShowIntuitive(false);
            setShowPreview(false);
          }}
          icon={<CloseCircleOutlined />}
        >
          Click to preview (wrong)
        </Button>
      </Space>

      <div style={{ display: 'flex', gap: 24 }}>
        <Card size='small' title='Settings panel' style={{ flex: 1 }}>
          <Space vertical style={{ width: '100%' }}>
            <div>
              <Text>Text content:</Text>
              <Input
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  if (!showIntuitive) setShowPreview(false);
                }}
                style={{ marginTop: 8 }}
              />
            </div>
            <div>
              <Text>Font size:</Text>
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                {[16, 24, 32, 48].map((size) => (
                  <Button
                    key={size}
                    type={fontSize === size ? 'primary' : 'default'}
                    onClick={() => {
                      setFontSize(size);
                      if (!showIntuitive) setShowPreview(false);
                    }}
                    size='small'
                  >
                    {size}px
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <Text>Color:</Text>
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                {['#1677ff', '#52c41a', '#faad14', '#ff4d4f', '#722ed1'].map(
                  (c) => (
                    <div
                      key={c}
                      onClick={() => {
                        setColor(c);
                        if (!showIntuitive) setShowPreview(false);
                      }}
                      style={{
                        width: 32,
                        height: 32,
                        backgroundColor: c,
                        borderRadius: 4,
                        cursor: 'pointer',
                        border:
                          color === c ? '3px solid #000' : '1px solid #d9d9d9',
                      }}
                    />
                  ),
                )}
              </div>
            </div>
          </Space>
        </Card>

        <Card
          size='small'
          title={showIntuitive ? 'Live preview' : 'Preview area'}
          style={{
            flex: 1,
            backgroundColor: showIntuitive ? '#f6ffed' : '#fafafa',
            borderColor: showIntuitive ? '#b7eb8f' : '#d9d9d9',
          }}
        >
          <div
            style={{
              minHeight: 150,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 24,
            }}
          >
            {showIntuitive ? (
              <span
                style={{
                  fontSize: fontSize,
                  color: color,
                  fontWeight: 600,
                  transition: 'all 0.3s',
                }}
              >
                {inputValue}
              </span>
            ) : showPreview ? (
              <span
                style={{
                  fontSize: previewFontSize,
                  color: previewColor,
                  fontWeight: 600,
                }}
              >
                {previewValue}
              </span>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <Text
                  type='secondary'
                  style={{ display: 'block', marginBottom: 16 }}
                >
                  After adjusting the settings, click the button below to preview
                </Text>
                <Button type='primary' onClick={handlePreviewClick}>
                  Click to preview
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>

      <Card size='small' title='Comparison' style={{ marginTop: 16 }}>
        <Paragraph>
          <Text type={showIntuitive ? 'success' : 'danger'}>
            {showIntuitive
              ? 'Live preview: users see the effect immediately when they change any setting, which speeds up decisions.'
              : 'Click to preview: users need an extra click after every adjustment to see the result, which is tedious.'}
          </Text>
        </Paragraph>
      </Card>
    </Card>
  );
}

// Example 4: Direct manipulation
function DirectManipulationDemo() {
  const [showIntuitive, setShowIntuitive] = useState(true);
  const [items, setItems] = useState([
    { id: 1, name: 'Item A', order: 1 },
    { id: 2, name: 'Item B', order: 2 },
    { id: 3, name: 'Item C', order: 3 },
    { id: 4, name: 'Item D', order: 4 },
  ]);

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (index: number) => {
    if (draggedIndex !== null && draggedIndex !== index) {
      const newItems = [...items];
      const [draggedItem] = newItems.splice(draggedIndex, 1);
      newItems.splice(index, 0, draggedItem);
      setItems(newItems);
      void message.success('Order updated');
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newItems = [...items];
    [newItems[index - 1], newItems[index]] = [
      newItems[index],
      newItems[index - 1],
    ];
    setItems(newItems);
  };

  const moveDown = (index: number) => {
    if (index === items.length - 1) return;
    const newItems = [...items];
    [newItems[index], newItems[index + 1]] = [
      newItems[index + 1],
      newItems[index],
    ];
    setItems(newItems);
  };

  return (
    <Card title='Direct manipulation demo' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Let users manipulate interface elements directly, for example drag-to-reorder, instead of typing numbers or using a complex form.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(true)}
          icon={<CheckCircleOutlined />}
        >
          Drag to reorder (direct)
        </Button>
        <Button
          type={!showIntuitive ? 'primary' : 'default'}
          onClick={() => setShowIntuitive(false)}
          icon={<CloseCircleOutlined />}
        >
          Button reorder (indirect)
        </Button>
      </Space>

      <Card
        size='small'
        title={showIntuitive ? 'Drag to reorder' : 'Reorder with buttons'}
        style={{
          backgroundColor: showIntuitive ? '#f6ffed' : '#fffbe6',
          borderColor: showIntuitive ? '#b7eb8f' : '#ffe58f',
        }}
      >
        <Space vertical style={{ width: '100%' }}>
          {items.map((item, index) => (
            <div
              key={item.id}
              draggable={showIntuitive}
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragLeave={handleDragLeave}
              onDrop={() => handleDrop(index)}
              onDragEnd={handleDragEnd}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px 16px',
                backgroundColor:
                  dragOverIndex === index
                    ? '#e6f4ff'
                    : draggedIndex === index
                      ? '#f0f0f0'
                      : '#fff',
                borderRadius: 6,
                border:
                  dragOverIndex === index
                    ? '2px dashed #1677ff'
                    : '1px solid #e8e8e8',
                cursor: showIntuitive ? 'grab' : 'default',
                opacity: draggedIndex === index ? 0.5 : 1,
                transition: 'all 0.2s',
                transform: dragOverIndex === index ? 'scale(1.02)' : 'scale(1)',
              }}
            >
              {showIntuitive && (
                <div
                  style={{
                    marginRight: 12,
                    color: '#999',
                    cursor: 'grab',
                    fontSize: 16,
                  }}
                >
                  <HolderOutlined />
                </div>
              )}
              <div style={{ flex: 1 }}>
                <Text strong>{item.name}</Text>
              </div>
              {!showIntuitive && (
                <Space>
                  <Button
                    size='small'
                    disabled={index === 0}
                    onClick={() => moveUp(index)}
                  >
                    Move up
                  </Button>
                  <Button
                    size='small'
                    disabled={index === items.length - 1}
                    onClick={() => moveDown(index)}
                  >
                    Move down
                  </Button>
                </Space>
              )}
            </div>
          ))}
        </Space>
        {showIntuitive && (
          <Text
            type='secondary'
            style={{ fontSize: 12, marginTop: 12, display: 'block' }}
          >
            Tip: drag items to reorder them (try dragging an item to another position)
          </Text>
        )}
      </Card>

      <Card size='small' title='Comparison' style={{ marginTop: 16 }}>
        <Paragraph>
          <Text type={showIntuitive ? 'success' : 'warning'}>
            {showIntuitive
              ? 'Drag to reorder: users can drag an item straight to its target position, which is intuitive and efficient.'
              : 'Button reorder: users must click buttons many times to reach the target order, which is tedious.'}
          </Text>
        </Paragraph>
      </Card>
    </Card>
  );
}

// Main component
export default function DirectManipulationPrinciple() {
  const items = [
    {
      key: '1',
      label: 'Inline editing',
      children: <InlineEditDemo />,
    },
    {
      key: '2',
      label: 'Drag-and-drop upload',
      children: <DragUploadDemo />,
    },
    {
      key: '3',
      label: 'Live preview',
      children: <LivePreviewDemo />,
    },
    {
      key: '4',
      label: 'Direct manipulation',
      children: <DirectManipulationDemo />,
    },
  ];

  return (
    <div>
      <Title level={2}>Direct Manipulation Principle</Title>
      <Divider />

      <Card style={{ marginBottom: 24, backgroundColor: '#fff7e6' }}>
        <Title level={4}>
          <AimOutlined style={{ marginRight: 8 }} />
          About the principle
        </Title>
        <Paragraph>
          <Text strong>The Direct Manipulation Principle</Text>
          holds that users should be able to operate on objects in the interface directly, rather than through indirect commands or forms.
        </Paragraph>
        <Paragraph>
          As Alan Cooper put it: “Where there is output, there should be input.” This is the principle of direct manipulation.
        </Paragraph>
        <Paragraph>
          <Text strong>Design applications:</Text>
        </Paragraph>
        <ul>
          <li>
            <Text>Support inline editing, so users can change content right where they see it</Text>
          </li>
          <li>
            <Text>Provide drag and drop, so users can drag files or elements directly</Text>
          </li>
          <li>
            <Text>Preview changes live to reduce user guesswork</Text>
          </li>
          <li>
            <Text>Make results visible and reversible to build user confidence</Text>
          </li>
        </ul>
      </Card>

      <Tabs items={items} type='card' />
    </div>
  );
}
