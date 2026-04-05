const db = require('../config/db');

// Get all debts with debtor names
exports.getAllDebts = async (req, res) => {
    try {
        const query = `
            SELECT d.*, dr.full_name as debtor_name 
            FROM DEBTS d 
            JOIN DEBTORS dr ON d.debtor_id = dr.debtor_id
            ORDER BY d.created_at DESC
        `;
        const [rows] = await db.query(query);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Create debt
exports.createDebt = async (req, res) => {
    const { debtor_id, user_id, total_amount, interest_rate, due_date } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO DEBTS (debtor_id, user_id, total_amount, remaining_balance, interest_rate, due_date, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [debtor_id, user_id, total_amount, total_amount, interest_rate || 0, due_date, 'pending']
        );
        res.status(211).json({ debt_id: result.insertId, ...req.body, remaining_balance: total_amount });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update debt (partial or full)
exports.updateDebt = async (req, res) => {
    const { total_amount, remaining_balance, interest_rate, due_date, status } = req.body;
    try {
        await db.query(
            'UPDATE DEBTS SET total_amount = ?, remaining_balance = ?, interest_rate = ?, due_date = ?, status = ? WHERE debt_id = ?',
            [total_amount, remaining_balance, interest_rate, due_date, status, req.params.id]
        );
        res.json({ message: 'Debt updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete debt
exports.deleteDebt = async (req, res) => {
    try {
        await db.query('DELETE FROM DEBTS WHERE debt_id = ?', [req.params.id]);
        res.json({ message: 'Debt deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
