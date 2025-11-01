import React from "react";
import ListaCatAdmin from "./components/ListaCatAdmin";

const admin = () => {
    return ( 
        <main>
            <div className="container">
                <h2 className="titulo-pagina">Administração</h2>
            </div>
            <ListaCatAdmin />
            
        </main>
     );
}
 
export default admin;
