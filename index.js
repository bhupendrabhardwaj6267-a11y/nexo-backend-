const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let users = [];

app.get('/', (req, res) => {
  res.send('Nexo Backend Chal Raha Hai');
});

app.get('/users', (req, res) => {
  res.json(users);
});

app.post('/users', (req, res) => {
  users.push(req.body);
  res.json({ success: true });
});

app.delete('/users/:id', (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.json({ success: true, message: 'Delete ho gaya' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server chal raha hai'));
