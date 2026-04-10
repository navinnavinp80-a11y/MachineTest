import React, { useEffect, useState } from 'react';
import { db } from '../Firebase';
import { collection, getDocs, query, orderBy, deleteDoc, doc } from "firebase/firestore";
import QuestionManager from './QuestionManager';
import * as XLSX from 'xlsx';
import './Admin.css';

const Admin = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("results");

  useEffect(() => {
    if (activeTab === "results") {
      fetchResults();
    }
  }, [activeTab]);

  const fetchResults = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "results"), orderBy("timestamp", "desc"));
      const snapshot = await getDocs(q);
      setResults(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const downloadExcel = () => {
    const ws = XLSX.utils.json_to_sheet(results.map(r => ({
      Student_Name: r.username,
      Score: `${r.score}/${r.total}`,
      Percentage: r.percentage + "%",
      Date: r.timestamp ? r.timestamp.toDate().toLocaleString() : "N/A"
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "QuizResults");
    XLSX.writeFile(wb, "Student_Results.xlsx");
  };

  const clearAllResults = async () => {
    if (window.confirm("Are you sure? All student results will be permanently deleted!")) {
      setLoading(true);
      try {
        const querySnapshot = await getDocs(collection(db, "results"));
        const deletePromises = querySnapshot.docs.map((document) => 
          deleteDoc(doc(db, "results", document.id))
        );
        await Promise.all(deletePromises);
        setResults([]); 
        alert("All results cleared!");
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1 className="admin-title">Admin Dashboard</h1>
        <p className="admin-subtitle">Manage quiz results and questions</p>
      </div>

      <div className="tab-container">
        <button 
          onClick={() => setActiveTab("results")} 
          className={`tab-btn ${activeTab === "results" ? "active" : ""}`}
        >
          📊 View Results
        </button>
        <button 
          onClick={() => setActiveTab("questions")} 
          className={`tab-btn ${activeTab === "questions" ? "active" : ""}`}
        >
          📝 Manage Questions
        </button>
      </div>

      <hr className="divider" />

      {activeTab === "questions" ? (
        <QuestionManager />
      ) : (
        <div className="results-section">
          <div className="results-header">
            <h2 className="section-title">Results List</h2>
            {results.length > 0 && (
              <span className="stat-badge">Total: {results.length}</span>
            )}
          </div>
          
          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Loading data...</p>
            </div>
          ) : (
            <>
              <div className="table-wrapper">
                <table className="results-table">
                  <thead>
                    <tr>
                      <th className="col-name">Student Name</th>
                      <th className="col-score">Score</th>
                      <th className="col-percent">Percentage</th>
                      <th className="col-date">Date & Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.length > 0 ? results.map((res) => (
                      <tr key={res.id} className="result-row">
                        <td data-label="Student Name">
                          <div className="student-info">
                            <span className="user-icon">👤</span>
                            <span className="student-name">{res.username}</span>
                          </div>
                        </td>
                        <td data-label="Score" className="text-center">
                          <span className="score-value">{res.score} / {res.total}</span>
                        </td>
                        <td data-label="Percentage" className="text-center">
                          <span className={`percentage-badge ${res.percentage >= 70 ? 'high' : res.percentage >= 40 ? 'medium' : 'low'}`}>
                            {res.percentage}%
                          </span>
                        </td>
                        <td data-label="Date" className="text-right">
                          <span className="date-value">{res.timestamp?.toDate().toLocaleString() || "N/A"}</span>
                        </td>
                      </tr>
                    )) : (
                      <tr className="empty-row">
                        <td colSpan="4">
                          <div className="empty-state">
                            <span className="empty-icon">📭</span>
                            <p>No results found</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {results.length > 0 && (
                <div className="action-buttons">
                  <button onClick={downloadExcel} className="btn-excel">
                    📥 Download Excel
                  </button>
                  <button onClick={clearAllResults} className="btn-clear">
                    🗑️ Clear All Results
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Admin;