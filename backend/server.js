const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./src/routes/authRoutes');
const reservationRoutes = require('./src/routes/reservationRoutes');
const menuRoutes = require('./src/routes/menuRoutes');
const inventoryRoutes = require('./src/routes/inventoryRoutes');
const billRoutes = require('./src/routes/billRoutes');
const dashboardRoutes = require('./src/routes/dashboardRoutes');
const tableRoutes = require('./src/routes/tableRoutes');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/bills', billRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/tables', tableRoutes);

app.get('/', (req, res) => {
    res.send('Buffet Management System API is running...');
});

// Database Connection
const connectDB = require('./src/config/db');
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
