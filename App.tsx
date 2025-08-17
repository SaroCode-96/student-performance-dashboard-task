import React, { useState, useEffect } from 'react';
import { Student, Theme, View } from './types';
import { INITIAL_STUDENTS } from './constants';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import Subjects from './components/Subjects';
import Toast from './components/Toast';

const App: React.FC = () => {
    const [theme, setTheme] = useState<Theme>(() => {
        const savedTheme = localStorage.getItem('theme') as Theme;
        return savedTheme || Theme.Light;
    });

    const [students, setStudents] = useState<Student[]>(() => {
        const savedStudents = localStorage.getItem('students');
        return savedStudents ? JSON.parse(savedStudents) : INITIAL_STUDENTS;
    });

    const [activeView, setActiveView] = useState<View>(() => {
        const savedView = localStorage.getItem('activeView') as View;
        return Object.values(View).includes(savedView) ? savedView : View.Dashboard;
    });
    
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    useEffect(() => {
        localStorage.setItem('theme', theme);
        if (theme === Theme.Dark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('students', JSON.stringify(students));
    }, [students]);

    useEffect(() => {
        localStorage.setItem('activeView', activeView);
    }, [activeView]);

    const addStudent = (student: Omit<Student, 'id'>) => {
        // Find the highest existing SID number
        const maxId = students.reduce((max, s) => {
            const idNum = parseInt(s.registeredId.split('-')[1] || '0', 10);
            return idNum > max ? idNum : max;
        }, 0);

        // Generate the new ID, e.g., SID-011
        const newRegisteredId = `SID-${String(maxId + 1).padStart(3, '0')}`;

        const newStudent = {
            ...student,
            id: `s${Date.now()}`,
            registeredId: newRegisteredId // Overwrite with generated ID
        };
        setStudents(prev => [newStudent, ...prev]);
        setToastMessage('Student added successfully!');
    };

    const updateStudent = (updatedStudent: Student) => {
        setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
        setToastMessage('Student updated successfully!');
    };

    const deleteStudent = (studentId: string) => {
        setStudents(prev => prev.filter(s => s.id !== studentId));
        setToastMessage('Student deleted successfully!');
    };

    const renderView = () => {
        switch (activeView) {
            case View.Dashboard:
                return <Dashboard students={students} />;
            case View.Students:
                return <Students students={students} addStudent={addStudent} updateStudent={updateStudent} deleteStudent={deleteStudent} />;
            case View.Subjects:
                return <Subjects students={students} />;
            default:
                return <Dashboard students={students} />;
        }
    };
    
    return (
        <div className="flex h-screen bg-secondary-light dark:bg-primary-dark text-text-light dark:text-text-dark font-sans transition-colors duration-300">
            <Sidebar activeView={activeView} setActiveView={setActiveView} isOpen={isSidebarOpen} setOpen={setSidebarOpen} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header theme={theme} setTheme={setTheme} toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-8">
                    {renderView()}
                </main>
            </div>
            {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage('')} />}
        </div>
    );
};

export default App;