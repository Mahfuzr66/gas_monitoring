import React from 'react';

function AlertsList({ alerts, onAcknowledge }) {
  return (
    <div className="alerts-container">
      <h2>Active Alerts ({alerts.length})</h2>
      {alerts.length === 0 ? (
        <p className="no-alerts">No active alerts</p>
      ) : (
        alerts.map(alert => (
          <div
            key={alert.id}
            className={`alert-item ${alert.severity === 'warning' ? 'warning' : ''}`}
          >
            <div>
              <strong>{alert.sensor_id}</strong> - {alert.gas_type}
              <p style={{ color: '#888', fontSize: '0.85rem', marginTop: '4px' }}>
                {alert.message || `Value ${alert.value} exceeded threshold ${alert.threshold}`}
              </p>
              <small style={{ color: '#666' }}>
                {new Date(alert.created_at).toLocaleString()}
              </small>
            </div>
            <button onClick={() => onAcknowledge(alert.id)}>Acknowledge</button>
          </div>
        ))
      )}
    </div>
  );
}

export default AlertsList;
