import { useState, useEffect } from "react";
import DashboardLayout from "./components/DashboardLayout";
import PanelFiltros from "./components/PanelFiltros";
import TarjetaMetrica from "./components/TarjetaMetrica";
import GraficaTemperatura from "./components/GraficaTemperatura";
import { obtenerDatosDashboard } from "./services/dataService";
import "./App.css";

function App() {
    const fechaHoy = new Date().toISOString().split("T")[0];

    // Estado compartido de filtros
    const [filtros, setFiltros] = useState({
        region: "chalco",
        fecha: fechaHoy,
        jornada: "todas"
    });

    const [datos, setDatos] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    // Escucha cualquier cambio en el objeto "filtros" y actualiza todo el Dashboard
    useEffect(() => {
        async function actualizarDashboard() {
            setCargando(true);
            setError(null);
            try {
                const resultado = await obtenerDatosDashboard(filtros);
                setDatos(resultado);
            } catch (err) {
                console.error(err);
                setError("No se pudieron cargar los datos para la fecha o región seleccionada.");
            } finally {
                setCargando(false);
            }
        }

        actualizarDashboard();
    }, [filtros]);

    return (
        <DashboardLayout
            sidebar={<PanelFiltros filtros={filtros} setFiltros={setFiltros} />}
        >
            <header>
                <h1>Dashboard Interactivo de Monitoreo Climático</h1>
                <p style={{ color: "#64748b", marginTop: "4px" }}>
                    Visualización sincronizada por región, fecha y franja horaria
                </p>
            </header>

            {cargando && <p>Actualizando visualizaciones...</p>}

            {error && (
                <div style={{ padding: "14px", backgroundColor: "#fee2e2", color: "#b91c1c", borderRadius: "8px" }}>
                    {error}
                </div>
            )}

            {!cargando && !error && datos && (
                <>
                    {/* 1. Tarjetas superiores */}
                    <section className="grid-metricas">
                        <TarjetaMetrica
                            titulo="Temperatura Promedio"
                            valor={`${datos.resumen.tempPromedio} °C`}
                        />
                        <TarjetaMetrica
                            titulo="Temperatura Máxima"
                            valor={`${datos.resumen.tempMaxima} °C`}
                        />
                        <TarjetaMetrica
                            titulo="Humedad Relativa"
                            valor={`${datos.resumen.humedadPromedio} %`}
                        />
                        <TarjetaMetrica
                            titulo="Horas Analizadas"
                            valor={`${datos.resumen.totalRegistros} hrs`}
                        />
                    </section>

                    {/* 2. Gráfico central */}
                    <GraficaTemperatura registros={datos.registros} />

                    {/* 3. Tabla inferior */}
                    <section className="seccion-tabla">
                        <h3 style={{ marginBottom: "14px" }}>Detalle Horario de Mediciones</h3>
                        <table style={{ width: "100%", borderCollapse: "collapse" }}>
                            <thead>
                                <tr style={{ backgroundColor: "#1e293b", color: "#ffffff" }}>
                                    <th style={{ padding: "10px", textAlign: "left" }}>Hora</th>
                                    <th style={{ padding: "10px", textAlign: "left" }}>Temperatura (°C)</th>
                                    <th style={{ padding: "10px", textAlign: "left" }}>Humedad (%)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {datos.registros.map((fila) => (
                                    <tr key={fila.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                                        <td style={{ padding: "8px 10px" }}>{fila.hora}</td>
                                        <td style={{ padding: "8px 10px" }}>{fila.temperatura} °C</td>
                                        <td style={{ padding: "8px 10px" }}>{fila.humedad} %</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                </>
            )}
        </DashboardLayout>
    );
}

export default App;