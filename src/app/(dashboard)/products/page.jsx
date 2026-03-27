import { getProducts } from "../../services/ProductService";

import ProductList from "../../components/ProductList";
export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="p-8 min-h-screen">
      <ProductList products={products} />
    </div>
  );
}