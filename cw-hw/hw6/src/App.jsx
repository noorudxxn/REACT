import React, { useState } from "react";
import './App.css';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "John", rollno: "101", className: "10A" },
    { id: 2, name: "Alice", rollno: "102", className: "10B" },
    { id: 3, name: "David", rollno: "103", className: "10A" }
  ]);

  const [name, setName] = useState("");
  const [rollno, setRollno] = useState("");
  const [className, setClassName] = useState("");

  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editRollno, setEditRollno] = useState("");
  const [editClass, setEditClass] = useState("");

  // Add Student
  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "" || rollno.trim() === "" || className.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    const exists = students.some(
      (student) => student.rollno === rollno
    );

    if (exists) {
      alert("Roll number already exists");
      return;
    }

    const newStudent = {
      id: students.length + 1,
      name: name,
      rollno: rollno,
      className: className
    };

    setStudents([...students, newStudent]);

    setName("");
    setRollno("");
    setClassName("");
  };

  // Delete Student
  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  // Edit Student
  const handleEdit = (student) => {
    setEditId(student.id);
    setEditName(student.name);
    setEditRollno(student.rollno);
    setEditClass(student.className);
  };

  // Save Edited Student
  const handleSave = (id) => {
    if (
      editName.trim() === "" ||
      editRollno.trim() === "" ||
      editClass.trim() === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const exists = students.some(
      (student) =>
        student.rollno === editRollno && student.id !== id
    );

    if (exists) {
      alert("Roll number already exists");
      return;
    }

    const updatedStudents = students.map((student) =>
      student.id === id
        ? {
            ...student,
            name: editName,
            rollno: editRollno,
            className: editClass
          }
        : student
    );

    setStudents(updatedStudents);
    setEditId(null);
  };

  // Cancel Editing
  const handleCancel = () => {
    setEditId(null);
  };

  // Search Students
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Student List Management</h1>

      {/* Add Student Form */}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Roll Number"
          value={rollno}
          onChange={(e) => setRollno(e.target.value)}
        />

        <input
          type="text"
          placeholder="Class"
          value={className}
          onChange={(e) => setClassName(e.target.value)}
        />

        <button type="submit">Add Student</button>
      </form>

      <br />

      {/* Search Student */}

      <input
        type="text"
        placeholder="Search student by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      {/* Student Table */}

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Student Name</th>
            <th>Roll Number</th>
            <th>Class</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.length === 0 ? (
            <tr>
              <td colSpan="5">No students found</td>
            </tr>
          ) : (
            filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>

                <td>
                  {editId === student.id ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    student.name
                  )}
                </td>

                <td>
                  {editId === student.id ? (
                    <input
                      value={editRollno}
                      onChange={(e) => setEditRollno(e.target.value)}
                    />
                  ) : (
                    student.rollno
                  )}
                </td>

                <td>
                  {editId === student.id ? (
                    <input
                      value={editClass}
                      onChange={(e) => setEditClass(e.target.value)}
                    />
                  ) : (
                    student.className
                  )}
                </td>

                <td>
                  {editId === student.id ? (
                    <>
                      <button onClick={() => handleSave(student.id)}>
                        Save
                      </button>

                      <button onClick={handleCancel}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => handleEdit(student)}>
                        Edit
                      </button>

                      <button onClick={() => handleDelete(student.id)}>
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
