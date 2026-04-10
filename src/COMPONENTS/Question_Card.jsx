import { useState } from 'react';
import './Card.css';

const QuestionCard = ({ data, handleAnswer, questionNumber, totalQuestions }) => {
  const [selected, setSelected] = useState(null); 

  return (
    <div className="question-card">
      <div className="question-header">
        <span className="question-count">
          Question {questionNumber} of {totalQuestions}
        </span>
      </div>
      
      <h2 className="question-text">{data.question}</h2>
      
      <div className="options-container">
        {data.options.map((option, index) => (
          <button 
            key={index} 
            onClick={() => setSelected(option)} 
            className={`option-btn ${selected === option ? 'selected' : ''}`}
          >
            <span className="option-letter">{String.fromCharCode(65 + index)}.</span>
            <span className="option-text">{option}</span>
          </button>
        ))}
      </div>

      <button 
        onClick={() => {
          if(selected) {
            handleAnswer(selected);
            setSelected(null); 
          } else {
            alert("Please select an option!");
          }
        }} 
        className="submit-btn"
      >
        Submit Answer →
      </button>
    </div>
  );
};

export default QuestionCard;