const db = require('../config/db');

// Get all payments
exports.getAllPayments = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM PAYMENTS');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Record a payment
exports.recordPayment = async (req, res) => {
    const { debt_id, amount_paid, payment_date, payment_method, notes } = req.body;
    try {
        // Start transaction
        await db.query('START TRANSACTION');

        // Insert payment
        const [result] = await db.query(
            'INSERT INTO PAYMENTS (debt_id, amount_paid, payment_date, payment_method, notes) VALUES (?, ?, ?, ?, ?)',
            [debt_id, amount_paid, payment_date, payment_method, notes]
        );

        // Update debt remaining balance
        const [debt] = await db.query('SELECT remaining_balance FROM DEBTS WHERE debt_id = ?', [debt_id]);
        if (debt.length === 0) {
            await db.query('ROLLBACK');
            return res.status(404).json({ message: 'Debt not found' });
        }

        const newBalance = debt[0].remaining_balance - amount_paid;
        const newStatus = newBalance <= 0 ? 'paid' : 'partially_paid';

        await db.query(
            'UPDATE DEBTS SET remaining_balance = ?, status = ? WHERE debt_id = ?',
            [newBalance, newStatus, debt_id]
        );

        await db.query('COMMIT');
        res.status(211).json({ payment_id: result.insertId, ...req.body });
    } catch (err) {
        await db.query('ROLLBACK');
        res.status(500).json({ error: err.message });
    }
};
