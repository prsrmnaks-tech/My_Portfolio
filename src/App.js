import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Projects from './components/Projects';
import Achievements from './Achievements';
import Contact from './components/contact';

function App() {
  return (
    <div className="App">
      <Navbar />

      {/* Main Banner Section */}
      <Banner />
      
      {/* Skills Section */}
      <Skills />

      <Projects />

      <Achievements />

      <Certificates />
      
      <Contact />
      
      {/* You can add more sections below */}
      {/* <About /> */}
      {/* <Projects /> */}
      {/* <Contact /> */}
    </div>
  );
}

export default App;
