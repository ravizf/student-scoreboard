import { useState } from "react";
import "./App.css";

function Header() {
  return (
    <header className="header">
      <h1>Student Scoreboard</h1>
      <p>Manage student scores and pass/fail status</p>
    </header>
  );
}

function StudentRow({ student, onUpdateScore }) {
  const status = student.score >= 40 ? "Pass" : "Fail";

  return (
    <tr>
      <td>{student.name}</td>
      <td>
        <input
          type="number"
          min="0"
          max="100"
          value={student.score}
          onChange={(e) => onUpdateScore(student.id, e.target.value)}
          className="score-input"
        />
      </td>
      <td>
        <span className={status === "Pass" ? "pass" : "fail"}>
          {status}
        </span>
      </td>
    </tr>
  );
}

function StudentTable({ students, onUpdateScore }) {
  return (
    <div className="table-box">
      <h2>Student List</h2>

      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Score</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <StudentRow
              key={student.id}
              student={student}
              onUpdateScore={onUpdateScore}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "" || score === "") {
      alert("Please enter student name and score");
      return;
    }

    if (score < 0 || score > 100) {
      alert("Score must be between 0 and 100");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      score: Number(score),
    };

    onAddStudent(newStudent);

    setName("");
    setScore("");
  }

  return (
    <div className="form-box">
      <h2>Add New Student</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter score"
          min="0"
          max="100"
          value={score}
          onChange={(e) => setScore(e.target.value)}
        />

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Ravi", score: 85 },
    { id: 2, name: "Aman", score: 35 },
    { id: 3, name: "Priya", score: 72 },
  ]);

  function handleUpdateScore(id, newScore) {
    setStudents(
      students.map((student) =>
        student.id === id
          ? { ...student, score: Number(newScore) }
          : student
      )
    );
  }

  function handleAddStudent(newStudent) {
    setStudents([...students, newStudent]);
  }

  return (
    <div className="app">
      <Header />

      <main className="container">
        <AddStudentForm onAddStudent={handleAddStudent} />

        <StudentTable
          students={students}
          onUpdateScore={handleUpdateScore}
        />
      </main>
    </div>
  );
}

export default App;
