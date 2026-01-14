// Miniproject 2: Lazy loaded images (Image Gallery)

export default function Gallery() {
    return (
        <div style={{ display: "flex", gap: 20 }}>
            {[1, 2, 3].map((id) => (
                <img
                    key={id}
                    src={`https://picsum.photos/300/200?random=${id}`}
                    alt="random"
                    loading="lazy"
                />
            ))}
        </div>
    );
}
