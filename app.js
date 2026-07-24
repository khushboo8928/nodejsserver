const express = require('express');
const employeeRoutes = require('./routes/employeeRoutes');
require('dotenv').config();

const db = require('./config/db');

const app = express();

app.use(express.json());
app.use('/api', employeeRoutes);

app.get('/', (req, res) => {

    res.send(`
    <html>

    <head>

        <title>Employee Management System</title>

        <style>

            body{

                font-family:Arial;

                background:#f4f4f4;

                text-align:center;

                margin-top:100px;

            }

            h1{

                color:green;

            }

        </style>

    </head>

    <body>

        <h1>🚀 Employee Management System</h1>

        <h2>Welcome Khushboo!</h2>

        <p>Node.js + Express + MySQL</p>

        <p>Application Connected Successfully</p>

    </body>

    </html>
    `);

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(`Server Running on Port ${PORT}`);

});
