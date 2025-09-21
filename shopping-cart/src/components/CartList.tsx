import { useSelector } from "react-redux";
import { RootState } from "../store";
import CartItem from "./CartItem";

export default function CartList() {
  const cart = useSelector((state: RootState) => state.cart);

  if (cart.length === 0) {
    return (
      <div className="border rounded">
        <h2 className="bg-red-200 p-2">Your Cart</h2>
        <p className="p-2">Empty product in your cart</p>
      </div>
    );
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="border rounded">
      <h2 className="bg-red-200 p-2">Your Cart</h2>
      <table className="w-full border">
        <thead>
          <tr>
            <th>STT</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item, i) => <CartItem key={item.id} item={{ ...item, id: i + 1 }} />)}
        </tbody>
      </table>
      <p className="text-right font-bold p-2">{total} USD</p>
    </div>
  );
}