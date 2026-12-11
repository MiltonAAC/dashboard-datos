import { useState } from "react";
import { obtenerSerieDeTiempo } from "../services/dataService";

const UBICACIONES = {
    chalco: { nombre: "Chalco, Estado de México", lat: 19.2647, lon: -98.8975 },
    cdmx: { nombre: "Ciudad de México", lat: 19.4326, lon: -99.1332 },
    monterrey: { nombre: "Monterrey, Nuevo León", lat: 25.6866, lon: -100.3161 },
    guadalajara: { nombre: "Guadalajara, Jalisco", lat: 20.6597, lon: -103.3496 }
};

function PanelAnalitico() {
    // 1. Tres estados requeridos para controlar la interfaz
    const [datos, setDatos] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);

    // Estado adicional para el selector del formulario
    const [ciudadSeleccionada, setCiudadSeleccionada] = useState("chalco");

    const manejarConsulta = async (e) => {
        e.preventDefault();

        // 2. Activar estado de carga y limpiar errores previos antes de llamar a la API
        setCargando(true);
        setError(null);

        try {
            const ubicacion = UBICACIONES[ciudadSeleccionada];
            const resultados = await obtenerSerieDeTiempo(ubicacion.lat, ubicacion.lon);
            setDatos(resultados);
        } catch (err) {
            console.error("Error al consultar la API analítica:", err);
            setError(
                "No se pudieron obtener las predicciones de la API. Verifica tu conexión a internet o la URL configurada."
            );
            setDatos([]);
        } finally {
            // 3. Apagar el indicador de carga sin importar si hubo éxito o error
            setCargando(false);
        }
    };

    // Cálculo rápido de promedio para mostrar en tarjeta resumen
    const temperaturaPromedio =
        datos.length > 0
            ? (datos.reduce((acc, item) => acc + item.temperatura, 0) / datos.length).toFixed(1)
            : null;

    return (
        <section style={{ maxWidth: "850px", margin: "30px auto", padding: "20px", fontFamily: "Arial, sans-serif" }}>
            <h2>Panel Analítico: Serie de Tiempo y Predicción Climática</h2>

            {/* Formulario sencillo para disparar la petición */}
            <form
                onSubmit={manejarConsulta}
                style={{ display: "flex", gap: "12px", marginBottom: "20px", alignItems: "center" }}
            >
                <select
                    value={ciudadSeleccionada}
                    onChange={(e) => setCiudadSeleccionada(e.target.value)}
                    style={{ padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", flex: 1 }}
                >
                    <option value="chalco">Chalco, Estado de México</option>
                    <option value="cdmx">Ciudad de México</option>
                    <option value="monterrey">Monterrey, Nuevo León</option>
                    <option value="guadalajara">Guadalajara, Jalisco</option>
                </select>

                <button
                    type="submit"
                    disabled={cargando}
                    style={{
                        padding: "10px 18px",
                        backgroundColor: cargando ? "#94a3b8" : "#2563eb",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "6px",
                        cursor: cargando ? "not-allowed" : "pointer",
                        fontWeight: "bold"
                    }}
                >
                    {cargando ? "Consultando..." : "Analizar Serie de Tiempo"}
                </button>
            </form>

            {/* Estado 1: Indicador visual de carga */}
            {cargando && (
                <div
                    style={{
                        padding: "20px",
                        backgroundColor: "#eff6ff",
                        border: "1px solid #bfdbfe",
                        borderRadius: "8px",
                        color: "#1d4ed8",
                        textAlign: "center",
                        fontWeight: "bold"
                    }}
                >
                    Analizando datos del modelo predictivo... Por favor espera.
                </div>
            )}

            {/* Estado 2: Mensaje de alerta controlada en caso de error */}
            {!cargando && error && (
                <div
                    style={{
                        padding: "16px",
                        backgroundColor: "#fef2f2",
                        border: "1px solid #fecaca",
                        borderRadius: "8px",
                        color: "#dc2626",
                        fontWeight: "bold"
                    }}
                >
                    Error de conexión: {error}
                </div>
            )}

            {/* Estado 3: Renderizado de datos analíticos (Tarjetas + Tabla) */}
            {!cargando && !error && datos.length > 0 && (
                <div>
                    <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
                        <div style={{ flex: 1, padding: "15px", backgroundColor: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                            <strong>Registros analizados:</strong>
                            <p style={{ fontSize: "22px", margin: "5px 0 0", color: "#0f172a" }}>{datos.length} horas</p>
                        </div>
                        <div style={{ flex: 1, padding: "15px", backgroundColor: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                            <strong>Temperatura promedio estimada:</strong>
                            <p style={{ fontSize: "22px", margin: "5px 0 0", color: "#2563eb" }}>{temperaturaPromedio} °C</p>
                        </div>
                    </div>

                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr style={{ backgroundColor: "#1e293b", color: "#ffffff" }}>
                                <th style={{ padding: "10px", textAlign: "left", border: "1px solid #cbd5e1" }}>Intervalo</th>
                                <th style={{ padding: "10px", textAlign: "left", border: "1px solid #cbd5e1" }}>Fecha y Hora</th>
                                <th style={{ padding: "10px", textAlign: "left", border: "1px solid #cbd5e1" }}>Temperatura (°C)</th>
                                <th style={{ padding: "10px", textAlign: "left", border: "1px solid #cbd5e1" }}>Humedad Relativa (%)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {datos.map((fila) => (
                                <tr key={fila.id}>
                                    <td style={{ padding: "8px 10px", border: "1px solid #cbd5e1" }}>{fila.id}</td>
                                    <td style={{ padding: "8px 10px", border: "1px solid #cbd5e1" }}>{fila.hora}</td>
                                    <td style={{ padding: "8px 10px", border: "1px solid #cbd5e1" }}>{fila.temperatura} °C</td>
                                    <td style={{ padding: "8px 10px", border: "1px solid #cbd5e1" }}>{fila.humedad} %</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}

export default PanelAnalitico;