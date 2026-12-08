
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>DevPortal</div>

      <ul style={styles.navLinks}>
        <li>
          <Link to="/" style={styles.link}>Home</Link>
        </li>

        <li>
          <Link to="/courses" style={styles.link}>Courses</Link>
        </li>

        <li>
          <Link to="/projects" style={styles.link}>Projects</Link>
        </li>

        <li>
          <Link to="/contact" style={styles.link}>Contact</Link>
        </li>
      </ul>
    </nav>
  );
}

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 32px',
    backgroundColor: '#0f172a',
    color: '#ffffff',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
  },
  logo: {
    fontSize: '1.4rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#38bdf8',
  },
  navLinks: {
    listStyle: 'none',
    display: 'flex',
    gap: '24px',
    margin: 0,
    padding: 0,
  },
  link: {
    color: '#f8fafc',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '500',
  },
};

export default Navbar;
