const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Import Seeding
const seed = require('./seed');

async function startServer() {
    await seed();

    app.use(cors());
    app.use(express.json());

    app.get('/', (req, res) => {
        res.send('Debt Tracking System API is running...');
    });

    // Import Routes
    const debtorRoutes = require('./routes/debtors');
    const debtRoutes = require('./routes/debts');
    const paymentRoutes = require('./routes/payments');
    const userRoutes = require('./routes/users');
    const reminderRoutes = require('./routes/reminders');

    app.use('/api/debtors', debtorRoutes);
    app.use('/api/debts', debtRoutes);
    app.use('/api/payments', paymentRoutes);
    app.use('/api/users', userRoutes);
    app.use('/api/reminders', reminderRoutes);

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

startServer();
