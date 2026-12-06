import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import avatar from "../../assets/avatar.webp";
import { navigation } from "../../data/portfolio";
import { Link, useRouter } from "../../router/RouterProvider";
import ThemeToggle from "./ThemeToggle";
import "./Header.style.css";

function Header() {
  const { route } = useRouter();
  const isHome = route === "/";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState(isHome ? "inicio" : "projetos");
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isMenuOpen && window.matchMedia("(max-width: 48rem)").matches) {
      menu.current?.querySelector("a")?.focus();
    }
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isHome) {
      setActive("projetos");
      return;
    }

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
  }, [isHome]);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
        toggle.current?.focus();
      }
    }}>
      <nav className="nav-inner" aria-label="Navegação principal">
        {isHome ? (
          <a href="#inicio" className="nav-logo" onClick={() => setIsMenuOpen(false)}>
            <img className="nav-mark nav-avatar" src={avatar} alt="" width={32} height={32} />
            <span>Ariane Carvalho</span>
          </a>
        ) : (
          <Link to="/" className="nav-logo" onClick={() => setIsMenuOpen(false)}>
            <img className="nav-mark nav-avatar" src={avatar} alt="" width={32} height={32} />
            <span>Ariane Carvalho</span>
          </Link>
        )}
        <div ref={menu} className={isMenuOpen ? "nav-panel is-open" : "nav-panel"} id="main-menu">
          <ul className="nav-links">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                {isHome || id === "contato" ? (
                  <a href={`#${id}`} aria-current={active === id ? "location" : undefined}
                    onClick={() => {
                      setIsMenuOpen(false);
                      const destination = document.getElementById(id);
                      destination?.setAttribute("tabindex", "-1");
                      destination?.focus({ preventScroll: true });
                    }}>{label}</a>
                ) : (
                  <Link to="/" hash={id === "inicio" ? undefined : id}
                    aria-current={active === id ? "location" : undefined}
                    onClick={() => setIsMenuOpen(false)}>{label}</Link>
                )}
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
