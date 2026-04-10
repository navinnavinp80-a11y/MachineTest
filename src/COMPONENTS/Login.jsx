// import React, { useState } from 'react';
// import './Login.css';

// const Login = ({ onLogin }) => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (username === "admin" && password === "admin123") {
//       onLogin("admin", true); 
//     } else {
//       onLogin(username, false); 
//     }
//   };

//   return (
//     <div className="login-wrapper">
//       <div className="login-overlay">
//         <div className="login-box">
//           <div className="icon-container">
//             <div className="quiz-icon">📝</div>
//           </div>
//           <h2 className="login-title">Quiz Login</h2>
//           <p className="login-subtitle">Welcome back! Please login to continue</p>
          
//           <form onSubmit={handleSubmit}>
//             <div className="input-group">
//               <label className="input-label">Username / Name</label>
//               <input 
//                 type="text" 
//                 placeholder="Enter your username" 
//                 value={username} 
//                 onChange={(e) => setUsername(e.target.value)} 
//                 className="input-field"
//                 required 
//               />
//             </div>
            
//             <div className="input-group">
//               <label className="input-label">Password</label>
//               <input 
//                 type="password" 
//                 placeholder="Enter your password" 
//                 value={password} 
//                 onChange={(e) => setPassword(e.target.value)} 
//                 className="input-field"
//                 required 
//               />
//             </div>
            
//             <button type="submit" className="login-btn">Login</button>
//           </form>
          
//           <div className="info-divider">
//             <span className="divider-text">Info</span>
//           </div>
          
//           <div className="info-box">
//             <p className="info-text">
//               <strong>👑 Admin Access:</strong> username: "admin" | password: "admin123"
//             </p>
//             <p className="info-text">
//               <strong>🎓 Students:</strong> Any username and password works!
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;