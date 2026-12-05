import React from "react";
import { Link } from "react-router-dom";

function NotFound(){
    return(
        <div>
            <h1>Erreur404 : Page Non Trouvée</h1>
            <Link to="/">Retour a l'acceuil</Link>
        </div>
    )
}

export default NotFound;