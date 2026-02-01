import ScrollAnimation from "@/components/ScrollAnimation";

export default function Gallery() {
    return (
        <main className="container" style={{ padding: "4rem 1rem" }}>
            <ScrollAnimation>
                <h1 style={{ textAlign: "center", marginBottom: "3rem", fontSize: "2.5rem", color: "var(--primary)" }}>Photo Gallery</h1>
            </ScrollAnimation>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "1rem" }}>
                {[...Array(6)].map((_, i) => (
                    <ScrollAnimation key={i} variant="scaleUp" delay={i * 100}>
                        <div style={{
                            aspectRatio: "1/1",
                            backgroundColor: "var(--border)",
                            borderRadius: "8px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "var(--foreground)",
                            opacity: 0.5
                        }}>
                            Image Placeholder {i + 1}
                        </div>
                    </ScrollAnimation>
                ))}
            </div>
        </main>
    );
}
