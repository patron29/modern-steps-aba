import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import ResourcesHub from './pages/ResourcesHub';
import InHomeAbaGuide from './pages/guides/InHomeAbaGuide';
import AbaCostsGuide from './pages/guides/AbaCostsGuide';
import FindingProviderGuide from './pages/guides/FindingProviderGuide';
import InHomeAba from './pages/services/InHomeAba';
import EarlyIntervention from './pages/services/EarlyIntervention';
import SchoolSupport from './pages/services/SchoolSupport';
import ParentTraining from './pages/services/ParentTraining';
import BehaviorSupport from './pages/services/BehaviorSupport';
import Fairfax from './pages/cities/Fairfax';
import Arlington from './pages/cities/Arlington';
import Alexandria from './pages/cities/Alexandria';
import Reston from './pages/cities/Reston';
import Vienna from './pages/cities/Vienna';
import McLean from './pages/cities/McLean';
import Herndon from './pages/cities/Herndon';
import Annandale from './pages/cities/Annandale';
import Centreville from './pages/cities/Centreville';
import Springfield from './pages/cities/Springfield';
import FallsChurch from './pages/cities/FallsChurch';
import GreatFalls from './pages/cities/GreatFalls';
import Henrico from './pages/cities/Henrico';
import NorthernVirginia from './pages/cities/NorthernVirginia';
import Maryland from './pages/Maryland';

function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <h1 className="text-4xl font-bold text-navy">Page not found</h1>
      <p className="mt-4 text-lg text-gray-700">
        The page you are looking for does not exist or has moved. Return to the homepage to
        find ABA therapy services across Virginia.
      </p>
      <a href="/" className="mt-8 inline-block bg-navy text-white px-6 py-3 rounded-lg font-semibold hover:bg-navy/90">
        Back to home
      </a>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-of-service" element={<TermsOfService />} />
      <Route path="/resources" element={<ResourcesHub />} />
      <Route path="/resources/in-home-aba-guide" element={<InHomeAbaGuide />} />
      <Route path="/resources/aba-costs-guide" element={<AbaCostsGuide />} />
      <Route path="/resources/finding-provider-guide" element={<FindingProviderGuide />} />
      <Route path="/aba-therapy-in-home" element={<InHomeAba />} />
      <Route path="/aba-therapy-early-intervention" element={<EarlyIntervention />} />
      <Route path="/aba-therapy-school-support" element={<SchoolSupport />} />
      <Route path="/aba-therapy-parent-training" element={<ParentTraining />} />
      <Route path="/aba-therapy-behavior-support" element={<BehaviorSupport />} />
      <Route path="/aba-therapy-fairfax" element={<Fairfax />} />
      <Route path="/aba-therapy-arlington" element={<Arlington />} />
      <Route path="/aba-therapy-alexandria" element={<Alexandria />} />
      <Route path="/aba-therapy-reston" element={<Reston />} />
      <Route path="/aba-therapy-vienna" element={<Vienna />} />
      <Route path="/aba-therapy-mclean" element={<McLean />} />
      <Route path="/aba-therapy-herndon" element={<Herndon />} />
      <Route path="/aba-therapy-annandale" element={<Annandale />} />
      <Route path="/aba-therapy-centreville" element={<Centreville />} />
      <Route path="/aba-therapy-springfield" element={<Springfield />} />
      <Route path="/aba-therapy-falls-church" element={<FallsChurch />} />
      <Route path="/aba-therapy-great-falls" element={<GreatFalls />} />
      <Route path="/aba-therapy-henrico" element={<Henrico />} />
      <Route path="/aba-therapy-northern-virginia" element={<NorthernVirginia />} />
      <Route path="/aba-therapy-maryland" element={<Maryland />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
