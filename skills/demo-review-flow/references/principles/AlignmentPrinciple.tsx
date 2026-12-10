import { useState } from 'react';
import {
  Card,
  Typography,
  Tabs,
  Divider,
  Space,
  Button,
  Radio,
  Row,
  Col,
  Statistic,
  Skeleton,
} from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  AimOutlined,
  AlignLeftOutlined,
  AlignCenterOutlined,
  AlignRightOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

// Example 1: number alignment
function NumberAlignmentDemo() {
  const [isAligned, setIsAligned] = useState(true);

  const data = [
    { label: 'Sales', value: -889.0 },
    { label: 'Cost', value: -763.0 },
    { label: 'Discount', value: -14.5 },
    { label: 'Tax', value: +67.0 },
    { label: 'Total', value: -1599.5 },
  ];

  return (
    <Card title='Number alignment demo' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Lists of numbers should be right-aligned so the decimal points line up, making values easy to compare.
        Unaligned numbers are hard to scan and compare quickly.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={isAligned ? 'primary' : 'default'}
          onClick={() => setIsAligned(true)}
          icon={<CheckCircleOutlined />}
        >
          Right-aligned numbers (correct)
        </Button>
        <Button
          type={!isAligned ? 'primary' : 'default'}
          onClick={() => setIsAligned(false)}
          icon={<CloseCircleOutlined />}
        >
          Left-aligned numbers (wrong)
        </Button>
      </Space>

      <Row gutter={48}>
        <Col span={12}>
          <Card
            size='small'
            title={isAligned ? 'Correct: right-aligned' : 'Wrong: left-aligned'}
            style={{
              backgroundColor: isAligned ? '#f6ffed' : '#fff2f0',
              borderColor: isAligned ? '#b7eb8f' : '#ffccc7',
            }}
          >
            <div
              style={{
                fontFamily: 'monospace',
                fontSize: 16,
                lineHeight: 2,
              }}
            >
              {data.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    borderBottom:
                      index === data.length - 1
                        ? '2px solid #333'
                        : '1px solid #eee',
                    padding: '4px 0',
                  }}
                >
                  <span>{item.label}</span>
                  <span
                    style={{
                      textAlign: isAligned ? 'right' : 'left',
                      minWidth: 100,
                      color: item.value < 0 ? '#cf1322' : '#389e0d',
                    }}
                  >
                    {item.value >= 0 ? '+' : ''}
                    {item.value.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card size='small' title='Comparison notes'>
            <Paragraph>
              <Text type={isAligned ? 'success' : 'danger'}>
                {isAligned
                  ? 'With right-aligned numbers the decimal points line up naturally, so users can compare values quickly.'
                  : 'With left-aligned numbers the decimal points do not line up, making values hard to compare quickly.'}
              </Text>
            </Paragraph>
            <Paragraph>
              <Text strong>Best practices:</Text>
            </Paragraph>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li>Right-align numbers</li>
              <li>Use a monospace font</li>
              <li>Keep the same number of decimal places</li>
            </ul>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Example 2: text alignment options
function TextAlignmentDemo() {
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>(
    'left',
  );

  const content = `In interface design, arranging elements the way users perceive them conveys information more smoothly.
Alignment is one of the most basic design principles. It creates visual order and makes an interface look tidier and more professional.`;

  return (
    <Card title='Text alignment options' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Different text alignments suit different situations. Left alignment is easiest to read, centering suits headings, and right alignment suits numbers.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Radio.Group
          value={alignment}
          onChange={(e) => setAlignment(e.target.value)}
        >
          <Radio.Button value='left'>
            <AlignLeftOutlined /> Left
          </Radio.Button>
          <Radio.Button value='center'>
            <AlignCenterOutlined /> Center
          </Radio.Button>
          <Radio.Button value='right'>
            <AlignRightOutlined /> Right
          </Radio.Button>
        </Radio.Group>
      </Space>

      <Card
        size='small'
        style={{
          backgroundColor: '#fafafa',
        }}
      >
        <Space>
          {alignment === 'right' && (
            <Skeleton.Image style={{ width: 360, height: 240 }} />
          )}
          <div>
            <div style={{ textAlign: alignment, padding: '16px 24px' }}>
              <Title level={4}>Text alignment example</Title>
              <Text style={{ maxWidth: 500, margin: '0 auto' }}>{content}</Text>
            </div>
            <div style={{ textAlign: alignment, padding: '16px 24px' }}>
              <Title level={4}>Another heading</Title>
              <Text style={{ maxWidth: 500, margin: '0 auto' }}>{content}</Text>
            </div>
          </div>
        </Space>
      </Card>

      <div style={{ marginTop: 16 }}>
        <Text type='secondary'>
          {alignment === 'left' &&
            'Left: best for long-form reading and matches natural reading habits.'}
          {alignment === 'center' && 'Center: suits headings and short lines, but long text becomes hard to read.'}
          {alignment === 'right' &&
            'Right: suits numbers and dates, or use next to an image on the left.'}
        </Text>
      </div>
    </Card>
  );
}

// Example 3: form label alignment
function FormLabelAlignmentDemo() {
  const [labelAlign, setLabelAlign] = useState<'left' | 'right'>('right');

  const formFields = [
    { label: 'Username', placeholder: 'Enter your username' },
    { label: 'Email', placeholder: 'Enter your email' },
    { label: 'Password', placeholder: 'Enter your password' },
    { label: 'Confirm password', placeholder: 'Enter your password again' },
  ];

  return (
    <Card title='Form label alignment' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        How form labels are aligned affects how efficiently users fill in a form. With right-aligned labels the label sits closer to its input, so the visual association is stronger.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={labelAlign === 'right' ? 'primary' : 'default'}
          onClick={() => setLabelAlign('right')}
          icon={<CheckCircleOutlined />}
        >
          Right-aligned labels (recommended)
        </Button>
        <Button
          type={labelAlign === 'left' ? 'primary' : 'default'}
          onClick={() => setLabelAlign('left')}
          icon={<CloseCircleOutlined />}
        >
          Left-aligned labels
        </Button>
      </Space>

      <Row gutter={48}>
        <Col span={12}>
          <Card
            size='small'
            title={labelAlign === 'right' ? 'Recommended: labels on the right' : 'Labels on the left'}
            style={{
              backgroundColor: labelAlign === 'right' ? '#f6ffed' : '#fffbe6',
              borderColor: labelAlign === 'right' ? '#b7eb8f' : '#ffe58f',
            }}
          >
            <div style={{ padding: 16 }}>
              {formFields.map((field, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      width: 100,
                      textAlign: labelAlign,
                      paddingRight: 12,
                      flexShrink: 0,
                    }}
                  >
                    <Text>{field.label}</Text>
                  </div>
                  <input
                    type='text'
                    placeholder={field.placeholder}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      border: '1px solid #d9d9d9',
                      borderRadius: 6,
                      fontSize: 14,
                    }}
                  />
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card size='small' title='Comparison notes'>
            <Paragraph>
              <Text type={labelAlign === 'right' ? 'success' : 'warning'}>
                {labelAlign === 'right'
                  ? 'With right-aligned labels, the distance between label and input is short and consistent, so they are easier to pair visually.'
                  : 'With left-aligned labels, longer and shorter labels sit at different distances from the input, so the visual association is weaker.'}
              </Text>
            </Paragraph>
            <Paragraph>
              <Text strong>When to use:</Text>
            </Paragraph>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li>Right-aligned: when label lengths vary a lot</li>
              <li>Left-aligned: when labels are similar in length, or users need to scan the labels quickly</li>
            </ul>
          </Card>
        </Col>
      </Row>
    </Card>
  );
}

// Example 4: statistics alignment
function StatisticsAlignmentDemo() {
  const [isAligned, setIsAligned] = useState(true);

  const stats = [
    { title: 'Total sales', value: 112893 },
    { title: 'Orders', value: 8846 },
    { title: 'Customers', value: 1234 },
    { title: 'Conversion rate', value: 3.28, suffix: '%' },
  ];

  return (
    <Card title='Statistics alignment' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        In a data dashboard, how the statistic cards are aligned affects the overall look and how efficiently information is conveyed.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={isAligned ? 'primary' : 'default'}
          onClick={() => setIsAligned(true)}
          icon={<CheckCircleOutlined />}
        >
          Aligned layout (correct)
        </Button>
        <Button
          type={!isAligned ? 'primary' : 'default'}
          onClick={() => setIsAligned(false)}
          icon={<CloseCircleOutlined />}
        >
          Misaligned layout (wrong)
        </Button>
      </Space>

      <Row gutter={isAligned ? [16, 16] : [8, 24]}>
        {stats.map((stat, index) => (
          <Col
            key={index}
            span={6}
            style={{
              marginTop: !isAligned ? (index % 2 === 0 ? 0 : 20) : 0,
              marginLeft: !isAligned ? (index === 2 ? 16 : 0) : 0,
            }}
          >
            <Card
              size='small'
              style={{
                textAlign: 'center',
                height: isAligned ? 120 : 'auto',
              }}
            >
              <Statistic
                title={stat.title}
                value={stat.value}
                suffix={stat.suffix}
                styles={{
                  content: { fontSize: isAligned ? 28 : 20 + index * 4 },
                }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <div style={{ marginTop: 16 }}>
        <Text type='secondary'>
          {isAligned
            ? 'Aligned statistic cards look tidy, so users can easily compare different metrics.'
            : 'A misaligned layout looks messy and reduces how efficiently information is conveyed.'}
        </Text>
      </div>
    </Card>
  );
}

// Main component
export default function AlignmentPrinciple() {
  const items = [
    {
      key: '1',
      label: 'Number alignment',
      children: <NumberAlignmentDemo />,
    },
    {
      key: '2',
      label: 'Text alignment',
      children: <TextAlignmentDemo />,
    },
    {
      key: '3',
      label: 'Form labels',
      children: <FormLabelAlignmentDemo />,
    },
    {
      key: '4',
      label: 'Statistics',
      children: <StatisticsAlignmentDemo />,
    },
  ];

  return (
    <div>
      <Title level={2}>Alignment Principle</Title>
      <Divider />

      <Card style={{ marginBottom: 24, backgroundColor: '#fff7e6' }}>
        <Title level={4}>
          <AimOutlined style={{ marginRight: 8 }} />
          Principle overview
        </Title>
        <Paragraph>
          <Text strong>The alignment principle</Text>
          means elements in an interface should line up along an invisible line.
          Good alignment creates visual order and makes an interface look tidier and more professional.
        </Paragraph>
        <Paragraph>
          <Text strong>Design applications:</Text>
        </Paragraph>
        <ul>
          <li>
            <Text>Numbers should be right-aligned so decimal points line up naturally</Text>
          </li>
          <li>
            <Text>Long-form text should be left-aligned to match reading habits</Text>
          </li>
          <li>
            <Text>Arrange elements to match how users perceive them, so information flows more smoothly</Text>
          </li>
          <li>
            <Text>Keep alignment consistent to create visual order</Text>
          </li>
        </ul>
      </Card>

      <Tabs items={items} type='card' />
    </div>
  );
}
