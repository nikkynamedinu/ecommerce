import { FaHome } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/#o-mne', label: 'O mně', hash: true },
  { to: '/tsp-osp', label: 'Testy TSP/OSP' },
  { to: '/biologie', label: 'Biologie' },
  { to: '/chemie', label: 'Chemie' },
  { to: '/fyzika', label: 'Fyzika' },
  { to: '/socialni-site', label: 'Sociální sítě' },
];

export default function Layout({ children, background = '#f7f4f7' }) {
  return (
    <div style={{ backgroundColor: background }} className="page-shell">
      <header className="site-header container">
        <NavLink to="/" className="brand" aria-label="Na domovskou stránku">
          <span>Logo</span>
          <FaHome aria-hidden="true" />
        </NavLink>
        <nav aria-label="Hlavní navigace" className="top-nav">
          {navItems.map((item) =>
            item.hash ? (
              <a key={item.label} href={item.to} className="nav-link">
                {item.label}
              </a>
            ) : (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
