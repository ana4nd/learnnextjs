"use client";

import { useEffect } from "react";

export default function ErrorExampleFallbackUI({error, reset} : {error: Error & {digest?: string},
    reset : ()=> void})
{
    useEffect(()=>{
        //sent a report to your error logging service

    }, [error]);

    return (
        <div>
            <p>{error?.message || 'An Error Ocurred'}</p>
        </div>
    )
}