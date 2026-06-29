import './App.css';
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import Footer from './components/Footer';
import {
  HashRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import About from './components/About';

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      document.body.style.transition = 'all 0.3s ease';
    }
    else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
    }
  }
  const showAlert = (message, type) => {

    setAlert({
      msg: message,
      type: type
    });

    setTimeout(() => {
      setAlert(null);
    }, 2000);

  };
  return (
    <Router>
      <Navbar
        title="TextIQ"
        home="Home"
        about="About"
        mode={mode}
        toggleMode={toggleMode}
      />
      <Alert alert={alert} />
      <div className="container my-3">

        <Routes>

          <Route
            path="/"
            element={
              <TextForm
                heading="Enter the text to analyse below"
                mode={mode}
                showAlert={showAlert}
              />
            }
          />

          <Route
            path="/about"
            element={<About mode={mode} />}
          />

        </Routes>

      </div>
      <Footer mode={mode} />
    </Router>
  );
}

export default App;
