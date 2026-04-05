const db = require('../config/db');

// Get all debtors
exports.getAllDebtors = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM DEBTORS ORDER BY full_name ASC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get single debtor
exports.getDebtorById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM DEBTORS WHERE debtor_id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Debtor not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Create debtor
exports.createDebtor = async (req, res) => {
    const { user_id, full_name, contact_info, address } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO DEBTORS (user_id, full_name, contact_info, address) VALUES (?, ?, ?, ?)',
            [user_id, full_name, contact_info, address]
        );
        res.status(201).json({ debtor_id: result.insertId, user_id, full_name, contact_info, address });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update debtor
exports.updateDebtor = async (req, res) => {
    const { full_name, contact_info, address } = req.body;
    try {
        await db.query(
            'UPDATE DEBTORS SET full_name = ?, contact_info = ?, address = ? WHERE debtor_id = ?',
            [full_name, contact_info, address, req.params.id]
        );
        res.json({ message: 'Debtor updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete debtor
exports.deleteDebtor = async (req, res) => {
    try {
        await db.query('DELETE FROM DEBTORS WHERE debtor_id = ?', [req.params.id]);
        res.json({ message: 'Debtor deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
