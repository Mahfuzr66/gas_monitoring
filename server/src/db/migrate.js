require('dotenv').config({ path: '../.env' });
const { pool } = require('./index');

const migrate = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS gas_readings (
        id SERIAL PRIMARY KEY,
        sensor_id VARCHAR(50) NOT NULL,
        gas_type VARCHAR(50) NOT NULL,
        value DECIMAL(10, 4) NOT NULL,
        unit VARCHAR(20) NOT NULL,
        location VARCHAR(100),
        timestamp TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS sensors (
        id SERIAL PRIMARY KEY,
        sensor_id VARCHAR(50) UNIQUE NOT NULL,
        name VARCHAR(100) NOT NULL,
        location VARCHAR(100),
        gas_type VARCHAR(50) NOT NULL,
        status VARCHAR(20) DEFAULT 'active',
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS alerts (
        id SERIAL PRIMARY KEY,
        sensor_id VARCHAR(50) NOT NULL,
        gas_type VARCHAR(50) NOT NULL,
        value DECIMAL(10, 4) NOT NULL,
        threshold DECIMAL(10, 4) NOT NULL,
        severity VARCHAR(20) NOT NULL,
        message TEXT,
        acknowledged BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );

      CREATE INDEX IF NOT EXISTS idx_gas_readings_sensor_id ON gas_readings(sensor_id);
      CREATE INDEX IF NOT EXISTS idx_gas_readings_timestamp ON gas_readings(timestamp);
      CREATE INDEX IF NOT EXISTS idx_alerts_sensor_id ON alerts(sensor_id);
    `);

    console.log('Migration completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
};

migrate();
