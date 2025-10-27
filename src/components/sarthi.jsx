import React from 'react';

const ChatbotButton = () => {
  const handleClick = () => {
    // Logic to open the chatbot or initiate chat
    alert("Chatbot opened!");
  };

  return (
    <button 
      className="fixed bottom-5 right-5 w-16 h-16 rounded-full bg-blue-600 text-white shadow-lg text-3xl animate-bounce"
      onClick={handleClick}
    >
      💬
    </button>
  );
};

export default ChatbotButton;