import { useState } from 'react';
import './Tasks.css';

function Task3() {
  const [searchTerm, setSearchTerm] = useState('');
  const records = ["Reena", "Priya", "Rohit", "Aman", "Neha", "Karan"];

  const filteredRecords = records.filter(record => 
    record.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="task-container">
      <h2>Task 3: Build Search Filter</h2>
      <div>
        <input 
          type="text" 
          placeholder="Search..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
        />
      </div>
      <ul>
        {filteredRecords.map((record, index) => (
          <li key={index}>{record}</li>
        ))}
      </ul>
    </div>
  );
}

export default Task3;
