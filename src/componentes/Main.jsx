import { use, useEffect } from "react"
import Playercard from "./Playercard"
import DRIVER_DATA from "../data/DRIVER_DATA"

export default function Main() {

    useEffect(() => {
        console.log("Main component refeshed")
    }, [0])
    
    const playerCards = DRIVER_DATA.drivers.map(player => (
            <Playercard
                key={player.id}
                name={player.name}
                team={player.team}
                img={player.img}
                teamColor={player.teamColor}
            />
    ))


    return (
        <main>
            <div className="img-border" aria-hidden="true"></div>
            <article>
                <section>
                    <article>
                        <h2>Top players</h2>
                        {playerCards}
                    </article>
                </section>
            </article>
        </main>
    )
}