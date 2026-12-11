import Product from "./Product";

export default function FilteredProducts({ products, viewModal, handleOrder }) {


    return (
        <main>
            <section className="mas-descuento">
                <div className="seccion-header">{/*Esta es la cabecera dee la seccion Basado en tu navegación*/}
                    <h3>Resultados de la búsqueda</h3>
                    <select defaultValue="" onChange={(e) => handleOrder(e.target.value)}>
                        <option value="">Orden predeterminado</option>
                        <option value="1">Precio menor</option>
                        <option value="2">Precio mayor</option>
                        <option value="3">Mayor descuento</option>
                    </select>
                </div>
                <div className="products-grid" id="mas-descuento-grid">
                    {products.map((product) => (
                        <Product key={product.id} {...product} viewModal={viewModal} />
                    ))}
                </div>

            </section>
        </main>
    )
}