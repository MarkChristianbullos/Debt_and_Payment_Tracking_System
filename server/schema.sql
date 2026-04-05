CREATE DATABASE IF NOT EXISTS debt_tracker_db;
USE debt_tracker_db;

CREATE TABLE USERS (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE DEBTORS (
    debtor_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    full_name VARCHAR(255) NOT NULL,
    contact_info TEXT,
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES USERS(user_id) ON DELETE CASCADE
);

CREATE TABLE DEBTS (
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
);

CREATE TABLE PAYMENTS (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    debt_id INT,
    amount_paid DECIMAL(15, 2) NOT NULL,
    payment_date DATE DEFAULT (CURRENT_DATE),
    payment_method VARCHAR(50),
    notes TEXT,
    FOREIGN KEY (debt_id) REFERENCES DEBTS(debt_id) ON DELETE CASCADE
);

CREATE TABLE REMINDERS (
    reminder_id INT AUTO_INCREMENT PRIMARY KEY,
    debt_id INT,
    reminder_date DATE NOT NULL,
    message TEXT,
    status ENUM('pending', 'sent', 'read') DEFAULT 'pending',
    FOREIGN KEY (debt_id) REFERENCES DEBTS(debt_id) ON DELETE CASCADE
);
