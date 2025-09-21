import { useDispatch } from "react-redux";
import { addToCart } from "../reducers/cartReducer";
import { setMessage } from "../reducers/messageReducer";
import { useState } from "react";

export default function ProductItem({ product }: { product: any }) {
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    dispatch(addToCart({ ...product, quantity }));
    dispatch(setMessage("Add to cart successfully"));
    setTimeout(() => dispatch(setMessage("")), 2000);
  };

  return (
    <div className="flex items-center border-b p-2">
      <img src={product.image} alt={product.name} className="w-16 h-16 object-cover" />
      <div className="flex-1 ml-2">
        <h3 className="font-bold">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.description}</p>
      </div>
      <input
        type="number"
        value={quantity}
        onChange={e => setQuantity(Number(e.target.value))}
        className="w-12 border text-center"
      />
      <button onClick={handleAdd} className="ml-2 bg-red-500 text-white px-2 py-1 rounded">
        {product.price} USD
      </button>
    </div>
  );
}
