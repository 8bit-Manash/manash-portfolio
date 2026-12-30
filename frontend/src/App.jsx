import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import "./index.css";
import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import CodingPage from "./pages/CodingPage";
import ContactPage from "./pages/ContactPage";

const Page = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -24 }}
    transition={{ duration: 0.35 }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const location = useLocation();
  return (
    <>
      <Background />
      <Navbar />

      {/* energy "slash" that cuts across the screen on every page change */}
      <motion.div
        key={location.pathname}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 bottom-0 left-0 z-[9995] w-[35vw]"
        style={{
          skewX: -20,
          background:
            "linear-gradient(90deg,transparent,rgba(76,141,255,.55) 45%,rgba(125,232,255,.95) 50%,rgba(124,92,255,.55) 55%,transparent)",
        }}
        initial={{ x: "-60vw" }}
        animate={{ x: "160vw" }}
        transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
      />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <Page>
                <Hero />
              </Page>
            }
          />
          <Route
            path="/about"
            element={
              <Page>
                <AboutPage />
              </Page>
            }
          />
          <Route
            path="/projects"
            element={
              <Page>
                <ProjectsPage />
              </Page>
            }
          />
          <Route
            path="/coding"
            element={
              <Page>
                <CodingPage />
              </Page>
            }
          />
          <Route
            path="/contact"
            element={
              <Page>
                <ContactPage />
              </Page>
            }
          />
        </Routes>
      </AnimatePresence>
    </>
  );
}
