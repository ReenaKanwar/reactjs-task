import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import Home from './pages/Home';
import Task1 from './pages/Task1';
import Task2 from './pages/Task2';
import Task3 from './pages/Task3';
import CustomerTable from './pages/CustomerTable';
import DragDropTask from './pages/DragDropTask';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/task1" element={<Task1 />} />
            <Route path="/task2" element={<Task2 />} />
            <Route path="/task3" element={<Task3 />} />
            <Route path="/task4" element={<CustomerTable />} />
            <Route path="/customers" element={<CustomerTable />} />
            <Route path="/task5" element={<DragDropTask />} />
            <Route path="/dragdrop" element={<DragDropTask />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Toast />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
