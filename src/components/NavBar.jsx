import { useState } from 'react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
]

function NavBar({ siteName }) {
  const [activeSection, setActiveSection] = useState('About')

  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="brand" href="#home" onClick={() => setActiveSection('Home')}>{siteName}</a>
      <div className="nav-links">
        {links.map((link) => (
          <a
            className={activeSection === link.label ? 'active' : ''}
            href={link.href}
            key={link.label}
            onClick={() => setActiveSection(link.label)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  )
}

export default NavBar
