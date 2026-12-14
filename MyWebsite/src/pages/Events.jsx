function Events() {
    return (
        <main>
            <section>
                <h2>Weekly Club Meetings</h2>
                <p>
                    Join us twice a week to learn chess, improve your
                    skills, and meet fellow players.
                </p>

                <div className="activityGrid">
                    <article className="activityCard">
                        <h3>Tuesday</h3>
                        <p>3:30 PM – 4:30 PM</p>
                        <p>Kellenburg, Room 015</p>
                    </article>

                    <article className="activityCard">
                        <h3>Thursday</h3>
                        <p>3:30 PM – 4:30 PM</p>
                        <p>Kellenburg, Room 015</p>
                    </article>
                </div>
            </section>

            <section>
                <h2>What to Expect</h2>
                <ul>
                    <li>Chess instruction for all skill levels</li>
                    <li>Guidance on openings, tactics, and strategies</li>
                    <li>Opportunities to practice and improve</li>
                    <li>A friendly and welcoming environment</li>
                </ul>

                <p>
                    <strong>No previous chess experience is required!</strong>
                </p>
            </section>
        </main>
    )
}

export default Events