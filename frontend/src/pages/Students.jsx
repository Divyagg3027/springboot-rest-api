
import { useEffect, useState } from 'react';
import api from '../services/api';
import './Students.css';

function Students() {

    const [students, setStudents] = useState([]);
    const [departments, setDepartments] = useState([]);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        age: '',
        departmentId: ''
    });

    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState('');

    // Load students and departments
    useEffect(() => {
        fetchStudents();
        fetchDepartments();
    }, []);

    // Get all students
    const fetchStudents = async () => {
        try {
            const response = await api.get('/api/students');
            setStudents(response.data);
        } catch (err) {
            setError('Unable to load students.');
        }
    };

    // Get all departments
    const fetchDepartments = async () => {
        try {
            const response = await api.get('/api/departments');
            setDepartments(response.data);
        } catch (err) {
            setError('Unable to load departments.');
        }
    };

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Add or update student
    const handleSubmit = async (e) => {

        e.preventDefault();
        setError('');

        const studentData = {
            name: formData.name,
            email: formData.email,
            age: Number(formData.age),
            departmentId: Number(formData.departmentId)
        };

        try {

            if (editingId) {

                await api.put(
                    `/api/students/${editingId}`,
                    studentData
                );

            } else {

                await api.post('/api/students', studentData);

            }

            setFormData({
                name: '',
                email: '',
                age: '',
                departmentId: ''
            });

            setEditingId(null);

            fetchStudents();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to save student.'
            );
        }
    };

    // Edit student
    const handleEdit = (student) => {

        setFormData({
            name: student.name,
            email: student.email,
            age: student.age,
            departmentId: student.department?.id || ''
        });

        setEditingId(student.id);

    };

    // Delete student
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this student?'
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await api.delete(`/api/students/${id}`);

            fetchStudents();

        } catch (err) {
            setError('Unable to delete student.');
        }
    };

    // Cancel editing
    const handleCancel = () => {

        setEditingId(null);

        setFormData({
            name: '',
            email: '',
            age: '',
            departmentId: ''
        });

    };

    return (

        <div className="students-container">

            <h1>Student Management</h1>

            <p className="students-subtitle">
                Add, update, view and delete student records.
            </p>

            {error && (
                <p className="students-error">{error}</p>
            )}

            <div className="student-form-card">

                <h2>
                    {editingId ? 'Update Student' : 'Add New Student'}
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Student Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        minLength="3"
                        maxLength="50"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="age"
                        placeholder="Age"
                        value={formData.age}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="departmentId"
                        value={formData.departmentId}
                        onChange={handleChange}
                        required
                    >

                        <option value="">
                            Select Department
                        </option>

                        {departments.map((department) => (

                            <option
                                key={department.id}
                                value={department.id}
                            >
                                {department.departmentName}
                            </option>

                        ))}

                    </select>

                    <button type="submit">
                        {editingId ? 'Update Student' : 'Add Student'}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                    )}

                </form>

            </div>

            <div className="student-table-card">

                <h2>Student Records</h2>

                <div className="table-wrapper">

                    <table>

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Age</th>
                                <th>Department</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {students.map((student) => (

                                <tr key={student.id}>

                                    <td>{student.id}</td>
                                    <td>{student.name}</td>
                                    <td>{student.email}</td>
                                    <td>{student.age}</td>

                                    <td>
                                        {student.department?.departmentName || 'Not assigned'}
                                    </td>

                                    <td>

                                        <button
                                            className="edit-button"
                                            onClick={() => handleEdit(student)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() => handleDelete(student.id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                            {students.length === 0 && (
                                <tr>
                                    <td colSpan="6">
                                        No students found.
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Students;
