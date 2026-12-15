import { Link } from 'react-router-dom'

function Home() {
    return (
        <main>
            <section id="welcome" className="hero">
                <h2>Every Great Game Begins with a Move</h2>
                <p>
                    Welcome to the Molloy University Chess Club.
                    Learn, compete, and connect with fellow chess players.
                </p>

                <Link to="/contact" className="button">
                    Join the Club
                </Link>
            </section>

            <section>
                <h2>Welcome Players of All Skill Levels</h2>
                <p>
                    Whether you are learning your first opening or
                    perfecting your endgame, our club welcomes everyone.
                </p>
            </section>
            
<section className="meetingBanner">
    <h2>Come Play Chess With Us!</h2>
    <p><strong>Every Tuesday and Thursday</strong></p>
    <p>3:30 PM – 4:30 PM | Kellenburg, Room 015</p>

    <Link to="/events">View Meeting Information →</Link>
</section>

<section>
    <h2>Learn at Your Level</h2>

    <div className="activityGrid">
        <article className="activityCard">
            <h3>♙ Beginner</h3>
            <p>
                Learn the rules, piece movements, and basic chess
                strategies. No prior experience required.
            </p>
        </article>

        <article className="activityCard">
            <h3>♞ Intermediate</h3>
            <p>
                Develop your understanding of openings,
                tactical patterns, and positional play.
            </p>
        </article>

        <article className="activityCard">
            <h3>♛ Advanced</h3>
            <p>
                Refine your strategies, analyze complex positions,
                and strengthen your endgame skills.
            </p>
        </article>
    </div>
</section>
        </main>
    )
}

export default Home