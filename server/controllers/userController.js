const db = require('../config/db');

// Get all users
exports.getAllUsers = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT user_id, full_name, email, phone, created_at FROM USERS');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Create user
exports.createUser = async (req, res) => {
    const { full_name, email, password, phone } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO USERS (full_name, email, password_hash, phone) VALUES (?, ?, ?, ?)',
            [full_name, email, password, phone] // In a real app, hash the password!
        );
        res.status(211).json({ user_id: result.insertId, full_name, email, phone });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update user
exports.updateUser = async (req, res) => {
    const { full_name, email, phone } = req.body;
    try {
        await db.query(
            'UPDATE USERS SET full_name = ?, email = ?, phone = ? WHERE user_id = ?',
            [full_name, email, phone, req.params.id]
        );
        res.json({ message: 'User updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Change Password
exports.changePassword = async (req, res) => {
    const { new_password } = req.body;
    try {
        await db.query(
            'UPDATE USERS SET password_hash = ? WHERE user_id = ?',
            [new_password, req.params.id] // In a real app, hash the password!
        );
        res.json({ message: 'Password changed successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete user
exports.deleteUser = async (req, res) => {
    try {
        await db.query('DELETE FROM USERS WHERE user_id = ?', [req.params.id]);
        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
