export default function Playercard(props) {

    console.log(props.img)

    const imgConStyles = {
        backgroundColor: props.teamColor,
    }

    const imgStyles = {
        backgroundImage: `url(${props.img})`,
    }

    const cardStyles = {
        borderRight: `5px solid ${props.teamColor}`,
        borderLeft: `5px solid ${props.teamColor}`
    }

    return (
        <div className="player-card" style={cardStyles}>
            <div style={imgConStyles}>
                <div className="img-div" style={imgStyles}/>
            </div>
            <div>
                <p className="bold">{props.name}</p>
                <p>{props.team}</p>
            </div>
        </div>
    )
}