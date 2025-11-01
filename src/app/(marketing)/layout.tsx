import Link from "next/link"
import { Children } from "react"


export default function MarketingLayout({
    children
}:{
    children: React.ReactNode
}){
    return(
        <div className="p-4">
            <header>
                <nav className="flex gap-4">
                    <Link href={"/"}>Home</Link>
                    <Link href={"/about"}>About</Link>
                    <Link href={"/contact"}>Contact</Link>
                </nav>
            </header>
            <main>
                {children}
            </main>
        </div>
    )
}