import React from "react";
import { Link } from "react-router-dom";

function NotFound(){
    return(
        <div>
            <h1>Erreur404 : Page Non Trouvée</h1>
            <link to="/">Retour a l'acceuil</link>
        </div>
    )
}

export default NotFound;