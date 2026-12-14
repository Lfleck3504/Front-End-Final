function Header() {
    return (
        <header>
            <img
                className="clubLogo"
                src={`${import.meta.env.BASE_URL}images/logos/Chess Logo.jpg`}
                alt="Molloy University Chess Club Logo"
            />

            <h1>Molloy University Chess Club</h1>
            <p>Learn. Compete. Connect.</p>
        </header>
    )
}

export default Header