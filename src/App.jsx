import './App.css'
import React, { useState, useEffect } from 'react'
import { db } from './Firebase'
import { collection, getDocs } from "firebase/firestore"
import Question_Card from './COMPONENTS/Question_Card'
import Result from './COMPONENTS/Result'
import Student_login from './COMPONENTS/Student_login'
import Admin from './COMPONENTS/Admin'

function App() {
  const [user, setUser] = useState(() => localStorage.getItem('quiz_user') || null);
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('is_admin') === 'true');
  
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setFinished] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      try {
        const querySnapshot = await getDocs(collection(db, "questions"));
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setQuestions(data);
      } catch (err) {
        console.error("Error:", err);
      }
      setLoading(false);
    };
    fetchQuestions();
  }, []);

  const handleLogin = (name, password) => {
    if (name === "admin" && password === "admin123") {

      localStorage.setItem('quiz_user', "Admin");
      localStorage.setItem('is_admin', 'true');
      setUser("Admin");
      setIsAdmin(true);
    } else {
      localStorage.setItem('quiz_user', name);
      localStorage.setItem('is_admin', 'false');
      setUser(name);
      setIsAdmin(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload(); 
  };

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

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">📝</span>
            <h1 className="app-title">React Machine Test</h1>
          </div>
          {user && (
            <button onClick={handleLogout} className="logout-btn">
              <span>🚪</span> Logout
            </button>
          )}
        </div>
      </header>

      <main className="app-main">
        {!user ? (
          <Student_login onLogin={handleLogin} />
        ) : isAdmin ? (
          <Admin />
        ) : isFinished ? (
          <Result score={score} total={questions.length} username={user} onRestart={handleLogout} />
        ) : (
          loading ? (
            <div className="loading-wrapper">
              <div className="loading-spinner"></div>
              <p className="loading-text">Loading questions...</p>
            </div>
          ) : (
            questions.length > 0 ? (
              <Question_Card 
                data={questions[currentIdx]} 
                handleAnswer={handleAnswer} 
                questionNumber={currentIdx + 1} 
                totalQuestions={questions.length} 
              />
            ) : (
              <div className="error-container">
                <span className="error-icon">⚠️</span>
                <h2 className="error-title">No Questions Found!</h2>
                <p className="error-text">Please add questions from admin panel</p>
              </div>
            )
          )
        )}
      </main>
    </div>
  );
}

export default App;