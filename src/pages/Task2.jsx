import { useState } from 'react';
import './Tasks.css';

function Task2() {
  const [count, setCount] = useState(0);

  return (
    <div className="task-container">
      <h2>Task 2: Create a Counter</h2>
      <p>Counter Value: {count}</p>
      <div>
        <button onClick={() => setCount(count + 1)}>Increase</button>
        <button onClick={() => setCount(count - 1)}>Decrease</button>
      </div>
    </div>
  );
}

export default Task2;
