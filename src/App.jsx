import { Routes, Route } from 'react-router-dom';

import Navbar from './components/layouts/Navbar';

import Home from './components/pages/home';
import Courses from './components/pages/courses';
import Projects from './components/pages/projects';
import Contact from './components/pages/contact';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;