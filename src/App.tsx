
import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";
import axios from "axios";
import React, { useState, useEffect } from "react";
import "./App.css";
import WeatherApp from "./components/WeatherApp";
import StudentList from "./components/StudentList";
import StudentDetail from "./components/StudentDetail";
import NewsApp from "./components/NewsApp";
function App() {
  return (
    <Router>
      <div style={{ padding: 20 }}>
        <h1>🎯 Bài thực hành React - TH02</h1>
        <nav>
          <Link to="/weather">Bài 1 - Thời tiết</Link> | {" "}
          <Link to="/students">Bài 2 - Sinh viên</Link> | {" "}
          <Link to="/news">Bài 3 - Tin tức</Link>
        </nav>
        <hr />


        <Routes>
          <Route path="/weather" element={<WeatherApp />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/news" element={<NewsApp />} />
        </Routes>
      </div>
    </Router>
  );
}


export default App;