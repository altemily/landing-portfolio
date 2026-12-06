import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import avatar from "../../assets/avatar.png";
import { navigation } from "../../data/portfolio";
import ThemeToggle from "./ThemeToggle";
import "./Header.style.css";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function syncActive() {
      const offset = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0;
      const visible = [...navigation].reverse().find(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= offset + 32;
      });
      const atEnd = window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      setActive(atEnd ? "contato" : visible?.id ?? "inicio");
    }

    syncActive();
    window.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("resize", syncActive);
    return () => {
      window.removeEventListener("scroll", syncActive);
      window.removeEventListener("resize", syncActive);
    };
  }, []);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
        toggle.current?.focus();
      }
    }}>
      <nav className="nav-inner" aria-label="Navegação principal">
        <a href="#inicio" className="nav-logo" onClick={() => setIsMenuOpen(false)}>
          <img className="nav-mark nav-avatar" src={avatar} alt="" />
          <span>Ariane Carvalho</span>
        </a>
        <div className={isMenuOpen ? "nav-panel is-open" : "nav-panel"} id="main-menu">
          <ul className="nav-links">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? "location" : undefined}
                  onClick={() => {
                    setIsMenuOpen(false);
                    const destination = document.getElementById(id);
                    destination?.setAttribute("tabindex", "-1");
                    destination?.focus({ preventScroll: true });
                  }}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <button ref={toggle} type="button" className="menu-toggle"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen} aria-controls="main-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Header;
