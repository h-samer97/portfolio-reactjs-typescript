import "./Hero.css";
import { FaFacebook, FaGithub, FaLaravel, FaLinkedin, FaTelegram } from "react-icons/fa";
import { BsWhatsapp } from "react-icons/bs";

const Hero = () => {
    return (
        <section className="hero" id="hero">

            <div className="about-me">
                <div className="avatar">
                    <img src="/assets/me.png" alt="avatar" />
                    <FaLaravel color="red" />
                </div>


                <div className="info">
                    <h1>web full stack developer, systems & networking (CCNA)</h1>
                    <h3>Full-Stack Web Developer with a foundation in Systems Administration and Networking.
                        Experienced in Linux environments, Windows Server roles, and CCNA principles. Dedicated to
                        continuous learning and focused on building secure, functional, and well-structured software
                        solutions</h3>
                    <div className="social-media">
                        <a href="https://facebook.com/h.samer97" target="_blank" rel="noreferrer" aria-label="Facebook">
                            <FaFacebook className="social-icon" />
                        </a>
                        <a href="https://github.com/h-samer97" target="_blank" rel="noreferrer" aria-label="GitHub">
                            <FaGithub className="social-icon" />
                        </a>
                        <a href="http://www.linkedin.com/in/h-samer97" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                            <FaLinkedin className="social-icon" />
                        </a>
                        <a href="https://t.me/h_samer97" target="_blank" rel="noreferrer" aria-label="Telegram">
                            <FaTelegram className="social-icon" />
                        </a>
                        <a href="https://wa.me/+963944789479" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                            <BsWhatsapp className="social-icon" />
                        </a>
                    </div>
                </div>
            </div>

            <div className="about-img">
                <video src="/assets/prog.mp4" muted loop playsInline autoPlay />
            </div>

        </section>
    );
}

export default Hero;