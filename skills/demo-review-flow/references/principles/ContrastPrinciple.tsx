import { useState } from 'react';
import {
  Card,
  Typography,
  Tabs,
  Divider,
  Space,
  Button,
  Slider,
  Row,
  Col,
  Progress,
} from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  AimOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

// Example 1: tab contrast
function TabContrastDemo() {
  const [hasContrast, setHasContrast] = useState(true);

  const tabs = ['All', 'In progress', 'Done'];
  const [activeTab, setActiveTab] = useState(0);

  return (
    <Card title='Tab contrast demo' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        The selected tab should look clearly different from unselected tabs, so users can tell at a glance where they are.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={hasContrast ? 'primary' : 'default'}
          onClick={() => setHasContrast(true)}
          icon={<CheckCircleOutlined />}
        >
          With contrast (correct)
        </Button>
        <Button
          type={!hasContrast ? 'primary' : 'default'}
          onClick={() => setHasContrast(false)}
          icon={<CloseCircleOutlined />}
        >
          Without contrast (wrong)
        </Button>
      </Space>

      <Row gutter={48}>
        <Col span={12}>
          <Card
            size='small'
            title={hasContrast ? 'Correct: clear contrast' : 'Wrong: no contrast'}
            style={{
              backgroundColor: hasContrast ? '#f6ffed' : '#fff2f0',
              borderColor: hasContrast ? '#b7eb8f' : '#ffccc7',
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: 8,
                marginBottom: 16,
                borderBottom: '1px solid #e8e8e8',
                paddingBottom: 8,
              }}
            >
              {tabs.map((tab, index) => (
                <div
                  key={index}
                  onClick={() => setActiveTab(index)}
                  style={{
                    padding: '8px 16px',
                    cursor: 'pointer',
                    borderRadius: 4,
                    backgroundColor: hasContrast
                      ? activeTab === index
                        ? '#1677ff'
                        : '#fff'
                      : activeTab === index
                        ? '#e6f4ff'
                        : '#f5f5f5',
                    color: hasContrast
                      ? activeTab === index
                        ? '#fff'
                        : '#666'
                      : activeTab === index
                        ? '#1677ff'
                        : '#888',
                    fontWeight: activeTab === index ? 600 : 400,
                    border: hasContrast
                      ? activeTab === index
                        ? '1px solid #1677ff'
                        : '1px solid #d9d9d9'
                      : '1px solid #e8e8e8',
                    transition: 'all 0.2s',
                  }}
                >
                  {tab}
                </div>
              ))}
            </div>

            <div
              style={{
                padding: 16,
                backgroundColor: '#fafafa',
                borderRadius: 4,
                minHeight: 80,
              }}
            >
              <Text type='secondary'>
                Currently showing: content area of {tabs[activeTab]}
              </Text>
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card size='small' title='Contrast notes'>
            <Paragraph>
              <Text type={hasContrast ? 'success' : 'danger'}>
                {hasContrast
                  ? 'The selected tab uses a dark background and white text, strongly contrasting with unselected tabs, so users can immediately see their current location.'
                  : 'All tabs look too similar, so users must look closely to tell which one is selected.'}
              </Text>
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Example 2: list item contrast
function ListContrastDemo() {
  const [hasContrast, setHasContrast] = useState(true);

  const listItems = [
    { title: 'Design system setup', progress: 75 },
    { title: 'User research report', progress: 45 },
    { title: 'Prototype design', progress: 90 },
    { title: 'Usability testing', progress: 30 },
  ];

  return (
    <Card title='List hierarchy contrast' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Primary information (title) and secondary information (progress) in a list should have a clear visual hierarchy, helping users find the key point quickly.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={hasContrast ? 'primary' : 'default'}
          onClick={() => setHasContrast(true)}
          icon={<CheckCircleOutlined />}
        >
          With hierarchy contrast (correct)
        </Button>
        <Button
          type={!hasContrast ? 'primary' : 'default'}
          onClick={() => setHasContrast(false)}
          icon={<CloseCircleOutlined />}
        >
          Without hierarchy contrast (wrong)
        </Button>
      </Space>

      <Row gutter={48}>
        <Col span={12}>
          <Card
            size='small'
            title={hasContrast ? 'Correct: clear hierarchy' : 'Wrong: muddy hierarchy'}
            style={{
              backgroundColor: hasContrast ? '#f6ffed' : '#fff2f0',
              borderColor: hasContrast ? '#b7eb8f' : '#ffccc7',
            }}
          >
            {listItems.map((item, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 0',
                  borderBottom:
                    index < listItems.length - 1 ? '1px solid #f0f0f0' : 'none',
                }}
              >
                <Text
                  style={{
                    fontSize: hasContrast ? 16 : 14,
                    fontWeight: hasContrast ? 600 : 400,
                    color: hasContrast ? '#262626' : '#666',
                  }}
                >
                  {item.title}
                </Text>
                <div style={{ width: 120 }}>
                  <Progress
                    percent={item.progress}
                    size='small'
                    strokeColor={hasContrast ? undefined : '#d9d9d9'}
                    railColor={hasContrast ? undefined : '#f0f0f0'}
                    format={(percent) => (
                      <span
                        style={{
                          fontSize: hasContrast ? 14 : 14,
                          color: hasContrast ? '#1677ff' : '#999',
                        }}
                      >
                        {percent}%
                      </span>
                    )}
                  />
                </div>
              </div>
            ))}
          </Card>
        </Col>
        <Col span={12}>
          <Card size='small' title='Contrast notes'>
            <Paragraph>
              <Text type={hasContrast ? 'success' : 'danger'}>
                {hasContrast
                  ? 'Titles use a larger, darker font and progress bars use the brand color, giving a clear hierarchy and information that reads at a glance.'
                  : 'All elements use similar colors and sizes, so there is no hierarchy and users struggle to pick out the key points quickly.'}
              </Text>
            </Paragraph>
            <Paragraph>
              <Text strong>
                Contrast creates a hierarchy among different elements, helping users find information quickly.
              </Text>
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Example 3: font size contrast
function FontSizeContrastDemo() {
  const [contrastLevel, setContrastLevel] = useState(2);

  const fontSizes = [
    { title: 14, subtitle: 13, body: 12 }, // low contrast
    { title: 18, subtitle: 14, body: 12 }, // medium contrast
    { title: 24, subtitle: 14, body: 12 }, // high contrast
  ];

  const current = fontSizes[contrastLevel];

  return (
    <Card title='Font size contrast' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Build an information hierarchy through differences in font size. Titles, subtitles and body text should have clearly different sizes.
      </Paragraph>

      <div style={{ marginBottom: 16 }}>
        <Text>Contrast level:</Text>
        <Slider
          min={0}
          max={2}
          value={contrastLevel}
          onChange={setContrastLevel}
          marks={{
            0: 'Low',
            1: 'Medium',
            2: 'High',
          }}
          style={{ maxWidth: 300 }}
        />
      </div>

      <Row gutter={48}>
        <Col span={12}>
          <Card
            size='small'
            title={`Contrast level: ${['Low', 'Medium', 'High'][contrastLevel]}`}
            style={{
              backgroundColor:
                contrastLevel === 2
                  ? '#f6ffed'
                  : contrastLevel === 1
                    ? '#fffbe6'
                    : '#fff2f0',
              borderColor:
                contrastLevel === 2
                  ? '#b7eb8f'
                  : contrastLevel === 1
                    ? '#ffe58f'
                    : '#ffccc7',
            }}
          >
            <div style={{ padding: 16 }}>
              <div
                style={{
                  fontSize: current.title,
                  fontWeight: 600,
                  marginBottom: 8,
                  color: '#262626',
                }}
              >
                This is title text
              </div>
              <div
                style={{
                  fontSize: current.subtitle,
                  color: '#595959',
                  marginBottom: 12,
                }}
              >
                This is subtitle or summary text
              </div>
              <div
                style={{
                  fontSize: current.body,
                  color: '#8c8c8c',
                  lineHeight: 1.6,
                }}
              >
                This is body text with more detailed description. A good type hierarchy helps users quickly scan and understand the page structure.
              </div>
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card size='small' title='Font size reference'>
            <div style={{ fontFamily: 'monospace' }}>
              <div style={{ marginBottom: 8 }}>
                <Text>Title:</Text>
                <Text strong>{current.title}px</Text>
              </div>
              <div style={{ marginBottom: 8 }}>
                <Text>Subtitle:</Text>
                <Text strong>{current.subtitle}px</Text>
              </div>
              <div style={{ marginBottom: 8 }}>
                <Text>Body:</Text>
                <Text strong>{current.body}px</Text>
              </div>
            </div>
            <Divider style={{ margin: '12px 0' }} />
            <Text type='secondary'>
              We recommend a title at least 1.5 times the size of the body text to create enough visual hierarchy.
            </Text>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Example 4: color contrast
function ColorContrastDemo() {
  const [hasContrast, setHasContrast] = useState(true);

  const items = [
    { label: 'Pending', count: 12, color: hasContrast ? '#faad14' : '#d9d9d9' },
    { label: 'In progress', count: 8, color: hasContrast ? '#1677ff' : '#bfbfbf' },
    { label: 'Done', count: 24, color: hasContrast ? '#52c41a' : '#a6a6a6' },
    { label: 'Cancelled', count: 3, color: hasContrast ? '#ff4d4f' : '#8c8c8c' },
  ];

  return (
    <Card title='Color contrast demo' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Use different colors to tell states or categories apart, so users can identify and distinguish them quickly.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={hasContrast ? 'primary' : 'default'}
          onClick={() => setHasContrast(true)}
          icon={<CheckCircleOutlined />}
        >
          Color-coded (correct)
        </Button>
        <Button
          type={!hasContrast ? 'primary' : 'default'}
          onClick={() => setHasContrast(false)}
          icon={<CloseCircleOutlined />}
        >
          Grayscale (wrong)
        </Button>
      </Space>

      <Row gutter={48}>
        <Col span={12}>
          <Card
            size='small'
            title={hasContrast ? 'Correct: color-coded' : 'Wrong: no color contrast'}
            style={{
              backgroundColor: hasContrast ? '#f6ffed' : '#fff2f0',
              borderColor: hasContrast ? '#b7eb8f' : '#ffccc7',
            }}
          >
            <Row gutter={[16, 16]}>
              {items.map((item, index) => (
                <Col span={12} key={index}>
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 8,
                      backgroundColor: '#fafafa',
                      border: `2px solid ${item.color}`,
                      borderLeft: `4px solid ${item.color}`,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 24,
                        fontWeight: 600,
                        color: item.color,
                      }}
                    >
                      {item.count}
                    </div>
                    <div style={{ color: '#666', fontSize: 14 }}>
                      {item.label}
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>
        <Col span={12}>
          <Card size='small' title='Contrast notes'>
            <Paragraph>
              <Text type={hasContrast ? 'success' : 'danger'}>
                {hasContrast
                  ? 'Different states use different colors, so users can identify the count and state of each category in an instant.'
                  : 'All items use similar grays, losing the information color conveys, so users must read the text to tell them apart.'}
              </Text>
            </Paragraph>
            <Paragraph>
              <Text strong>Color meaning:</Text>
            </Paragraph>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li>
                <Text style={{ color: '#faad14' }}>Yellow</Text> - warning / pending
              </li>
              <li>
                <Text style={{ color: '#1677ff' }}>Blue</Text> - in progress / info
              </li>
              <li>
                <Text style={{ color: '#52c41a' }}>Green</Text> - success / done
              </li>
              <li>
                <Text style={{ color: '#ff4d4f' }}>Red</Text> - error / cancelled
              </li>
            </ul>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Main component
export default function ContrastPrinciple() {
  const items = [
    {
      key: '1',
      label: 'Tab contrast',
      children: <TabContrastDemo />,
    },
    {
      key: '2',
      label: 'List hierarchy',
      children: <ListContrastDemo />,
    },
    {
      key: '3',
      label: 'Font size',
      children: <FontSizeContrastDemo />,
    },
    {
      key: '4',
      label: 'Color contrast',
      children: <ColorContrastDemo />,
    },
  ];

  return (
    <div>
      <Title level={2}>Contrast Principle</Title>
      <Divider />

      <Card style={{ marginBottom: 24, backgroundColor: '#fff7e6' }}>
        <Title level={4}>
          <AimOutlined style={{ marginRight: 8 }} />
          Principle overview
        </Title>
        <Paragraph>
          <Text strong>The contrast principle</Text>
          means creating a hierarchy through differences between visual elements (size, color, shape and so on), helping users find information quickly.
        </Paragraph>
        <Paragraph>
          <Text strong>Design applications:</Text>
        </Paragraph>
        <ul>
          <li>
            <Text>Selected and unselected states should look clearly different</Text>
          </li>
          <li>
            <Text>Primary and secondary information should have different visual weight</Text>
          </li>
          <li>
            <Text>Use color to tell different states or categories apart</Text>
          </li>
          <li>
            <Text>
              Contrast creates a hierarchy among different elements, helping users find information quickly
            </Text>
          </li>
        </ul>
      </Card>

      <Tabs items={items} type='card' />
    </div>
  );
}
