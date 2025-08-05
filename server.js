import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import router from './router/Register.js';
import router2 from './router/Login.js';
import user from './user.json' assert { type: 'json' };

import fs from 'fs';
import path from 'path';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// app.get('/api/user', (req, res) => {
//     console.log('GET /api/user hit!');
//     res.json(user);
// })

app.get('/api/user', (req, res) => {
    const filePath = path.join(path.resolve(), 'user.json');
    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) return res.status(500).json({ error: 'Failed to load data' });
        res.json(JSON.parse(data));
    });
});

app.use('/api', router);
app.use('/api', router2);

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
})

mongoose.connect(process.env.MONGO_URL).then(() => console.log("MongoDb connection successfully"))
    .catch((error) => console.log("MongoDb connection failed", error));

app.listen(process.env.PORT, () => {
    console.log(`Server is running at ${process.env.PORT}`);
})

