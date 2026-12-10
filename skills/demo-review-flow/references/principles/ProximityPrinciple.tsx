import { useState } from 'react';
import {
  Card,
  Table,
  Form,
  Input,
  Checkbox,
  Button,
  Slider,
  Space,
  Typography,
  Tabs,
  Tag,
  Divider,
  Row,
  Col,
} from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  AimOutlined,
} from '@ant-design/icons';
import type { TableProps } from 'antd';

const { Title, Text, Paragraph } = Typography;

interface DataType {
  key: string;
  name: string;
  status: 'active' | 'inactive';
  category: string;
}

const tableData: DataType[] = [
  { key: '1', name: 'Item 1', status: 'active', category: 'Category A' },
  { key: '2', name: 'Item 2', status: 'inactive', category: 'Category A' },
  { key: '3', name: 'Item 3', status: 'active', category: 'Category B' },
  { key: '4', name: 'Item 4', status: 'active', category: 'Category B' },
  { key: '5', name: 'Item 5', status: 'inactive', category: 'Category C' },
];

const columns: TableProps<DataType>['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    render: (status: string) => (
      <Tag color={status === 'active' ? 'green' : 'red'}>
        {status === 'active' ? 'Enabled' : 'Disabled'}
      </Tag>
    ),
  },
  { title: 'Category', dataIndex: 'category', key: 'category' },
];

// Example 1: table spacing
function TableSpacingDemo() {
  const [size, setSize] = useState<'small' | 'middle' | 'large'>('middle');

  return (
    <Card title='Table spacing demo' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Adjust the table spacing and see how different spacing affects readability.
        Tighter spacing suits large amounts of data; looser spacing improves readability.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Text>Choose spacing:</Text>
        <Button
          type={size === 'small' ? 'primary' : 'default'}
          onClick={() => setSize('small')}
        >
          Small
        </Button>
        <Button
          type={size === 'middle' ? 'primary' : 'default'}
          onClick={() => setSize('middle')}
        >
          Medium
        </Button>
        <Button
          type={size === 'large' ? 'primary' : 'default'}
          onClick={() => setSize('large')}
        >
          Large
        </Button>
      </Space>

      <Table
        columns={columns}
        dataSource={tableData}
        size={size}
        pagination={false}
      />
    </Card>
  );
}

// Ungrouped form
const UngroupedForm = () => (
  <Form layout='vertical'>
    <Form.Item label='Username'>
      <Input placeholder='Enter your username' />
    </Form.Item>
    <Form.Item label='Password'>
      <Input.Password placeholder='Enter your password' />
    </Form.Item>
    <Form.Item label='Full name'>
      <Input placeholder='Enter your full name' />
    </Form.Item>
    <Form.Item label='Email'>
      <Input placeholder='Enter your email' />
    </Form.Item>
    <Form.Item label='Phone'>
      <Input placeholder='Enter your phone number' />
    </Form.Item>
    <Form.Item label='Address'>
      <Input placeholder='Enter your address' />
    </Form.Item>
    <Form.Item>
      <Checkbox>Remember me</Checkbox>
      <Checkbox style={{ marginLeft: 16 }}>Subscribe to newsletter</Checkbox>
      <Checkbox style={{ marginLeft: 16 }}>Agree to terms</Checkbox>
    </Form.Item>
  </Form>
);

// Grouped form
const GroupedForm = () => (
  <Form layout='vertical'>
    <Card
      size='small'
      title='Account'
      style={{ marginBottom: 16, backgroundColor: '#fafafa' }}
    >
      <Form.Item label='Username' style={{ marginBottom: 12 }}>
        <Input placeholder='Enter your username' />
      </Form.Item>
      <Form.Item label='Password' style={{ marginBottom: 0 }}>
        <Input.Password placeholder='Enter your password' />
      </Form.Item>
    </Card>

    <Card
      size='small'
      title='Personal info'
      style={{ marginBottom: 16, backgroundColor: '#fafafa' }}
    >
      <Form.Item label='Full name' style={{ marginBottom: 12 }}>
        <Input placeholder='Enter your full name' />
      </Form.Item>
      <Form.Item label='Email' style={{ marginBottom: 12 }}>
        <Input placeholder='Enter your email' />
      </Form.Item>
      <Form.Item label='Phone' style={{ marginBottom: 12 }}>
        <Input placeholder='Enter your phone number' />
      </Form.Item>
      <Form.Item label='Address' style={{ marginBottom: 0 }}>
        <Input placeholder='Enter your address' />
      </Form.Item>
    </Card>

    <Card size='small' title='Preferences' style={{ backgroundColor: '#fafafa' }}>
      <Space vertical>
        <Checkbox>Remember me</Checkbox>
        <Checkbox>Subscribe to newsletter</Checkbox>
        <Checkbox>Agree to terms</Checkbox>
      </Space>
    </Card>
  </Form>
);

// Example 2: form grouping
function FormGroupingDemo() {
  const [showGrouped, setShowGrouped] = useState(true);

  return (
    <Card title='Form grouping demo' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Group related form fields together to help users understand how information is related.
        Switch to compare grouped and ungrouped forms.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showGrouped ? 'primary' : 'default'}
          onClick={() => setShowGrouped(true)}
          icon={<CheckCircleOutlined />}
        >
          Grouped (correct)
        </Button>
        <Button
          type={!showGrouped ? 'primary' : 'default'}
          onClick={() => setShowGrouped(false)}
          icon={<CloseCircleOutlined />}
        >
          Ungrouped (wrong)
        </Button>
      </Space>

      <div style={{ maxWidth: 400 }}>
        {showGrouped ? <GroupedForm /> : <UngroupedForm />}
      </div>
    </Card>
  );
}

// Example 3: dynamic spacing
function DynamicSpacingDemo() {
  const [spacing, setSpacing] = useState(16);

  const items = [
    { title: 'Home', desc: 'Back to the site home page' },
    { title: 'Products', desc: 'Browse all products' },
    { title: 'About us', desc: 'Learn about the company' },
    { title: 'Contact us', desc: 'Get our contact details' },
  ];

  return (
    <Card title='Dynamic spacing' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Drag the slider to adjust the spacing and see how it affects visual grouping.
        When the spacing is too large, elements look independent; with moderate spacing they form a natural group.
      </Paragraph>

      <div style={{ marginBottom: 24 }}>
        <Text>Spacing: {spacing}px</Text>
        <Slider min={0} max={48} value={spacing} onChange={setSpacing} />
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: `${spacing}px`,
          padding: 16,
          border: '1px dashed #d9d9d9',
          borderRadius: 8,
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              padding: '12px 16px',
              backgroundColor: '#f0f5ff',
              borderRadius: 6,
              border: '1px solid #adc6ff',
            }}
          >
            <Text strong>{item.title}</Text>
            <br />
            <Text type='secondary' style={{ fontSize: 12 }}>
              {item.desc}
            </Text>
          </div>
        ))}
      </div>
    </Card>
  );
}

// Example 4: card grouping contrast
function CardGroupingDemo() {
  const [isGrouped, setIsGrouped] = useState(true);

  const products = [
    { name: 'Product A', price: '$100', category: 'Electronics' },
    { name: 'Product B', price: '$200', category: 'Electronics' },
    { name: 'Product C', price: '$150', category: 'Clothing' },
    { name: 'Product D', price: '$80', category: 'Clothing' },
    { name: 'Product E', price: '$300', category: 'Home' },
    { name: 'Product F', price: '$120', category: 'Home' },
  ];

  const groupedProducts = products.reduce(
    (acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = [];
      }
      acc[product.category].push(product);
      return acc;
    },
    {} as Record<string, typeof products>,
  );

  return (
    <Card title='Product categories' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        With visual grouping, users can find the product category they want more quickly.
        An ungrouped list has to be read item by item to be understood.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={isGrouped ? 'primary' : 'default'}
          onClick={() => setIsGrouped(true)}
          icon={<CheckCircleOutlined />}
        >
          Grouped by category (correct)
        </Button>
        <Button
          type={!isGrouped ? 'primary' : 'default'}
          onClick={() => setIsGrouped(false)}
          icon={<CloseCircleOutlined />}
        >
          Flat layout (wrong)
        </Button>
      </Space>

      {isGrouped ? (
        <div>
          {Object.entries(groupedProducts).map(([category, items]) => (
            <div key={category} style={{ marginBottom: 24 }}>
              <Title level={5} style={{ marginBottom: 12 }}>
                {category}
              </Title>
              <Row gutter={[16, 16]}>
                {items.map((item, index) => (
                  <Col key={index} span={12}>
                    <Card size='small' hoverable>
                      <Text strong>{item.name}</Text>
                      <br />
                      <Text type='success'>{item.price}</Text>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          ))}
        </div>
      ) : (
        <Row gutter={[16, 16]}>
          {products.map((item, index) => (
            <Col key={index} span={8}>
              <Card size='small' hoverable>
                <Text strong>{item.name}</Text>
                <br />
                <Text type='secondary' style={{ fontSize: 12 }}>
                  {item.category}
                </Text>
                <br />
                <Text type='success'>{item.price}</Text>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Card>
  );
}

// Main component
export default function ProximityPrinciple() {
  const items = [
    {
      key: '1',
      label: 'Table spacing',
      children: <TableSpacingDemo />,
    },
    {
      key: '2',
      label: 'Form grouping',
      children: <FormGroupingDemo />,
    },
    {
      key: '3',
      label: 'Dynamic spacing',
      children: <DynamicSpacingDemo />,
    },
    {
      key: '4',
      label: 'Product categories',
      children: <CardGroupingDemo />,
    },
  ];

  return (
    <div>
      <Title level={2}>Proximity Principle</Title>
      <Divider />

      <Card style={{ marginBottom: 24, backgroundColor: '#fff7e6' }}>
        <Title level={4}>
          <AimOutlined style={{ marginRight: 8 }} />
          Principle overview
        </Title>
        <Paragraph>
          <Text strong>The proximity principle</Text> is one of the key principles of Gestalt psychology.
          When elements are close together in space, people tend to see them as a group.
        </Paragraph>
        <Paragraph>
          <Text strong>Design applications:</Text>
        </Paragraph>
        <ul>
          <li>
            <Text>Use three spacing sizes: "small", "medium" and "large"</Text>
          </li>
          <li>
            <Text>Related information should sit together to form a visual group</Text>
          </li>
          <li>
            <Text>Unrelated information should be clearly separated</Text>
          </li>
          <li>
            <Text>Good grouping makes information fall into natural categories</Text>
          </li>
        </ul>
      </Card>

      <Tabs items={items} type='card' />
    </div>
  );
}
