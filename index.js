const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

const pool = new Pool({
  host: 'postgres-server',
  user: 'postgres',
  password: 'mysecretpassword',
  database: 'postgres',
  port: 5432,
});

app.get('/', async (req, res) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    client.release();
    res.send('Hello from Node.js running on Kubernetes! Database Time: Created by Ashok' + result.rows[0].now);
  } catch (err) {
    console.error(err);
    res.status(500).send('Database connection error: ' + err.message);
  }
});

app.listen(port, () => {
  console.log('App running on port ' + port);
});
