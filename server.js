const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;
const FILE = 'users.json';

app.use(express.json());

app.get('/users', (req, res) => {
  const users = JSON.parse(fs.readFileSync(FILE, 'utf-8'));
  res.json(users);
});

app.get('/users/:id', (req, res) => {
  const users = JSON.parse(fs.readFileSync(FILE, 'utf-8'));
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.json({ message: 'User not found' });
  res.json(user);
});

app.post('/users', (req, res) => {
  const { name, age } = req.body;
  if (!name || !age) return res.json({ message: 'Name and age required' });
  const users = JSON.parse(fs.readFileSync(FILE, 'utf-8'));
  const id = users.length ? users[users.length - 1].id + 1 : 1;
  const newUser = { id, name, age };
  users.push(newUser);
  fs.writeFileSync(FILE, JSON.stringify(users, null, 2));
  res.json(newUser);
});

app.put('/users/:id', (req, res) => {
  const users = JSON.parse(fs.readFileSync(FILE, 'utf-8'));
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.json({ message: 'User not found' });
  if (req.body.name) user.name = req.body.name;
  if (req.body.age) user.age = req.body.age;
  fs.writeFileSync(FILE, JSON.stringify(users, null, 2));
  res.json(user);
});

app.delete('/users/:id', (req, res) => {
  let users = JSON.parse(fs.readFileSync(FILE, 'utf-8'));
  const newUsers = users.filter(u => u.id != req.params.id);
  if (users.length === newUsers.length) return res.json({ message: 'User not found' });
  fs.writeFileSync(FILE, JSON.stringify(newUsers, null, 2));
  res.json({ message: 'User deleted' });
});

app.get('/users/search', (req, res) => {
  const keyword = (req.query.name || '').toLowerCase();
  const users = JSON.parse(fs.readFileSync(FILE, 'utf-8'));
  const results = users.filter(u => u.name.toLowerCase().includes(keyword));
  res.json(results);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
