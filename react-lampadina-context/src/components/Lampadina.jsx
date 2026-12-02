import { useState, useEffect, useContext } from "react";
import "./Lampadina.css";
import Interruttore from "./Interruttore";
import LampadinaContext from "../contexts/LampadinaContext";

function Lampadina() {
    const { isAccesa } = useContext(LampadinaContext);
    // console.log(isAccesa);

    // Stato interruttore
    const [interruttore, setInterruttore] = useState(isAccesa);
    // console.log("Lambadina:", interruttore);

    function premiInterruttore() {
        // Inverto lo stato di interruttore, indipendentemente dal suo valore
        // console.log("Qualcuno ha premuto l'interruttore");
        setInterruttore(!interruttore);
    }

    const statoLampadina = interruttore ? "accesa" : "spenta";

    return (
        <>
            <section id="lampadina">
                <div className="container">
                    <i className={`bi bi-lightbulb ${statoLampadina}`}></i>
                    <h2>Lampadina</h2>
                    {/* <p>
                        La lampadina è <span className={statoLampadina}>{statoLampadina}</span>
                    </p> */}
                    <p>
                        Ti si è <span className={statoLampadina}>{statoLampadina}</span> la lampadina?
                    </p>
                    <Interruttore
                        interruttore={interruttore}
                        premiInterruttore={premiInterruttore}
                    />
                </div>
            </section>
        </>
    );
}

export default Lampadina;
