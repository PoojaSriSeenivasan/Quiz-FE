// pages/StudentResults.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../css/StudentResult.css';
import Swal from 'sweetalert2'

const StudentResults = () => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchResults = async () => {
      const res = await axios.get('/api/admin/result');
      // console.log(res.data);
      setResults(res.data);
    };
    fetchResults();
  }, []);

 const handleDelete = async (id) => {
  const result = await Swal.fire({
    title: 'Are you sure?',
    text: 'Do you really want to delete this result?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'Cancel',
  });

  if (result.isConfirmed) {
    try {
      await axios.delete(`/api/admin/result/${id}`);
      setResults(prev => prev.filter(r => r._id !== id));

      Swal.fire({
        title: 'Deleted!',
        text: 'The result has been deleted.',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error('Delete failed:', err);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to delete the result.',
        icon: 'error',
        confirmButtonText: 'OK',
      });
    }
  }
};

  return (
    <div className="results-container">
      <h2>Student Scores</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Score</th>
            <th>Correct</th>
            <th>Incorrect</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r, idx) => (
            <tr key={idx}>
              <td>{r.user?.name || 'UnKnown'}</td>
              <td>{r.score}</td>
              <td>{r.correctQuestions.length}</td>
              <td>{r.incorrectQuestions.length}</td>
              <td>
                <button className="delete-btn" onClick={() => handleDelete(r._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentResults;
