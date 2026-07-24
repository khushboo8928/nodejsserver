const Employee = require('../models/employeeModel');

const getEmployees = (req, res) => {

    Employee.getAllEmployees((err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error",
                error: err.message
            });
        }

        res.status(200).json(results);

    });

};

const getEmployee = (req, res) => {

    const id = req.params.id;

    Employee.getEmployeeById(id, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error",
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Employee Not Found"
            });
        }

        res.status(200).json(results[0]);

    });

};

const createEmployee = (req, res) => {

    const employee = req.body;

    Employee.addEmployee(employee, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error",
                error: err.message
            });
        }

        res.status(201).json({
            message: "Employee Added Successfully",
            employeeId: result.insertId
        });

    });

};

const updateEmployee = (req, res) => {

    const id = req.params.id;

    const employee = req.body;

    Employee.updateEmployee(id, employee, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Employee Not Found"
            });
        }

        res.status(200).json({
            message: "Employee Updated Successfully"
        });

    });

};

const deleteEmployee = (req, res) => {

    const id = req.params.id;

    Employee.deleteEmployee(id, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Employee Not Found"
            });
        }

        res.status(200).json({
            message: "Employee Deleted Successfully"
        });

    });

};

module.exports = {
    getEmployees,
    getEmployee,
    createEmployee,
    updateEmployee,
    deleteEmployee
};
