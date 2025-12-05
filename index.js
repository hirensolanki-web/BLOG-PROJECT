require("dotenv").config();
const express  = require('express');
const app = express();
const cors = require('cors');
const connection = require('./db');
const usersRoute = require('./Router/Router');
const authRoute = require('./Router/authrou');

// connect to database
connection();

// middlewares
app.use(cors());
app.use(express.json());

app.use('/api/users', usersRoute);
app.use('/api/auth', authRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT ,()=>{
    console.log(`Server is running on port ${PORT}`);
})