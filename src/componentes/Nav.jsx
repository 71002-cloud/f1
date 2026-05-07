export default function Nav() {
    return (
        <nav>
            <div className="left" aria-hidden="true">
                <img src="..\src\assets\design\squares.webp" alt="squares"/>
            </div>
            <ul>
                <li>DRIVERS</li>
                <li>TEAMS</li>

                <li><div className="logo">
                    <img src="../src/assets/design/logo-symbol-f1-red.webp" alt="logo"/>
                </div></li>

                <li>TRACKS</li>
                <li>RESULTS</li>
            </ul>

            <div className="right" aria-hidden="true">
                <img src="..\src\assets\design\squares.webp" alt="squares"/>
            </div>
        </nav>
    )
}