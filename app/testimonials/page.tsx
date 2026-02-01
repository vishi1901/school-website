import ScrollAnimation from "@/components/ScrollAnimation";

const uniqueId = "testimonials-page";

const testimonials = [
    {
        id: 1,
        name: "Mrs. Gupta",
        role: "Parent of Class 2 Student",
        text: "The personal attention my son gets here is unmatched. It feels like an extension of our home."
    },
    {
        id: 2,
        name: "Mr. Khan",
        role: "Alumni (2018 Batch)",
        text: "My foundation was built here. The teachers were like second mothers to me."
    },
    {
        id: 3,
        name: "Priya Singh",
        role: "Parent of Nursery Student",
        text: "I was worried about my daughter settling in, but she loves going to school now! The activities are so engaging."
    }
];

export default function Testimonials() {
    return (
        <main className="container" style={{ padding: "4rem 1rem" }}>
            <ScrollAnimation>
                <h1 style={{ textAlign: "center", marginBottom: "3rem", fontSize: "2.5rem", color: "var(--primary)" }}>What Parents Say</h1>
            </ScrollAnimation>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
                {testimonials.map((t, index) => (
                    <ScrollAnimation key={t.id} variant="scaleUp" delay={index * 100}>
                        <div style={{
                            padding: "2rem",
                            border: "1px solid var(--border)",
                            borderRadius: "12px",
                            background: "var(--surface)",
                            boxShadow: "0 4px 6px rgba(0,0,0,0.05)"
                        }}>
                            <p style={{ fontSize: "1.1rem", fontStyle: "italic", marginBottom: "1.5rem" }}>"{t.text}"</p>
                            <div>
                                <h4 style={{ color: "var(--primary)", fontWeight: "bold" }}>{t.name}</h4>
                                <p style={{ fontSize: "0.9rem", color: "var(--foreground)", opacity: 0.8 }}>{t.role}</p>
                            </div>
                        </div>
                    </ScrollAnimation>
                ))}
            </div>
        </main>
    );
}
