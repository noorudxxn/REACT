import React from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const students = ["Alexa", "Riya", "Rahul", "Glen"];

  return (
    <div>
      <h1>Student List</h1>

      {students.map((name) => (
        <p key={name}>
          <Link to={`/student/${name}`}>{name}</Link>
        </p>
      ))}

      <button onClick={() => navigate('/student/Riya')}>
        Go to Default Student
      </button>
    </div>
  );
}

function Student() {
  const { name } = useParams();

  return (
    <div>
      <h1>Welcome, {name}!</h1>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student/:name" element={<Student />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;