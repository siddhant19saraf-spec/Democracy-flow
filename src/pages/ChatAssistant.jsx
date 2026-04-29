import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { GoogleGenAI } from '@google/genai';
import './ChatAssistant.css';

const ChatAssistant = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: 'Namaste! I am your Election Assistant. I can help you understand the Indian voting process, voter registration, EVMs, and the roles of the Election Commission. How can I help you today?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setError('');
    
    // Add user message
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // In a real production app, the API call should happen on a backend server
      // to keep the API key secure. We are doing it client-side for demonstration.
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      
      if (!apiKey) {
        throw new Error("API Key is missing. Please create a .env file with VITE_GEMINI_API_KEY.");
      }

      const ai = new GoogleGenAI({ apiKey: apiKey });
      
      const systemPrompt = `You are a knowledgeable, helpful, and neutral assistant specializing in the Indian Electoral System. 
      You should provide accurate information about the Election Commission of India, Lok Sabha, Vidhan Sabha, EVMs, VVPATs, 
      Model Code of Conduct, voter registration, and general democratic processes in India. 
      Keep answers concise, easy to understand, and objective.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `${systemPrompt}\n\nUser: ${userMessage}`
      });

      setMessages(prev => [
        ...prev, 
        { id: Date.now(), role: 'assistant', content: response.text }
      ]);

    } catch (err) {
      console.error("AI Error:", err);
      setError(err.message || 'Failed to get a response. Please try again later.');
      // Remove the optimistic user message if API fails, or keep it and show error below.
      // Keeping it for better UX, just showing error state.
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedQuestions = [
    "How do I register to vote?",
    "What is the difference between Lok Sabha and Rajya Sabha?",
    "How does an EVM work?",
    "What is the Model Code of Conduct?"
  ];

  return (
    <div className="chat-container">
      <div className="chat-header glass-panel">
        <Bot size={28} className="header-icon" />
        <div>
          <h2>Election AI Assistant</h2>
          <p>Ask me anything about the Indian democratic process</p>
        </div>
      </div>

      <div className="chat-messages glass-panel">
        {messages.map((msg) => (
          <motion.div 
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`message-wrapper ${msg.role}`}
          >
            <div className="message-avatar">
              {msg.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
            </div>
            <div className="message-content">
              {msg.content}
            </div>
          </motion.div>
        ))}
        
        {isLoading && (
          <div className="message-wrapper assistant">
            <div className="message-avatar"><Bot size={20} /></div>
            <div className="message-content typing-indicator">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
        
        {error && (
          <div className="error-message">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="suggested-questions">
        {suggestedQuestions.map((q, idx) => (
          <button 
            key={idx} 
            className="suggested-btn glass-panel"
            onClick={() => setInput(q)}
            disabled={isLoading}
          >
            {q}
          </button>
        ))}
      </div>

      <form className="chat-input-form glass-panel" onSubmit={handleSend}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question here..."
          disabled={isLoading}
        />
        <button type="submit" disabled={!input.trim() || isLoading} className="send-btn">
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default ChatAssistant;
