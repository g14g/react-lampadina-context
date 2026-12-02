import { useState } from "react";
import "./App.css";
import Lampadina from "./components/Lampadina";

// Context
import LampadinaContext from "./contexts/LampadinaContext";

// Dobbiamo specificare in provider la variabile o l'oggetto da condividere come contesto per tutta
// l'app, o meglio, per tutto ciò che è "wrappato" e contenuto all'interno di LampadinaContext.Provider
function App() {
    return (
        <>
            <LampadinaContext.Provider value={{ isAccesa: false }}>
                <Lampadina />
            </LampadinaContext.Provider>
        </>
    );
}

export default App;
