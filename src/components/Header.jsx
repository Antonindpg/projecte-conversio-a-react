import CartContent from "./CartContent";
import { useState } from "react";

export default function Header({resetSearch, handleSearch, handleCategory, handleRefurbished, cartItems, deleteFromCart }) {
    const [search, setSearch] = useState('')// Estado para almacenar el valor del input de búsqueda

    return (
        <header>
            {/* SERI */}
            <nav>
                {/* logo */}
                <div onClick={() => resetSearch()} className="logo-container">
                    <img src="./images/logo-llm.png" alt="Logo" className="logo" />
                </div>

                {/* menú offcanvas */}
                <div className="oc">

                    <input type="checkbox" id="menu-toggle" className="offcanvas-check" />

                    <label htmlFor="menu-toggle" className="btn-abrir">
                        ☰ Todas las categorías
                    </label>

                    <div className="offcanvas">
                        <div className="header-menu">
                            <label htmlFor="menu-toggle" className="btn-cerrar">
                                <button type="button">✕</button>
                            </label>
                            <h2 className="title">Categorías:</h2>
                            <hr />
                        </div>

                        <div className="principal-content">{/* Lista de categorías por las que filtrar*/}
                            <h4 onClick={() => handleCategory('Componentes')}>Componentes</h4>
                            <h4 onClick={() => handleCategory('Ordenadores')}>Ordenadores</h4>
                            <h4 onClick={() => handleCategory('Periféricos')}>Periféricos</h4>
                            <h4 onClick={() => handleCategory('Consolas y videojuegos')}>Consolas y videojuegos</h4>
                            <h4 onClick={() => handleCategory('Móviles y tablets')}>Móviles y tablets</h4>
                        </div>


                    </div>

                    <label htmlFor="menu-toggle" className="capa-oscura"></label>
                </div>

                {/* barra de búsqueda */}
                <section className="barra-busqueda">
                    <select className="catalogo" defaultValue="" onChange={(e) => handleRefurbished(e.target.value)}>
                        <option value="">Todo el catálogo</option>
                        <option value="1">Reacondicionados</option>
                    </select>
                    <input
                        type="text"
                        className="buscar"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Buscar productos, marcas y más..."
                    />
                    <button type="button" className="btn-buscar" onClick={() => handleSearch(search)}>
                        Buscar
                    </button>
                </section>

                {/* Botones */}
                <section className="top-bar-right">
                    <button type="button" className="buscar-ia btn-d">
                        <i className="fa-solid fa-user"></i> Buscar con IA
                    </button>

                    <a href="#">
                        <button type="button" className="mi-cuenta btn-d">
                            <i className="fa-solid fa-user"></i> Mi cuenta
                        </button>
                    </a>

                    <div className="cart-wrapper">

                        <input type="checkbox" id="cart-toggle" className="cart-check" />

                        <label htmlFor="cart-toggle" className="oc-cart">
                            <i className="fa-solid fa-cart-shopping"></i> Mi cesta
                        </label>

                        <div className="cart-sidebar">
                            <div className="cart-header">
                                <h2 className="cart-title">Mi Cesta</h2>
                                <label htmlFor="cart-toggle" className="btn-cerrar">
                                    <button type="button">✕</button>
                                </label>
                            </div>
                            <hr />
                            <div className="cart-content">
                                {cartItems.map(item => (
                                    <CartContent key={item.id} {...item} deleteFromCart={deleteFromCart} />
                                ))}
                            </div>
                        </div>

                        <label htmlFor="cart-toggle" className="cart-overlay"></label>
                    </div>
                </section>
            </nav>
        </header>
    );
}