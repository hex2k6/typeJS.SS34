import { useDispatch } from "react-redux";
import { updateQuantity, removeFromCart } from "../reducers/cartReducer";

export default function CartItem({ item }: { item: any }) {
  const dispatch = useDispatch();

  return (
    <tr>
      <td>{item.id}</td>
      <td>{item.name}</td>
      <td>{item.price} USD</td>
      <td>
        <input
          type="number"
          value={item.quantity}
          onChange={e => dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))}
          className="w-12 border text-center"
        />
      </td>
      <td>
        <button
          className="bg-blue-500 text-white px-2 mr-1"
          onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity }))}
        >
          Update
        </button>
        <button
          className="bg-red-500 text-white px-2"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}