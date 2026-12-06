import { ArrowUpRight } from "lucide-react";
import { publicEmail, socialLinks } from "../../data/portfolio";
import "./Footer.style.css";

const footerLinks = [
  { label: "GitHub", href: socialLinks.github, external: true },
  { label: "LinkedIn", href: socialLinks.linkedin, external: true },
  { label: "Email", href: `mailto:${publicEmail}`, external: false, ariaLabel: "Enviar email para Ariane Carvalho" },
];

function Footer() {
  return (
    <footer className="site-footer" id="contato">
      <div className="wrap footer-inner">
        <div>
          <p className="footer-name">Ariane Carvalho</p>
          <p>Mobile Software Developer</p>
          <p>
            Founder of{" "}
            <a
              className="footer-lab"
              href={socialLinks.altSoftwareLab}
              target="_blank"
              rel="noopener noreferrer"
            >
              Alt. Software Lab.
            </a>
          </p>
        </div>
        <nav aria-label="Links sociais">
          {footerLinks.map((link) => (
            <a
              href={link.href}
              key={link.label}
              aria-label={link.ariaLabel}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
            >
              {link.label} <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
      <div className="wrap footer-signature">
        <a
          className="footer-signature-link"
          href={socialLinks.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram @builtbyariane (abre em nova aba)"
        >
          builtbyariane.
        </a>
        <p>© {new Date().getFullYear()} Ariane Carvalho.</p>
      </div>
    </footer>
  );
}

export default Footer;
