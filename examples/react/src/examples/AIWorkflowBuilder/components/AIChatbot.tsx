import { memo, useState } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AIChatbotProps {
  onGenerateWorkflow: (prompt: string) => void;
}

function AIChatbot({ onGenerateWorkflow }: AIChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hi! I can help you build workflows. Try asking me:\n\n• "Scrape emails from a website"\n• "Fetch data from an API"\n• "Transform and filter data"\n\nWhat would you like to create?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const response = generateResponse(input);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsTyping(false);

      // Auto-generate workflow if it's a workflow request
      if (input.toLowerCase().includes('scrape') || 
          input.toLowerCase().includes('fetch') || 
          input.toLowerCase().includes('get data')) {
        onGenerateWorkflow(input);
      }
    }, 1000);
  };

  const generateResponse = (prompt: string) => {
    const lower = prompt.toLowerCase();
    
    if (lower.includes('scrape') || lower.includes('extract')) {
      return '✨ I\'ll create a web scraping workflow for you! The workflow will:\n\n1. 🕷️ Scrape the website\n2. 📊 Extract the data you need\n3. 📤 Output the results\n\nGenerating workflow now...';
    }
    
    if (lower.includes('api') || lower.includes('fetch')) {
      return '🚀 Creating an API workflow! This will:\n\n1. 🌐 Call the API endpoint\n2. ⚙️ Transform the response\n3. 📤 Output the data\n\nBuilding your workflow...';
    }
    
    return 'I can help you create workflows! Try describing what you want to automate, like:\n\n• "Scrape product prices from a website"\n• "Fetch user data from an API"\n• "Extract emails and phone numbers"';
  };

  return (
    <div style={{
      width: '400px',
      background: '#1a1a1a',
      borderLeft: '1px solid #2a2a2a',
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }}>
      {/* Header */}
      <div style={{
        padding: '20px',
        borderBottom: '1px solid #2a2a2a'
      }}>
        <h3 style={{ margin: 0, fontSize: '16px', color: '#ececec', fontWeight: 600 }}>
          🤖 AI Assistant
        </h3>
        <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#6e6e6e' }}>
          Describe what you want to build
        </p>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start'
            }}
          >
            <div style={{
              maxWidth: '85%',
              padding: '12px 16px',
              borderRadius: '12px',
              background: msg.role === 'user' ? '#10a37f' : '#2a2a2a',
              color: '#ececec',
              fontSize: '13px',
              lineHeight: '1.6',
              whiteSpace: 'pre-wrap'
            }}>
              {msg.content}
            </div>
          </div>
        ))}
        {isTyping && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#6e6e6e',
            fontSize: '13px'
          }}>
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
            AI is thinking...
          </div>
        )}
      </div>

      {/* Input */}
      <div style={{
        padding: '20px',
        borderTop: '1px solid #2a2a2a'
      }}>
        <div style={{
          display: 'flex',
          gap: '8px'
        }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Describe your workflow..."
            style={{
              flex: 1,
              padding: '12px 16px',
              background: '#2a2a2a',
              border: '1px solid #3a3a3a',
              borderRadius: '8px',
              color: '#ececec',
              fontSize: '13px',
              outline: 'none'
            }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            style={{
              padding: '12px 16px',
              background: input.trim() ? '#10a37f' : '#2a2a2a',
              border: 'none',
              borderRadius: '8px',
              color: 'white',
              cursor: input.trim() ? 'pointer' : 'not-allowed',
              fontSize: '16px'
            }}
          >
            ↑
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(AIChatbot);
