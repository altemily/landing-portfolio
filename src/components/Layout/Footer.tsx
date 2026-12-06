import { ArrowUpRight } from "lucide-react";
import { publicEmail } from "../../data/portfolio";
import "./Footer.style.css";

const footerLinks=[{label:"GitHub",href:"https://github.com/altemily"},{label:"LinkedIn",href:"https://www.linkedin.com/in/arianebcarvalho/"},{label:publicEmail,href:`mailto:${publicEmail}`}];

function Footer(){return <footer className="site-footer" id="contato"><div className="wrap footer-inner"><div><p className="footer-name">Ariane Carvalho</p><p>Mobile Software Developer</p><p>Founder of <a className="footer-lab" href="https://altsoftware.com.br/" target="_blank" rel="noreferrer">Alt. Software Lab.</a></p></div><nav aria-label="Links sociais">{footerLinks.map((link)=><a href={link.href} key={link.label} target={link.href.startsWith("http")?"_blank":undefined} rel={link.href.startsWith("http")?"noreferrer":undefined}>{link.label} <ArrowUpRight aria-hidden="true" /></a>)}</nav></div><div className="wrap footer-signature"><p>builtbyariane.</p><p>© {new Date().getFullYear()} Ariane Carvalho.</p></div></footer>}

export default Footer;
