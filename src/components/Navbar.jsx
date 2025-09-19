import { navLinks } from '../constants/index.js';
import { useState, useEffect } from 'react';
const Navbar = () => {

    const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // Ändra till "scrolled" om användaren scrollar mer än 50px
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : 'not-scrolled'}`}>
        <div className="inner">
            <a className="logo" href="#hero">
                Kim Eker
            </a>

            <nav className="desktop">
                <ul>
                   {navLinks.map(({name, link}) => (
                    <li key={name} className='group'>
                        <a href={link}>
                            <span>{name}</span>
                            <span className='underline'/>
                        </a>
                    </li>
                   ))} 
                </ul>
            </nav>

            <a href="#contact" className="contact-btn group">
                <div className="inner">
                    <span>Kontakta mig</span>
                </div>
            </a>
        </div>
    </header>
  )
}

export default Navbar