import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Sermons from './pages/SermonsPage';
import Events from './pages/Events';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import PlanVisit from './pages/PlanVisit';
import MainLayout from './layouts/MainLayout';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/sermons" element={<Sermons />} />
          <Route path="/events" element={<Events />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/plan-visit" element={<PlanVisit />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;