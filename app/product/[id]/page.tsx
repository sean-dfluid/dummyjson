import {fetchProductById} from "@/lib/api/ProductService/fetchProductById";
import AddToCartButton from "@/components/AddToCartButton";

export default async function ProductDetailPage({ params }: { params: { id: string }; }) {
  const product = await fetchProductById(params.id)

  return (
    <main>
      <h2>{product.title}</h2>
      <h3>Description</h3>
      <div>{product.description}</div>
      <div>Price: {product.price}</div>
      <div>Category: {product.category}</div>

      <AddToCartButton product={product} />
    </main>
  )

}
