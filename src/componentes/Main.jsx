import { use, useEffect } from "react"
import Card from "./Card"
import Track from "./Track"
import DRIVER_DATA from "../data/DRIVER_DATA"

export default function Main() {

    useEffect(() => {
        console.log("Main component refeshed")
    }, [0])
    
    const playerCards = DRIVER_DATA.drivers.map(player => (
            <Card
                key={player.id}
                top={player.name}
                bottom={player.team}
                img={player.img}
                teamColor={player.teamColor}
            />
    ))

    const teamCards = DRIVER_DATA.teams.map(team => (
        <Card
            key={team.id}
            top={team.name}
            bottom={team.from}
            img={team.img}
            teamColor={team.teamColor}
        />
    ))


    return (
        <main>
            <div className="img-border" aria-hidden="true"></div>
            <article className="content">
                <section className="cards-container">
                    <article>
                        <h2>Top players</h2>
                        {playerCards}
                    </article>
                    <article>
                        <h2>Top teams</h2>
                        {teamCards}
                    </article>
                    <Track />
                </section>
            </article>
        </main>
    )
}