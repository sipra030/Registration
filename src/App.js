import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Reactproject from './components/Reactproject/Reactproject';
import Dashboard from './components/Reactproject/Dashboard'; // ✅ import your Dashboard

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Reactproject />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
