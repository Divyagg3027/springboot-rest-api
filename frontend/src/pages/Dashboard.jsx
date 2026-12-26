
import { useState } from 'react';
import Students from './Students';
import Departments from './Departments';
import './Dashboard.css';

function Dashboard({ onLogout }) {
    const [activePage, setActivePage] = useState('Dashboard');

    return (
        <div className="dashboard-container">

            <aside className="sidebar">
                <h2>CampusFlow</h2>
                <p className="sidebar-subtitle">Student Management</p>

                <nav>
                    <div
                        className={`nav-item ${activePage === 'Dashboard' ? 'active' : ''}`}
                        onClick={() => setActivePage('Dashboard')}
                    >
                        Dashboard
                    </div>

                    <div
                        className={`nav-item ${activePage === 'Students' ? 'active' : ''}`}
                        onClick={() => setActivePage('Students')}
                    >
                        Students
                    </div>

                    <div
                        className={`nav-item ${activePage === 'Departments' ? 'active' : ''}`}
                        onClick={() => setActivePage('Departments')}
                    >
                        Departments
                    </div>

                    <div className="nav-item">
                        Admin
                    </div>
                </nav>

                <button className="logout-button" onClick={onLogout}>
                    Logout
                </button>
            </aside>

            <main className="dashboard-main">

                {activePage === 'Dashboard' && (
                    <>
                        <header className="dashboard-header">
                            <h1>Dashboard</h1>
                            <p>Welcome to CampusFlow!</p>
                        </header>

                        <section className="welcome-section">
                            <h2>Welcome Back!</h2>
                            <p>
                                Manage your students and departments
                                efficiently from one place.
                            </p>
                        </section>

                        <section className="dashboard-cards">

                            <div
                                className="dashboard-card"
                                onClick={() => setActivePage('Students')}
                                style={{ cursor: 'pointer' }}
                            >
                                <h3>Students</h3>
                                <p>Manage student records and information.</p>
                            </div>

                            <div
                                className="dashboard-card"
                                onClick={() => setActivePage('Departments')}
                                style={{ cursor: 'pointer' }}
                            >
                                <h3>Departments</h3>
                                <p>View and manage academic departments.</p>
                            </div>

                            <div className="dashboard-card">
                                <h3>Admin</h3>
                                <p>Access administrator features.</p>
                            </div>

                        </section>
                    </>
                )}

                {activePage === 'Students' && <Students />}

                {activePage === 'Departments' && <Departments />}

            </main>
        </div>
    );
}

export default Dashboard;
