const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

const urlRoutes = require('./routes/url.routes.js');
app.use("/api/url", urlRoutes);
app.use("/s", urlRoutes); 

module.exports = app;   