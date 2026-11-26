"use client"

import { useState } from "react"

export default function PageCounter() {
    const [pagesDiscovered, setPagesDiscovered] = useState<number>(0); 


    return (
        <div>
            <h2>{pagesDiscovered}</h2>
            <div>
                <button onClick={() => setPagesDiscovered((previousPagesDiscovered) => previousPagesDiscovered + 1)}>
                    Increment
                </button>
                <button onClick={() => setPagesDiscovered((previousPagesDiscovered) => Math.max(0, previousPagesDiscovered - 1))}>
                    Decrement
                </button>
            </div>
        </div>

    )
}