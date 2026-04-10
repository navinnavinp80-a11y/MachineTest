import React, { useEffect, useRef } from 'react';
import { db } from '../Firebase';
import { doc, setDoc, serverTimestamp } from "firebase/firestore"; 
import * as XLSX from 'xlsx';
import './Rsult.css';

const Result = ({ score, total, onRestart, username }) => { 
  const percentage = (score / total) * 100;
  const hasSaved = useRef(false);

  useEffect(() => {
    const saveResult = async () => {
      if (hasSaved.current) return;

      try {
       
        await setDoc(doc(db, "results", username), {
          username: username || "Anonymous",
          score: score,
          total: total,
          percentage: percentage.toFixed(2),
          timestamp: serverTimestamp()
        });
        
        hasSaved.current = true; 
        console.log("Result synced successfully!");
      } catch (error) {
        console.error("Error saving result: ", error);
      }
    };

    if (username) {
      saveResult();
    }
  }, [username, score, total, percentage]);


  const downloadExcel = () => {
    const data = [{
      "Student Name": username,
      "Total Questions": total,
      "Correct Answers": score,
      "Percentage": `${percentage.toFixed(2)}%`,
      "Status": percentage >= 50 ? "Passed" : "Failed",
      "Date": new Date().toLocaleString()
    }];

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Test Result");
    XLSX.writeFile(workbook, `${username}_Result.xlsx`);
  };

  return (
    <div className="result-card">
      <div className="result-header">
        <span className="result-icon">🎉</span>
        <h2 className="result-title">Test Completed, {username}!</h2>
      </div>
      
      <hr className="result-divider" />
      
      <div className="result-stats">
        <div className="stat-row">
          <span className="stat-label">Total Questions</span>
          <span className="stat-value">{total}</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Correct Answers</span>
          <span className="stat-value correct">{score}</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Score Percentage</span>
          <span className="stat-value">{percentage.toFixed(2)}%</span>
        </div>
        <div className={`status-badge ${percentage >= 50 ? 'passed' : 'failed'}`}>
          {percentage >= 50 ? '✅ Passed' : '❌ Failed'}
        </div>
      </div>

      <div className="result-actions">
        <button onClick={downloadExcel} className="btn-download">📥 Download Excel</button>
        <button onClick={onRestart} className="btn-restart">🔄 Restart Test</button>
      </div>
    </div>
  );
};

export default Result;