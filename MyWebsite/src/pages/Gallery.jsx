import galleryData from '../data/gallery.json'

function Gallery() {
    return (
        <main>
            <section>
                <h2>Photo Gallery</h2>
                <p>Explore photos from the Molloy University Chess Club.</p>

                <div className="galleryGrid">
                    {galleryData.map((photo) => (
                        <figure key={photo.id} className="galleryItem">
                            <a
                                id={`thumbnail-${photo.id}`}
                                href={`#photo-${photo.id}`}
                            >
                                <img
                                    src={`${import.meta.env.BASE_URL}images/gallery/${photo.image}`}
                                    alt={photo.title}
                                    loading="lazy"
                                />
                            </a>

                            <figcaption>{photo.title}</figcaption>
                        </figure>
                    ))}
                </div>

                {galleryData.map((photo) => (
                    <div
                        key={photo.id}
                        id={`photo-${photo.id}`}
                        className="lightbox"
                    >
                        <div className="lightboxContent">
                            <a
                                href={`#thumbnail-${photo.id}`}
                                className="lightboxClose"
                                aria-label="Close enlarged photograph"
                            >
                                ×
                            </a>

                            <img
                                src={`${import.meta.env.BASE_URL}images/gallery/${photo.image}`}
                                alt={photo.title}
                                loading="lazy"
                            />
                        </div>
                    </div>
                ))}
            </section>
        </main>
    )
}

export default Gallery