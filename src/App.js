// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home   from './pages/Home';
import Create from './pages/Create';
import Edit   from './pages/Edit';

/* --------- 404 (opcional) --------- */
// import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <AppProvider>
        <div className="app">
          <Navbar />

          <main className="main-content">
            <Routes>
              <Route path="/"         element={<Home />} />
              <Route path="/create"   element={<Create />} />
              <Route path="/edit/:id" element={<Edit />} />

              {/* <Route path="*" element={<NotFound />} /> */}
            </Routes>
          </main>

          <Footer />
        </div>
      </AppProvider>
    </Router>
  );
}

export default App;