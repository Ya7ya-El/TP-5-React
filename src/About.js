import React from 'react';
import { useNavigate } from 'react-router-dom';

function About() {
    const navigate = useNavigate();

  
  const handleRetour = () => { 
    navigate('/');
  };
  return (
    <div>
      <h1>À Propos du Blog</h1>
      <p>Bienvenue sur la page à propos de notre blog React.</p>
      <button onClick={handleRetour}>Retour à l'accueil</button>
    </div>
  );
}

export default About;