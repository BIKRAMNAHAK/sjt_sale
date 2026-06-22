CREATE DATABASE IF NOT EXISTS sjt_sale;
USE sjt_sale;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  mobile VARCHAR(20) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'staff') DEFAULT 'staff',
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS places (
  id INT AUTO_INCREMENT PRIMARY KEY,
  place_name VARCHAR(100) NOT NULL,
  taluka VARCHAR(100),
  district VARCHAR(100),
  state VARCHAR(100),
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS units (
  id INT AUTO_INCREMENT PRIMARY KEY,
  unit_name VARCHAR(80) NOT NULL,
  short_name VARCHAR(20) NOT NULL,
  decimal_point INT DEFAULT 0,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(150) NOT NULL,
  mobile VARCHAR(20),
  place_id INT,
  opening_balance DECIMAL(12,2) DEFAULT 0.00,
  address TEXT,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_customers_place FOREIGN KEY (place_id) REFERENCES places(id) ON UPDATE CASCADE ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  item_name VARCHAR(150) NOT NULL,
  unit_id INT,
  sale_rate DECIMAL(12,2) DEFAULT 0.00,
  hsn_code VARCHAR(40),
  opening_stock DECIMAL(12,3) DEFAULT 0.000,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_items_unit FOREIGN KEY (unit_id) REFERENCES units(id) ON UPDATE CASCADE ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS trucks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  truck_number VARCHAR(30) NOT NULL UNIQUE,
  driver_name VARCHAR(100),
  driver_mobile VARCHAR(20),
  capacity VARCHAR(50),
  owner_name VARCHAR(100),
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  attendance_date DATE NOT NULL,
  in_time DATETIME,
  out_time DATETIME,
  face_image VARCHAR(255),
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  location_address TEXT,
  status ENUM('in', 'out') DEFAULT 'in',
  remarks VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_attendance_user FOREIGN KEY (user_id) REFERENCES users(id) ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS sale_entries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  invoice_no VARCHAR(50) NOT NULL UNIQUE,
  sale_date DATE NOT NULL,
  customer_id INT NOT NULL,
  item_id INT NOT NULL,
  truck_id INT,
  quantity DECIMAL(12,3) NOT NULL DEFAULT 0.000,
  rate DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  amount DECIMAL(12,2) GENERATED ALWAYS AS (quantity * rate) STORED,
  remarks TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_sale_customer FOREIGN KEY (customer_id) REFERENCES customers(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sale_item FOREIGN KEY (item_id) REFERENCES items(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_sale_truck FOREIGN KEY (truck_id) REFERENCES trucks(id) ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT fk_sale_user FOREIGN KEY (created_by) REFERENCES users(id) ON UPDATE CASCADE ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS payment_receives (
  id INT AUTO_INCREMENT PRIMARY KEY,
  receipt_no VARCHAR(50) NOT NULL UNIQUE,
  payment_date DATE NOT NULL,
  customer_id INT NOT NULL,
  amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  payment_mode ENUM('cash', 'upi', 'bank', 'cheque', 'other') DEFAULT 'cash',
  reference_no VARCHAR(100),
  note TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_payment_customer FOREIGN KEY (customer_id) REFERENCES customers(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_payment_user FOREIGN KEY (created_by) REFERENCES users(id) ON UPDATE CASCADE ON DELETE SET NULL
);

CREATE OR REPLACE VIEW payment_report_view AS
SELECT
  pr.id,
  pr.receipt_no,
  pr.payment_date,
  c.customer_name,
  c.mobile,
  pr.payment_mode,
  pr.reference_no,
  pr.amount,
  pr.note
FROM payment_receives pr
JOIN customers c ON c.id = pr.customer_id;

CREATE OR REPLACE VIEW sale_report_view AS
SELECT
  se.id,
  se.invoice_no,
  se.sale_date,
  c.customer_name,
  i.item_name,
  u.short_name AS unit,
  t.truck_number,
  se.quantity,
  se.rate,
  se.amount,
  se.remarks
FROM sale_entries se
JOIN customers c ON c.id = se.customer_id
JOIN items i ON i.id = se.item_id
LEFT JOIN units u ON u.id = i.unit_id
LEFT JOIN trucks t ON t.id = se.truck_id;

CREATE OR REPLACE VIEW customer_ledger_view AS
SELECT
  c.id AS customer_id,
  c.customer_name,
  'opening' AS entry_type,
  NULL AS entry_no,
  NULL AS entry_date,
  c.opening_balance AS debit,
  0.00 AS credit,
  'Opening Balance' AS narration
FROM customers c
UNION ALL
SELECT
  se.customer_id,
  c.customer_name,
  'sale' AS entry_type,
  se.invoice_no AS entry_no,
  se.sale_date AS entry_date,
  se.amount AS debit,
  0.00 AS credit,
  CONCAT('Sale Entry - ', i.item_name) AS narration
FROM sale_entries se
JOIN customers c ON c.id = se.customer_id
JOIN items i ON i.id = se.item_id
UNION ALL
SELECT
  pr.customer_id,
  c.customer_name,
  'payment' AS entry_type,
  pr.receipt_no AS entry_no,
  pr.payment_date AS entry_date,
  0.00 AS debit,
  pr.amount AS credit,
  CONCAT('Payment Receive - ', pr.payment_mode) AS narration
FROM payment_receives pr
JOIN customers c ON c.id = pr.customer_id;

CREATE INDEX idx_customers_name ON customers(customer_name);
CREATE INDEX idx_items_name ON items(item_name);
CREATE INDEX idx_sale_date ON sale_entries(sale_date);
CREATE INDEX idx_sale_customer ON sale_entries(customer_id);
CREATE INDEX idx_payment_date ON payment_receives(payment_date);
CREATE INDEX idx_payment_customer ON payment_receives(customer_id);
CREATE INDEX idx_attendance_user_date ON attendance(user_id, attendance_date);

INSERT INTO users (name, mobile, password_hash, role)
VALUES ('Admin', '9999999999', 'change_this_password_hash', 'admin')
ON DUPLICATE KEY UPDATE name = VALUES(name);
