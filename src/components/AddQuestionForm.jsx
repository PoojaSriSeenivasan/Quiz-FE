import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../css/AddQuestionForm.css';
import Swal from 'sweetalert2'

const AddQuestionForm = () => {
  const [form, setForm] = useState({
    category: '',
    difficulty: '',
    question: '',
    options: ['', '', '', ''],
    correctAnswer: '',
  });

  const [questions, setQuestions] = useState([]);

  const fetchQuestions = async (category, difficulty) => {
    try {
      const res = await axios.get(`/api/questions?category=${category}&difficulty=${difficulty}`);
      setQuestions(res.data);
    } catch (err) {
      console.error('Failed to fetch questions', err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOptionChange = (idx, value) => {
    const newOptions = [...form.options];
    newOptions[idx] = value;
    setForm({ ...form, options: newOptions });
  };

  const handleSubmit = async () => {
    try {
      await axios.post('/api/admin/add-question', form);
      Swal.fire({
  icon: 'success',
  title: 'Success!',
  text: 'Question added successfully!',
  confirmButtonColor: '#28a745',
  timer: 2000,
  showConfirmButton: false,
});
      fetchQuestions(form.category, form.difficulty);
    } catch (err) {
       Swal.fire({
    icon: 'error',
    title: 'Access Denied',
    text: 'You are not authorized. Please register as a user.',
    confirmButtonText: 'Register Now',
    confirmButtonColor: '#e74c3c',
  })
    }
  };

  useEffect(() => {
    if (form.category && form.difficulty) {
      fetchQuestions(form.category, form.difficulty);
    }
  }, [form.category, form.difficulty]);

  return (
    <div className="add-question-form">
      <h2 style={{color:'orange', textAlign:'center'}}>Add New Question</h2>

      <div className="form-group">
        <label>Category:</label>
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="">Select Category</option>
          <option value="Maths">Maths</option>
          <option value="Science">Science</option>
          <option value="Logical">Logical</option>
          <option value="Game">Game</option>
        </select>
      </div>

      <div className="form-group">
        <label>Difficulty:</label>
        <select name="difficulty" value={form.difficulty} onChange={handleChange}>
          <option value="">Select Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div className="form-group">
        <label>Question:</label>
        <textarea name="question" value={form.question} onChange={handleChange} />
      </div>
      <div className="form-group options-group">
  <label>Options:</label>
  <div className="options-grid">
    {form.options.map((opt, idx) => (
      <div className="option-field" key={idx}>
        <label>Option {idx + 1}:</label>
        <input
          type="text"
          value={opt}
          onChange={(e) => handleOptionChange(idx, e.target.value)}
        />
      </div>
    ))}
  </div>
</div>



      <div className="form-group">
        <label>Correct Answer:</label>
        <input name="correctAnswer" value={form.correctAnswer} onChange={handleChange} />
      </div>

      <button  onClick={handleSubmit}>Add Question</button>

      {/* Existing Questions */}
      <div className="existing-questions">
        <h3>Existing Questions ({questions.length})</h3>
        <ol>
          {questions.map((q, idx) => (
            <li key={q._id || idx}>
              <strong>{q.question}</strong>
              <ul>
                {q.options.map((opt, i) => (
                  <li key={i}>{opt}</li>
                ))}
              </ul>
              <p><em>Answer: {q.correctAnswer}</em></p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default AddQuestionForm;
