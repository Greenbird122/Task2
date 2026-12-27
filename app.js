const express = require('express');
const app = express();

const {requireLogin} =require('./middleware/auth');
const deliveryRoutes =require('./routes/deliveries');
const reportRoutes = require('./routes/reports');

app.use(express.json());
app.use(requireLogin);

app.use('/api/deliveries', deliveryRoutes);
app.use('/api/reports', reportRoutes);

app.listen(3000);