function TarjetaMetrica({ titulo, valor }) {
    return (
        <div className="tarjeta-metrica">
            <h3 className="tarjeta-titulo">{titulo}</h3>
            <p className="tarjeta-valor">{valor}</p>
        </div>
    );
}

export default TarjetaMetrica;