import { ArrowLeftOutlined } from '@ant-design/icons';
import { Button, Card, Divider, Empty, List, Tag, Typography } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { clearSelectedCandidate } from '../../features/candidatesSlice';

const { Title, Paragraph, Text } = Typography;

const CandidateDetailView = ({ email }) => {
    const dispatch = useDispatch();
    const candidate = useSelector((state) => state.candidates.list.find(c => c.details.email === email));

    if (!candidate) {
        return (
            <Card>
                <Empty description="Candidate not found. They may have been removed." />
                <Button onClick={() => dispatch(clearSelectedCandidate())} style={{ marginTop: 16 }}>
                    Go Back
                </Button>
            </Card>
        );
    }

    return (
        <div>
            <Button icon={<ArrowLeftOutlined />} onClick={() => dispatch(clearSelectedCandidate())} style={{ marginBottom: '16px' }}>
                Back to Dashboard
            </Button>
            <Card>
                <Title level={3}>{candidate.details.name}</Title>
                <Paragraph><Text strong>Email:</Text> {candidate.details.email}</Paragraph>
                <Paragraph><Text strong>Phone:</Text> {candidate.details.phone}</Paragraph>
                <Paragraph>
                    <Text strong>Final Score:</Text> 
                    <Tag color="blue" style={{fontSize: 16, marginLeft: 8}}>{candidate.finalScore?.toFixed(2)}</Tag>
                </Paragraph>
            </Card>

            <Divider>Interview Transcript</Divider>

            <List
                itemLayout="vertical"
                dataSource={candidate.questions}
                renderItem={(question, index) => {
                    const answer = candidate.answers[index]; 
                    
                    const questionText = typeof question === 'object' && question !== null 
                        ? question.title || question.prompt || "Question text not available" 
                        : question;

                    return (
                        <List.Item>
                            <List.Item.Meta
                                title={<Title level={5}>Q{index + 1}: {questionText}</Title>}
                            />
                            <Card type="inner" title="Candidate's Answer">
                                <Paragraph>
                                    "{answer ? answer.userAnswer : 'No answer recorded.'}"
                                </Paragraph>
                            </Card>
                            <Card type="inner" title="AI Evaluation" style={{marginTop: 10}}>
                                {answer ? (
                                    <>
                                        <Paragraph><Text strong>Feedback:</Text> {answer.feedback}</Paragraph>
                                        <Paragraph><Text strong>Score:</Text> {answer.score}/10</Paragraph>
                                    </>
                                ) : (
                                    <Paragraph>No evaluation recorded.</Paragraph>
                                )}
                            </Card>
                        </List.Item>
                    );
                }}
            />
        </div>
    );
};

export default CandidateDetailView;