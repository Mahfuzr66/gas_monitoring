import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Dashboard from './components/Dashboard';
import AlertsList from './components/AlertsList';

function App() {
  const [readings, setReadings] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [sensors, setSensors] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    checkHealth();
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const checkHealth = async () => {
    try {
      await axios.get('/api/health');
      setConnected(true);
    } catch {
      setConnected(false);
    }
  };

  const fetchData = async () => {
    try {
      const [readingsRes, alertsRes, sensorsRes] = await Promise.all([
        axios.get('/api/gas/readings?limit=50'),
        axios.get('/api/gas/alerts?acknowledged=false'),
        axios.get('/api/gas/sensors'),
      ]);
      setReadings(readingsRes.data);
      setAlerts(alertsRes.data);
      setSensors(sensorsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const acknowledgeAlert = async (id) => {
    try {
      await axios.patch(`/api/gas/alerts/${id}/acknowledge`);
      setAlerts(alerts.filter(a => a.id !== id));
    } catch (error) {
      console.error('Error acknowledging alert:', error);
    }
  };

  const chartData = readings
    .slice(0, 20)
    .reverse()
    .map(r => ({
      time: new Date(r.timestamp).toLocaleTimeString(),
      value: parseFloat(r.value),
      sensor: r.sensor_id,
    }));

  const latestReadings = sensors.map(sensor => {
    const latest = readings.find(r => r.sensor_id === sensor.sensor_id);
    return { ...sensor, latest };
  });

  return (
    <div className="app">
      <header>
        <h1>Gas Monitoring System</h1>
        <div className="status-indicator">
          <span className="status-dot" style={{ backgroundColor: connected ? '#00ff88' : '#ff4444' }} />
          <span>{connected ? 'Connected' : 'Disconnected'}</span>
        </div>
      </header>

      <Dashboard sensors={latestReadings} />

      <div className="chart-container">
        <h2>Gas Levels Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a4a" />
            <XAxis dataKey="time" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #2a2a4a' }}
            />
            <Line type="monotone" dataKey="value" stroke="#00d4ff" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <AlertsList alerts={alerts} onAcknowledge={acknowledgeAlert} />
    </div>
  );
}

export default App;
