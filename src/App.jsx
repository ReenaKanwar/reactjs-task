import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import Home from './pages/Home';
import Task1 from './pages/Task1';
import UserForm from './pages/UserForm';
import UserList from './pages/UserList';
import UserDetail from './pages/UserDetail';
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
            <Route path="/register" element={<UserForm />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/users/:id" element={<UserDetail />} />
            <Route path="/customers" element={<CustomerTable />} />
            <Route path="/task4" element={<CustomerTable />} />
            <Route path="/dragdrop" element={<DragDropTask />} />
            <Route path="/task5" element={<DragDropTask />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Toast />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
