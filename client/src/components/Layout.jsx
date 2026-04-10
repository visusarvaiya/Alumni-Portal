import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="content-area">
        <Navbar />
        <main style={{ marginTop: '20px' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
