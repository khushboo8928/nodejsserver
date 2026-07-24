const db = require('../config/db');

const getAllEmployees = (callback) => {

    const sql = "SELECT * FROM employees";

    db.query(sql, callback);

};

const getEmployeeById = (id, callback) => {

    const sql = "SELECT * FROM employees WHERE id = ?";

    db.query(sql, [id], callback);

};

const addEmployee = (employee, callback) => {

    const sql = `
        INSERT INTO employees(name, department, salary)
        VALUES (?, ?, ?)
    `;

    db.query(sql,
        [
            employee.name,
            employee.department,
            employee.salary
        ],
        callback
    );

};

const updateEmployee = (id, employee, callback) => {

    const sql = `
        UPDATE employees
        SET name = ?, department = ?, salary = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            employee.name,
            employee.department,
            employee.salary,
            id
        ],
        callback
    );

};

const deleteEmployee = (id, callback) => {

    const sql = "DELETE FROM employees WHERE id = ?";

    db.query(sql, [id], callback);

};

module.exports = {
    getAllEmployees,
    getEmployeeById,
    addEmployee,
    updateEmployee,
    deleteEmployee
};
