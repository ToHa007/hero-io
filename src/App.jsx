import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar';
import Home from './MainPages/Home';
import Apps from './MainPages/Apps';
import AppDetails from './MainPages/AppDetails';
import Installation from './MainPages/Installation';
import ErrorPage from './MainPages/Error';
import Footer from './component/Footer';


function App() {
  return (
    <Router>
      <Navbar />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apps" element={<Apps />} />
          
          
          <Route path="/app/:id" element={<AppDetails />} />
          
          <Route path="/installation" element={<Installation />} />
          
          
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </main>
<Footer></Footer>

    </Router>
  );
}

export default App;