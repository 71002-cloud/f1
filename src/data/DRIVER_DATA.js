import max from '../assets/drivers/max-verstappen-redbull-racing.avif'
import lando from '../assets/drivers/lando-norris-mclaren.avif'
import lewis from '../assets/drivers/lewis-hamilton-ferrari.avif'
import ferrando from '../assets/drivers/a.avif'

import ferrari from '../assets/teams/logo-ferrari.avif'
import mclaren from '../assets/teams/logo-mclaren.avif'
import redbull from '../assets/teams/logo-redbull-racing.avif'
import aston from '../assets/teams/logo-aston-martin.avif'

export default {
    teams: [
        {
            name: "Aston martin",
            from: "Great Britain",
            img: aston,
            teamColor: "#229971",
            id: 1
        },
        {
            name: "Ferrari",
            from: "Italy",
            img: ferrari,
            teamColor: "#e8002d",
            id: 2
        },
        {
            name: "McLaren",
            from: "Great Britain",
            img: mclaren,
            teamColor: "#ff8000",
            id: 3
        },
        {
            name: "Red Bull Racing",
            from: "Switzerland",
            img: redbull,
            teamColor: "#3671c6",
            id: 4
        }

    ],

    "drivers": [
        {
            name: "Ferrando Alonso",
            team: "Auston Martin",
            img: ferrando,
            teamColor: "#229971",
            id: 1
        },
        {
            name: "Max Verstappen",
            team: "Red Bull Racing",
            img: max,
            teamColor: "#3671c6",
            id: 2
        },
        {
            name: "Lando Norris",
            team: "McLaren",
            img: lando,
            teamColor: "#ff8000",
            id: 3
        },
        {
            name: "Lewis Hamilton",
            team: "Ferrari",
            img: lewis,
            teamColor: "#e8002d",
            id: 4
        }

    ]
}