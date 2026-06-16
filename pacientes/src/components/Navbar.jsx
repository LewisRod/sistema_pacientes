import { Link } from "react-router-dom"

function Navbar() {
    return (
        <nav>
            <div>
                <Link to="/">Inicio</Link>
                <br />
                <Link to="/pacientes">Pacientes</Link>
            </div>
        </nav>
    )
}

export default Navbar