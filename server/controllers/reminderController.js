const db = require('../config/db');

// Get all reminders with associated debt details (debtor name, due date)
exports.getAllReminders = async (req, res) => {
    try {
        const query = `
            SELECT r.*, d.full_name as debtor_name, d.due_date 
            FROM REMINDERS r 
            JOIN DEBTS db ON r.debt_id = db.debt_id
            JOIN DEBTORS d ON db.debtor_id = d.debtor_id
            ORDER BY r.reminder_date DESC
        `;
        const [rows] = await db.query(query);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
