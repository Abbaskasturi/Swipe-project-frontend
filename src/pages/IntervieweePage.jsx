import React from 'react';
import ChatWindow from '../components/interviewee/ChatWindow';
import { Card } from 'antd';

const IntervieweePage = () => {
  return (
    <Card title="Candidate Interview" style={{ maxWidth: 800, margin: 'auto' }}>
      <ChatWindow />
    </Card>
  );
};

export default IntervieweePage;