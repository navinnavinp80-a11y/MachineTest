import React, { useState, useEffect } from 'react';
import { db } from '../Firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy, updateDoc, writeBatch } from "firebase/firestore";
import './QuestionManager.css';

const QuestionManager = () => {
  const [questions, setQuestions] = useState([]);
  const [que, setQue] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [ans, setAns] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    const q = query(collection(db, "questions"), orderBy("timestamp", "desc"));
    const snapshot = await getDocs(q);
    setQuestions(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const handleAddQue = async (e) => {
    e.preventDefault();
    if (!ans) return alert("Please select the correct answer");

    try {
      if (isEditing) {
        const queRef = doc(db, "questions", editId);
        await updateDoc(queRef, {
          question: que,
          options: options,
          answer: ans,
          lastUpdated: serverTimestamp()
        });
        alert("Question Updated!");
      } else {
        await addDoc(collection(db, "questions"), {
          question: que,
          options: options,
          answer: ans,
          timestamp: serverTimestamp()
        });
        alert("Question Added!");
      }
      resetForm();
      fetchQuestions();
    } catch (err) { console.error(err); }
  };

  const resetForm = () => {
    setQue("");
    setOptions(["", "", "", ""]);
    setAns("");
    setIsEditing(false);
    setEditId(null);
  };

  const deleteQue = async (id) => {
    if (window.confirm("Delete this question?")) {
      await deleteDoc(doc(db, "questions", id));
      fetchQuestions();
    }
  };

  const deleteAllQuestions = async () => {
    if (window.confirm("Are you absolutely sure? All questions will be permanently deleted!")) {
      setLoading(true);
      try {
        const querySnapshot = await getDocs(collection(db, "questions"));
        const batch = writeBatch(db);
        querySnapshot.docs.forEach((docSnap) => {
          batch.delete(docSnap.ref);
        });
        await batch.commit();
        alert("All questions cleared!");
        fetchQuestions();
      } catch (err) {
        console.error("Error deleting all questions:", err);
      }
      setLoading(false);
    }
  };

  const startEdit = (q) => {
    setQue(q.question);
    setOptions(q.options);
    setAns(q.answer);
    setEditId(q.id);
    setIsEditing(true);
    window.scrollTo(0, 0);
  };

  return (
    <div className="question-manager">
      <div className="manager-header">
        <div className="header-left">
          <span className="header-icon">{isEditing ? "✏️" : "📝"}</span>
          <h3 className="manager-title">{isEditing ? "Edit Question" : "Manage Questions"}</h3>
        </div>
        {questions.length > 0 && (
          <button onClick={deleteAllQuestions} className="delete-all-btn">
            🗑️ Delete All Questions
          </button>
        )}
      </div>

      <form onSubmit={handleAddQue} className="question-form">
        <div className="input-group">
          <label className="input-label">Question</label>
          <input 
            className="question-input" 
            placeholder="Enter your question here..." 
            value={que} 
            onChange={(e)=>setQue(e.target.value)} 
            required 
          />
        </div>
        
        <div className="options-grid">
          {options.map((opt, i) => (
            <div key={i} className="option-input-group">
              <label className="option-label">Option {i+1}</label>
              <input 
                className="option-input" 
                placeholder={`Enter option ${i+1}`} 
                value={opt} 
                onChange={(e) => {
                  const newOpt = [...options];
                  newOpt[i] = e.target.value;
                  setOptions(newOpt);
                }} 
                required 
              />
            </div>
          ))}
        </div>

        <div className="input-group">
          <label className="input-label">Correct Answer</label>
          <select className="answer-select" value={ans} onChange={(e)=>setAns(e.target.value)} required>
            <option value="">Select Correct Answer</option>
            {options.map((opt, i) => (
              <option key={i} value={opt}>
                {opt || `Option ${i+1}`}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className={`submit-btn ${isEditing ? 'edit-mode' : ''}`}>
            <span>{isEditing ? "✏️" : "➕"}</span>
            {isEditing ? "Update Question" : "Add Question"}
          </button>
          {isEditing && (
            <button type="button" onClick={resetForm} className="cancel-btn">
              <span>❌</span> Cancel
            </button>
          )}
        </div>
      </form>

      <div className="questions-list">
        <div className="list-header">
          <h4 className="list-title">Current Questions</h4>
          <span className="question-count">{questions.length} questions</span>
        </div>
        
        {loading ? (
          <div className="loading-state">
            <div className="small-spinner"></div>
            <p>Processing...</p>
          </div>
        ) : questions.length === 0 ? (
          <div className="empty-state-small">
            <span>📭</span>
            <p>No questions added yet</p>
            <small>Add your first question above</small>
          </div>
        ) : (
          questions.map((q, index) => (
            <div key={q.id} className="question-item">
              <div className="question-content">
                <div className="question-number">{index + 1}</div>
                <div className="question-details">
                  <p className="question-text">{q.question}</p>
                  <div className="question-meta">
                    <span className="answer-badge">
                      <span className="answer-icon">✓</span> Answer: {q.answer}
                    </span>
                  </div>
                </div>
              </div>
              <div className="question-actions">
                <button onClick={() => startEdit(q)} className="edit-btn">
                  ✏️ Edit
                </button>
                <button onClick={() => deleteQue(q.id)} className="delete-btn">
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default QuestionManager;