import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Form from "./components/Form";
import Stats from "./components/Stats";
import Table from "./components/Table";

function App() {
  const [students, setStudents] = useState([
    { name: "Aman", score: 78 },
    { name: "Riya", score: 45 },
    { name: "Karan", score: 90 },
    { name: "Neha", score: 68 }
  ]);

  const addStudent = (name, score) => {
    setStudents([...students, { name, score }]);
  };

  const updateScore = (index, newScore) => {
    const updated = [...students];
    updated[index].score = newScore;
    setStudents(updated);
  };

  return (
    <div className="container">
      <Header />
      <Form addStudent={addStudent} />
      <Stats students={students} />
      <Table students={students} updateScore={updateScore} />
    </div>
  );
}

export default App;
