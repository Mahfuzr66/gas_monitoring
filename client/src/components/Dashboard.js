import React from 'react';

function Dashboard({ sensors }) {
  const getCardClass = (value, gasType) => {
    if (!value) return '';
    const thresholds = {
      CO: { warning: 35, danger: 100 },
      CO2: { warning: 1000, danger: 5000 },
      CH4: { warning: 1000, danger: 5000 },
      H2S: { warning: 10, danger: 50 },
      default: { warning: 100, danger: 500 },
    };
    const t = thresholds[gasType] || thresholds.default;
    if (value >= t.danger) return 'danger';
    if (value >= t.warning) return 'warning';
    return '';
  };

  if (sensors.length === 0) {
    return (
      <div className="dashboard">
        <div className="card">
          <h2>No Sensors</h2>
          <p style={{ color: '#666' }}>No sensors configured yet. Add sensors via the API.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {sensors.map(sensor => {
        const value = sensor.latest ? parseFloat(sensor.latest.value) : null;
        const cardClass = getCardClass(value, sensor.gas_type);

        return (
          <div key={sensor.id} className={`card ${cardClass}`}>
            <h2>{sensor.name}</h2>
            {value !== null ? (
              <>
                <span className="value">{value.toFixed(2)}</span>
                <span className="unit">{sensor.latest.unit}</span>
              </>
            ) : (
              <span className="value" style={{ color: '#666' }}>--</span>
            )}
            <p style={{ marginTop: '10px', color: '#666', fontSize: '0.85rem' }}>
              {sensor.location} | {sensor.gas_type}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default Dashboard;
