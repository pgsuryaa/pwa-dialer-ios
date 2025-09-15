import { useState, useEffect } from 'react';
import './App.css';

const DIAL_PAD = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['*', '0', '#'],
];

function App() {
  const [number, setNumber] = useState('');
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('callHistory');
    if (stored) setHistory(JSON.parse(stored));
  }, []);

  const handleDial = (digit) => {
    setNumber((prev) => prev + digit);
  };

  const handleDelete = () => {
    setNumber((prev) => prev.slice(0, -1));
  };

  const handleCall = () => {
    if (!number) return;
    const newHistory = [{ number, time: new Date().toLocaleString() }, ...history].slice(0, 10);
    setHistory(newHistory);
    localStorage.setItem('callHistory', JSON.stringify(newHistory));
    window.location.href = `tel:${number}`;
    setNumber('');
  };

  return (
    <div className="dialer-container">
      <div className="dialer-input">
        <input
          type="text"
          value={number}
          readOnly
          placeholder="Enter number"
        />
        <button className="delete-btn" onClick={handleDelete} disabled={!number}>
          ⌫
        </button>
      </div>
      <div className="dial-pad center-pad">
        {DIAL_PAD.map((row, i) => (
          <div key={i} className="dial-row">
            {row.map((digit) => (
              <button
                key={digit}
                className="dial-btn"
                onClick={() => handleDial(digit)}
              >
                {digit}
              </button>
            ))}
          </div>
        ))}
      </div>
      <button className="call-btn" onClick={handleCall} disabled={!number} aria-label="Call">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92V19a2 2 0 0 1-2.18 2A19.86 19.86 0 0 1 3 5.18 2 2 0 0 1 5 3h2.09a2 2 0 0 1 2 1.72c.13 1.13.37 2.23.72 3.29a2 2 0 0 1-.45 2.11l-.27.27a16 16 0 0 0 6.29 6.29l.27-.27a2 2 0 0 1 2.11-.45c1.06.35 2.16.59 3.29.72A2 2 0 0 1 22 16.92z"></path></svg>
      </button>
      <div className="history">
        <h2>Call History</h2>
        {history.length === 0 ? (
          <p>No recent calls.</p>
        ) : (
          <ul>
            {history.map((item, idx) => (
              <li key={idx}>
                <span>{item.number}</span>
                <span className="history-time">{item.time}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
