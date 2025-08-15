const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const url = 'mongodb://127.0.0.1:27017';
const dbName = 'todoDB';

let db;

MongoClient.connect(url, { useUnifiedTopology: true })
  .then(client => {
    console.log('Connected to MongoDB');
    db = client.db(dbName);
  })
  .catch(err => console.error(err));

// Get all todos
app.get('/todos', async (req, res) => {
  const todos = await db.collection('todos').find().toArray();
  res.json(todos);
});

// Add a todo
app.post('/todos', async (req, res) => {
  const result = await db.collection('todos').insertOne({ text: req.body.text });
  res.json(result.ops[0]);
});

// Delete a todo
app.delete('/todos/:id', async (req, res) => {
  await db.collection('todos').deleteOne({ _id: new ObjectId(req.params.id) });
  res.json({ message: 'Deleted' });
});

app.listen(3000, () => console.log('Server running on port 3000'));
