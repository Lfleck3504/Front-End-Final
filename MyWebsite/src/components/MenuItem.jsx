import { NavLink } from 'react-router-dom'

function MenuItem({ path, label }) {
    return (
        <li>
            <NavLink to={path} end={path === '/'}>
                {label}
            </NavLink>
        </li>
    )
}

export default MenuItem