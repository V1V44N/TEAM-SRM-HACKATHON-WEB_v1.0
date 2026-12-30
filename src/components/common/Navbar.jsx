import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import logoImage from "../../assets/images/hack-logo.png";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateActiveSection = () => {
      setScrolled(window.scrollY > 20);

      const viewportHeight = window.innerHeight;
      const sections = document.querySelectorAll("[data-section]");

      let bestSection = null;
      let bestRatio = 0;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const visibleHeight = Math.max(
          0,
          Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0)
        );
        const sectionRatio = rect.height > 0 ? visibleHeight / rect.height : 0;
        const viewportRatio =
          viewportHeight > 0 ? visibleHeight / viewportHeight : 0;

        if (sectionRatio > 0.5 || viewportRatio > 0.5) {
          const score = Math.max(sectionRatio, viewportRatio);
          if (score > bestRatio) {
            bestRatio = score;
            bestSection = section.getAttribute("data-section");
          }
        }
      });

      if (bestSection) {
        setActiveSection(bestSection === "home" ? "" : bestSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const navItems = [
    { id: "about", label: "About" },
    { id: "domains", label: "Domains" },
    { id: "events", label: "Events" },
    { id: "teams", label: "Teams" },
    { id: "contact", label: "Contact Us" },
  ];

  const handleNavClick = (item) => {
    setActiveSection(item.id);
    setMenuOpen(false);

    const element = document.querySelector(`[data-section="${item.id}"]`);

    if (element) {
      const offsetTop = element.offsetTop - 80;

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-0" : "py-2"
      }`}
    >
      <div
        className={`group/nav relative mx-4 md:mx-8 lg:mx-12 rounded-2xl border transition-all duration-300 ${
          menuOpen
            ? "backdrop-blur-xl bg-blue-950/80 shadow-2xl shadow-blue-500/20 border-blue-500/20"
            : "bg-transparent border-transparent shadow-none hover:backdrop-blur-xl hover:bg-blue-950/80 hover:shadow-2xl hover:shadow-blue-500/20 hover:border-blue-500/20"
        }`}
      >
        {/* Glow Border */}
        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-blue-400/20 blur-md transition-opacity duration-300 pointer-events-none ${
            menuOpen ? "opacity-40" : "opacity-0 group-hover/nav:opacity-40"
          }`}
        ></div>

        <div className="relative flex items-center justify-between px-6 md:px-10 py-4">

          {/* Logo */}
          <div
            className="flex items-center gap-3 group cursor-pointer"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
          >
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/40 rounded-full blur-lg group-hover:bg-blue-400/60 transition"></div>

              <img
                src={logoImage}
                alt="Logo"
                className="relative w-9 h-9 drop-shadow-[0_0_12px_rgba(59,130,246,0.8)]"
              />
            </div>

            <h1 className="text-white font-extrabold tracking-wider text-base md:text-lg">
              TEAM SRM{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                HACKATHON
              </span>
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`relative px-5 py-2 rounded-xl font-semibold transition-colors duration-300 group ${
                  activeSection === item.id
                    ? "text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {activeSection === item.id ? (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/40"
                  />
                ) : (
                  <span className="absolute inset-0 rounded-xl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                )}

                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden relative w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 backdrop-blur-sm flex items-center justify-center transition-all duration-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="relative w-5 h-3.5 flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-white rounded-full transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-white rounded-full transition-all duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 pb-4 space-y-2 pt-4">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`
                  relative block w-full text-left px-4 py-3 rounded-xl font-bold
                  transition-colors duration-300 transform
                  ${
                    activeSection === item.id
                      ? "text-white"
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  }
                `}
                style={{
                  animationDelay: `${index * 50}ms`,
                  animation: menuOpen
                    ? "slideIn 0.3s ease-out forwards"
                    : "none",
                }}
              >
                {activeSection === item.id && (
                  <motion.span
                    layoutId="activeNavPillMobile"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/30"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;