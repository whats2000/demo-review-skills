import { useState } from 'react';
import {
  Card,
  Typography,
  Tabs,
  Divider,
  Space,
  Button,
  Row,
  Col,
  Avatar,
  Badge,
} from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  AimOutlined,
  SettingOutlined,
  FileTextOutlined,
  BarChartOutlined,
  BellOutlined,
  WarningOutlined,
  MailOutlined,
  PhoneOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

// Example 1: repeated notification cards
function NotificationCardDemo() {
  const [isConsistent, setIsConsistent] = useState(true);

  const notifications = [
    {
      type: 'error',
      title: 'System error notice',
      description: 'The server connection failed. Please try again later.',
      time: '10:30',
    },
    {
      type: 'warning',
      title: 'Account security alert',
      description: 'Unusual sign-in activity detected. We recommend changing your password.',
      time: '09:15',
    },
  ];

  const getTypeStyle = (type: string, consistent: boolean) => {
    if (!consistent) {
      return {
        borderColor: type === 'error' ? '#ff4d4f' : '#d9d9d9',
        iconColor: type === 'error' ? '#ff4d4f' : '#faad14',
        bgColor: '#fff',
      };
    }
    return {
      borderColor: type === 'error' ? '#ffccc7' : '#ffe58f',
      iconColor: type === 'error' ? '#ff4d4f' : '#faad14',
      bgColor: type === 'error' ? '#fff2f0' : '#fffbe6',
    };
  };

  return (
    <Card title='Repeated notification card style' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Notifications of the same type should use a consistent visual style (border, icon position, background color), so users can quickly recognize the notification type.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={isConsistent ? 'primary' : 'default'}
          onClick={() => setIsConsistent(true)}
          icon={<CheckCircleOutlined />}
        >
          Consistent style (correct)
        </Button>
        <Button
          type={!isConsistent ? 'primary' : 'default'}
          onClick={() => setIsConsistent(false)}
          icon={<CloseCircleOutlined />}
        >
          Inconsistent style (wrong)
        </Button>
      </Space>

      <Row gutter={48}>
        <Col span={12}>
          <Card
            size='small'
            title={isConsistent ? 'Correct: consistent card style' : 'Wrong: inconsistent style'}
            style={{
              backgroundColor: isConsistent ? '#f6ffed' : '#fff2f0',
              borderColor: isConsistent ? '#b7eb8f' : '#ffccc7',
            }}
          >
            <Space vertical style={{ width: '100%' }} size={12}>
              {notifications.map((item, index) => {
                const style = getTypeStyle(item.type, isConsistent);
                return (
                  <div
                    key={index}
                    style={{
                      padding: isConsistent ? 16 : index === 0 ? 16 : 12,
                      borderRadius: isConsistent ? 8 : index === 0 ? 8 : 4,
                      border: `1px solid ${style.borderColor}`,
                      borderLeft: isConsistent
                        ? `4px solid ${style.iconColor}`
                        : index === 0
                          ? `4px solid ${style.iconColor}`
                          : `1px solid ${style.borderColor}`,
                      backgroundColor: style.bgColor,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: isConsistent
                        ? 'flex-start'
                        : index === 0
                          ? 'flex-start'
                          : 'center',
                    }}
                  >
                    <div style={{ display: 'flex', gap: 12 }}>
                      {(isConsistent || index === 0) && (
                        <Badge
                          count={
                            item.type === 'error' ? (
                              <WarningOutlined
                                style={{ color: style.iconColor }}
                              />
                            ) : (
                              <BellOutlined
                                style={{ color: style.iconColor }}
                              />
                            )
                          }
                        />
                      )}
                      <div>
                        <div style={{ fontWeight: 600, marginBottom: 4 }}>
                          {item.title}
                        </div>
                        <div style={{ color: '#666', fontSize: 13 }}>
                          {item.description}
                        </div>
                      </div>
                    </div>
                    <Text type='secondary' style={{ fontSize: 12 }}>
                      {item.time}
                    </Text>
                  </div>
                );
              })}
            </Space>
          </Card>
        </Col>
        <Col span={12}>
          <Card size='small' title='Comparison notes'>
            <Paragraph>
              <Text type={isConsistent ? 'success' : 'danger'}>
                {isConsistent
                  ? 'Both notification cards share the same structure: colored left border, icon, title, description and timestamp, so users can quickly see they are the same kind of element.'
                  : 'The two cards are styled inconsistently: different corner radii, an icon on one but not the other, and different borders, so users struggle to see how they relate.'}
              </Text>
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Example 2: repeated navigation items
function NavigationRepetitionDemo() {
  const [isConsistent, setIsConsistent] = useState(true);
  const [activeNav, setActiveNav] = useState(0);

  const navItems = [
    { icon: <SettingOutlined />, label: 'Settings', badge: null },
    { icon: <FileTextOutlined />, label: 'Documents', badge: null },
    { icon: <BarChartOutlined />, label: 'Reports', badge: 3 },
  ];

  return (
    <Card title='Repeated navigation items' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Every item in a navigation bar should have the same structure and visual treatment, including icon size, text position and spacing.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={isConsistent ? 'primary' : 'default'}
          onClick={() => setIsConsistent(true)}
          icon={<CheckCircleOutlined />}
        >
          Consistent structure (correct)
        </Button>
        <Button
          type={!isConsistent ? 'primary' : 'default'}
          onClick={() => setIsConsistent(false)}
          icon={<CloseCircleOutlined />}
        >
          Inconsistent structure (wrong)
        </Button>
      </Space>

      <Row gutter={48}>
        <Col span={12}>
          <Card
            size='small'
            title={isConsistent ? 'Correct: consistent navigation structure' : 'Wrong: inconsistent structure'}
            style={{
              backgroundColor: isConsistent ? '#f6ffed' : '#fff2f0',
              borderColor: isConsistent ? '#b7eb8f' : '#ffccc7',
            }}
          >
            <div
              style={{
                display: 'flex',
                backgroundColor: '#fafafa',
                borderRadius: 8,
                padding: 8,
                gap: isConsistent ? 8 : 4,
              }}
            >
              {navItems.map((item, index) => (
                <div
                  key={index}
                  onClick={() => setActiveNav(index)}
                  style={{
                    display: 'flex',
                    flexDirection: isConsistent
                      ? 'column'
                      : index === 1
                        ? 'row'
                        : 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: isConsistent ? 4 : index === 1 ? 8 : 4,
                    padding: isConsistent
                      ? '12px 24px'
                      : index === 0
                        ? '12px 24px'
                        : index === 1
                          ? '8px 16px'
                          : '16px 20px',
                    borderRadius: isConsistent
                      ? 6
                      : index === 0
                        ? 6
                        : index === 1
                          ? 20
                          : 4,
                    backgroundColor: activeNav === index ? '#1677ff' : '#fff',
                    color: activeNav === index ? '#fff' : '#666',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    flex: 1,
                    fontSize: isConsistent
                      ? 20
                      : index === 0
                        ? 20
                        : index === 1
                          ? 16
                          : 24,
                  }}
                >
                  {item.icon}
                  <span
                    style={{
                      fontSize: isConsistent ? 13 : index === 1 ? 14 : 12,
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card size='small' title='Comparison notes'>
            <Paragraph>
              <Text type={isConsistent ? 'success' : 'danger'}>
                {isConsistent
                  ? 'Every navigation item has the same structure: icon on top, text below, and the same padding and corner radius, forming a unified visual rhythm.'
                  : 'The navigation items differ in layout, size and corner radius, breaking visual consistency and predictability.'}
              </Text>
            </Paragraph>
            <Paragraph>
              <Text strong>
                Elements that repeat the same way help users see how those elements are related.
              </Text>
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Example 3: repeated list items
function ListItemRepetitionDemo() {
  const [isConsistent, setIsConsistent] = useState(true);

  const contacts = [
    {
      name: 'Walter Brown',
      email: 'walter@example.com',
      phone: '0912-345-678',
      avatar: 'W',
    },
    {
      name: 'Linda Lee',
      email: 'linda@example.com',
      phone: '0923-456-789',
      avatar: 'L',
    },
    {
      name: 'Zoe Carter',
      email: 'zoe@example.com',
      phone: '0934-567-890',
      avatar: 'Z',
    },
  ];

  return (
    <Card title='Repeated list items' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Every item in a list should follow the same information architecture and visual layout, so users can scan and compare quickly.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={isConsistent ? 'primary' : 'default'}
          onClick={() => setIsConsistent(true)}
          icon={<CheckCircleOutlined />}
        >
          Consistent layout (correct)
        </Button>
        <Button
          type={!isConsistent ? 'primary' : 'default'}
          onClick={() => setIsConsistent(false)}
          icon={<CloseCircleOutlined />}
        >
          Inconsistent layout (wrong)
        </Button>
      </Space>

      <Row gutter={48}>
        <Col span={14}>
          <Card
            size='small'
            title={isConsistent ? 'Correct: consistent list structure' : 'Wrong: inconsistent structure'}
            style={{
              backgroundColor: isConsistent ? '#f6ffed' : '#fff2f0',
              borderColor: isConsistent ? '#b7eb8f' : '#ffccc7',
            }}
          >
            <Space vertical style={{ width: '100%' }} size={0}>
              {contacts.map((contact, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: isConsistent
                      ? '16px 12px'
                      : index === 0
                        ? '16px 12px'
                        : index === 1
                          ? '12px 8px'
                          : '20px 16px',
                    borderBottom:
                      index < contacts.length - 1
                        ? '1px solid #f0f0f0'
                        : 'none',
                    gap: isConsistent ? 16 : index === 1 ? 8 : 16,
                    flexDirection: isConsistent
                      ? 'row'
                      : index === 2
                        ? 'row-reverse'
                        : 'row',
                  }}
                >
                  <Avatar
                    size={
                      isConsistent
                        ? 48
                        : index === 0
                          ? 48
                          : index === 1
                            ? 32
                            : 56
                    }
                    style={{
                      backgroundColor: '#1677ff',
                      flexShrink: 0,
                    }}
                  >
                    {contact.avatar}
                  </Avatar>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: isConsistent ? 15 : index === 1 ? 13 : 15,
                        marginBottom: 4,
                      }}
                    >
                      {contact.name}
                    </div>
                    <Space
                      size={isConsistent ? 16 : 8}
                      style={{ flexWrap: 'wrap' }}
                      vertical={isConsistent ? false : index === 1}
                    >
                      <Text type='secondary' style={{ fontSize: 13 }}>
                        <MailOutlined style={{ marginRight: 4 }} />
                        {contact.email}
                      </Text>
                      <Text type='secondary' style={{ fontSize: 13 }}>
                        <PhoneOutlined style={{ marginRight: 4 }} />
                        {contact.phone}
                      </Text>
                    </Space>
                  </div>
                </div>
              ))}
            </Space>
          </Card>
        </Col>
        <Col span={10}>
          <Card size='small' title='Comparison notes'>
            <Paragraph>
              <Text type={isConsistent ? 'success' : 'danger'}>
                {isConsistent
                  ? 'Every contact item has the same structure: avatar on the left, name on top, contact details below, forming a predictable reading pattern.'
                  : 'Avatar sizes vary, layout directions differ and spacing is inconsistent, so users must re-learn the structure of each item.'}
              </Text>
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Example 4: repeated button styles
function ButtonStyleRepetitionDemo() {
  const [isConsistent, setIsConsistent] = useState(true);

  return (
    <Card title='Repeated button styles' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Buttons for the same kind of action should use the same style, for example all primary actions use a blue button and all secondary actions use a gray button.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={isConsistent ? 'primary' : 'default'}
          onClick={() => setIsConsistent(true)}
          icon={<CheckCircleOutlined />}
        >
          Consistent style (correct)
        </Button>
        <Button
          type={!isConsistent ? 'primary' : 'default'}
          onClick={() => setIsConsistent(false)}
          icon={<CloseCircleOutlined />}
        >
          Inconsistent style (wrong)
        </Button>
      </Space>

      <Row gutter={48}>
        <Col span={12}>
          <Card
            size='small'
            title={isConsistent ? 'Correct: consistent button styles' : 'Wrong: inconsistent styles'}
            style={{
              backgroundColor: isConsistent ? '#f6ffed' : '#fff2f0',
              borderColor: isConsistent ? '#b7eb8f' : '#ffccc7',
            }}
          >
            <div style={{ marginBottom: 24 }}>
              <Text strong style={{ display: 'block', marginBottom: 12 }}>
                Form A
              </Text>
              <Space>
                <Button type='primary'>Save</Button>
                <Button>Cancel</Button>
              </Space>
            </div>

            <div style={{ marginBottom: 24 }}>
              <Text strong style={{ display: 'block', marginBottom: 12 }}>
                Form B
              </Text>
              <Space>
                {isConsistent ? (
                  <>
                    <Button type='primary'>Confirm</Button>
                    <Button>Back</Button>
                  </>
                ) : (
                  <>
                    <Button
                      style={{
                        backgroundColor: '#52c41a',
                        borderColor: '#52c41a',
                        color: '#fff',
                      }}
                    >
                      Confirm
                    </Button>
                    <Button type='link'>Back</Button>
                  </>
                )}
              </Space>
            </div>

            <div>
              <Text strong style={{ display: 'block', marginBottom: 12 }}>
                Dialog
              </Text>
              <Space>
                {isConsistent ? (
                  <>
                    <Button type='primary'>Submit</Button>
                    <Button>Close</Button>
                  </>
                ) : (
                  <>
                    <Button
                      style={{
                        borderRadius: 20,
                        backgroundColor: '#722ed1',
                        borderColor: '#722ed1',
                        color: '#fff',
                      }}
                    >
                      Submit
                    </Button>
                    <Button type='dashed'>Close</Button>
                  </>
                )}
              </Space>
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card size='small' title='Comparison notes'>
            <Paragraph>
              <Text type={isConsistent ? 'success' : 'danger'}>
                {isConsistent
                  ? 'All primary actions use a filled blue button and all secondary actions use a white outlined button, so users can quickly tell how important each button is.'
                  : 'Buttons are styled differently everywhere: color, corner radius and type are all inconsistent, so users cannot build a consistent mental model.'}
              </Text>
            </Paragraph>
            <Paragraph>
              <Text strong>Benefits of repetition:</Text>
            </Paragraph>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li>Builds visual consistency</li>
              <li>Reduces users' cognitive load</li>
              <li>Makes the interface more predictable</li>
              <li>Strengthens brand recognition</li>
            </ul>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Main component
export default function RepetitionPrinciple() {
  const items = [
    {
      key: '1',
      label: 'Notification cards',
      children: <NotificationCardDemo />,
    },
    {
      key: '2',
      label: 'Navigation items',
      children: <NavigationRepetitionDemo />,
    },
    {
      key: '3',
      label: 'List items',
      children: <ListItemRepetitionDemo />,
    },
    {
      key: '4',
      label: 'Button styles',
      children: <ButtonStyleRepetitionDemo />,
    },
  ];

  return (
    <div>
      <Title level={2}>Repetition Principle</Title>
      <Divider />

      <Card style={{ marginBottom: 24, backgroundColor: '#fff7e6' }}>
        <Title level={4}>
          <AimOutlined style={{ marginRight: 8 }} />
          Principle overview
        </Title>
        <Paragraph>
          <Text strong>The repetition principle</Text>
          means reusing the same visual elements (color, shape, typeface, spacing and so on) throughout a design to create consistency and unity.
        </Paragraph>
        <Paragraph>
          <Text strong>Design applications:</Text>
        </Paragraph>
        <ul>
          <li>
            <Text>Elements of the same type should share the same visual style</Text>
          </li>
          <li>
            <Text>
              Elements that repeat the same way help users see how those elements are related
            </Text>
          </li>
          <li>
            <Text>Repeated elements should keep a consistent structure and layout</Text>
          </li>
          <li>
            <Text>Build a design system to keep components consistent</Text>
          </li>
        </ul>
      </Card>

      <Tabs items={items} type='card' />
    </div>
  );
}
