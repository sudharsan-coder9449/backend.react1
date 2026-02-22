import React, { useState } from "react";
import "./StudentRegistration.css"

const StudentRegistration = () => {
  const [student, setStudent] = useState({name: "",email: "",course: "",age: ""});

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container">
      <div className="form-box">
        <h2>Student Registration</h2>

        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" value={student.name}onChange={handleChange}/>
          <input type="email" name="email" placeholder="Email" value={student.email}onChange={handleChange}/>
          <input type="text" name="course" placeholder="Course" value={student.course} onChange={handleChange}/>
          <input type="number" name="age" placeholder="Age" value={student.age}onChange={handleChange}/>

          <button type="submit">Register</button>
        </form>

        {submitted &&
          (student.age < 18 ? (
            <p className="error"> Not eligible for course</p>
          ) : (
            <div className="card">
              <h3>Student Details</h3>
              <p>Name: {student.name}</p>
              <p>Email: {student.email}</p>
              <p>Course: {student.course}</p>
              <p>Age: {student.age}</p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default StudentRegistration;
