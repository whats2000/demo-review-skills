import { useState } from 'react';
import {
  Card,
  Typography,
  Tabs,
  Divider,
  Space,
  Button,
  InputNumber,
  Slider,
  Input,
  Row,
  Col,
} from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  AimOutlined,
  CaretUpOutlined,
  CaretDownOutlined,
  EditOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

// Example 1: Number input size comparison
function NumberInputSizeDemo() {
  const [value1, setValue1] = useState(36);
  const [value2, setValue2] = useState(36);
  const [value3, setValue3] = useState(37);
  const [showLarge, setShowLarge] = useState(true);

  return (
    <Card title='Number input size' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        If a tool is within easy reach and large enough to aim at, we can improve the user's interaction experience.
        A larger click area reduces mistakes and improves efficiency.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showLarge ? 'primary' : 'default'}
          onClick={() => setShowLarge(true)}
          icon={<CheckCircleOutlined />}
        >
          Large control (correct)
        </Button>
        <Button
          type={!showLarge ? 'primary' : 'default'}
          onClick={() => setShowLarge(false)}
          icon={<CloseCircleOutlined />}
        >
          Small control (harder to use)
        </Button>
      </Space>

      <Row gutter={48}>
        <Col span={12}>
          <Card
            size='small'
            title={showLarge ? 'Large number input' : 'Small number input'}
            style={{
              backgroundColor: showLarge ? '#f6ffed' : '#fff2f0',
              borderColor: showLarge ? '#b7eb8f' : '#ffccc7',
            }}
          >
            <Space vertical style={{ width: '100%' }} size={16}>
              {/* Item 1 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                {showLarge ? (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      border: '1px solid #1677ff',
                      borderRadius: 6,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        borderRight: '1px solid #1677ff',
                      }}
                    >
                      <Button
                        type='text'
                        size='small'
                        icon={<CaretUpOutlined />}
                        onClick={() => setValue1(value1 + 1)}
                        style={{
                          borderRadius: 0,
                          height: 24,
                          color: '#1677ff',
                        }}
                      />
                      <Button
                        type='text'
                        size='small'
                        icon={<CaretDownOutlined />}
                        onClick={() => setValue1(Math.max(0, value1 - 1))}
                        style={{
                          borderRadius: 0,
                          height: 24,
                          color: '#1677ff',
                        }}
                      />
                    </div>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 18,
                        fontWeight: 600,
                        color: '#1677ff',
                        backgroundColor: '#e6f4ff',
                      }}
                    >
                      {value1}
                    </div>
                  </div>
                ) : (
                  <InputNumber
                    size='small'
                    value={value1}
                    onChange={(v) => setValue1(v || 0)}
                    style={{ width: 60 }}
                  />
                )}
                <div style={{ flex: 1 }}>
                  <Text>Product: Classic T-Shirt</Text>
                  <br />
                  <Text type='secondary' style={{ fontSize: 12 }}>
                    Size: M / Color: Black
                  </Text>
                </div>
              </div>

              {/* Item 2 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                {showLarge ? (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      border: '1px solid #1677ff',
                      borderRadius: 6,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        borderRight: '1px solid #1677ff',
                      }}
                    >
                      <Button
                        type='text'
                        size='small'
                        icon={<CaretUpOutlined />}
                        onClick={() => setValue2(value2 + 1)}
                        style={{
                          borderRadius: 0,
                          height: 24,
                          color: '#1677ff',
                        }}
                      />
                      <Button
                        type='text'
                        size='small'
                        icon={<CaretDownOutlined />}
                        onClick={() => setValue2(Math.max(0, value2 - 1))}
                        style={{
                          borderRadius: 0,
                          height: 24,
                          color: '#1677ff',
                        }}
                      />
                    </div>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 18,
                        fontWeight: 600,
                        color: '#1677ff',
                        backgroundColor: '#e6f4ff',
                      }}
                    >
                      {value2}
                    </div>
                  </div>
                ) : (
                  <InputNumber
                    size='small'
                    value={value2}
                    onChange={(v) => setValue2(v || 0)}
                    style={{ width: 60 }}
                  />
                )}
                <div style={{ flex: 1 }}>
                  <Text>Product: Casual Jeans</Text>
                  <br />
                  <Text type='secondary' style={{ fontSize: 12 }}>
                    Size: 32 / Color: Navy
                  </Text>
                </div>
              </div>

              {/* Item 3 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                {showLarge ? (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      border: '1px solid #1677ff',
                      borderRadius: 6,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        borderRight: '1px solid #1677ff',
                      }}
                    >
                      <Button
                        type='text'
                        size='small'
                        icon={<CaretUpOutlined />}
                        onClick={() => setValue3(value3 + 1)}
                        style={{
                          borderRadius: 0,
                          height: 24,
                          color: '#1677ff',
                        }}
                      />
                      <Button
                        type='text'
                        size='small'
                        icon={<CaretDownOutlined />}
                        onClick={() => setValue3(Math.max(0, value3 - 1))}
                        style={{
                          borderRadius: 0,
                          height: 24,
                          color: '#1677ff',
                        }}
                      />
                    </div>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 18,
                        fontWeight: 600,
                        color: '#1677ff',
                        backgroundColor: '#e6f4ff',
                      }}
                    >
                      {value3}
                    </div>
                  </div>
                ) : (
                  <InputNumber
                    size='small'
                    value={value3}
                    onChange={(v) => setValue3(v || 0)}
                    style={{ width: 60 }}
                  />
                )}
                <div style={{ flex: 1 }}>
                  <Text>Product: Running Sneakers</Text>
                  <br />
                  <Text type='secondary' style={{ fontSize: 12 }}>
                    Size: 42 / Color: White
                  </Text>
                </div>
              </div>
            </Space>
          </Card>
        </Col>
        <Col span={12}>
          <Card size='small' title="Fitts' Law">
            <Paragraph>
              <Text strong>Fitts' Law</Text>
              states that the time needed to click a target depends on the target's size and distance.
            </Paragraph>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li>The larger the target, the faster to click</li>
              <li>The closer the target, the faster to click</li>
              <li>Recommended minimum click area is 44x44 pixels</li>
            </ul>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Example 2: Clickable area size
function ClickableAreaDemo() {
  const [showLarge, setShowLarge] = useState(true);

  const items = [
    { label: 'Home', value: 'home' },
    { label: 'Products', value: 'products' },
    { label: 'About', value: 'about' },
  ];

  const [selected, setSelected] = useState('home');

  return (
    <Card title='Clickable area size' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        A larger clickable area makes targets easier to click, especially on touch devices.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showLarge ? 'primary' : 'default'}
          onClick={() => setShowLarge(true)}
          icon={<CheckCircleOutlined />}
        >
          Large click area (correct)
        </Button>
        <Button
          type={!showLarge ? 'primary' : 'default'}
          onClick={() => setShowLarge(false)}
          icon={<CloseCircleOutlined />}
        >
          Small click area (harder to use)
        </Button>
      </Space>

      <Row gutter={48}>
        <Col span={12}>
          <Card
            size='small'
            title='Option list'
            style={{
              backgroundColor: showLarge ? '#f6ffed' : '#fff2f0',
              borderColor: showLarge ? '#b7eb8f' : '#ffccc7',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: showLarge ? 8 : 4,
              }}
            >
              {items.map((item) => (
                <div
                  key={item.value}
                  onClick={() => setSelected(item.value)}
                  style={{
                    padding: showLarge ? '16px 20px' : '6px 12px',
                    backgroundColor:
                      selected === item.value ? '#e6f4ff' : '#fff',
                    border: `1px solid ${selected === item.value ? '#1677ff' : '#e8e8e8'}`,
                    borderRadius: showLarge ? 8 : 4,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    fontSize: showLarge ? 16 : 13,
                  }}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card size='small' title='Comparison'>
            <Paragraph>
              <Text type={showLarge ? 'success' : 'danger'}>
                {showLarge
                  ? 'Large click area: each option has enough padding, so it is easy to click and mis-taps are reduced.'
                  : 'Small click area: options are too small and too close together, so users easily hit a neighboring option, a poor experience.'}
              </Text>
            </Paragraph>
            <Paragraph>
              <Text strong>Recommendation:</Text>
              <br />
              Minimum click area on touch devices: 44x44px
              <br />
              Minimum click area with a mouse: 24x24px
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Example 3: Slider vs input box
function SliderInputDemo() {
  const [value, setValue] = useState(50);
  const [showSlider, setShowSlider] = useState(true);

  return (
    <Card title='Slider vs input box' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        For choosing a value in a range, a slider is more intuitive than an input box, since users can quickly drag to the target value.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showSlider ? 'primary' : 'default'}
          onClick={() => setShowSlider(true)}
          icon={<CheckCircleOutlined />}
        >
          Slider (intuitive)
        </Button>
        <Button
          type={!showSlider ? 'primary' : 'default'}
          onClick={() => setShowSlider(false)}
          icon={<CloseCircleOutlined />}
        >
          Input box (requires thought)
        </Button>
      </Space>

      <Row gutter={48}>
        <Col span={12}>
          <Card
            size='small'
            title='Volume control'
            style={{
              backgroundColor: showSlider ? '#f6ffed' : '#fffbe6',
              borderColor: showSlider ? '#b7eb8f' : '#ffe58f',
            }}
          >
            <div style={{ padding: '20px 0' }}>
              {showSlider ? (
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 8,
                    }}
                  >
                    <Text>Volume</Text>
                    <Text strong>{value}%</Text>
                  </div>
                  <Slider
                    value={value}
                    onChange={setValue}
                    tooltip={{ formatter: (v) => `${v}%` }}
                  />
                </div>
              ) : (
                <div>
                  <Text style={{ display: 'block', marginBottom: 8 }}>
                    Volume (0-100)
                  </Text>
                  <Space.Compact>
                    <InputNumber
                      value={value}
                      onChange={(v) => setValue(v || 0)}
                      min={0}
                      max={100}
                      style={{ width: '100%' }}
                    />
                    <Space.Addon>%</Space.Addon>
                  </Space.Compact>
                </div>
              )}
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card size='small' title='Comparison'>
            <Paragraph>
              <Text type={showSlider ? 'success' : 'warning'}>
                {showSlider
                  ? 'Slider: shows visually where the current value sits in the range; drag to adjust, no need to think about numbers.'
                  : 'Input box: users must decide what number to type and cannot see the relative position at a glance.'}
              </Text>
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Example 4: Inline edit trigger area
function InlineEditTriggerDemo() {
  const [showLarge, setShowLarge] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState('Project name');
  const [tempValue, setTempValue] = useState(value);

  const handleSave = () => {
    setValue(tempValue);
    setIsEditing(false);
  };

  return (
    <Card title='Inline edit trigger area' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        The trigger area for inline editing should be large enough for users to notice and click easily.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showLarge ? 'primary' : 'default'}
          onClick={() => setShowLarge(true)}
          icon={<CheckCircleOutlined />}
        >
          Whole row clickable (correct)
        </Button>
        <Button
          type={!showLarge ? 'primary' : 'default'}
          onClick={() => setShowLarge(false)}
          icon={<CloseCircleOutlined />}
        >
          Icon-only clickable (harder to trigger)
        </Button>
      </Space>

      <Row gutter={48}>
        <Col span={12}>
          <Card
            size='small'
            title='Edit trigger area'
            style={{
              backgroundColor: showLarge ? '#f6ffed' : '#fff2f0',
              borderColor: showLarge ? '#b7eb8f' : '#ffccc7',
            }}
          >
            {isEditing ? (
              <Space.Compact style={{ width: '100%' }}>
                <Input
                  value={tempValue}
                  onChange={(e) => setTempValue(e.target.value)}
                  onPressEnter={handleSave}
                  autoFocus
                />
                <Button type='primary' onClick={handleSave}>
                  Save
                </Button>
                <Button onClick={() => setIsEditing(false)}>Cancel</Button>
              </Space.Compact>
            ) : showLarge ? (
              <div
                onClick={() => {
                  setTempValue(value);
                  setIsEditing(true);
                }}
                style={{
                  padding: '12px 16px',
                  backgroundColor: '#fafafa',
                  borderRadius: 6,
                  border: '1px dashed #d9d9d9',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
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
                <EditOutlined style={{ color: '#999' }} />
              </div>
            ) : (
              <div
                style={{
                  padding: '12px 16px',
                  backgroundColor: '#fafafa',
                  borderRadius: 6,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Text>{value}</Text>
                <EditOutlined
                  style={{ color: '#1677ff', cursor: 'pointer' }}
                  onClick={() => {
                    setTempValue(value);
                    setIsEditing(true);
                  }}
                />
              </div>
            )}
          </Card>
        </Col>
        <Col span={12}>
          <Card size='small' title='Comparison'>
            <Paragraph>
              <Text type={showLarge ? 'success' : 'danger'}>
                {showLarge
                  ? 'Whole row clickable: clicking anywhere enters edit mode, and a hover effect hints that it is editable.'
                  : 'Icon-only clickable: users must click the small icon precisely, so they easily miss it or cannot find the edit entry.'}
              </Text>
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Main component
export default function UsabilityPrinciple() {
  const items = [
    {
      key: '1',
      label: 'Number input',
      children: <NumberInputSizeDemo />,
    },
    {
      key: '2',
      label: 'Click area',
      children: <ClickableAreaDemo />,
    },
    {
      key: '3',
      label: 'Slider vs input',
      children: <SliderInputDemo />,
    },
    {
      key: '4',
      label: 'Edit trigger',
      children: <InlineEditTriggerDemo />,
    },
  ];

  return (
    <div>
      <Title level={2}>Usability Principle</Title>
      <Divider />

      <Card style={{ marginBottom: 24, backgroundColor: '#fff7e6' }}>
        <Title level={4}>
          <AimOutlined style={{ marginRight: 8 }} />
          About the principle
        </Title>
        <Paragraph>
          <Text strong>The Usability Principle</Text>
          holds that if a tool is within easy reach and large enough to aim at, we can improve the user's interaction experience.
        </Paragraph>
        <Paragraph>
          <Text strong>Design applications:</Text>
        </Paragraph>
        <ul>
          <li>
            <Text>Provide a large enough click area (at least 44x44 pixels)</Text>
          </li>
          <li>
            <Text>Keep frequently used functions easy to reach and reduce the number of steps</Text>
          </li>
          <li>
            <Text>Use intuitive controls such as sliders instead of numeric input</Text>
          </li>
          <li>
            <Text>Extend the trigger area of interactive elements beyond the visual element itself</Text>
          </li>
        </ul>
      </Card>

      <Tabs items={items} type='card' />
    </div>
  );
}
