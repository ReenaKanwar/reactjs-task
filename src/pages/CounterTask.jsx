import { useState, useEffect, useRef } from 'react';
import { Plus, Minus, RotateCcw, Play, Pause, Clock } from 'lucide-react';
import './CounterTask.css';

function CounterTask() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([{ value: 0, action: 'Initial', time: new Date().toLocaleTimeString() }]);
  const [autoPlay, setAutoPlay] = useState(false);
  const intervalRef = useRef(null);

  function addToHistory(value, action) {
    setHistory(prev => [
      { value, action, time: new Date().toLocaleTimeString() },
      ...prev.slice(0, 14),
    ]);
  }

  function increment() {
    const next = count + step;
    setCount(next);
    addToHistory(next, `+${step}`);
  }

  function decrement() {
    const next = count - step;
    setCount(next);
    addToHistory(next, `-${step}`);
  }

  function reset() {
    setCount(0);
    setAutoPlay(false);
    addToHistory(0, 'Reset');
  }

  useEffect(() => {
    if (autoPlay) {
      intervalRef.current = setInterval(() => {
        setCount(prev => {
          const next = prev + step;
          addToHistory(next, `Auto +${step}`);
          return next;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [autoPlay, step]);

  const countClass = count > 0 ? 'positive' : count < 0 ? 'negative' : '';

  return (
    <div className="counter-page">
      <div className="counter-header">
        <h1>Counter</h1>
        <p>Interactive counter with custom hook demos</p>
      </div>

      <div className="counter-main">
        <div className="counter-card">
          <div className={`counter-display ${countClass}`}>{count}</div>

          <div className="step-control">
            <label>Step Size</label>
            <div className="step-inputs">
              {[1, 5, 10, 25].map(s => (
                <button
                  key={s}
                  className={`step-btn ${step === s ? 'active' : ''}`}
                  onClick={() => setStep(s)}
                >
                  {s}
                </button>
              ))}
              <input
                type="number"
                value={step}
                onChange={e => setStep(Math.max(1, parseInt(e.target.value) || 1))}
                className="step-input"
                min="1"
              />
            </div>
          </div>

          <div className="counter-actions">
            <button className="action-btn decrement" onClick={decrement}>
              <Minus size={20} />
            </button>
            <button className="action-btn reset" onClick={reset}>
              <RotateCcw size={16} />
            </button>
            <button className="action-btn increment" onClick={increment}>
              <Plus size={20} />
            </button>
          </div>

          <button
            className={`auto-btn ${autoPlay ? 'stop' : 'play'}`}
            onClick={() => setAutoPlay(p => !p)}
          >
            {autoPlay ? <><Pause size={16} /> Stop Auto</> : <><Play size={16} /> Auto Play</>}
          </button>
        </div>

        <div className="history-card">
          <h2><Clock size={16} /> History</h2>
          <div className="history-list">
            {history.map((entry, i) => (
              <div className="history-entry" key={i}>
                <span className="history-time">{entry.time}</span>
                <span className={`history-action ${entry.action.startsWith('+') || entry.action.startsWith('A') ? 'up' : entry.action.startsWith('-') ? 'down' : ''}`}>
                  {entry.action}
                </span>
                <span className="history-val">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hooks-info">
        <h2>Custom Hooks Demonstrated</h2>
        <div className="hooks-grid">
          <div className="hook-item">
            <code>useLocalStorage</code>
            <p>Persist data to localStorage across page refreshes</p>
          </div>
          <div className="hook-item">
            <code>useFetch</code>
            <p>Generic data fetching with loading & error states</p>
          </div>
          <div className="hook-item">
            <code>useSocket</code>
            <p>Real-time WebSocket connection management</p>
          </div>
          <div className="hook-item">
            <code>useEffect + useRef</code>
            <p>Auto-play timer using interval with cleanup</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CounterTask;
