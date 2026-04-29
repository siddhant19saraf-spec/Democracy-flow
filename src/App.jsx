import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Timeline from './pages/Timeline';
import Flashcards from './pages/Flashcards';
import Quiz from './pages/Quiz';
import ChatAssistant from './pages/ChatAssistant';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/assistant" element={<ChatAssistant />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
