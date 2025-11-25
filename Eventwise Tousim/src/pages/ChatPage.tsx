import { useState, useEffect, useRef } from 'react';
import { useStore } from '../store/useStore';
import chatbotService from '../services/chatbotService';
import { Send, Bot, User as UserIcon, Sparkles } from 'lucide-react';

export default function ChatPage() {
  const { chatMessages, addChatMessage, user, events } = useStore();
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  useEffect(() => {
    // Set user context for chatbot
    chatbotService.setUserContext(user, events);
  }, [user, events]);

  useEffect(() => {
    // Welcome message if no messages
    if (chatMessages.length === 0) {
      const welcomeMessage = {
        id: Date.now().toString(),
        text: "Hello! I'm your personal Tamil Nadu tourism assistant. I can help you discover amazing events, manage your budget, and plan the perfect trip! Try asking:\n\n• 'What events are near me?'\n• 'Help me plan my budget'\n• 'Recommend cultural activities'\n• 'Show me free events'\n\nHow can I assist you today?",
        sender: 'bot' as const,
        timestamp: new Date(),
      };
      addChatMessage(welcomeMessage);
    }
  }, []);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user' as const,
      timestamp: new Date(),
    };
    addChatMessage(userMessage);
    setInputMessage('');
    setIsTyping(true);

    // Get bot response
    try {
      const response = await chatbotService.processMessage(inputMessage);
      const botMessage = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'bot' as const,
        timestamp: new Date(),
      };
      addChatMessage(botMessage);
    } catch (error) {
      console.error('Chat error:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
  };

  const suggestions = chatbotService.getSuggestions();

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)]">
      <div className="mb-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">AI Travel Assistant</h2>
        <p className="text-gray-600">Ask me anything about your travel plans</p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto bg-white rounded-xl shadow-md p-4 mb-4 space-y-4">
        {chatMessages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`flex max-w-[80%] ${
                message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div
                className={`flex-shrink-0 ${
                  message.sender === 'user' ? 'ml-2' : 'mr-2'
                }`}
              >
                {message.sender === 'bot' ? (
                  <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center">
                    <Bot size={20} className="text-white" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center">
                    <UserIcon size={20} className="text-white" />
                  </div>
                )}
              </div>
              <div
                className={`px-4 py-3 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-primary-100' : 'text-gray-500'
                  }`}
                >
                  {new Date(message.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center mr-2">
                <Bot size={20} className="text-white" />
              </div>
              <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {chatMessages.length <= 1 && (
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2 flex items-center">
            <Sparkles size={16} className="mr-1" />
            Suggested questions:
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion: string, index: number) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-full transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your message..."
            className="input-field flex-1"
            disabled={isTyping}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isTyping}
            className="btn-primary px-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
