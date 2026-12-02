function Interruttore(props) {
    // console.log(props);
    const { interruttore, premiInterruttore } = props;
    console.log("Interruttore:", interruttore);

    const classeInterruttoreIcona = interruttore ? "bi bi-toggle-on accesa" : "bi bi-toggle-off spenta";
    return (
        <>
            {/* <div className="switch theme-primary switch-lg">
                <input
                    className="custom-switch"
                    onChange={(e) => premiInterruttore(e.target.checked)}
                    type="checkbox"
                    value=""
                    id="switchsecondary"
                    role="switch"
                    switch
                    checked={interruttore}
                />
            </div> */}
            <button onClick={premiInterruttore}>
                <i className={classeInterruttoreIcona}></i>
            </button>
        </>
    );
}

export default Interruttore;
