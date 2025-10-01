import { Button, Divider, Input, Progress, Space, Tag, Typography } from 'antd';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { evaluateAnswer } from '../../features/interviewSlice';

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

const TIMERS = { easy: 20, medium: 60, hard: 120 };

const QuestionDisplay = ({ questionData, level, questionNumber, totalQuestions }) => {
  const dispatch = useDispatch();
  const [userAnswer, setUserAnswer] = useState('');
  const maxTime = TIMERS[level] || 30;
  const [timeLeft, setTimeLeft] = useState(maxTime);
  const timerRef = useRef(null);

  const handleSubmit = useCallback(() => {
    clearInterval(timerRef.current);
    dispatch(evaluateAnswer({
      question: questionData.question.title || questionData.question,
      userAnswer: userAnswer || "No answer provided.",
      correctAnswer: questionData.answer,
    }));
  }, [dispatch, questionData, userAnswer]);

  useEffect(() => {
    setTimeLeft(maxTime);
    setUserAnswer('');
    
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [questionData, maxTime, questionNumber]);

  useEffect(() => {
    if (timeLeft <= 0) {
      handleSubmit();
    }
  }, [timeLeft, handleSubmit]);

  const progressPercent = (timeLeft / maxTime) * 100;
  const isComplexQuestion = typeof questionData.question === 'object' && questionData.question !== null;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <Title level={4} style={{ margin: 0 }}>Question {questionNumber}/{totalQuestions}</Title>
        <Tag color={level === 'easy' ? 'green' : level === 'medium' ? 'orange' : 'red'}>{level?.toUpperCase()}</Tag>
      </div>

      {isComplexQuestion ? (
        <div>
          <Title level={5}>{questionData.question.title}</Title>
          <Paragraph>{questionData.question.description}</Paragraph>
          {questionData.question.requirements && (
            <>
              <Text strong>Requirements:</Text>
              <ul>
                {questionData.question.requirements.map((req, i) => <li key={i}>{req}</li>)}
              </ul>
            </>
          )}
          <Divider />
        </div>
      ) : (
        <Paragraph>{questionData.question}</Paragraph>
      )}

      <TextArea
        rows={6}
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        placeholder="Type your answer here..."
      />
      <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Space>
          <Progress type="circle" percent={progressPercent} format={() => `${Math.floor(timeLeft / 60)}:${(timeLeft % 60).toString().padStart(2, '0')}`} width={60} strokeColor={progressPercent > 30 ? 'green' : 'red'} />
          <span>Time Remaining</span>
        </Space>
        <Button type="primary" onClick={handleSubmit} disabled={timeLeft <= 0}>Submit Answer</Button>
      </div>
    </div>
  );
};

export default QuestionDisplay;