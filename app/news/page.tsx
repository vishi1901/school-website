import ScrollAnimation from "@/components/ScrollAnimation";

const events = [
    { title: "Annual Sports Day", date: "Jan 15, 2026", desc: "A day filled with fun and races! Parents are invited." },
    { title: "Art Exhibition", date: "Feb 10, 2026", desc: "Showcasing the creativity of our little artists." },
    { title: "Admission Fair", date: "March 1 - 10, 2026", desc: "Open house for new admissions for session 2026-27." },
];

export default function News() {
    return (
        <main className="container" style={{ padding: "4rem 1rem" }}>
            <ScrollAnimation>
                <h1 style={{ textAlign: "center", marginBottom: "3rem", fontSize: "2.5rem", color: "var(--primary)" }}>News & Events</h1>
            </ScrollAnimation>

            <div style={{ display: "grid", gap: "2rem" }}>
                {events.map((e, i) => (
                    <ScrollAnimation key={i} variant="fadeUp" delay={i * 100}>
                        <div style={{ padding: "2rem", borderLeft: "4px solid var(--accent)", background: "var(--surface)", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
                            <p style={{ fontSize: "0.9rem", color: "var(--primary)", fontWeight: "bold", marginBottom: "0.5rem" }}>{e.date}</p>
                            <h2 style={{ marginBottom: "0.5rem" }}>{e.title}</h2>
                            <p>{e.desc}</p>
                        </div>
                    </ScrollAnimation>
                ))}
            </div>
        </main>
    );
}
