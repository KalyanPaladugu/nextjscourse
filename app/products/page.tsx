import  Link  from "next/link";
import {products} from "@/lib/products";


type Product= {
    searchParams: {
        category?: string;
        page?: string;
    }
}

const PAGE_SIZE = 2;
export default async function ProductsPage({searchParams}: Product) {
    const {category, page} = await searchParams;

 let filtered= products;
 
 if(category){
     filtered = products.filter(product => product.category === category);
 }
  const currentPage = Number(page) || 1;
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const paginatedProducts = filtered.slice(startIndex, startIndex + PAGE_SIZE);

    return (
        <div>
            <h1>Products List</h1>
            <div style={{display: 'flex', gap: '10px', marginBottom: '20px'}}>
        
                <Link href="/products">All</Link>
                <Link href="/products?category=Category1">Category 1</Link>
                <Link href="/products?category=Category2">Category 2</Link>
                 <Link href="/products?category=Category3">Category 3</Link>
                <Link href="/products?category=Category4">Category 4</Link>
                <Link href="/products?category=Category5">Category 5</Link>
            </div>

             {/* paginated products */}
            <ul>
                {paginatedProducts.map(product => (
                    <li key={product.id}>{product.name} - {product.category}</li>
                ))}
            </ul>


                {/* pagination controls */}
                <div style={{display: 'flex', gap: '10px'}}>    
                    {currentPage > 1 && (
                        <Link href={`/products?category=${category || ''}&page=${currentPage - 1}`}>
                            Previous    
                        </Link>
                    )}
                    {startIndex + PAGE_SIZE < filtered.length && (
                        <Link href={`/products?category=${category || ''}&page=${currentPage + 1}`}>
                            Next    
                        </Link>
                    )}
                </div>

        </div>
    )


}

