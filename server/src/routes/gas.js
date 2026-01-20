const express = require('express');
const db = require('../db');

const router = express.Router();

// Get all readings with optional filters
router.get('/readings', async (req, res) => {
  try {
    const { sensor_id, gas_type, limit = 100 } = req.query;
    let query = 'SELECT * FROM gas_readings WHERE 1=1';
    const params = [];

    if (sensor_id) {
      params.push(sensor_id);
      query += ` AND sensor_id = $${params.length}`;
    }
    if (gas_type) {
      params.push(gas_type);
      query += ` AND gas_type = $${params.length}`;
    }

    params.push(parseInt(limit));
    query += ` ORDER BY timestamp DESC LIMIT $${params.length}`;

    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add new reading
router.post('/readings', async (req, res) => {
  try {
    const { sensor_id, gas_type, value, unit, location } = req.body;
    const result = await db.query(
      `INSERT INTO gas_readings (sensor_id, gas_type, value, unit, location)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [sensor_id, gas_type, value, unit, location]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all sensors
router.get('/sensors', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM sensors ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add new sensor
router.post('/sensors', async (req, res) => {
  try {
    const { sensor_id, name, location, gas_type } = req.body;
    const result = await db.query(
      `INSERT INTO sensors (sensor_id, name, location, gas_type)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [sensor_id, name, location, gas_type]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all alerts
router.get('/alerts', async (req, res) => {
  try {
    const { acknowledged } = req.query;
    let query = 'SELECT * FROM alerts';
    const params = [];

    if (acknowledged !== undefined) {
      params.push(acknowledged === 'true');
      query += ` WHERE acknowledged = $${params.length}`;
    }

    query += ' ORDER BY created_at DESC';
    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Acknowledge alert
router.patch('/alerts/:id/acknowledge', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      'UPDATE alerts SET acknowledged = TRUE WHERE id = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Alert not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
