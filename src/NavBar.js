import React from 'react';
import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <nav style={{ display: 'flex', gap: '20px', padding: '10px', borderBottom: '1px solid #ccc' }}>
      <Link to="/">Accueil</Link>
      <Link to="/About">À Propos</Link>
      <Link to="/Articles">Liste des Articles</Link>
    </nav>
  );
}

export default NavBar;