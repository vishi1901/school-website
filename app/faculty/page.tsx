import ScrollAnimation from "@/components/ScrollAnimation";

const faculty = [
    { name: "Mrs. Sharma", role: "Principal", exp: "20 Years" },
    { name: "Ms. Anjali", role: "Nursery Teacher", exp: "5 Years" },
    { name: "Mr. Verma", role: "Maths & Science (Primary)", exp: "8 Years" },
    { name: "Mrs. Kapoor", role: "English & Eco (Primary)", exp: "12 Years" },
    { name: "Coach Rahul", role: "Sports Instructor", exp: "4 Years" },
];

export default function Faculty() {
    return (
        <main className="container" style={{ padding: "4rem 1rem" }}>
            <ScrollAnimation>
                <h1 style={{ textAlign: "center", marginBottom: "3rem", fontSize: "2.5rem", color: "var(--primary)" }}>Our Faculty</h1>
            </ScrollAnimation>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem" }}>
                {faculty.map((f, i) => (
                    <ScrollAnimation key={i} variant="fadeUp" delay={i * 100}>
                        <div style={{ textAlign: "center", padding: "2rem", border: "1px solid var(--border)", borderRadius: "12px", background: "var(--surface)" }}>
                            <div style={{ width: "100px", height: "100px", borderRadius: "50%", background: "var(--border)", margin: "0 auto 1rem" }}></div>
                            <h3 style={{ color: "var(--primary)", marginBottom: "0.5rem" }}>{f.name}</h3>
                            <p style={{ fontWeight: "bold" }}>{f.role}</p>
                            <p style={{ fontSize: "0.9rem", color: "var(--foreground)", opacity: 0.8 }}>Exp: {f.exp}</p>
                        </div>
                    </ScrollAnimation>
                ))}
            </div>
        </main>
    );
}
