import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Register from "./pages/Register";
import Availability from "./pages/Availability";
import Status from "./pages/Status";
import Contact from "./pages/Contact";
import Reviews from "./pages/Reviews";
import BuildLog from "./pages/BuildLog";
import { BUILD_LEDGER, SITE_MODE } from "./content/commercialFacts";
import LandingLayout from "./components/LandingLayout";
import Landing from "./pages/Landing";
import LandingPrivacy from "./pages/LandingPrivacy";
import LandingTerms from "./pages/LandingTerms";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

function LandingApp() {
  return (
    <Routes>
      <Route element={<LandingLayout />}>
        <Route index element={<Landing />} />
        <Route path="privacy" element={<LandingPrivacy />} />
        <Route path="terms" element={<LandingTerms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  if (SITE_MODE === "landing") return <LandingApp />;
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="about" element={<About />} />
        <Route path="register" element={<Register />} />
        <Route path="availability" element={<Availability />} />
        <Route path="status" element={<Status />} />
        <Route path="contact" element={<Contact />} />
        <Route path="reviews" element={<Reviews />} />
        {BUILD_LEDGER.public && <Route path="build" element={<BuildLog />} />}
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
