import Nav from "./Nav"

export default function Header() {
    return (
        <header>
            <Nav />

            <h1>SLIVERSTONE</h1>
            <div>
                <img src="../src/assets/design/dots.png" alt="dots" className="dots" />
                    <p>ROUND 7 - AUG. 6-8</p>
                <img src="../src/assets/design/dots.png" alt="dots" className="dots" />
            </div>
        </header>
    )
}