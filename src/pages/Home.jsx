import React from 'react';
import { motion } from 'framer-motion';
import { Vote, Users, ShieldCheck, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <div className="home-container">
      <motion.div 
        className="hero-section"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="hero-content glass-panel">
          <h1>The Festival of <span className="gradient-text">Democracy</span></h1>
          <p>
            Welcome to your comprehensive guide to the Indian Electoral System. 
            Understand the process, know your rights, and make your vote count.
          </p>
          <div className="hero-actions">
            <Link to="/timeline" className="btn btn-primary">Explore Timeline</Link>
            <Link to="/quiz" className="btn btn-secondary">Take a Quiz</Link>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="features-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="feature-card glass-panel" variants={itemVariants}>
          <div className="icon-wrapper"><Vote size={32} /></div>
          <h3>The Voting Process</h3>
          <p>Learn how Electronic Voting Machines (EVMs) and VVPATs work to ensure a fair and transparent election.</p>
        </motion.div>

        <motion.div className="feature-card glass-panel" variants={itemVariants}>
          <div className="icon-wrapper"><Users size={32} /></div>
          <h3>Types of Elections</h3>
          <p>Understand the difference between Lok Sabha (General), Vidhan Sabha (State), and local body elections.</p>
        </motion.div>

        <motion.div className="feature-card glass-panel" variants={itemVariants}>
          <div className="icon-wrapper"><ShieldCheck size={32} /></div>
          <h3>Election Commission</h3>
          <p>Discover the role of the ECI in enforcing the Model Code of Conduct and conducting free and fair polls.</p>
        </motion.div>

        <motion.div className="feature-card glass-panel" variants={itemVariants}>
          <div className="icon-wrapper"><MapPin size={32} /></div>
          <h3>Your Constituency</h3>
          <p>Find out how constituencies are delimited and how your local representative fits into the larger democratic framework.</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Home;
