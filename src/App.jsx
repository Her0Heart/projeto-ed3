import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AdviceDetails from './pages/AdviceDetails';

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/advice/:id" element={<AdviceDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
