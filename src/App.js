import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Tabs, Layout, Modal } from 'antd';
import { UserOutlined, DashboardOutlined } from '@ant-design/icons';
import IntervieweePage from './pages/IntervieweePage';
import InterviewerPage from './pages/InterviewerPage';
import './index.css';

const { Content, Header } = Layout;

function App() {
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const interviewStatus = useSelector((state) => state.interview.status);

  useEffect(() => {
    if (interviewStatus === 'active' || interviewStatus === 'collecting-info') {
      setShowWelcomeModal(true);
    }
  }, [interviewStatus]);

  const items = [
    {
      key: '1',
      label: (<span><UserOutlined /> Interviewee</span>),
      children: <IntervieweePage />,
    },
    {
      key: '2',
      label: (<span><DashboardOutlined /> Interviewer</span>),
      children: <InterviewerPage />,
    },
  ];

  return (
    <>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ backgroundColor: '#fff', borderBottom: '1px solid #f0f0f0', padding: '0 24px' }}>
          <h1 style={{ color: '#333', margin: 0 }}>AI-Powered Interview Assistant</h1>
        </Header>
        <Content style={{ padding: '24px' }}>
          <Tabs defaultActiveKey="1" items={items} centered type="card" />
        </Content>
      </Layout>
      <Modal
        title="Welcome Back!"
        open={showWelcomeModal}
        onOk={() => setShowWelcomeModal(false)}
        onCancel={() => setShowWelcomeModal(false)}
        footer={[<button key="ok" className="ant-btn ant-btn-primary" onClick={() => setShowWelcomeModal(false)}>Continue</button>]}
      >
        <p>It looks like you were in the middle of an interview. Let's pick up where you left off.</p>
      </Modal>
    </>
  );
}

export default App;