import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileContactButton from './components/MobileContactButton';
import Home from './pages/Home';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import ResourcesHub from './pages/ResourcesHub';
import GuidePage from './pages/GuidePage';
import InHomeABA from './pages/services/InHomeABA';
import EarlyIntervention from './pages/services/EarlyIntervention';
import FunctionalBehaviorAssessment from './pages/services/FunctionalBehaviorAssessment';
import NaturalEnvironmentTeaching from './pages/services/NaturalEnvironmentTeaching';
import CaregiverTraining from './pages/services/CaregiverTraining';
import Woodbridge from './pages/cities/Woodbridge';
import Richmond from './pages/cities/Richmond';
import Manassas from './pages/cities/Manassas';
import Alexandria from './pages/cities/Alexandria';
import Fairfax from './pages/cities/Fairfax';
import Fredericksburg from './pages/cities/Fredericksburg';
import Stafford from './pages/cities/Stafford';
import Dumfries from './pages/cities/Dumfries';
import Garrisonville from './pages/cities/Garrisonville';
import Arlington from './pages/cities/Arlington';
import Springfield from './pages/cities/Springfield';
import DaleCity from './pages/cities/DaleCity';
import Chesterfield from './pages/cities/Chesterfield';
import Midlothian from './pages/cities/Midlothian';
import Montclair from './pages/cities/Montclair';
import Henrico from './pages/cities/Henrico';
import NorthernVirginia from './pages/cities/NorthernVirginia';
import Maryland from './pages/Maryland';

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-16">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
        <p className="text-slate-600 mb-8 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn-primary">
          Go Home
        </Link>
      </div>
    </div>
  );
}

export function AppRoutes() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/resources" element={<ResourcesHub />} />
            <Route
              path="/resources/starting-aba-therapy-virginia"
              element={<GuidePage slug="starting-aba-therapy-virginia" />}
            />
            <Route
              path="/resources/aba-terms-glossary"
              element={<GuidePage slug="aba-terms-glossary" />}
            />
            <Route
              path="/resources/in-home-vs-center-based-aba"
              element={<GuidePage slug="in-home-vs-center-based-aba" />}
            />
            <Route path="/services/in-home-aba-therapy" element={<InHomeABA />} />
            <Route path="/services/early-intervention-aba" element={<EarlyIntervention />} />
            <Route
              path="/services/functional-behavior-assessment"
              element={<FunctionalBehaviorAssessment />}
            />
            <Route
              path="/services/natural-environment-teaching"
              element={<NaturalEnvironmentTeaching />}
            />
            <Route path="/services/caregiver-training" element={<CaregiverTraining />} />
            <Route path="/aba-therapy-woodbridge-va" element={<Woodbridge />} />
            <Route path="/aba-therapy-richmond-va" element={<Richmond />} />
            <Route path="/aba-therapy-manassas-va" element={<Manassas />} />
            <Route path="/aba-therapy-alexandria-va" element={<Alexandria />} />
            <Route path="/aba-therapy-fairfax-va" element={<Fairfax />} />
            <Route path="/aba-therapy-fredericksburg-va" element={<Fredericksburg />} />
            <Route path="/aba-therapy-stafford-va" element={<Stafford />} />
            <Route path="/aba-therapy-dumfries-va" element={<Dumfries />} />
            <Route path="/aba-therapy-garrisonville-va" element={<Garrisonville />} />
            <Route path="/aba-therapy-arlington-va" element={<Arlington />} />
            <Route path="/aba-therapy-springfield-va" element={<Springfield />} />
            <Route path="/aba-therapy-dale-city-va" element={<DaleCity />} />
            <Route path="/aba-therapy-chesterfield-va" element={<Chesterfield />} />
            <Route path="/aba-therapy-midlothian-va" element={<Midlothian />} />
            <Route path="/aba-therapy-montclair-va" element={<Montclair />} />
            <Route path="/aba-therapy-henrico-va" element={<Henrico />} />
            <Route path="/aba-therapy-northern-virginia" element={<NorthernVirginia />} />
            <Route path="/maryland-aba-therapy" element={<Maryland />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <MobileContactButton />
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
