
// default -> fetch()-> cahes responses automatically
// cache -> reload, no-store, force-cache

interface Product{
    id: number;
    title: string;
    price: number;
    category: string;
} 

interface ProductResponse {
    products : Product[];
    total : number
}

async function getProducts() : Promise<ProductResponse>{
    const response = await fetch ('https://dummyjson.com/products' , {
        // cache : "default"
        // cache : "no-store" // never cache ur reponse, always going to fetch fresh response
        // cache : "force-cache"
        // cache : "reload" // fetch fresh reponse, update the cache
        // this all u need based on ur requirement -> u need to apply cahe strategy
    });

    if(!response.ok){
        throw new Error("Failed to fetch products")
    }

    return response.json();
}


export default async function ServerSideFetchExample() {

    const products = await getProducts();
    // console.log(products);

  return (
    <div>
        <h1>Server Side Data Fetching</h1>
        <h3>{products?.total} no of products</h3>
        {
            products?.products?.map(product => (
                <div className="flex gap-3 p-2" key={product.id}>
                    <h3>{product.id}</h3>
                    <p>{product.title}</p>
                    <p>${product.price}</p>
                </div>
            ))
        }
    </div>
  )
}
