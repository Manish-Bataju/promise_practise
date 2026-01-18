import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

const app = express();

const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
    { id: 3, name: 'Charlie', email: 'charlie@example.com' },
    { id: 4, name: 'Manish', email: 'manish@example.com' }
];

dotenv.config({ quiet: true });

mongoose.connect(process.env.DB_URL).then((val) => {

  app.listen(5000, () => {
    console.log('DB connected and Server is running on port 5000');
  });

}).catch((err) => {
  console.log(err);
});

// app.use(express.json());

//define a simple route
app.get('/', (req, res)=>{
    res.send('Hello Manish, this is earth World!');
})

app.post('/users', (req, res)=>{
    res.send('user created successfully');
})

app.get('/users/:id', (req, res)=>{
    const user = users.find(u => u.id === parseInt(req.params.id));
    user ? res.json(user) : res.status(404).send('user not found');
})

app.put('/users/:id', (req,res)=>{
    const userId = parseInt(req.params.id);
    // logic to upodate the user details
    const updatedData = req.body;

    const userIndex = users.findIndex(u => u.id === userId);
    userIndex === -1 ?
    res.status(404).send('user not found') :
    users[userIndex] = { ...users[userIndex], ...updatedData};
    res.json(users[userIndex]);
    });      
