import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";

function Product() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [visibleCount, setVisibleCount] = useState(8);

    useEffect(() => {

        const fetchProducts = async () => {

            try {

                const response = await fetch(
                    "https://dummyjson.com/products"
                );

                const data = await response.json();

                setProducts(data.products);

            } catch (error) {

                setError(
                    "Failed to load products. Please try again."
                );

            } finally {

                setLoading(false);

            }
        };

        fetchProducts();

    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-100 p-6">

                <h2 className="text-2xl font-bold text-center">
                    Loading products...
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                    {Array.from({ length: 8 }).map((_, index) => (
                    <ProductSkeleton key={index} />
                ))}

                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-100 p-6">
                <h2 className="text-xl text-center text-red-600">
                    {error}
                </h2>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900 p-6">

            <h1 className="text-3xl font-bold text-center mb-8 text-white animate-pulse">
                Product Catalog
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 hover:cursor-pointer hover:shadow-2xl hover:translate-y-2">

                {products.slice(0,visibleCount).map((product) => (

                    <ProductCard
                        key={product.id}
                        product={product}
                    />

                ))}

            </div>

            <div className="text-center">
            {visibleCount < products.length &&(

            <button className="text-white  bg-blue-600 mt-4 text-2xl px-3 py-2 rounded-2xl mx-auto hover:cursor-pointer hover:bg-blue-900" onClick={()=> setVisibleCount(visibleCount + 8)}> View More</button>

            )}

            </div>

        </div>
        
    );
}

export default Product;