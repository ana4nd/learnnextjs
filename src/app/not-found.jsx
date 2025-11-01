"use client";

import { useRouter } from "next/navigation";

export default function NotFound() {
    const router = useRouter();
  return (
    <div>
        <h1>The page you looking for is not exist</h1>
        <button onClick={()=>router.push("/")} className="p-4 text-white cursor-pointer bg-black">Go Home</button>
    </div>
  )
}
