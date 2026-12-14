
function ProductCard({name, price, inStock, img}){
    return(
        <>

            <div className="card">
                <img className="card-image" src={img} alt="Café en grano"></img>
                <div className="card-body">
                    <div className="card-header">
                        {inStock ? <span className="badge">Disponible</span>: <span className="badge badge-low-stock">Agotado</span>}
                    </div>
                    <h3 className="card-title">{name}</h3>
                    <div className="card-footer">
                        <span className="price">C${price}</span>
                        <button className="button button-small" type="button">Agregar</button>
                    </div>
                </div>
            </div>

        </>
    )
}

export default ProductCard;
