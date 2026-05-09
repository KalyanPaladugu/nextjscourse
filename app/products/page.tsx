import Link from "next/link";
import CurrentFilter from "./CurrentFilter";

interface ProductPageProps {
   searchParams: { category: string ,sort: string };
  }

const products= [
    { id: 1, name: 'Product 1', category: 'electronics', price: 100 },
    { id: 2, name: 'Product 2', category: 'clothing', price: 50 },
    { id: 3, name: 'Product 3', category: 'electronics', price: 200 },
    { id: 4, name: 'Product 4', category: 'clothing', price: 30 },
    { id: 5, name: 'Product 5', category: 'books', price: 20 },
];
export default async function ProductPage({ searchParams }: ProductPageProps) {
    const { category, sort } = await searchParams;
    let filteredProducts = products;
    if (category) {
        filteredProducts = filteredProducts.filter(product => product.category === category);
    }   
    if (sort === 'price-asc') {
        filteredProducts = filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
        filteredProducts = filteredProducts.sort((a, b) => b.price - a.price);
    }
    return (
        <div>
            <h1>Products List</h1>
            <div style={{display:'flex',gap:'12px'}}>
                <Link href="/products?category=electronics">Electronics </Link>
                <Link href="/products?category=books">Books </Link>
                <Link href="/products?category=clothing">Clothing </Link>
            </div>
            <div style={{display:'flex',gap:'12px'}}>
                <Link href="/products?sort=price-asc">Sort by Price Ascending </Link>
                <Link href="/products?sort=price-desc">Sort by Price Descending </Link>
            </div>

            <ul>
                {filteredProducts.map(product => (
                    <li key={product.id}>
                        {product.name} - ${product.price}
                    </li>
                ))}
            </ul>
            <CurrentFilter />
        </div>
    );
}  