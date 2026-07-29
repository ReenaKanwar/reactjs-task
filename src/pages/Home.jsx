import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      <h1>React Tasks</h1>
      <div className="tasks-list">
        <Link to="/task1" className="task-link">Task 1</Link>
        <Link to="/task2" className="task-link">Task 2</Link>
        <Link to="/task3" className="task-link">Task 3</Link>
        <Link to="/task4" className="task-link">Task 4</Link>
        <Link to="/task5" className="task-link">Task 5</Link>
      </div>
    </div>
  );
}

export default Home;
