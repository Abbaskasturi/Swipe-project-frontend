import React from 'react';
import { Row, Col, Card } from 'antd';
import CandidateTable from '../components/interviewer/CandidateTable';
import CandidateDetailView from '../components/interviewer/CandidateDetailView';
import { useSelector } from 'react-redux';

const InterviewerPage = () => {
  const selectedCandidateEmail = useSelector((state) => state.candidates.selectedCandidateEmail);

  return (
    <Card title="Interviewer Dashboard">
      {selectedCandidateEmail ? (
        <CandidateDetailView email={selectedCandidateEmail} />
      ) : (
        <Row gutter={[16, 16]}>
          <Col xs={24}>
            <CandidateTable />
          </Col>
        </Row>
      )}
    </Card>
  );
};

export default InterviewerPage;