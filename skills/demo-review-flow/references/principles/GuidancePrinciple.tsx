import { useState } from 'react';
import {
  Card,
  Typography,
  Tabs,
  Divider,
  Space,
  Button,
  Tooltip,
  Tour,
  Empty,
  Input,
  message,
  Steps,
  Alert,
} from 'antd';
import type { TourProps } from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  CompassOutlined,
  LikeOutlined,
  DislikeOutlined,
  PlusOutlined,
  FileTextOutlined,
  SendOutlined,
} from '@ant-design/icons';
import { useRef } from 'react';

const { Title, Text, Paragraph } = Typography;

// Example 1: Rating guidance
function FeedbackGuidanceDemo() {
  const [showGuidance, setShowGuidance] = useState(true);
  const [liked, setLiked] = useState<boolean | null>(null);

  return (
    <Card title='Rating guidance' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Visual cues guide users through rating, so they know what they can do.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showGuidance ? 'primary' : 'default'}
          onClick={() => setShowGuidance(true)}
          icon={<CheckCircleOutlined />}
        >
          With guidance (correct)
        </Button>
        <Button
          type={!showGuidance ? 'primary' : 'default'}
          onClick={() => setShowGuidance(false)}
          icon={<CloseCircleOutlined />}
        >
          No guidance
        </Button>
      </Space>

      <Card
        size='small'
        style={{
          backgroundColor: showGuidance ? '#f6ffed' : '#fff2f0',
          borderColor: showGuidance ? '#b7eb8f' : '#ffccc7',
        }}
      >
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          {showGuidance ? (
            <Text style={{ fontSize: 16 }}>What did you think of this article?</Text>
          ) : (
            <Text style={{ fontSize: 14, color: '#999' }}>Rating</Text>
          )}
          <div
            style={{
              marginTop: 16,
              display: 'flex',
              justifyContent: 'center',
              gap: showGuidance ? 24 : 8,
            }}
          >
            {showGuidance ? (
              <>
                <Tooltip title='Like this article'>
                  <Button
                    type={liked === true ? 'primary' : 'default'}
                    icon={<LikeOutlined />}
                    size='large'
                    onClick={() => setLiked(true)}
                  />
                </Tooltip>
                <Tooltip title='Dislike this article'>
                  <Button
                    type={liked === false ? 'primary' : 'default'}
                    danger={liked === false}
                    icon={<DislikeOutlined />}
                    size='large'
                    onClick={() => setLiked(false)}
                  />
                </Tooltip>
              </>
            ) : (
              <>
                <Button
                  type={liked === true ? 'primary' : 'default'}
                  icon={<LikeOutlined />}
                  size='small'
                  onClick={() => setLiked(true)}
                />
                <Button
                  type={liked === false ? 'primary' : 'default'}
                  danger={liked === false}
                  icon={<DislikeOutlined />}
                  size='small'
                  onClick={() => setLiked(false)}
                />
              </>
            )}
          </div>
          <div style={{ marginTop: 16, minHeight: 20 }}>
            {showGuidance ? (
              <Text type='secondary' style={{ fontSize: 12 }}>
                {liked === null
                  ? 'Click a button above to rate'
                  : liked
                    ? 'Thanks for the like!'
                    : 'Thanks for your feedback, we will keep improving'}
              </Text>
            ) : (
              liked !== null && (
                <Text type='secondary' style={{ fontSize: 12 }}>
                  Rated
                </Text>
              )
            )}
          </div>
        </div>
      </Card>
    </Card>
  );
}

// Example 2: Feature tour
function FeatureTourDemo() {
  const [showTour, setShowTour] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  const ref1 = useRef<HTMLButtonElement>(null);
  const ref2 = useRef<HTMLDivElement>(null);
  const ref3 = useRef<HTMLDivElement>(null);

  const steps: TourProps['steps'] = [
    {
      title: 'Add page',
      description: 'Click the plus sign to add a page right away and start editing',
      target: () => ref1.current!,
    },
    {
      title: 'Page list',
      description: 'All created pages are shown here',
      target: () => ref2.current!,
    },
    {
      title: 'Editing area',
      description: 'Edit the page content here',
      target: () => ref3.current!,
    },
  ];

  return (
    <Card title='Feature tour' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text> For new features or complex interfaces, use a Tour
        to guide users through how to operate them.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showTour ? 'primary' : 'default'}
          onClick={() => {
            setShowTour(true);
            setTourOpen(true);
          }}
          icon={<CheckCircleOutlined />}
        >
          With feature tour (correct)
        </Button>
        <Button
          type={!showTour ? 'primary' : 'default'}
          onClick={() => setShowTour(false)}
          icon={<CloseCircleOutlined />}
        >
          No feature tour
        </Button>
      </Space>

      <Card
        size='small'
        style={{
          backgroundColor: showTour ? '#f6ffed' : '#fff2f0',
          borderColor: showTour ? '#b7eb8f' : '#ffccc7',
        }}
      >
        {showTour && (
          <Alert
            type='info'
            title={
              <Text type={'secondary'}>
                Tip: click the + button on the left to add a page, and edit its content in the area on the right
              </Text>
            }
            style={{ color: '#0050b3', marginBottom: 16 }}
            closable
          />
        )}
        <div style={{ display: 'flex', height: 200 }}>
          {/* Left page list */}
          <div
            ref={ref2}
            style={{
              width: 120,
              borderRight: '1px solid #e8e8e8',
              padding: 8,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 8,
              }}
            >
              <FileTextOutlined />
              <Button
                ref={ref1}
                type='text'
                size='small'
                icon={<PlusOutlined />}
              />
            </div>
            <div
              style={{
                padding: '4px 8px',
                backgroundColor: '#e6f4ff',
                borderRadius: 4,
                marginBottom: 4,
                fontSize: 12,
              }}
            >
              Home
            </div>
            <div
              style={{
                padding: '4px 8px',
                borderRadius: 4,
                marginBottom: 4,
                fontSize: 12,
              }}
            >
              About
            </div>
          </div>
          {/* Right editing area */}
          <div ref={ref3} style={{ flex: 1, padding: 16 }}>
            <div
              style={{
                height: '100%',
                border: '1px dashed #d9d9d9',
                borderRadius: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text type='secondary'>Editing area</Text>
            </div>
          </div>
        </div>
      </Card>

      <Tour open={tourOpen} onClose={() => setTourOpen(false)} steps={steps} />

      {showTour && !tourOpen && (
        <div style={{ marginTop: 12, textAlign: 'center' }}>
          <Button type='link' onClick={() => setTourOpen(true)}>
            View the tour again
          </Button>
        </div>
      )}
    </Card>
  );
}

// Example 3: Empty state guidance
function EmptyStateGuidanceDemo() {
  const [showGuidance, setShowGuidance] = useState(true);
  const [hasActivity, setHasActivity] = useState(false);

  return (
    <Card title='Empty state guidance' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        When a page has no content, provide clear guidance that tells users what to do next.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showGuidance ? 'primary' : 'default'}
          onClick={() => {
            setShowGuidance(true);
            setHasActivity(false);
          }}
          icon={<CheckCircleOutlined />}
        >
          With guidance (correct)
        </Button>
        <Button
          type={!showGuidance ? 'primary' : 'default'}
          onClick={() => {
            setShowGuidance(false);
            setHasActivity(false);
          }}
          icon={<CloseCircleOutlined />}
        >
          No guidance
        </Button>
      </Space>

      <Card
        size='small'
        style={{
          backgroundColor: showGuidance ? '#f6ffed' : '#fafafa',
          borderColor: showGuidance ? '#b7eb8f' : '#d9d9d9',
        }}
      >
        {hasActivity ? (
          <div style={{ padding: 20, textAlign: 'center' }}>
            <Card size='small' style={{ maxWidth: 300, margin: '0 auto' }}>
              <Text strong>New Year Sale</Text>
              <br />
              <Text type='secondary'>2025/01/01 - 2025/01/31</Text>
            </Card>
            <Button
              type='link'
              onClick={() => setHasActivity(false)}
              style={{ marginTop: 12 }}
            >
              Clear campaign
            </Button>
          </div>
        ) : showGuidance ? (
          <Empty
            image={
              <div
                style={{
                  width: 80,
                  height: 80,
                  margin: '0 auto',
                  backgroundColor: '#f5f5f5',
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FileTextOutlined style={{ fontSize: 32, color: '#faad14' }} />
              </div>
            }
            description={
              <span>
                No campaigns yet
                <br />
                <Text type='secondary' style={{ fontSize: 12 }}>
                  Create your first campaign to attract more users
                </Text>
              </span>
            }
          >
            <Button
              type='primary'
              icon={<PlusOutlined />}
              onClick={() => setHasActivity(true)}
            >
              Create campaign
            </Button>
          </Empty>
        ) : (
          <div style={{ padding: 40, textAlign: 'center' }}>
            <Text type='secondary'>No campaigns yet</Text>
            <div style={{ marginTop: 16 }}>
              <Button
                type='text'
                size='small'
                onClick={() => setHasActivity(true)}
                style={{ color: '#999' }}
              >
                Add
              </Button>
            </div>
          </div>
        )}
      </Card>
    </Card>
  );
}

// Example 4: Input hint guidance
function InputHintDemo() {
  const [showGuidance, setShowGuidance] = useState(true);
  const [inputValue, setInputValue] = useState('');
  const [step, setStep] = useState(0);

  const handleSubmit = () => {
    if (inputValue.trim()) {
      void message.success('Sent successfully!');
      setInputValue('');
      setStep((s) => Math.min(s + 1, 2));
    }
  };

  return (
    <Card title='Input hint guidance' style={{ marginBottom: 24 }}>
      <Paragraph>
        <Text strong>Description:</Text>{' '}
        Provide live hints in the input box to guide users to enter the right content.
      </Paragraph>

      <Space style={{ marginBottom: 16 }}>
        <Button
          type={showGuidance ? 'primary' : 'default'}
          onClick={() => setShowGuidance(true)}
          icon={<CheckCircleOutlined />}
        >
          With input hints (correct)
        </Button>
        <Button
          type={!showGuidance ? 'primary' : 'default'}
          onClick={() => setShowGuidance(false)}
          icon={<CloseCircleOutlined />}
        >
          No input hints
        </Button>
      </Space>

      <Card
        size='small'
        style={{
          backgroundColor: showGuidance ? '#f6ffed' : '#fff2f0',
          borderColor: showGuidance ? '#b7eb8f' : '#ffccc7',
        }}
      >
        {showGuidance ? (
          <Steps
            current={step}
            size='small'
            style={{ marginBottom: 16 }}
            items={[
              { title: 'Enter question' },
              { title: 'Await reply' },
              { title: 'Done' },
            ]}
          />
        ) : (
          <div style={{ marginBottom: 12 }}>
            <Text>Enter question</Text>
          </div>
        )}

        <div style={{ position: 'relative' }}>
          <Input.TextArea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={
              showGuidance
                ? 'Describe the problem you ran into and we will reply as soon as possible...'
                : 'Enter question'
            }
            rows={3}
            style={{
              resize: 'none',
              paddingRight: 50,
            }}
          />
          <Button
            type={showGuidance ? 'primary' : 'text'}
            icon={<SendOutlined />}
            style={{
              position: 'absolute',
              right: 8,
              bottom: 8,
            }}
            onClick={handleSubmit}
            disabled={!inputValue.trim()}
          />
        </div>

        <div style={{ marginTop: 8, minHeight: 20 }}>
          {showGuidance ? (
            <Text type='secondary' style={{ fontSize: 12 }}>
              {inputValue.length === 0
                ? 'Tip: describing the problem in detail helps us resolve it faster'
                : inputValue.length < 10
                  ? 'Suggestion: add a few more details'
                  : 'Great! Click the send button to submit your question'}
            </Text>
          ) : (
            inputValue.trim() &&
            step > 0 && (
              <Text type='secondary' style={{ fontSize: 12 }}>
                Sent
              </Text>
            )
          )}
        </div>
      </Card>
    </Card>
  );
}

// Main component
export default function GuidancePrinciple() {
  const items = [
    {
      key: '1',
      label: 'Rating',
      children: <FeedbackGuidanceDemo />,
    },
    {
      key: '2',
      label: 'Feature tour',
      children: <FeatureTourDemo />,
    },
    {
      key: '3',
      label: 'Empty state',
      children: <EmptyStateGuidanceDemo />,
    },
    {
      key: '4',
      label: 'Input hint',
      children: <InputHintDemo />,
    },
  ];

  return (
    <div>
      <Title level={2}>Guidance Principle</Title>
      <Divider />

      <Card style={{ marginBottom: 24, backgroundColor: '#fff7e6' }}>
        <Title level={4}>
          <CompassOutlined style={{ marginRight: 8 }} />
          About the principle
        </Title>
        <Paragraph>
          <Text strong>The Guidance Principle</Text>
          refers to the hints and cues that guide users through an interaction: instant or visual prompts that suggest what will happen in the interface.
        </Paragraph>
        <Paragraph>
          <Text strong>Design applications:</Text>
        </Paragraph>
        <ul>
          <li>
            <Text>Provide a Tooltip that explains what a feature is for</Text>
          </li>
          <li>
            <Text>Use a feature tour (Tour) to guide new users</Text>
          </li>
          <li>
            <Text>Provide clear next-step guidance in empty states</Text>
          </li>
          <li>
            <Text>Provide instant hints and feedback while typing</Text>
          </li>
        </ul>
      </Card>

      <Tabs items={items} type='card' />
    </div>
  );
}
