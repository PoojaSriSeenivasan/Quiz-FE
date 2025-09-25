import React from 'react';
import AddQuestionForm from '../components/AddQuestionForm';
import StudentResults from '../Pages/StudentResults';
import '../css/AdminDashboard.css'; // Create this CSS file

const AdminPanel = () => {
  return (
    <div className="admin-dashboard">
      <div className="left-panel">
        <AddQuestionForm />
      </div>
      <div className="right-panel">
        <StudentResults />
      </div>
    </div>
  );
};

export default AdminPanel;
