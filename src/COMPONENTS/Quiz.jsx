import React, { useState, useEffect } from 'react';
import { db } from './Firebase'; 
import { collection, getDocs } from "firebase/firestore";
import Question_Card from './COMPONENTS/Question_Card';
import Result from './COMPONENTS/Result';

const Quiz = ({ user, onRestart }) => {
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setFinished] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "questions"));
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setQuestions(data);
      } catch (err) {
        console.error("Error fetching questions:", err);
      }
      setLoading(false);
    };
    fetchQuestions();
  }, []);

  const handleAnswer = (selectedOption) => {
    if (selectedOption === questions[currentIdx].answer) {
      setScore(prevScore => prevScore + 1);
    }
    const nextQuestion = currentIdx + 1;
    if (nextQuestion < questions.length) {
      setCurrentIdx(nextQuestion);
    } else {
      setFinished(true);
    }
  };

  if (loading) return <h2>Loading Questions...</h2>;
  if (questions.length === 0) return <h2>No questions found. Add them in Admin!</h2>;

  if (isFinished) {
    return <Result score={score} total={questions.length} username={user} onRestart={onRestart} />;
  }

  return (
    <Question_Card 
      data={questions[currentIdx]} 
      handleAnswer={handleAnswer} 
      questionNumber={currentIdx + 1} 
      totalQuestions={questions.length} 
    />
  );
};

export default Quiz;