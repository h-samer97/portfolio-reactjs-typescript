import './Footer.css';
import { FaGithub, FaLinkedin, FaTelegram } from 'react-icons/fa';
import { BsWhatsapp } from 'react-icons/bs';

const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer className="site-footer">
            <div className="footer-inner">
                <div className="brand">
                    <span className="name">Samer Hajara</span>
                    <p className="tag">Full‑stack Developer · Systems & Networking (CCNA)</p>
                </div>

                <nav className="footer-nav">
                    <a href="#projects">Projects</a>
                    <a href="#hero">About</a>
                    <a href="/assets/h.samer97_CV.pdf" target="_blank" rel="noreferrer">CV</a>
                </nav>

                <div className="footer-contact">
                    <a className="email" href="mailto:samer.hajara24@gmail.com">samer.hajara24@gmail.com</a>
                    <div className="socials">
                        <a href="https://github.com/h-samer97" aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
                        <a href="https://www.linkedin.com/in/h-samer97" aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin /></a>
                        <a href="https://t.me/h_samer97" aria-label="Telegram" target="_blank" rel="noreferrer"><FaTelegram /></a>
                        <a href="https://wa.me/+963944789479" aria-label="WhatsApp" target="_blank" rel="noreferrer"><BsWhatsapp /></a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <small>{year} Samer Hajara.</small>
            </div>
        </footer>
    );
};

export default Footer;