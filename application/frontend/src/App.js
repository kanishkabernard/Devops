import React, { useEffect, useState } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    // Note: We use 5001 because that is the port exposed to your Mac
    fetch('http://localhost:5001/')
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => setMessage("Backend unreachable: " + err.message));
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>Database Status: <strong>{message}</strong></p>
      </header>
    </div>
  );
}

export default App;
