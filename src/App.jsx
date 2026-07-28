import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import Home from './pages/Home';
import UserForm from './pages/UserForm';
import UserList from './pages/UserList';
import UserDetail from './pages/UserDetail';
import LiveUsers from './pages/LiveUsers';
import CounterTask from './pages/CounterTask';
import TodoTask from './pages/TodoTask';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<UserForm />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/users/:id" element={<UserDetail />} />
            <Route path="/live" element={<LiveUsers />} />
            <Route path="/counter" element={<CounterTask />} />
            <Route path="/todos" element={<TodoTask />} />
          </Routes>
        </main>
        <Toast />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
