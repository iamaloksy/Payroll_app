------------------------------------------------------------
-- CREATE DATABASE
------------------------------------------------------------
CREATE DATABASE IF NOT EXISTS payroll;
USE payroll;

------------------------------------------------------------
-- CREATE DEPARTMENT TABLE
------------------------------------------------------------u
CREATE TABLE department (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(50),
    manager VARCHAR(50)
);

------------------------------------------------------------
-- CREATE EMPLOYEE TABLE (SAFE VERSION)
------------------------------------------------------------
CREATE TABLE employee (
    emp_id INT PRIMARY KEY,
    name VARCHAR(50),
    dept_id INT,
    phone VARCHAR(15),
    join_date DATE,   -- No DEFAULT because MariaDB throws error
    FOREIGN KEY (dept_id) REFERENCES department(dept_id)
);

------------------------------------------------------------
-- CREATE SALARY TABLE
------------------------------------------------------------
CREATE TABLE salary (
    emp_id INT PRIMARY KEY,
    basic INT,
    allowance INT,
    pf INT,
    tax INT,
    gross INT,
    net INT,
    FOREIGN KEY (emp_id) REFERENCES employee(emp_id)
);

------------------------------------------------------------
-- CREATE DEDUCTIONS TABLE
------------------------------------------------------------
CREATE TABLE deductions (
    emp_id INT PRIMARY KEY,
    pf INT,
    tax INT,
    other_deduction INT,
    FOREIGN KEY (emp_id) REFERENCES employee(emp_id)
);

------------------------------------------------------------
-- INSERT SAMPLE DATA — DEPARTMENT
------------------------------------------------------------
INSERT INTO department (dept_id, dept_name, manager) VALUES
(1, 'HR', 'Amit Kumar'),
(2, 'Finance', 'Riya Sharma'),
(3, 'IT', 'Vikram Singh'),
(4, 'Admin', 'Neha Verma');

------------------------------------------------------------
-- INSERT EMPLOYEES — join_date using CURDATE()
------------------------------------------------------------
INSERT INTO employee (emp_id, name, dept_id, phone, join_date) VALUES
(1, 'Alok', 3, '9876543210', CURDATE()),
(2, 'Riya', 2, '9876500011', CURDATE()),
(3, 'Vikram', 3, '9876500022', CURDATE());

------------------------------------------------------------
-- INSERT SALARY DATA
------------------------------------------------------------
INSERT INTO salary (emp_id, basic, allowance, pf, tax, gross, net) VALUES
(1, 30000, 5000, 2000, 1000, 35000, 32000),
(2, 25000, 4000, 1500, 800, 29000, 26700);

------------------------------------------------------------
-- INSERT DEDUCTION DATA
------------------------------------------------------------
INSERT INTO deductions (emp_id, pf, tax, other_deduction) VALUES
(1, 2000, 1000, 0),
(2, 1500, 800, 200);

------------------------------------------------------------
-- FINAL PAYROLL REPORT QUERY (TEST)
------------------------------------------------------------
SELECT 
    e.emp_id,
    e.name,
    d.dept_name,
    COALESCE(s.gross, 0) AS gross,
    COALESCE(s.net, 0) AS net
FROM employee e
JOIN department d ON e.dept_id = d.dept_id
LEFT JOIN salary s ON e.emp_id = s.emp_id
ORDER BY e.emp_id;


