import { FaStar, FaRegStar } from "react-icons/fa";
export default function Product({ id, name, price, discount, rating, reviews, image, viewModal }) {
    return (
        <article className="product-card" onClick={() => viewModal(id)}>{/*Esta es una de las cards para los productos*/}
            <div>{/*Contenedor para la imagen*/}
                {discount > 0 && <span className="discount-badge">{discount}%</span>}{/*Etiqueta con el % de descuento  que se superpone a la imagen*/}
                <img src={image} alt="imagen del producto" className="product-image" />
            </div>
            <div>{/*Contenedor para la informacion*/}
                <p className="product-title">{name}</p>
                <div className="product-price">{/*Contenedor para los precios*/}
                    {/*Si el descuento es mayor que 0, se muestra el precio con descuento y el precio original, si no, solo se muestra el precio actual*/}
                    {discount > 0 ? (
                        <>
                            <p className="current-price">{(price - (price * discount / 100)).toFixed(2)}€</p>{/*Precio con descuento ya aplicado*/}
                            <p className="old-price">{price}€</p>
                        </>
                    ) : (
                        <p className="current-price">{price}€</p>
                    )}
                </div>
                <div className="contenedor-valoracion">{/*Contenedor para las valoraciones*/}
                    <div className="estrellas">
                        {[1, 2, 3, 4, 5].map((star) => ( //Iteram de 1 a 5 per mostrar cada estrella
                            star <= rating //si l'estrella és menor o igual a la valoració del producte, es mostra una estrella plena, si no, es mostra una estrella buida
                                ? <FaStar key={star} className="star-filled" />
                                : <FaRegStar key={star} className="star-empty" />
                        ))}
                    </div>
                    <span> {reviews} opiniones</span>
                </div>
            </div>
        </article>
    )
}