import React from 'react';

const leftbar = () => {
  return (
    <aside className="bg-white md:sticky md:top-20 rounded-lg p-3 md:block hidden">
      <nav className="text-base space-y-1">
        <a className="block px-3 py-2 rounded hover:bg-gray-100" href="#">File FIR</a>
        <a className="block px-3 py-2 rounded hover:bg-gray-100" href="#">Rural Complaint</a>
        <a className="block px-3 py-2 rounded hover:bg-gray-100" href="#">Suggestion to Government</a>
        <a className="block px-3 py-2 rounded hover:bg-gray-100" href="#">Complaint Against Govt</a>
        <a className="block px-3 py-2 rounded hover:bg-gray-100" href="#">Good Deeds • Aura Points</a>
        <a className="block px-3 py-2 rounded hover:bg-gray-100" href="#">Women Safety</a>
        <a className="block px-3 py-2 rounded hover:bg-gray-100" href="#">Mental Health Helpline</a>
      </nav>
    </aside>
  );
};

export default leftbar;