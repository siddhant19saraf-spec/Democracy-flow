import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, FileText, CheckSquare, Megaphone, CheckCircle2, BarChart3 } from 'lucide-react';
import './Timeline.css';

const timelineEvents = [
  {
    id: 1,
    phase: "Notification",
    title: "Election Notification",
    description: "The President or Governor issues a notification calling upon the constituencies to elect members. The Election Commission announces the schedule.",
    icon: <Calendar size={24} />,
    color: "var(--primary-color)"
  },
  {
    id: 2,
    phase: "Nomination",
    title: "Filing of Nominations",
    description: "Candidates file their nomination papers along with an affidavit declaring their assets, criminal records, and educational qualifications.",
    icon: <FileText size={24} />,
    color: "#4ade80"
  },
  {
    id: 3,
    phase: "Scrutiny",
    title: "Scrutiny & Withdrawal",
    description: "The Returning Officer scrutinizes the nominations. Candidates can also withdraw their names within a specified period.",
    icon: <CheckSquare size={24} />,
    color: "#facc15"
  },
  {
    id: 4,
    phase: "Campaign",
    title: "Election Campaigning",
    description: "Candidates campaign to win voters. The Model Code of Conduct is strictly enforced. Campaigning stops 48 hours before polling.",
    icon: <Megaphone size={24} />,
    color: "#f472b6"
  },
  {
    id: 5,
    phase: "Polling",
    title: "Polling Day",
    description: "Voters cast their votes using Electronic Voting Machines (EVMs) and VVPATs at designated polling stations.",
    icon: <CheckCircle2 size={24} />,
    color: "var(--secondary-color)"
  },
  {
    id: 6,
    phase: "Counting",
    title: "Counting & Results",
    description: "Votes are counted under tight security. The candidate with the highest number of votes in a constituency is declared the winner.",
    icon: <BarChart3 size={24} />,
    color: "var(--accent-color)"
  }
];

const Timeline = () => {
  return (
    <div className="timeline-container">
      <div className="page-header text-center">
        <h2>The Electoral <span className="gradient-text">Journey</span></h2>
        <p>A step-by-step look at how an Indian election unfolds.</p>
      </div>

      <div className="timeline">
        {timelineEvents.map((event, index) => (
          <motion.div 
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            key={event.id}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
          >
            <div className="timeline-content glass-panel">
              <div className="phase-badge" style={{ backgroundColor: event.color }}>
                {event.phase}
              </div>
              <div className="timeline-icon" style={{ color: event.color }}>
                {event.icon}
              </div>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
