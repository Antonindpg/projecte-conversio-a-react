import Product from "./Product";

export default function Main({ products, viewModal }) {
  return (
    <main>
      <section className="basado-en-navegacion">{/*Esta section contiene el carrusel Basado en tu navegación*/}
        <div className="seccion-header">{/*Esta es la cabecera dee la seccion Basado en tu navegación*/}
          <h3>Basado en tu navegación</h3>
          <a href="#">Ver más</a>
        </div>
        <div className="products-carrusel" id="basado-navegacion-carrusel">
          {products.map((product) => (
            <Product key={product.id} {...product} viewModal={viewModal} />
          ))}
        </div>
      </section>
      <section className="mas-descuento">
        <div className="seccion-header">{/*Esta es la cabecera dee la seccion Basado en tu navegación*/}
          <h3>Descubre los productos con más descuento</h3>
          <a href="#">Ver más </a>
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