-- MySQL schema for Digital Resource (enhanced)

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200),
  email VARCHAR(255) UNIQUE,
  password VARCHAR(255),
  role ENUM('user','admin') DEFAULT 'user',
  balance BIGINT DEFAULT 0,
  active TINYINT DEFAULT 1,
  created_at DATETIME
);

CREATE TABLE IF NOT EXISTS likes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  item VARCHAR(255),
  amount BIGINT DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS withdrawals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  amount BIGINT,
  status ENUM('pending','approved','rejected') DEFAULT 'pending',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admin_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  admin_email VARCHAR(255),
  action VARCHAR(500),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS analytics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  metric VARCHAR(100),
  value INT,
  day DATE
);

-- Company payment account (where users will pay into)
CREATE TABLE IF NOT EXISTS payment_accounts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bank_name VARCHAR(255),
  account_name VARCHAR(255),
  account_number VARCHAR(100),
  currency VARCHAR(10) DEFAULT 'NGN',
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- User payout details (where user receives transfers)
CREATE TABLE IF NOT EXISTS payout_details (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  bank_name VARCHAR(255),
  account_name VARCHAR(255),
  account_number VARCHAR(100),
  swift_code VARCHAR(100),
  currency VARCHAR(10) DEFAULT 'NGN',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY user_unique (user_id)
);


-- Password reset tokens (simple)
CREATE TABLE IF NOT EXISTS password_resets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  token VARCHAR(255),
  expires_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS proofs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  filename VARCHAR(255),
  related_type VARCHAR(100),
  related_id INT,
  status ENUM('pending','approved','rejected') DEFAULT 'pending',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);


-- Refresh tokens for cookie-based auth
CREATE TABLE IF NOT EXISTS refresh_tokens (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  token VARCHAR(255),
  expires_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
