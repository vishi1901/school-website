import ScrollAnimation from "@/components/ScrollAnimation";

export default function Programs() {
    return (
        <main className="container" style={{ padding: "4rem 1rem" }}>
            <ScrollAnimation>
                <h1 style={{ textAlign: "center", marginBottom: "3rem", fontSize: "2.5rem", color: "var(--primary)" }}>Our Programs</h1>
            </ScrollAnimation>

            <div style={{ display: "grid", gap: "4rem" }}>

                {/* Nursery */}
                <ScrollAnimation variant="slideLeft">
                    <section>
                        <h2 style={{ color: "var(--accent)", marginBottom: "1rem" }}>Nursery (Ages 3-4)</h2>
                        <p style={{ marginBottom: "1rem" }}>
                            Our Nursery program focuses on social interaction, emotional growth, and basic motor skills.
                            We use play-based learning to introduce numbers, letters, and the world around them.
                        </p>
                        <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>Key Learning Objectives:</h3>
                        <ul style={{ paddingLeft: "1.5rem" }}>
                            <li>Developing fine and gross motor skills.</li>
                            <li>Recognizing colors, shapes, and basic sounds.</li>
                            <li>Building vocabulary and communication skills.</li>
                        </ul>
                    </section>
                </ScrollAnimation>

                {/* Kindergarten */}
                <ScrollAnimation variant="slideRight">
                    <section>
                        <h2 style={{ color: "var(--accent)", marginBottom: "1rem" }}>Kindergarten (KG)</h2>
                        <p style={{ marginBottom: "1rem" }}>
                            In KG, we bridge the gap between play and structured learning. Children begin reading simple words,
                            understanding basic math concepts, and developing logical thinking.
                        </p>
                        <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>Key Learning Objectives:</h3>
                        <ul style={{ paddingLeft: "1.5rem" }}>
                            <li>Reading readiness and phonics.</li>
                            <li>Basic addition and subtraction.</li>
                            <li>Understanding community and environment.</li>
                        </ul>
                    </section>
                </ScrollAnimation>

                {/* Primary (Class 1-4) */}
                <ScrollAnimation variant="fadeUp">
                    <section>
                        <h2 style={{ color: "var(--primary)", marginBottom: "1rem" }}>Primary Years (Class 1 - 4)</h2>
                        <p style={{ marginBottom: "1rem" }}>
                            Our primary curriculum follows a comprehensive approach covering English, Mathematics, Environmental Science,
                            and Hindi. We emphasize critical thinking, project-based learning, and creative expression.
                        </p>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2rem", marginTop: "2rem" }}>
                            <div style={{ padding: "1.5rem", border: "1px solid var(--border)", borderRadius: "8px" }}>
                                <h3 style={{ marginBottom: "0.5rem", color: "var(--accent)" }}>Class 1 & 2</h3>
                                <p>Focus on reading fluency, sentence construction, and foundational math operations. Introduction to computer basics.</p>
                            </div>
                            <div style={{ padding: "1.5rem", border: "1px solid var(--border)", borderRadius: "8px" }}>
                                <h3 style={{ marginBottom: "0.5rem", color: "var(--accent)" }}>Class 3 & 4</h3>
                                <p>Advanced grammar, multiplication/division, and deeper environmental studies. Introduction to coding and logic.</p>
                            </div>
                        </div>
                    </section>
                </ScrollAnimation>

                <ScrollAnimation variant="fadeUp" delay={200}>
                    <section style={{ backgroundColor: "var(--surface)", padding: "2rem", borderRadius: "12px", border: "1px solid var(--border)" }}>
                        <h2 style={{ color: "var(--primary)", marginBottom: "1rem" }}>Curriculum Architecture</h2>
                        <p>
                            We follow a CBSE-aligned curriculum enriched with international methodologies like Montessori (for early years)
                            and experiential learning (for primary years). Assessments are continuous and comprehensive, focusing on the
                            child's overall growth rather than just rote memorization.
                        </p>
                    </section>
                </ScrollAnimation>

            </div>
        </main>
    );
}
