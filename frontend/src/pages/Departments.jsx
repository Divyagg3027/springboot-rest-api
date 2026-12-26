
import { useEffect, useState } from 'react';
import api from '../services/api';
import './Departments.css';

function Departments() {
    const [departments, setDepartments] = useState([]);
    const [departmentName, setDepartmentName] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchDepartments();
    }, []);

    const fetchDepartments = async () => {
        try {
            const response = await api.get('/api/departments');
            setDepartments(response.data);
        } catch (err) {
            setError('Unable to load departments.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            await api.post('/api/departments', {
                departmentName: departmentName
            });

            setDepartmentName('');
            setSuccess('Department added successfully!');
            fetchDepartments();
        } catch (err) {
            setError('Unable to add department.');
        }
    };

    return (
        <div className="departments-container">
            <h1>Department Management</h1>
            <p className="departments-subtitle">
                Manage academic departments in CampusFlow.
            </p>

            {error && <p className="department-error">{error}</p>}
            {success && <p className="department-success">{success}</p>}

            <div className="department-form-card">
                <h2>Add New Department</h2>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Enter department name"
                        value={departmentName}
                        onChange={(e) => setDepartmentName(e.target.value)}
                        required
                    />

                    <button type="submit">Add Department</button>
                </form>
            </div>

            <div className="department-list-card">
                <h2>Department Records</h2>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Department Name</th>
                        </tr>
                    </thead>

                    <tbody>
                        {departments.map((department) => (
                            <tr key={department.id}>
                                <td>{department.id}</td>
                                <td>{department.departmentName}</td>
                            </tr>
                        ))}

                        {departments.length === 0 && (
                            <tr>
                                <td colSpan="2">No departments found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Departments;
