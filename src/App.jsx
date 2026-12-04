import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TarjetaMetrica from './components/TarjetaMetrica';
import TablaDatos from './components/TablaDatos';
import { obtenerDatosVisualizacion, procesarDatos } from './services/dataService';
import './App.css';

function App() {
    const [datosProcesados, setDatosProcesados] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        async function cargarDataset() {
            try {
                const datosCrudos = await obtenerDatosVisualizacion();
                const resultado = procesarDatos(datosCrudos);
                setDatosProcesados(resultado);
            } catch (error) {
                console.error('Error al cargar los datos:', error);
            } finally {
                setCargando(false);
            }
        }

        cargarDataset();
    }, []);

    return (
        <div>
            <Navbar />
            <main className="contenedor-principal">
                {cargando ? (
                    <p className="mensaje-carga">Cargando datos del modelo...</p>
                ) : (
                    <>
                        <section className="grid-metricas">
                            <TarjetaMetrica
                                titulo="Ventas Totales"
                                valor={`$${datosProcesados.resumen.totalVentas.toLocaleString('es-MX')}`}
                            />
                            <TarjetaMetrica
                                titulo="Promedio Mensual"
                                valor={`$${datosProcesados.resumen.promedioVentas.toLocaleString('es-MX')}`}
                            />
                            <TarjetaMetrica
                                titulo="Precisión Promedio"
                                valor={`${datosProcesados.resumen.precisionPromedio.toFixed(1)}%`}
                            />
                        </section>

                        <TablaDatos datos={datosProcesados.registros} />
                    </>
                )}
            </main>
        </div>
    );
}

export default App;