import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import Home from './pages/Home';
import Task1 from './pages/Task1';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import UserForm from './pages/UserForm';
import UserList from './pages/UserList';
import UserDetail from './pages/UserDetail';
import CustomerTable from './pages/CustomerTable';
import DragDropTask from './pages/DragDropTask';
import TaskLists from './pages/TaskLists';
import LiveUsers from './pages/LiveUsers';
import CounterTask from './pages/CounterTask';
import TodoTask from './pages/TodoTask';

function App() {
  return (
    <AppProvider>
      <AuthProvider>
        <BrowserRouter>
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/task1" element={<Task1 />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="/register" element={<UserForm />} />
              <Route path="/users" element={<UserList />} />
              <Route path="/users/:id" element={<UserDetail />} />
              <Route path="/customers" element={<CustomerTable />} />
              <Route path="/task4" element={<CustomerTable />} />
              <Route path="/dragdrop" element={<DragDropTask />} />
              <Route path="/task5" element={<DragDropTask />} />
              <Route path="/task-lists" element={<TaskLists />} />
              <Route path="/tasks" element={<TodoTask />} />
              <Route path="/todos" element={<TodoTask />} />
              <Route path="/live" element={<LiveUsers />} />
              <Route path="/counter" element={<CounterTask />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Toast />
        </BrowserRouter>
      </AuthProvider>
    </AppProvider>
  );
}

export default App;
