const express = require('express');
const cors = require('cors');
const app = express();
const db = require('./Config/dbconnection');

const practiceRoutes = require('./Routes/PracticeRoutes');

app.use(cors()); 
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'], // allow both
  credentials: true
}));

app.use((req, res, next) => {
  console.log('Incoming request origin:', req.headers.origin);
  next();
});


app.use(express.json());

app.use('/api', practiceRoutes);

const port = 8000;
app.listen(port, () => console.log(`✅ Server running at http://localhost:${port}`));

db.sync({ 
    alter: true 
});