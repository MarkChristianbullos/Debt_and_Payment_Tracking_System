const mysql = require('mysql2/promise');
require('dotenv').config();

async function seed() {
    let connection;
    try {
        console.log('Checking database and seeding...');

        // 1. Connect without database first to ensure database exists
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            port: process.env.DB_PORT || 3306,
        });

        await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'debt_tracker_db'}`);
        await connection.query(`USE ${process.env.DB_NAME || 'debt_tracker_db'}`);

        // 2. Create tables if they don't exist
        await connection.query(`
            CREATE TABLE IF NOT EXISTS USERS (
                user_id INT AUTO_INCREMENT PRIMARY KEY,
                full_name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                phone VARCHAR(20),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS DEBTORS (
                debtor_id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT,
                full_name VARCHAR(255) NOT NULL,
                contact_info TEXT,
                address TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES USERS(user_id) ON DELETE CASCADE
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS DEBTS (
                debt_id INT AUTO_INCREMENT PRIMARY KEY,
                debtor_id INT,
                user_id INT,
                total_amount DECIMAL(15, 2) NOT NULL,
                remaining_balance DECIMAL(15, 2) NOT NULL,
                interest_rate DECIMAL(5, 2) DEFAULT 0.00,
                due_date DATE,
                status ENUM('pending', 'partially_paid', 'paid', 'overdue') DEFAULT 'pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (debtor_id) REFERENCES DEBTORS(debtor_id) ON DELETE CASCADE,
                FOREIGN KEY (user_id) REFERENCES USERS(user_id) ON DELETE CASCADE
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS PAYMENTS (
                payment_id INT AUTO_INCREMENT PRIMARY KEY,
                debt_id INT,
                amount_paid DECIMAL(15, 2) NOT NULL,
                payment_date DATE DEFAULT (CURRENT_DATE),
                payment_method VARCHAR(50),
                notes TEXT,
                FOREIGN KEY (debt_id) REFERENCES DEBTS(debt_id) ON DELETE CASCADE
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS REMINDERS (
                reminder_id INT AUTO_INCREMENT PRIMARY KEY,
                debt_id INT,
                reminder_date DATE NOT NULL,
                message TEXT,
                status ENUM('pending', 'sent', 'read') DEFAULT 'pending',
                FOREIGN KEY (debt_id) REFERENCES DEBTS(debt_id) ON DELETE CASCADE
            )
        `);

        // 3. Check if user with ID 1 exists
        const [users] = await connection.query('SELECT * FROM USERS WHERE user_id = 1');
        
        if (users.length === 0) {
            console.log('No default user found. Creating Admin User (ID: 1)...');
            await connection.query(`
                INSERT INTO USERS (user_id, full_name, email, password_hash, phone) 
                VALUES (1, 'Admin User', 'admin@example.com', 'admin123', '09123456789')
            `);
            console.log('Default user created successfully!');
        } else {
            console.log('Default user already exists.');
        }

        console.log('Seeding complete!');
    } catch (err) {
        console.error('Error during seeding:', err.message);
    } finally {
        if (connection) await connection.end();
    }
}

module.exports = seed;
