
import { createContext, useContext, useState, useEffect } from 'react';

// 1. Create Context
const EmployeeContext = createContext();

// 2. Create Provider
export function EmployeeProvider({ children }) {

    // Employee data
    const [employees, setEmployees] = useState(() => {
        const savedEmployees = localStorage.getItem('employees');
        return savedEmployees ? JSON.parse(savedEmployees) : [];
    });

    // Modal state
    const [showModal, setShowModal] = useState(false);

    // Store employee being edited
    const [editingEmployee, setEditingEmployee] = useState(null);

    // Save employees to localStorage
    useEffect(() => {
        localStorage.setItem('employees', JSON.stringify(employees));
    }, [employees]);

    // Open modal for adding employee
    const openAddModal = () => {
        setEditingEmployee(null);
        setShowModal(true);
    };

    // Open modal for editing employee
    const openEditModal = (employee) => {
        setEditingEmployee(employee);
        setShowModal(true);
    };

    // Close modal
    const closeModal = () => {
        setShowModal(false);
        setEditingEmployee(null);
    };

    // Reset form trigger
    const [resetTrigger, setResetTrigger] = useState(0);

    // Reset form function
    const resetForm = () => {
        setResetTrigger((prev) => prev + 1);
    };

    // Add or update employee
    const saveEmployee = (employee) => {

        if (editingEmployee) {

            // Update employee
            setEmployees((prevEmployees) =>
                prevEmployees.map((emp) =>
                    emp.id === editingEmployee.id
                        ? { ...employee, id: emp.id }
                        : emp
                )
            );

        } else {

            // Add new employee
            const newEmployee = {
                ...employee,
                id: Date.now()
            };

            setEmployees((prevEmployees) => [
                ...prevEmployees,
                newEmployee
            ]);
        }

        closeModal();
    };

    // Delete employee
    const deleteEmployee = (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (confirmDelete) {
            setEmployees((prevEmployees) =>
                prevEmployees.filter((emp) => emp.id !== id)
            );
        }
    };

    // 3. Share values through Provider
    return (
        <EmployeeContext.Provider
            value={{
                employees,
                showModal,
                editingEmployee,
                resetTrigger,
                openAddModal,
                openEditModal,
                closeModal,
                saveEmployee,
                deleteEmployee,
                resetForm
            }}
        >
            {children}
        </EmployeeContext.Provider>
    );
}

// 4. Custom Hook
export function useEmployees() {
    return useContext(EmployeeContext);
}
