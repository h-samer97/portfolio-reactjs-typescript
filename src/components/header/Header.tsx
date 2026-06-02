import { useState } from 'react';
import { FaBars } from 'react-icons/fa';
import './Header.css';
import { MdCancel } from 'react-icons/md';
import { BiMoon, BiSun } from 'react-icons/bi';

interface HeaderProps {
    theme: 'light' | 'dark'
    toggleTheme: () => void
}

const Header = ({ theme, toggleTheme }: HeaderProps) => {
    const [showModal, setShowModal] = useState(false);

    return (
        <header>

            <div className="menu">
                <button
                    className="menu-btn"
                    aria-label="Open navigation menu"
                    aria-expanded={showModal}
                    onClick={() => setShowModal(true)}
                >
                    <FaBars size={24} />
                </button>
            </div>

            <nav>
                <ul className='flex'>
                    <li>
                        <a href="#hero">about for me</a>
                    </li>

                    <li>
                        <a href="#projects">All Project Self Learning</a>
                    </li>

                    <li>
                        <a href="/assets/h.samer97_CV.pdf" target="_blank" rel="noreferrer">View My CV</a>
                    </li>

                </ul>
            </nav>

            <button className="theme-toggle" type="button" onClick={toggleTheme}>
                {theme === 'light' ? <BiMoon size={20} /> : <BiSun size={20} />}
                <span>{theme === 'light' ? 'Dark' : 'Light'} mode</span>
            </button>

            {showModal && (
                <div className="fixed" onClick={() => setShowModal(false)}>

                    <ul className='modal' onClick={(event) => event.stopPropagation()}>

                        <li className='dir-btn'>
                            <button
                                className="modal-close"
                                onClick={() => setShowModal(false)}
                                aria-label="Close navigation menu"
                            >
                                <MdCancel size={26} color='#999' />
                            </button>
                        </li>
                        <li>
                            <a href="#hero" onClick={() => setShowModal(false)}>about for me</a>
                        </li>

                        <li>
                            <a href="#projects" onClick={() => setShowModal(false)}>All Project Self Learning</a>
                        </li>

                        <li>
                            <a href="/assets/h.samer97_CV.pdf" target="_blank" rel="noreferrer" onClick={() => setShowModal(false)}>View My CV</a>
                        </li>

                    </ul>
                </div>
            )}

        </header>
    );

};

export default Header;