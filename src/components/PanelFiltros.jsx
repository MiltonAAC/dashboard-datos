function PanelFiltros({ filtros, setFiltros }) {
    const manejarCambio = (e) => {
        const { name, value } = e.target;
        setFiltros((prevFiltros) => ({
            ...prevFiltros,
            [name]: value
        }));
    };

    const reiniciarFiltros = () => {
        const hoy = new Date().toISOString().split("T")[0];
        setFiltros({
            region: "chalco",
            fecha: hoy,
            jornada: "todas"
        });
    };

    return (
        <div className="panel-filtros">
            <div className="campo-filtro">
                <label htmlFor="region">Región / Ciudad:</label>
                <select
                    id="region"
                    name="region"
                    value={filtros.region}
                    onChange={manejarCambio}
                >
                    <option value="chalco">Chalco, Edo. de México</option>
                    <option value="cdmx">Ciudad de México</option>
                    <option value="monterrey">Monterrey, Nuevo León</option>
                    <option value="guadalajara">Guadalajara, Jalisco</option>
                </select>
            </div>

            <div className="campo-filtro">
                <label htmlFor="fecha">Fecha de análisis:</label>
                <input
                    id="fecha"
                    type="date"
                    name="fecha"
                    value={filtros.fecha}
                    onChange={manejarCambio}
                />
            </div>

            <div className="campo-filtro">
                <label htmlFor="jornada">Franja horaria:</label>
                <select
                    id="jornada"
                    name="jornada"
                    value={filtros.jornada}
                    onChange={manejarCambio}
                >
                    <option value="todas">Todo el día (24 hrs)</option>
                    <option value="manana">Mañana (06:00 - 11:00)</option>
                    <option value="tarde">Tarde (12:00 - 18:00)</option>
                    <option value="noche">Noche (19:00 - 23:00)</option>
                </select>
            </div>

            <button type="button" className="btn-reiniciar" onClick={reiniciarFiltros}>
                Restablecer Filtros
            </button>
        </div>
    );
}

export default PanelFiltros;