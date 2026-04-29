import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Clock, BookOpen, BrainCircuit, MessageSquareText } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <nav className="sidebar glass-panel">
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="chakra-icon">❂</div>
        </div>
        <h2>Democracy<br/><span className="gradient-text">India</span></h2>
      </div>
      
      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Home size={20} />
            <span>Overview</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/timeline" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Clock size={20} />
            <span>Process Timeline</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/flashcards" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <BookOpen size={20} />
            <span>Key Terms</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/quiz" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <BrainCircuit size={20} />
            <span>Knowledge Check</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/assistant" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <MessageSquareText size={20} />
            <span>AI Assistant</span>
          </NavLink>
        </li>
      </ul>
      
      <div className="sidebar-footer">
        <p>Know Your Rights. Vote Wisely.</p>
      </div>
    </nav>
  );
};

export default Sidebar;
