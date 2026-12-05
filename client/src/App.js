import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';

// Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/ScrollToTop';
import ScrollProgress from './components/ScrollProgress';
import FloatingActionBar from './components/FloatingActionBar';

// Pages - Service Selection
import ServiceSelection from './pages/ServiceSelection';

// Pages - Interior (existing)
import Home from './pages/Home';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Services from './pages/Services';
import Consultation from './pages/Consultation';
import OurProcess from './pages/OurProcess';
import InteriorProjects from './pages/interior/InteriorProjects';
import Quote from './pages/Quote';
import Contact from './pages/Contact';
import Blog from './pages/Blog';

// Pages - Infrastructure (new)
import InfraHome from './pages/infrastructure/InfraHome';
import InfraServices from './pages/infrastructure/InfraServices';
import InfraProjects from './pages/infrastructure/InfraProjects';

// Pages - Prefab Construction
import PrefabHome from './pages/prefab/PrefabHome';
import PrefabServices from './pages/prefab/PrefabServices';
import PrefabProjects from './pages/prefab/PrefabProjects';

// Pages - Food Kiosks
import FoodKiosksHome from './pages/foodkiosks/FoodKiosksHome';
import FoodKiosksServices from './pages/foodkiosks/FoodKiosksServices';
import FoodKiosksProjects from './pages/foodkiosks/FoodKiosksProjects';

// Pages - Dome Homes
import DomeHomesHome from './pages/domehomes/DomeHomesHome';
import DomeHomesServices from './pages/domehomes/DomeHomesServices';
import DomeHomesProjects from './pages/domehomes/DomeHomesProjects';

// Pages - Furniture
import FurnitureHome from './pages/furniture/FurnitureHome';
import FurnitureServices from './pages/furniture/FurnitureServices';
import FurnitureProjects from './pages/furniture/FurnitureProjects';

function App() {
    return (
        <HelmetProvider>
            <Router>
                <div className="App">
                    <ScrollToTop />
                    <ScrollProgress />
                    <FloatingActionBar />
                    <Navbar />
                    <main>
                        <Routes>
                            {/* Service Selection Landing Page */}
                            <Route path="/" element={<ServiceSelection />} />

                            {/* Interior Design Routes */}
                            <Route path="/interior" element={<Home />} />
                            <Route path="/interior/about" element={<About />} />
                            <Route path="/interior/gallery" element={<Gallery />} />
                            <Route path="/interior/projects" element={<InteriorProjects />} />
                            <Route path="/interior/services" element={<Services />} />
                            <Route path="/interior/consultation" element={<Consultation />} />
                            <Route path="/interior/quote" element={<Quote />} />
                            <Route path="/interior/contact" element={<Contact />} />

                            {/* Infrastructure Routes */}
                            <Route path="/infrastructure" element={<InfraHome />} />
                            <Route path="/infrastructure/services" element={<InfraServices />} />
                            <Route path="/infrastructure/projects" element={<InfraProjects />} />
                            <Route path="/infrastructure/contact" element={<Contact />} />

                            {/* Prefab Construction Routes */}
                            <Route path="/prefab" element={<PrefabHome />} />
                            <Route path="/prefab/services" element={<PrefabServices />} />
                            <Route path="/prefab/projects" element={<PrefabProjects />} />
                            <Route path="/prefab/contact" element={<Contact />} />

                            {/* Food Kiosks Routes */}
                            <Route path="/food-kiosks" element={<FoodKiosksHome />} />
                            <Route path="/food-kiosks/services" element={<FoodKiosksServices />} />
                            <Route path="/food-kiosks/projects" element={<FoodKiosksProjects />} />
                            <Route path="/food-kiosks/contact" element={<Contact />} />

                            {/* Dome Homes Routes */}
                            <Route path="/dome-homes" element={<DomeHomesHome />} />
                            <Route path="/dome-homes/services" element={<DomeHomesServices />} />
                            <Route path="/dome-homes/projects" element={<DomeHomesProjects />} />
                            <Route path="/dome-homes/contact" element={<Contact />} />

                            {/* Furniture Routes */}
                            <Route path="/furniture" element={<FurnitureHome />} />
                            <Route path="/furniture/services" element={<FurnitureServices />} />
                            <Route path="/furniture/projects" element={<FurnitureProjects />} />
                            <Route path="/furniture/contact" element={<Contact />} />

                            {/* Shared Routes */}
                            <Route path="/about" element={<About />} />
                            <Route path="/our-process" element={<OurProcess />} />
                            <Route path="/gallery" element={<Gallery />} />
                            <Route path="/services" element={<Services />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/consultation" element={<Consultation />} />
                            <Route path="/quote" element={<Quote />} />
                            <Route path="/blog" element={<Blog />} />
                        </Routes>
                    </main>
                    <Footer />
                    <Toaster
                        position="top-right"
                        toastOptions={{
                            duration: 4000,
                            style: {
                                background: '#1e3a8a',
                                color: '#fff',
                            },
                        }}
                    />
                </div>
            </Router>
        </HelmetProvider>
    );
}

export default App;