import { useSelector } from "react-redux";
import { RootState } from "../store";
import ProductItem from "./ProductItem";

export default function ProductList() {
  const products = useSelector((state: RootState) => state.products);
  return (
    <div className="border rounded">
      <h2 className="bg-blue-500 text-white p-2">List Products</h2>
      {products.map((p: any) => <ProductItem key={p.id} product={p} />)}
    </div>
  );
}