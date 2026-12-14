import { Link } from 'react-router-dom'

function MenuItem({ path, label }) {
    return (
        <li>
            <Link to={path}>{label}</Link>
        </li>
    )
}

export default MenuItem