'use client'

import { useEffect, useState } from "react"

interface Product{
    id: number;
    title : string;
    price: number;
    category: string;
}

export default function useEffectExample() {

    const [Loading, setLoading] = useState(false);

    const [data, setData] = useState<Product[]>([]);

    async function fetfchListOfProducts(){
        try {
            setLoading(true);

            const res = await fetch("https://dummyjson.com/products")
            const result = await res.json();

            if(result){
                setLoading(false);
                setData(result?.products);
            }

        } catch (error) {
            console.log(error)
        }finally{
            setLoading(false);
        }

    }

    useEffect(()=>{
        fetfchListOfProducts();
    },[])

    if(Loading) return <h1>Loading...</h1>

  return (
    <div>
        <h1>Use Effect Example </h1>
         {
           data?.map(product => (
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
