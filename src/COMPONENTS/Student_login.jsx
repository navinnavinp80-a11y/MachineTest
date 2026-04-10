import React, { useState } from 'react';
import './Login.css';

const Student_login = ({ onLogin }) => {
    const [name, setName] = useState('');
    const [password, setPassword] = useState(''); 

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim() && password.trim()) {
           
            onLogin(name, password);
        } else {
            alert("Please enter both Name and Password!");
        }
    }

    return (
        <div className="loginBoxStyle">
            <div className="iconWrapper">
                <div className="icon">🎓</div>
            </div>
            <h2 className="title">Welcome Back</h2>
            <p className="subtitle">Sign in to continue</p>
            
            <form onSubmit={handleSubmit}>
                <div className="inputWrapper">
                    <input 
                        type="text" 
                        placeholder="Username / Full Name" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="inputStyle"
                        required
                    />
                    <span className="inputBorder"></span>
                </div>
                
                <div className="inputWrapper">
                    <input 
                        type="password" 
                        placeholder="Enter Password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="inputStyle"
                        required
                    />
                    <span className="inputBorder"></span>
                </div>
                
                <button type="submit" className="btnStyle">
                    <span className="btnText">Login Now</span>
                    <span className="btnIcon">→</span>
                </button>
            </form>
            
            <p className="infoText">
                *Students can use any password.
            </p>
        </div>
    );
};

export default Student_login;