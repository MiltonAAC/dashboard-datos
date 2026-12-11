import datasetLocal from '../data/dataset.json';
import apiClient from "./apiClient";

const COORDENADAS = {
    chalco: { lat: 19.2647, lon: -98.8975 },
    cdmx: { lat: 19.4326, lon: -99.1332 },
    monterrey: { lat: 25.6866, lon: -100.3161 },
    guadalajara: { lat: 20.6597, lon: -103.3496 }
};

export async function obtenerDatosDashboard(filtros) {
    const ubicacion = COORDENADAS[filtros.region] || COORDENADAS.chalco;

    const respuesta = await apiClient.get("/forecast", {
        params: {
            latitude: ubicacion.lat,
            longitude: ubicacion.lon,
            hourly: "temperature_2m,relative_humidity_2m",
            start_date: filtros.fecha,
            end_date: filtros.fecha,
            timezone: "America/Mexico_City"
        }
    });

    const { time, temperature_2m, relative_humidity_2m } = respuesta.data.hourly;

    // Mapear y filtrar según la franja horaria elegida
    const registrosFiltrados = time
        .map((fechaHora, index) => {
            const horaTexto = fechaHora.split("T")[1];
            const horaNumero = parseInt(horaTexto.split(":")[0], 10);

            return {
                id: index + 1,
                hora: horaTexto,
                horaNumero,
                temperatura: temperature_2m[index],
                humedad: relative_humidity_2m[index]
            };
        })
        .filter((item) => {
            if (filtros.jornada === "manana") return item.horaNumero >= 6 && item.horaNumero <= 11;
            if (filtros.jornada === "tarde") return item.horaNumero >= 12 && item.horaNumero <= 18;
            if (filtros.jornada === "noche") return item.horaNumero >= 19 && item.horaNumero <= 23;
            return true;
        });

    // Calcular métricas globales sincronizadas con el filtro actual
    const total = registrosFiltrados.length;
    const tempPromedio =
        total > 0
            ? registrosFiltrados.reduce((acc, r) => acc + r.temperatura, 0) / total
            : 0;
    const tempMaxima =
        total > 0 ? Math.max(...registrosFiltrados.map((r) => r.temperatura)) : 0;
    const humedadPromedio =
        total > 0
            ? registrosFiltrados.reduce((acc, r) => acc + r.humedad, 0) / total
            : 0;

    return {
        resumen: {
            tempPromedio: tempPromedio.toFixed(1),
            tempMaxima: tempMaxima.toFixed(1),
            humedadPromedio: humedadPromedio.toFixed(0),
            totalRegistros: total
        },
        registros: registrosFiltrados
    };
}

// Simula una petición HTTP devolviendo una Promesa con un ligero retraso
export async function obtenerDatosVisualizacion() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(datasetLocal);
        }, 500);
    });
}

// Filtra registros válidos, formatea campos y extrae etiquetas y métricas
export function procesarDatos(datos) {
    const registrosValidos = datos
        .filter((item) => item.valido)
        .map((item) => ({
            id: item.id,
            etiqueta: item.mes,
            ventas: Number(item.ventas),
            prediccion: Number(item.prediccion),
            diferencia: Number(item.ventas) - Number(item.prediccion),
            precision: `${item.precision.toFixed(1)}%`,
            precisionNumerica: Number(item.precision),
        }));

    const etiquetas = registrosValidos.map((r) => r.etiqueta);
    const valoresVentas = registrosValidos.map((r) => r.ventas);

    const totalVentas = valoresVentas.reduce((acc, val) => acc + val, 0);
    const promedioVentas =
        registrosValidos.length > 0 ? totalVentas / registrosValidos.length : 0;
    const precisionPromedio =
        registrosValidos.length > 0
            ? registrosValidos.reduce((acc, r) => acc + r.precisionNumerica, 0) /
                registrosValidos.length
            : 0;

    return {
        registros: registrosValidos,
        etiquetas,
        valoresVentas,
        resumen: {
            totalVentas,
            promedioVentas,
            precisionPromedio,
            totalRegistros: registrosValidos.length,
        },
    };
}

export async function obtenerSerieDeTiempo(latitud, longitud) {
    // Petición GET enviando los parámetros requeridos por el modelo analítico
    const respuesta = await apiClient.get("/forecast", {
        params: {
            latitude: latitud,
            longitude: longitud,
            hourly: "temperature_2m,relative_humidity_2m",
            forecast_days: 1
        }
    });

    // Extraer la carga útil (payload) de la respuesta
    const datosHorarios = respuesta.data.hourly;

    // Transformar los arreglos paralelos de la API en una lista limpia de objetos
    const serieLimpia = datosHorarios.time.slice(0, 12).map((fechaHora, indice) => ({
        id: indice + 1,
        hora: fechaHora.replace("T", " "),
        temperatura: datosHorarios.temperature_2m[indice],
        humedad: datosHorarios.relative_humidity_2m[indice]
    }));

    return serieLimpia;
}