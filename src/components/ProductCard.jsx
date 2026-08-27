
function ProductCard({product}){
    return(
        <div className="bg-white rounded-xl shadow-md overflow-hidden">

            <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-48 object-cover"/>

            <div className="p-5">
                <h2 className="text-xl font-bold text-gray-800">{product.title}</h2>

                <p className="text-gray-600 mt-2">Brand: {product.brand}</p>

                <p className="text-grat-600">Category: {product.category}</p>

                <p className="text-blue-600 font-bold text-lg">Price: ${product.price}</p>

                <p className="text-gray-700 mt-2">Rating: {product.rating}</p>

                <p className="text-gray-700">
                    Stoke: {product.stoke} 
                </p>

                {product.stoke > 0 ? (
                    <p className="text-green-600 font-semibold mt-2">Available</p>
                    
                ) : (

                     <p className="text-red-600 font-semibold mt-2">
                        Out of Stock
                    </p>
                )}

                <p className="text-gray-600 mt-3">
                    {product.description}
                </p>

            </div>

        </div>

    );
}
export default ProductCard;