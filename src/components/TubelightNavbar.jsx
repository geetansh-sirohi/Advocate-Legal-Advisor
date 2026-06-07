import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

/**
 * TubelightNavbar — ported from home/src/components/ui/tubelight-navbar.jsx
 * Adapted for React Router (NavLink), LAW gold color tokens, and 7-page routing.
 * The "lamp" layoutId creates the spring-animated glowing pill indicator.
 */
export function TubelightNavbar({ items }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className="fixed bottom-6 sm:bottom-auto sm:top-0 left-1/2 -translate-x-1/2 z-50 sm:pt-5"
      role="navigation"
      aria-label="Tubelight navigation"
    >
      <nav className="flex items-center gap-0.5 bg-[rgba(15,15,15,0.82)] border border-[#C9A84C]/20 backdrop-blur-xl py-1.5 px-2 rounded-full shadow-2xl shadow-black/40">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              aria-label={item.label}
              className={({ isActive }) =>
                [
                  "relative cursor-pointer text-xs sm:text-sm font-semibold px-3 sm:px-5 py-2 rounded-full transition-colors duration-300 select-none",
                  isActive
                    ? "text-[#C9A84C]"
                    : "text-[#888888] hover:text-[#F0EDE6]",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  {/* Label on desktop, icon on mobile */}
                  <span className="hidden md:inline">{item.label}</span>
                  <span className="md:hidden flex items-center justify-center">
                    <Icon size={17} strokeWidth={2.2} aria-hidden="true" />
                  </span>

                  {/* Spring-animated lamp glow pill */}
                  {isActive && (
                    <motion.div
                      layoutId="law-lamp"
                      className="absolute inset-0 w-full bg-[#C9A84C]/10 rounded-full -z-10"
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    >
                      {/* Top glow bar — the "tubelight" */}
                      <div className="absolute -top-1 sm:-top-2 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[#C9A84C] rounded-t-full">
                        {/* Diffused glow layers */}
                        <div className="absolute w-12 h-6 bg-[#C9A84C]/25 rounded-full blur-md -top-2 -left-2" />
                        <div className="absolute w-8 h-6 bg-[#E8C97A]/20 rounded-full blur-md -top-1" />
                        <div className="absolute w-4 h-4 bg-[#C9A84C]/20 rounded-full blur-sm top-0 left-2" />
                      </div>
                    </motion.div>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
