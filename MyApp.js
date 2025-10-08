import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './style.css'; 
import Task from "./Task";
import Home from "./Home"; 

function MyApp() {
  const [tasks, setTasks] = useState([]);

  // Function to add a new task to the list
  function addTask(newTask) {
    setTasks(prevTasks => [...prevTasks, newTask]);
  }

  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <Link to="/Home" className="nav-link">Home</Link>
          <Link to="/Task" className="nav-link">Add Task</Link>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/Home" element={<Home tasks={tasks} />} />
            <Route path="/Task" element={<Task addTask={addTask} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default MyApp;
