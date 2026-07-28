import { useState, useEffect, useCallback } from 'react';

export function useSocket(url) {
  const [isConnected, setIsConnected] = useState(false);
  const [liveUsers, setLiveUsers] = useState([]);
  const [activityLog, setActivityLog] = useState([]);

  // Simulate socket since backend may not be running in dev
  useEffect(() => {
    let socket = null;
    let simulationInterval = null;

    const tryConnect = async () => {
      try {
        const { io } = await import('socket.io-client');
        socket = io(url, { timeout: 3000, reconnection: false });

        socket.on('connect', () => {
          setIsConnected(true);
          addLog('Connected to server', 'success');
        });

        socket.on('disconnect', () => {
          setIsConnected(false);
          addLog('Disconnected from server', 'warning');
          startSimulation();
        });

        socket.on('live-users', (users) => {
          setLiveUsers(users);
        });

        socket.on('user-joined', (user) => {
          addLog(`${user.name} joined`, 'info');
        });

        socket.on('user-left', (user) => {
          addLog(`${user.name} left`, 'warning');
        });

        socket.on('connect_error', () => {
          startSimulation();
        });
      } catch {
        startSimulation();
      }
    };

    const addLog = (message, type) => {
      setActivityLog(prev => [
        { id: Date.now(), message, type, time: new Date().toLocaleTimeString() },
        ...prev.slice(0, 19),
      ]);
    };

    const names = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry'];
    let simUsers = [];

    const startSimulation = () => {
      setIsConnected(true);
      const count = 3 + Math.floor(Math.random() * 4);
      simUsers = names.slice(0, count).map((n, i) => ({
        id: i + 1,
        name: n,
        email: `${n.toLowerCase()}@example.com`,
        online: true,
      }));
      setLiveUsers(simUsers);
      addLog('Live dashboard running (simulated)', 'info');

      simulationInterval = setInterval(() => {
        const action = Math.random();
        if (action < 0.3 && simUsers.length < names.length) {
          const next = names[simUsers.length];
          const newUser = { id: simUsers.length + 1, name: next, email: `${next.toLowerCase()}@example.com`, online: true };
          simUsers = [...simUsers, newUser];
          setLiveUsers([...simUsers]);
          addLog(`${next} joined the room`, 'success');
        } else if (action < 0.5 && simUsers.length > 1) {
          const leaving = simUsers[Math.floor(Math.random() * simUsers.length)];
          simUsers = simUsers.filter(u => u.id !== leaving.id);
          setLiveUsers([...simUsers]);
          addLog(`${leaving.name} left the room`, 'warning');
        } else {
          const user = simUsers[Math.floor(Math.random() * simUsers.length)];
          if (user) addLog(`${user.name} sent a message`, 'info');
        }
      }, 3000);
    };

    tryConnect();

    return () => {
      if (socket) socket.disconnect();
      if (simulationInterval) clearInterval(simulationInterval);
    };
  }, [url]);

  return { isConnected, liveUsers, activityLog };
}
