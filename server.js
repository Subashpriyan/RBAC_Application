const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

const PORT = process.env.PORT || 5000;

app.use("/api/users", authRoutes);
app.use("/api/members", userRoutes);

app.get('/', (req, res) => res.send({ ok: true, message: 'RBAC API'}));



const start = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected');
        app.listen(PORT, () => 
           console.log(`Server running on http://localhost:${PORT}`));

    } catch (err) {
        console.error(err);
    }
};

start();