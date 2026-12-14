import MenuItem from './MenuItem'

function Navigation() {
    return (
        <nav>
            <ul>
                <MenuItem path="/" label="Home" />
                <MenuItem path="/about" label="About" />
                <MenuItem path="/events" label="Events" />
                <MenuItem path="/gallery" label="Gallery" />
                <MenuItem path="/contact" label="Contact" />
            </ul>
        </nav>
    )
}

export default Navigation