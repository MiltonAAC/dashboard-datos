import datasetLocal from '../data/dataset.json';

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