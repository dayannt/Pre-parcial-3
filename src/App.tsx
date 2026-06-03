import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomeView } from './views/HomeView';
import { FeaturedView } from './views/FeaturedView';
import { SummaryView } from './views/SummaryView';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* La barra de navegación es compartida por todas las rutas */}
        <Navbar />

        {/* Contenedor principal donde se renderizan las vistas */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route path="/featured" element={<FeaturedView />} />
            <Route path="/summary" element={<SummaryView />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
