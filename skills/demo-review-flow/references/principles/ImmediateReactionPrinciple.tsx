import { useState, useMemo } from 'react';
import {
  Card,
  Typography,
  Tabs,
  Divider,
  Space,
  Button,
  Input,
  AutoComplete,
  Progress,
  Avatar,
  List,
  Spin,
} from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  ThunderboltOutlined,
  UserOutlined,
  SearchOutlined,
  LoadingOutlined,
  EyeOutlined,
  HeartOutlined,
  MessageOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const ALL_SEARCH_OPTIONS = [
  'Project management tools',
  'Software development workflow',
  'Database design',
  'User interface design',
  'User experience',
  'Network security',
  'Interaction design',
  'Visual design',
  'Cloud service architecture',
  'Prototype design',
  'Design systems',
  'Intro to machine learning',
  'Design thinking',
  'Responsive design',
  'Blockchain technology',
];

// Example 1: Instant search suggestions
function InstantSearchDemo() {
  const [showInstant, setShowInstant] = useState(true);
  const [searchValue, setSearchValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);

  // Instant search results (useMemo avoids recomputation)
  const instantResults = useMemo(() => {
    if (showInstant && searchValue) {
      const filtered = ALL_SEARCH_OPTIONS.filter((opt) =>
        opt.toLowerCase().includes(searchValue.toLowerCase()),
      );
      // If nothing matches, generate suggestions that include the user's input
      if (filtered.length === 0) {
        return [
          `${searchValue} related courses`,
          `${searchValue} beginner tutorial`,
          `${searchValue} advanced tips`,
        ];
      }
      return filtered;
    }
    return [];
  }, [searchValue, showInstant]);

  // Non-instant search (simulated delay)
  const handleSearch = () => {
    if (!showInstant) {
      setLoading(true);
      setTimeout(() => {
        const filtered = ALL_SEARCH_OPTIONS.filter((opt) =>
          opt.toLowerCase().includes(searchValue.toLowerCase()),
        );
        setResults(filtered);
        setLoading(false);
      }, 1500);
    }
  };

  return (
    <Card title='Instant search suggestions' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Suggestions appear as you type, so users see the system respond immediately.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showInstant ? 'primary' : 'default'}
          onClick={() => {
            setShowInstant(true);
            setResults([]);
            setSearchValue('');
          }}
          icon={<CheckCircleOutlined />}
        >
          Instant search (correct)
        </Button>
        <Button
          type={!showInstant ? 'primary' : 'default'}
          onClick={() => {
            setShowInstant(false);
            setResults([]);
            setSearchValue('');
          }}
          icon={<CloseCircleOutlined />}
        >
          Delayed search
        </Button>
      </Space>

      <Card
        size='small'
        style={{
          backgroundColor: showInstant ? '#f6ffed' : '#fff2f0',
          borderColor: showInstant ? '#b7eb8f' : '#ffccc7',
        }}
      >
        <div style={{ maxWidth: 400 }}>
          {showInstant ? (
            <AutoComplete
              style={{ width: '100%' }}
              options={instantResults.map((r) => ({ value: r }))}
              value={searchValue}
              onChange={setSearchValue}
              placeholder='Type a keyword to search...'
            >
              <Input prefix={<SearchOutlined />} allowClear />
            </AutoComplete>
          ) : (
            <Space.Compact style={{ width: '100%' }}>
              <Input
                prefix={<SearchOutlined />}
                placeholder='Type a keyword to search...'
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onPressEnter={handleSearch}
              />
              <Button type='primary' onClick={handleSearch} loading={loading}>
                Search
              </Button>
            </Space.Compact>
          )}

          {!showInstant && results.length > 0 && (
            <div style={{ marginTop: 12 }}>
              {results.map((r) => (
                <div
                  key={r}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: '#fff',
                    borderRadius: 4,
                    marginBottom: 4,
                  }}
                >
                  {r}
                </div>
              ))}
            </div>
          )}

          <div style={{ marginTop: 12 }}>
            <Text type='secondary' style={{ fontSize: 12 }}>
              {showInstant
                ? 'Instant suggestions: matching results appear as you type'
                : 'Results only appear after clicking Search, so users have to wait'}
            </Text>
          </div>
        </div>
      </Card>
    </Card>
  );
}

// Example 2: Instant password strength feedback
function PasswordStrengthDemo() {
  const [showInstant, setShowInstant] = useState(true);
  const [password, setPassword] = useState('');
  const [showStrength, setShowStrength] = useState(false);

  const getStrength = (pwd: string) => {
    let strength = 0;
    if (pwd.length >= 6) strength += 25;
    if (pwd.length >= 8) strength += 25;
    if (/[A-Z]/.test(pwd)) strength += 25;
    if (/[0-9]/.test(pwd)) strength += 25;
    return strength;
  };

  const strength = getStrength(password);

  const getStrengthStatus = () => {
    if (strength <= 25) return { color: '#ff4d4f', text: 'Weak' };
    if (strength <= 50) return { color: '#faad14', text: 'Fair' };
    if (strength <= 75) return { color: '#52c41a', text: 'Strong' };
    return { color: '#52c41a', text: 'Very strong' };
  };

  const status = getStrengthStatus();

  const handleCheckStrength = () => {
    setShowStrength(true);
  };

  return (
    <Card title='Instant password strength feedback' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Strength is shown as you type a password, so users know whether it is secure enough.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showInstant ? 'primary' : 'default'}
          onClick={() => {
            setShowInstant(true);
            setPassword('');
            setShowStrength(false);
          }}
          icon={<CheckCircleOutlined />}
        >
          Instant feedback (correct)
        </Button>
        <Button
          type={!showInstant ? 'primary' : 'default'}
          onClick={() => {
            setShowInstant(false);
            setPassword('');
            setShowStrength(false);
          }}
          icon={<CloseCircleOutlined />}
        >
          Delayed feedback
        </Button>
      </Space>

      <Card
        size='small'
        style={{
          backgroundColor: showInstant ? '#f6ffed' : '#fff2f0',
          borderColor: showInstant ? '#b7eb8f' : '#ffccc7',
        }}
      >
        <div style={{ maxWidth: 400 }}>
          <Text style={{ display: 'block', marginBottom: 8 }}>Password</Text>
          <Input.Password
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (!showInstant) setShowStrength(false);
            }}
            placeholder='Enter a password'
          />

          {showInstant ? (
            password && (
              <div style={{ marginTop: 12 }}>
                <Progress
                  percent={strength}
                  strokeColor={status.color}
                  showInfo={false}
                  size='small'
                />
                <Text style={{ color: status.color, fontSize: 12 }}>
                  Password strength: {status.text}
                </Text>
              </div>
            )
          ) : (
            <div style={{ marginTop: 12 }}>
              {!showStrength ? (
                <Button
                  size='small'
                  onClick={handleCheckStrength}
                  disabled={!password}
                >
                  Check password strength
                </Button>
              ) : (
                <div>
                  <Progress
                    percent={strength}
                    strokeColor={status.color}
                    showInfo={false}
                    size='small'
                  />
                  <Text style={{ color: status.color, fontSize: 12 }}>
                    Password strength: {status.text}
                  </Text>
                </div>
              )}
            </div>
          )}

          <div style={{ marginTop: 12 }}>
            <Text type='secondary' style={{ fontSize: 12 }}>
              {showInstant
                ? 'Instant strength: the indicator updates on every keystroke'
                : 'Users must click the button to see the password strength'}
            </Text>
          </div>
        </div>
      </Card>
    </Card>
  );
}

// Example 3: Instantly load more content
function InfiniteScrollDemo() {
  const [showInstant, setShowInstant] = useState(true);
  const [items, setItems] = useState([
    {
      id: 1,
      name: 'Alex Morgan',
      content: 'Beautiful weather today, perfect for a walk!',
      likes: 42,
      views: 128,
    },
    {
      id: 2,
      name: 'Jamie Lee',
      content: 'Sharing a great design resources site...',
      likes: 88,
      views: 256,
    },
    {
      id: 3,
      name: 'Taylor Chen',
      content: 'Been learning UI/UX design lately, learning a lot',
      likes: 35,
      views: 98,
    },
  ]);
  const [loading, setLoading] = useState(false);

  const loadMore = () => {
    setLoading(true);
    setTimeout(
      () => {
        const newItems = [
          {
            id: items.length + 1,
            name: 'David Chen',
            content: 'A new day, a fresh start!',
            likes: 22,
            views: 67,
          },
          {
            id: items.length + 2,
            name: 'Lena Lin',
            content: 'Recommending a good book to everyone...',
            likes: 56,
            views: 189,
          },
        ];
        setItems([...items, ...newItems]);
        setLoading(false);
      },
      showInstant ? 300 : 2000,
    );
  };

  return (
    <Card title='Instantly load more' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Loading more content gives instant visual feedback, so users know the system is responding.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showInstant ? 'primary' : 'default'}
          onClick={() => {
            setShowInstant(true);
            setItems([
              {
                id: 1,
                name: 'Alex Morgan',
                content: 'Beautiful weather today, perfect for a walk!',
                likes: 42,
                views: 128,
              },
              {
                id: 2,
                name: 'Jamie Lee',
                content: 'Sharing a great design resources site...',
                likes: 88,
                views: 256,
              },
              {
                id: 3,
                name: 'Taylor Chen',
                content: 'Been learning UI/UX design lately, learning a lot',
                likes: 35,
                views: 98,
              },
            ]);
          }}
          icon={<CheckCircleOutlined />}
        >
          Fast loading (correct)
        </Button>
        <Button
          type={!showInstant ? 'primary' : 'default'}
          onClick={() => {
            setShowInstant(false);
            setItems([
              {
                id: 1,
                name: 'Alex Morgan',
                content: 'Beautiful weather today, perfect for a walk!',
                likes: 42,
                views: 128,
              },
              {
                id: 2,
                name: 'Jamie Lee',
                content: 'Sharing a great design resources site...',
                likes: 88,
                views: 256,
              },
              {
                id: 3,
                name: 'Taylor Chen',
                content: 'Been learning UI/UX design lately, learning a lot',
                likes: 35,
                views: 98,
              },
            ]);
          }}
          icon={<CloseCircleOutlined />}
        >
          Slow loading
        </Button>
      </Space>

      <Card
        size='small'
        style={{
          backgroundColor: showInstant ? '#f6ffed' : '#fff2f0',
          borderColor: showInstant ? '#b7eb8f' : '#ffccc7',
          maxHeight: 400,
          overflow: 'auto',
        }}
      >
        <List
          itemLayout='horizontal'
          dataSource={items}
          renderItem={(item) => (
            <List.Item>
              <List.Item.Meta
                avatar={<Avatar icon={<UserOutlined />} />}
                title={item.name}
                description={
                  <div>
                    <div>{item.content}</div>
                    <Space style={{ marginTop: 8 }}>
                      <Text type='secondary' style={{ fontSize: 12 }}>
                        <EyeOutlined /> {item.views}
                      </Text>
                      <Text type='secondary' style={{ fontSize: 12 }}>
                        <HeartOutlined /> {item.likes}
                      </Text>
                      <Text type='secondary' style={{ fontSize: 12 }}>
                        <MessageOutlined /> Reply
                      </Text>
                    </Space>
                  </div>
                }
              />
            </List.Item>
          )}
        />

        <div style={{ textAlign: 'center', padding: '12px 0' }}>
          {loading ? (
            <Spin indicator={<LoadingOutlined spin />} />
          ) : (
            <Button type='link' onClick={loadMore}>
              Load more
            </Button>
          )}
        </div>

        <div style={{ textAlign: 'center' }}>
          <Text type='secondary' style={{ fontSize: 12 }}>
            {showInstant
              ? 'Fast loading: done within 300ms, users barely notice'
              : 'Slow loading: a 2-second wait, users will notice the delay'}
          </Text>
        </div>
      </Card>
    </Card>
  );
}

// Example 4: Button click feedback
function ButtonFeedbackDemo() {
  const [showInstant, setShowInstant] = useState(true);
  const [clicked, setClicked] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(
      () => {
        setSubmitted(true);
        setTimeout(() => {
          setClicked(false);
          setSubmitted(false);
        }, 2000);
      },
      showInstant ? 500 : 2000,
    );
  };

  return (
    <Card title='Button click feedback' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        The button shows visual feedback right after a click, so users know the action was received.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showInstant ? 'primary' : 'default'}
          onClick={() => {
            setShowInstant(true);
            setClicked(false);
            setSubmitted(false);
          }}
          icon={<CheckCircleOutlined />}
        >
          Instant feedback (correct)
        </Button>
        <Button
          type={!showInstant ? 'primary' : 'default'}
          onClick={() => {
            setShowInstant(false);
            setClicked(false);
            setSubmitted(false);
          }}
          icon={<CloseCircleOutlined />}
        >
          Delayed feedback
        </Button>
      </Space>

      <Card
        size='small'
        style={{
          backgroundColor: showInstant ? '#f6ffed' : '#fff2f0',
          borderColor: showInstant ? '#b7eb8f' : '#ffccc7',
        }}
      >
        <div style={{ textAlign: 'center', padding: 20 }}>
          {showInstant ? (
            <Button
              type='primary'
              size='large'
              loading={clicked && !submitted}
              onClick={handleClick}
              disabled={clicked}
              icon={submitted ? <CheckCircleOutlined /> : undefined}
            >
              {submitted ? 'Submitted!' : clicked ? 'Submitting...' : 'Submit form'}
            </Button>
          ) : (
            <Button
              type='primary'
              size='large'
              onClick={handleClick}
              disabled={clicked}
            >
              {submitted ? 'Submitted!' : 'Submit form'}
            </Button>
          )}

          <div style={{ marginTop: 16 }}>
            <Text type='secondary' style={{ fontSize: 12 }}>
              {showInstant
                ? 'Instant feedback: a loading state appears right after the click, then success when done'
                : 'Delayed feedback: nothing happens after the click until it finishes, so users are unsure it registered'}
            </Text>
          </div>
        </div>
      </Card>
    </Card>
  );
}

// Main component
export default function ImmediateReactionPrinciple() {
  const items = [
    {
      key: '1',
      label: 'Instant search',
      children: <InstantSearchDemo />,
    },
    {
      key: '2',
      label: 'Password strength',
      children: <PasswordStrengthDemo />,
    },
    {
      key: '3',
      label: 'Load more',
      children: <InfiniteScrollDemo />,
    },
    {
      key: '4',
      label: 'Button feedback',
      children: <ButtonFeedbackDemo />,
    },
  ];

  return (
    <div>
      <Title level={2}>Immediate Reaction Principle</Title>
      <Divider />

      <Card style={{ marginBottom: 24, backgroundColor: '#fff7e6' }}>
        <Title level={4}>
          <ThunderboltOutlined style={{ marginRight: 8 }} />
          About the principle
        </Title>
        <Paragraph>
          <Text strong>The Immediate Reaction Principle</Text>
          holds that although we cannot carry Newton's laws over to the user interface, we can apply the same idea to user interaction.
          The system should give immediate visual feedback for every user action.
        </Paragraph>
        <Paragraph>
          <Text strong>Design applications:</Text>
        </Paragraph>
        <ul>
          <li>
            <Text>Show search suggestions or autocomplete as the user types</Text>
          </li>
          <li>
            <Text>Validate form input as it is entered and show feedback</Text>
          </li>
          <li>
            <Text>Show a loading state immediately after a button click</Text>
          </li>
          <li>
            <Text>Show a success/failure message as soon as the action completes</Text>
          </li>
        </ul>
      </Card>

      <Tabs items={items} type='card' />
    </div>
  );
}
