import { useState } from 'react';
import './Task1.css';

function Task1() {
  // 2. Array of Records
  const records = [
    { id: 1, name: 'React JS', category: 'Frontend' },
    { id: 2, name: 'Node JS', category: 'Backend' },
    { id: 3, name: 'MongoDB', category: 'Database' },
    { id: 4, name: 'Express JS', category: 'Framework' },
  ];

  // 3. Show / Hide Element
  const [showText, setShowText] = useState(true);

  // 4. Enable / Disable Button
  const [isDisabled, setIsDisabled] = useState(false);

  // 5. Two Way Data Binding
  const [textInput, setTextInput] = useState('');

  // 6. Dynamically Add Child Components
  const [items, setItems] = useState(['Item 1', 'Item 2']);

  const handleAddItem = () => {
    setItems(prev => [...prev, `Item ${prev.length + 1}`]);
  };

  // 7. Sum of Two Numbers
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [sumResult, setSumResult] = useState(null);

  const handleCalculateSum = () => {
    const n1 = parseFloat(num1) || 0;
    const n2 = parseFloat(num2) || 0;
    setSumResult(n1 + n2);
  };

  return (
    <div className="task1-container">
      <h1 className="task1-title">Task 1 - Programming Learning Tasks</h1>

      {/* 1. Display Simple JSX */}
      <section className="task1-box">
        <h2>1. Simple JSX Display</h2>
        <p>This is a simple paragraph rendered using JSX syntax in React.</p>
      </section>

      {/* 2. Display Array of Records */}
      <section className="task1-box">
        <h2>2. Array of Records Display</h2>
        <ul className="records-list">
          {records.map(rec => (
            <li key={rec.id}>
              <strong>{rec.name}</strong> - <span>{rec.category}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Show / Hide Element */}
      <section className="task1-box">
        <h2>3. Show / Hide Element</h2>
        <button className="task1-btn" onClick={() => setShowText(!showText)}>
          {showText ? 'Hide Text' : 'Show Text'}
        </button>
        {showText && <p className="toggle-text">This text can be shown or hidden using React state!</p>}
      </section>

      {/* 4. Enable / Disable Button */}
      <section className="task1-box">
        <h2>4. Enable / Disable Button</h2>
        <div className="flex-row">
          <button className="task1-btn" onClick={() => setIsDisabled(!isDisabled)}>
            {isDisabled ? 'Enable Target Button' : 'Disable Target Button'}
          </button>
          <button className="task1-btn target-btn" disabled={isDisabled}>
            {isDisabled ? 'I am Disabled' : 'I am Enabled'}
          </button>
        </div>
      </section>

      {/* 5. Two Way Data Binding */}
      <section className="task1-box">
        <h2>5. Two-Way Data Binding</h2>
        <input
          type="text"
          className="task1-input"
          placeholder="Type something here..."
          value={textInput}
          onChange={e => setTextInput(e.target.value)}
        />
        <p className="binding-output">
          <strong>Output:</strong> {textInput || <em>(Nothing typed yet)</em>}
        </p>
      </section>

      {/* 6. Dynamically Add Child Components */}
      <section className="task1-box">
        <h2>6. Dynamically Add Child Items</h2>
        <button className="task1-btn" onClick={handleAddItem}>
          Add Item
        </button>
        <div className="dynamic-items-grid">
          {items.map((item, index) => (
            <div className="item-card" key={index}>
              <span>📦 {item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Sum Of Two Numbers */}
      <section className="task1-box">
        <h2>7. Sum of Two Numbers</h2>
        <div className="sum-inputs-row">
          <input
            type="number"
            className="task1-input"
            placeholder="Number 1"
            value={num1}
            onChange={e => setNum1(e.target.value)}
          />
          <span className="plus-sign">+</span>
          <input
            type="number"
            className="task1-input"
            placeholder="Number 2"
            value={num2}
            onChange={e => setNum2(e.target.value)}
          />
          <button className="task1-btn" onClick={handleCalculateSum}>
            Calculate
          </button>
        </div>
        {sumResult !== null && (
          <p className="sum-result">
            <strong>Result:</strong> {sumResult}
          </p>
        )}
      </section>
    </div>
  );
}

export default Task1;
