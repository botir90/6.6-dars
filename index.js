const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/auth', require('./src/routes/auth.routes'));
app.use('/api/tasks', require('./src/routes/tasks.routes'));

app.get('/', (req, res) => res.send('TaskFlow API ishlayapti ✅'));

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server: http://localhost:${process.env.PORT}`);
});