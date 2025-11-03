"use client"

import useSWR from "swr";

interface Product{
    id: number;
    title : string;
    price: number;
    category: string;
}

const fetcher = (url: string) => fetch(url).then(res=>res.json());


export default function SWRExample() {

    const {data, error, isLoading, mutate} = useSWR("https://dummyjson.com/products",
        fetcher,
        {
        revalidateOnFocus: true,
        refreshInterval: 30000,
        errorRetryCount: 3,
    }); 

    const handleRefresh = ()=>{
        mutate();
    }

    if(isLoading) return <h1>Loading...</h1>

    console.log(data, error, isLoading);

    
    

  return (
    <div>
        <h1>This is SWR Example</h1>
        <button className="p-3 text-white bg-blue-400" onClick={handleRefresh}>Refresh</button>
        {
            
           data?.products.map((product: Product) => (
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
