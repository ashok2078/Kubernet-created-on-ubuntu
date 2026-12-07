
const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

const pool = new Pool({
  host: '127.0.0.1',
  user: 'postgres',
  password: process.env.DB_PASSWORD || 'mysecretpassword',
  database: 'postgres',
  port: 5432,
});

app.get('/', async (req, res) => {
  let client;

  try {
    client = await pool.connect();
    const result = await client.query('SELECT NOW() AS db_time');

    const dbTime = new Date(result.rows[0].db_time).toLocaleString();

    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Kubernetes Node.js Dashboard</title>

<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  min-height: 100vh;
  background: linear-gradient(135deg, #071426, #102d50, #123c65);
  color: #fff;
  padding: 30px 20px;
}

.container {
  max-width: 1050px;
  margin: auto;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 65px;
}

.logo {
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -1px;
}

.logo span {
  color: #38bdf8;
}

.badge {
  background: rgba(34,197,94,.12);
  color: #4ade80;
  border: 1px solid rgba(74,222,128,.3);
  padding: 10px 17px;
  border-radius: 30px;
  font-size: 13px;
  font-weight: 600;
}

.hero {
  text-align: center;
  margin-bottom: 50px;
}

.hero .tag {
  color: #38bdf8;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 20px;
}

.hero h1 {
  font-size: clamp(34px, 6vw, 58px);
  font-weight: 800;
  letter-spacing: -2px;
  line-height: 1.15;
  margin-bottom: 20px;
}

.hero h1 span {
  background: linear-gradient(90deg, #38bdf8, #818cf8);
  -webkit-background-clip: text;
  color: transparent;
}

.hero p {
  color: #b6c9df;
  font-size: 16px;
  line-height: 1.8;
}

.cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
}

.card {
  background: rgba(255,255,255,.07);
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 20px;
  padding: 30px;
  backdrop-filter: blur(15px);
  transition: .3s;
}

.card:hover {
  transform: translateY(-5px);
  background: rgba(255,255,255,.11);
  border-color: #38bdf8;
}

.card-icon {
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  font-size: 25px;
  background: rgba(56,189,248,.15);
  margin-bottom: 22px;
}

.card h3 {
  font-size: 19px;
  margin-bottom: 12px;
}

.card p {
  color: #a9bfd6;
  font-size: 14px;
  line-height: 1.7;
}

.status {
  display: inline-block;
  margin-top: 18px;
  color: #4ade80;
  font-size: 13px;
  font-weight: 700;
}

.time-card {
  grid-column: 1 / -1;
  text-align: center;
  background: linear-gradient(120deg, rgba(37,99,235,.25), rgba(56,189,248,.12));
}

.time {
  font-size: clamp(18px, 3vw, 25px);
  font-weight: 700;
  color: #7dd3fc;
  margin-top: 15px;
}

footer {
  margin-top: 60px;
  padding: 25px 10px;
  text-align: center;
  border-top: 1px solid rgba(255,255,255,.12);
  color: #91a9c3;
  font-size: 13px;
  line-height: 2;
}

footer strong {
  color: #38bdf8;
}

@media(max-width: 650px) {
  header {
    margin-bottom: 45px;
  }

  .cards {
    grid-template-columns: 1fr;
  }

  .time-card {
    grid-column: auto;
  }

  .hero h1 {
    letter-spacing: -1px;
  }
}
</style>
</head>

<body>
<div class="container">

  <header>
    <div class="logo">☁ K8S<span>NODE</span></div>
    <div class="badge">● APPLICATION ONLINE</div>
  </header>

  <section class="hero">
    <div class="tag">Cloud Native Application</div>

    <h1>
      Welcome to <span>Kubernetes</span><br>
      Node.js Platform
    </h1>

    <p>
      A modern application powered by Node.js, Express.js
      and PostgreSQL running on Kubernetes.
    </p>
  </section>

  <section class="cards">

    <div class="card">
      <div class="card-icon">🚀</div>
      <h3>Node.js Application</h3>
      <p>
        High-performance backend application
        powered by Node.js and Express framework.
      </p>
      <div class="status">● Running Successfully</div>
    </div>

    <div class="card">
      <div class="card-icon">☸️</div>
      <h3>Kubernetes Platform</h3>
      <p>
        Cloud-native deployment designed for
        scalability, reliability and availability.
      </p>
      <div class="status">● Application Responding</div>
    </div>

    <div class="card">
      <div class="card-icon">🐘</div>
      <h3>PostgreSQL Database</h3>
      <p>
        Connected to PostgreSQL database server
        and successfully executed SQL query.
      </p>
      <div class="status">● Database Connected</div>
    </div>

    <div class="card">
      <div class="card-icon">🔐</div>
      <h3>Backend Services</h3>
      <p>
        Express API services are active and
        communicating with the database.
      </p>
      <div class="status">● Services Operational</div>
    </div>

    <div class="card time-card">
      <div class="card-icon" style="margin: auto auto 20px;">🕒</div>
      <h3>Live Database Server Time</h3>
      <p>Successfully retrieved from PostgreSQL</p>
      <div class="time">${dbTime}</div>
    </div>

  </section>

  <footer>
    <p>Designed & Developed by <strong>Ashok</strong></p>
    <p>Node.js • Express.js • PostgreSQL • Kubernetes</p>
    <p>© ${new Date().getFullYear()} K8S Node Platform. All Rights Reserved.</p>
  </footer>

</div>
</body>
</html>
    `);

  } catch (err) {
    console.error(err);
    res.status(500).send(`
      <h1>Database Connection Error</h1>
      <p>${err.message.replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;',
        '"': '&quot;', "'": '&#39;'
      })[c])}</p>
    `);
  } finally {
    if (client) client.release();
  }
});

app.listen(port, () => {
  console.log('App running on port ' + port);
});
