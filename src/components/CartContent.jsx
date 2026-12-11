export default function CartContent({ id, name, price, discount, rating, reviews, image, deleteFromCart }) {
    return (
        <div >
            <div>
                <span>{name}</span>
                <strong>{price}€</strong>
            </div>
            <button className="btn-del" onClick={() => deleteFromCart(id)}>Eliminar</button>
        </div>
    )
}