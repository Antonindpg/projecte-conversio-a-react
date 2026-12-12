export default function CartContent({ id, name, price, discount, rating, reviews, image, quantity, deleteFromCart }) {
    return (
        <div >

            <span>{name}</span>
            <p>x:</p> {quantity}
            <strong>{((price * quantity) - ((price * quantity) * discount / 100)).toFixed(2)}€</strong>
            <button className="btn-del" onClick={() => deleteFromCart(id)}>Eliminar</button>
        </div>
    )
}