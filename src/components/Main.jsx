import Product from "./Product";

export default function Main({ products, viewModal }) {
  let sortedProducts = [...products].sort((a, b) => b.discount - a.discount).slice(0, 10); // Ordenamos los productos por descuento y nos quedamos con los 10 primeros

  return (
    <main>
      <section className="basado-en-navegacion">{/*Esta section contiene el carrusel Basado en tu navegación*/}
        <div className="seccion-header">{/*Esta es la cabecera dee la seccion Basado en tu navegación*/}
          <h3>Productos más rebajados</h3>
        </div>
        <div className="products-carrusel" id="basado-navegacion-carrusel">
          {sortedProducts.map((product) => (
            <Product key={product.id} {...product} viewModal={viewModal} />
          ))}
        </div>
      </section>
      <section className="mas-descuento">
        <div className="seccion-header">{/*Esta es la cabecera dee la seccion Basado en tu navegación*/}
          <h3>Basado en tu navegación</h3>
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