import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./sections/Navbar";
import Home from "./pages/Home";
import ProjectsPage from "./pages/ProjectsPage";
import NotFound from "./pages/NotFound";
import Preloader from "./ui/Preloader";
import { Background } from "./ui/primitives";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2300);
    return () => clearTimeout(t);
  }, []);

  return (
    <BrowserRouter>
      <Background />
      <AnimatePresence>{loading && <Preloader />}</AnimatePresence>
      {!loading && (
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/certificates" element={<Navigate to="/#certifications" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </>
      )}
    </BrowserRouter>
  );
}
