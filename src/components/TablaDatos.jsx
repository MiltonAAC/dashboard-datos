function TablaDatos({ datos }) {
    return (
        <div className="tabla-contenedor">
            <h2>Detalle del Dataset Procesado</h2>
            <table className="tabla-datos">
                <thead>
                    <tr>
                        <th>Mes</th>
                        <th>Ventas Reales</th>
                        <th>Predicción</th>
                        <th>Diferencia</th>
                        <th>Precisión</th>
                    </tr>
                </thead>
                <tbody>
                    {datos.map((fila) => (
                        <tr key={fila.id}>
                            <td>{fila.etiqueta}</td>
                            <td>${fila.ventas.toLocaleString('es-MX')}</td>
                            <td>${fila.prediccion.toLocaleString('es-MX')}</td>
                            <td>${fila.diferencia.toLocaleString('es-MX')}</td>
                            <td>{fila.precision}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TablaDatos;