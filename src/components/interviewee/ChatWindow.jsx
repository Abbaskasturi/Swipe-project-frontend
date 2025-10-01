import { Button, Card, Form, Input, List, Spin, Typography } from 'antd';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addCandidateResult } from '../../features/candidatesSlice';
import { generateQuestion, generateSummary, resetInterview, setCandidateDetails, startInterviewProcess } from '../../features/interviewSlice';
import QuestionDisplay from './QuestionDisplay';
import ResumeUpload from './ResumeUpload';

const { Title, Paragraph, Text } = Typography;

const questionLevels = ['easy', 'easy', 'medium', 'medium', 'hard', 'hard'];

const ChatWindow = () => {
  const dispatch = useDispatch();
  const { status, candidateDetails, questions, currentQuestionIndex, finalSummary, finalScore, answers } = useSelector((state) => state.interview);
  const [form] = Form.useForm();

  useEffect(() => {
    if (status === 'active' && questions.length === 0) {
      dispatch(generateQuestion(questionLevels[0]));
    }
  }, [status, questions.length, dispatch]);

  useEffect(() => {
    if (currentQuestionIndex > 0 && currentQuestionIndex < questionLevels.length) {
      dispatch(generateQuestion(questionLevels[currentQuestionIndex]));
    } else if (currentQuestionIndex === questionLevels.length) {
      const interviewData = {
        details: candidateDetails,
        questions: questions.map(q => q.question),
        answers: answers,
        finalScore: answers.reduce((acc, a) => acc + (a.score || 0), 0) / answers.length
      };
      dispatch(generateSummary({ candidate: interviewData }));
      dispatch(addCandidateResult(interviewData));
    }
  }, [currentQuestionIndex, dispatch, candidateDetails, questions, answers]);

  const handleUploadSuccess = (data) => {
    dispatch(setCandidateDetails(data));
    dispatch(startInterviewProcess());
  };

  const handleInfoSubmit = (values) => {
    dispatch(setCandidateDetails(values));
    dispatch(startInterviewProcess());
  };

  if (status === 'idle') {
    return (
      <div>
        <Title level={4}>Welcome!</Title>
        <Paragraph>Please upload your resume to begin the interview.</Paragraph>
        <ResumeUpload onUploadSuccess={handleUploadSuccess} />
      </div>
    );
  }

  if (status === 'collecting-info') {
    return (
      <div>
        <Title level={4}>A Few More Details</Title>
        <Paragraph>Please fill in any missing information before we start.</Paragraph>
        <Form form={form} layout="vertical" onFinish={handleInfoSubmit} initialValues={candidateDetails}>
          {!candidateDetails.name && <Form.Item name="name" label="Full Name" rules={[{ required: true }]}><Input /></Form.Item>}
          {!candidateDetails.email && <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}><Input /></Form.Item>}
          {!candidateDetails.phone && <Form.Item name="phone" label="Phone Number" rules={[{ required: true }]}><Input /></Form.Item>}
          <Form.Item><Button type="primary" htmlType="submit">Start Interview</Button></Form.Item>
        </Form>
      </div>
    );
  }

  if (status === 'active' && currentQuestionIndex < questionLevels.length && questions.length > currentQuestionIndex) {
    const currentQuestion = questions[currentQuestionIndex];
    const level = questionLevels[currentQuestionIndex];
    return <QuestionDisplay questionData={currentQuestion} level={level} questionNumber={currentQuestionIndex + 1} totalQuestions={questionLevels.length} />;
  }

  if (status === 'finished') {
    const isSummaryObject = typeof finalSummary === 'object' && finalSummary !== null;

    return (
      <div>
        <Title level={3}>Interview Complete!</Title>
        <Paragraph>Thank you for your time. Here is your summary:</Paragraph>
        <Card>
          <Paragraph><Text strong>Final Score:</Text> {finalScore.toFixed(2)}</Paragraph>
          
          {isSummaryObject ? (
            <>
              <Paragraph><Text strong>Hiring Decision:</Text> {finalSummary.hiringDecision}</Paragraph>
              <Paragraph><Text strong>Strengths:</Text></Paragraph>
              <List
                size="small"
                dataSource={finalSummary.reasons}
                renderItem={(item) => <List.Item>• {item}</List.Item>}
              />
              <Paragraph style={{marginTop: 16}}><Text strong>Areas for Improvement:</Text></Paragraph>
              <List
                size="small"
                dataSource={finalSummary.areasForImprovement}
                renderItem={(item) => <List.Item>• {item}</List.Item>}
              />
            </>
          ) : (
            <Paragraph><Text strong>Summary:</Text> {finalSummary}</Paragraph>
          )}
        </Card>
        <Button onClick={() => dispatch(resetInterview())} style={{marginTop: 16}}>Start New Interview</Button>
      </div>
    );
  }

  return <div style={{textAlign: 'center'}}><Spin size="large" tip="Finishing up..." /></div>;
};

export default ChatWindow;

