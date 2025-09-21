import ProductList from "./components/ProductList";
import CartList from "./components/CartList";
import { useSelector } from "react-redux";
import { RootState } from "./store";

export default function App() {
  const message = useSelector((state: RootState) => state.message);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Shopping Cart</h1>
      <div className="grid grid-cols-2 gap-4">
        <ProductList />
        <CartList />
      </div>
      {message && <p className="bg-green-200 p-2 mt-2">{message}</p>}
    </div>
  );
}