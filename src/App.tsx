import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Board from './pages/Board';
import './App.css';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/board" element={<Board />} />
        {/* при переходе на `/` перенаправляет на `/board` */}
        <Route path="/" element={<Navigate to="/board" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
