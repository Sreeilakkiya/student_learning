import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hi there! 👋 How can I help you learn today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const suggestedQuestions = [
    '📚 What should I study today?',
    '❓ Explain calculus to me',
    '✅ Quiz me on history',
    '🎯 What topics am I weak in?'
  ];

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { type: 'user', text }]);
    setInputValue('');

    // Simulate bot typing
    setIsTyping(true);
    setTimeout(() => {
      const botResponse = generateBotResponse(text);
      setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  const generateBotResponse = (userMessage) => {
    const responses = {
      'calculus': '📊 Calculus is the study of change! It includes derivatives (rate of change) and integrals (accumulation). Want me to explain derivatives first?',
      'history': '🏛️ History is fascinating! What time period interests you? Ancient, Medieval, or Modern?',
      'quiz': '🎯 Great! Let\'s test your knowledge. What is 5 × 12?',
      'weak': '💪 Based on your progress, you\'re finding Calculus a bit tricky. Let\'s focus on the basics together!',
      'study': '📖 Based on your level, I recommend: 1) Algebra Review 2) Geometry Practice 3) Quiz Challenge'
    };

    for (let key in responses) {
      if (userMessage.toLowerCase().includes(key)) {
        return responses[key];
      }
    }

    return '🤔 That\'s interesting! Tell me more, or try asking about a specific subject!';
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button 
        className={`chatbot-button ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Open AI Chatbot"
      >
        <span className="chatbot-icon">💬</span>
        {!isOpen && <span className="chatbot-badge">1</span>}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window">
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-content">
              <div className="chatbot-avatar">🤖</div>
              <div>
                <h3>LearnBot AI</h3>
                <p className="status">Always here to help</p>
              </div>
            </div>
            <button 
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.type}`}>
                {msg.type === 'bot' && <span className="message-avatar">🤖</span>}
                <div className="message-content">
                  <p>{msg.text}</p>
                </div>
                {msg.type === 'user' && <span className="message-avatar">👤</span>}
              </div>
            ))}
            
            {isTyping && (
              <div className="message bot">
                <span className="message-avatar">🤖</span>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions (if no messages) */}
          {messages.length <= 1 && !isTyping && (
            <div className="chatbot-suggestions">
              <p>Quick suggestions:</p>
              <div className="suggestion-buttons">
                {suggestedQuestions.map((q, idx) => (
                  <button 
                    key={idx}
                    className="suggestion-btn"
                    onClick={() => handleSendMessage(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="chatbot-input-area">
            <input
              type="text"
              placeholder="Ask me anything..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSendMessage(inputValue);
                }
              }}
              className="chatbot-input"
            />
            <button 
              className="chatbot-send"
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim()}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
