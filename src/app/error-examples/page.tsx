
async function getProducts(){
    // simulate a dummy error

    const shouldError = Math.random() > 0.5

    if(shouldError){
        throw new Error("Failed to fetch products")
    }

    return [
        {
            id: 1,
            name: "Mobile",
            price: 3000
        },
        {
            id: 2,
            name: "Laptop",
            price: 5000
        },
        {
            id: 3,
            name: "Tablet",
            price: 2000
        },
    ]
}

export default async function ErrorExample(){
    const products = await getProducts();

    return (
        <div className="p-4">
            <h1>Product List</h1>
            <div className="grid gap-4">
                {
                    products.map((product) => (
                        <div key={product.id} className="border p-4 rounded">
                            <h2>{product.name}</h2>
                            <p>${product.price}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}