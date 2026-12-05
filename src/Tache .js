import React from "react";

function Tache({ tache }) {
  return (
    <li>
      <input type="checkbox" checked={tache.terminee} readOnly />
      <span> {tache.nom} </span>
      <button>Supprimer</button>
    </li>
  );
}

export default Tache;