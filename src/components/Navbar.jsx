import React, { useState, useEffect } from 'react';

const sections = [
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Military', id: 'military' },
  { name: 'Certifications', id: 'certifications' },
  { name: 'Highlights', id: 'highlights' },
  { name: 'Contact', id: 'contact' },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      let currentSection = '';
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && scrollPosition >= element.offsetTop - 600) {
          currentSection = section.id;
        }
      }
      setActiveSection(currentSection);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900/95 backdrop-blur border-b border-gray-800 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-center items-center">
        <ul className="flex flex-wrap justify-center gap-4 text-sm md:text-base">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={`px-2 py-1 rounded transition-colors duration-200 ${
                  activeSection === section.id
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-200 hover:bg-indigo-600 hover:text-white'
                }`}
              >
                {section.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
