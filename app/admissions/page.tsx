import ScrollAnimation from "@/components/ScrollAnimation";

export default function Admissions() {
    return (
        <main className="container" style={{ padding: "4rem 1rem" }}>
            <ScrollAnimation>
                <h1 style={{ textAlign: "center", marginBottom: "3rem", fontSize: "2.5rem", color: "var(--primary)" }}>Admissions Open</h1>
            </ScrollAnimation>

            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "3rem" }}>

                <ScrollAnimation variant="fadeUp">
                    <section>
                        <h2 style={{ color: "var(--primary)", marginBottom: "1rem" }}>Age Criteria</h2>
                        <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "1rem" }}>
                            <thead>
                                <tr style={{ borderBottom: "2px solid var(--border)" }}>
                                    <th style={{ textAlign: "left", padding: "1rem" }}>Class</th>
                                    <th style={{ textAlign: "left", padding: "1rem" }}>Age (as of March 31st)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                                    <td style={{ padding: "1rem" }}>Nursery</td>
                                    <td style={{ padding: "1rem" }}>3+ Years</td>
                                </tr>
                                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                                    <td style={{ padding: "1rem" }}>Kindergarten</td>
                                    <td style={{ padding: "1rem" }}>4+ Years</td>
                                </tr>
                                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                                    <td style={{ padding: "1rem" }}>Class 1</td>
                                    <td style={{ padding: "1rem" }}>5+ Years</td>
                                </tr>
                            </tbody>
                        </table>
                    </section>
                </ScrollAnimation>

                <ScrollAnimation variant="fadeUp" delay={100}>
                    <section>
                        <h2 style={{ color: "var(--primary)", marginBottom: "1rem" }}>Fee Structure (Annual)</h2>
                        <div style={{ padding: "1.5rem", backgroundColor: "var(--surface)", border: "1px solid var(--border)", borderRadius: "8px" }}>
                            <p style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                                <span>Admission Fee (One time):</span> <strong>₹ 10,000</strong>
                            </p>
                            <p style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                                <span>Tuition Fee (Monthly):</span> <strong>₹ 2,500</strong>
                            </p>
                            <p style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                                <span>Activity Fee (Annual):</span> <strong>₹ 3,000</strong>
                            </p>
                            <p style={{ marginTop: "1rem", fontSize: "0.9rem", color: "var(--foreground)", opacity: 0.8 }}>
                                * Fees are subject to change. Siblings receive a 10% discount on tuition fees.
                            </p>
                        </div>
                    </section>
                </ScrollAnimation>

                <ScrollAnimation variant="fadeUp" delay={200}>
                    <section>
                        <h2 style={{ color: "var(--primary)", marginBottom: "1rem" }}>Required Documents</h2>
                        <ul style={{ paddingLeft: "1.5rem", lineHeight: "1.8" }}>
                            <li>Birth Certificate of the child.</li>
                            <li>Aadhar Card (Child & Parents).</li>
                            <li>Passive size photographs (3 copies).</li>
                            <li>Previous School Report Card (for Class 1 and above).</li>
                            <li>Vaccination Record.</li>
                        </ul>
                    </section>
                </ScrollAnimation>

                <ScrollAnimation variant="scaleUp" delay={300}>
                    <section style={{ textAlign: "center", marginTop: "2rem" }}>
                        <h2 style={{ color: "var(--primary)", marginBottom: "1rem" }}>Admission Form</h2>
                        <p style={{ marginBottom: "1.5rem" }}>Download the admission form or fill it online to start the process.</p>
                        <button style={{
                            padding: "1rem 2rem",
                            fontSize: "1.1rem",
                            backgroundColor: "var(--accent)",
                            color: "#000",
                            border: "none",
                            borderRadius: "50px",
                            fontWeight: "bold",
                            cursor: "pointer",
                            boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
                        }}>
                            Download Admission Form (PDF)
                        </button>
                    </section>
                </ScrollAnimation>

            </div>
        </main>
    );
}
