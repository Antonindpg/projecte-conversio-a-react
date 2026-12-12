export default function CartContent({ id, name, price, discount, rating, reviews, image, quantity, deleteFromCart }) {
    return (
        <div >

            <span>{name}</span>
            <p>x:</p> {quantity}
            <strong>{((price - (price * discount / 100)) * quantity).toFixed(2)}€</strong>
            <button className="btn-del" onClick={() => deleteFromCart(id)}>Eliminar</button>
        </div>
    )
}