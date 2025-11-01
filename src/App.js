import React, { useState } from "react";
import "./App.css";

function App() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [form, setForm] = useState({
    name: "",
    subject: "",
    rating: "",
    comments: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.subject || !form.rating || !form.comments) {
      alert("Please fill out all fields!");
      return;
    }
    setFeedbackList([...feedbackList, form]);
    setForm({ name: "", subject: "", rating: "", comments: "" });
  };

  return (
    <div className="App">
      <h1>🎓 Student Feedback Form</h1>
      <form className="feedback-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
        />
        <select name="rating" value={form.rating} onChange={handleChange}>
          <option value="">Rate the Subject</option>
          <option value="Excellent">Excellent</option>
          <option value="Good">Good</option>
          <option value="Average">Average</option>
          <option value="Poor">Poor</option>
        </select>
        <textarea
          name="comments"
          placeholder="Your feedback..."
          value={form.comments}
          onChange={handleChange}
        ></textarea>
        <button type="submit">Submit Feedback</button>
      </form>

      <h2>📝 Submitted Feedback</h2>
      {feedbackList.length === 0 ? (
        <p>No feedback submitted yet.</p>
      ) : (
        <ul className="feedback-list">
          {feedbackList.map((fb, index) => (
            <li key={index} className="feedback-card">
              <h3>{fb.name}</h3>
              <p><strong>Subject:</strong> {fb.subject}</p>
              <p><strong>Rating:</strong> {fb.rating}</p>
              <p><strong>Comments:</strong> {fb.comments}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
