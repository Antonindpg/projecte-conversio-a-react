import { FaStar, FaRegStar } from "react-icons/fa";

export default function ModalProduct({ product, closeDialog, addToCart }) {
    return (
        <dialog id="modal-detail" className="modal-detail">
            <section id="product-detail" className="product-detail">
                <div>
                    {product.discount > 0 && <span className="discount-badge">{product.discount}%</span>}
                    <img src={product.image} alt="imagen del producto" className="product-image" />
                </div>
                <div>
                    <h2>{product.name}</h2>
                    <p>{product.description}</p>
                    <div className="product-price">{/*Contenedor para los precios*/}
                        {/*Si el descuento es mayor que 0, se muestra el precio con descuento y el precio original, si no, solo se muestra el precio actual*/}
                        {product.discount > 0 ? (
                            <>
                                <p className="current-price">{(product.price - (product.price * product.discount / 100)).toFixed(2)}€</p>{/*Precio con descuento ya aplicado*/}
                                <p className="old-price">{product.price}€</p>
                            </>
                        ) : (
                            <p className="current-price">{product.price}€</p>
                        )}
                    </div>
                    <div className="contenedor-valoracion">{/*Contenedor para las valoraciones*/}
                        <div className="estrellas">
                            {[1, 2, 3, 4, 5].map((star) => ( //Iteram de 1 a 5 per mostrar cada estrella
                                star <= product.rating //si l'estrella és menor o igual a la valoració del producte, es mostra una estrella plena, si no, es mostra una estrella buida
                                    ? <FaStar key={star} className="star-filled" />
                                    : <FaRegStar key={star} className="star-empty" />
                            ))}
                        </div>
                        <span> {product.reviews} opiniones</span>
                    </div>
                </div>

            </section>
            <div className="modal-buttons">
                <button id="btn-close-modal" onClick={closeDialog}>Cerrar</button>
                <button id="add-to-cart" onClick={() => addToCart(product)}>Añadir al carrito</button>
            </div>
        </dialog>
    );
}