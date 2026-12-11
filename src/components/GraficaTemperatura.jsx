function GraficaTemperatura({ registros }) {
    if (!registros || registros.length === 0) {
        return <p>No hay datos horarios para graficar con este filtro.</p>;
    }

    const maxTemp = Math.max(...registros.map((r) => r.temperatura), 35);

    return (
        <div className="seccion-grafica">
            <h3 style={{ marginBottom: "16px" }}>Comportamiento Térmico por Hora (°C)</h3>
            <div
                style={{
                    display: "flex",
                    alignItems: "flex-end",
                    gap: "8px",
                    height: "200px",
                    paddingTop: "20px",
                    borderBottom: "2px solid #cbd5e1"
                }}
            >
                {registros.map((item) => {
                    const alturaPorcentaje = Math.max((item.temperatura / maxTemp) * 100, 10);
                    return (
                        <div
                            key={item.id}
                            style={{
                                flex: 1,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                height: "100%",
                                justifyContent: "flex-end"
                            }}
                        >
                            <span style={{ fontSize: "0.75rem", fontWeight: "bold", marginBottom: "4px" }}>
                                {item.temperatura}°
                            </span>
                            <div
                                title={`${item.hora} - ${item.temperatura}°C`}
                                style={{
                                    width: "100%",
                                    maxWidth: "34px",
                                    height: `${alturaPorcentaje}%`,
                                    backgroundColor: item.temperatura >= 24 ? "#f59e0b" : "#2563eb",
                                    borderRadius: "4px 4px 0 0",
                                    transition: "height 0.3s ease"
                                }}
                            />
                            <span style={{ fontSize: "0.7rem", color: "#64748b", marginTop: "6px" }}>
                                {item.hora}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default GraficaTemperatura;