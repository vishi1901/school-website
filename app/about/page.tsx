"use client";

import ScrollAnimation from "@/components/ScrollAnimation";
import Image from "next/image";

export default function About() {
    return (
        <main className="container" style={{
            padding: "4rem 1rem",
            maxWidth: "1200px",
            margin: "0 auto",
            backgroundColor: "#ffffff",
            color: "#1e293b",
            minHeight: "100vh"
        }}>


            {/* Header with Logo */}
            <ScrollAnimation variant="fadeUp">
                <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                    <div style={{ width: "120px", height: "120px", margin: "0 auto 1rem", position: "relative" }}>
                        <Image
                            src="/logo.png"
                            alt="Babyland Logo"
                            fill
                            style={{ objectFit: "contain" }}
                        />
                    </div>

                    {/* Branded School Name matching Homepage */}
                    <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', lineHeight: 1.1 }}>
                        <span style={{
                            fontFamily: 'var(--font-titan)',
                            background: 'linear-gradient(to right, #3CA9F3, #F6C845, #E94336)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            display: 'block'
                        }}>
                            Babyland
                        </span>
                        <span style={{
                            fontFamily: 'var(--font-titan)',
                            fontSize: '0.4em',
                            background: 'linear-gradient(to right, #3CA9F3, #F6C845, #E94336)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            letterSpacing: '1px',
                            display: 'block',
                            marginTop: '0.5rem'
                        }}>
                            English School
                        </span>
                    </h1>

                    <h2 style={{
                        fontSize: "clamp(2rem, 4vw, 3rem)",
                        color: "var(--primary)",
                        fontFamily: "var(--font-great-vibes), cursive",
                        marginBottom: "1rem"
                    }}>
                        About Us
                    </h2>
                </div>
            </ScrollAnimation>

            {/* Our Story */}
            <section style={{ marginBottom: "5rem" }}>
                <ScrollAnimation variant="fadeUp">
                    <h2 style={{
                        color: "var(--accent)",
                        fontSize: "clamp(2rem, 4vw, 3rem)",
                        fontFamily: "var(--font-great-vibes), cursive",
                        marginBottom: "1.5rem",
                        textAlign: "center"
                    }}>Our Story</h2>
                    <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#334155", textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
                        Babyland English School is a premier educational institution in Jaipur, proudly affiliated with the Central Board of Secondary Education (CBSE). We are dedicated to providing a high-quality, English-medium education that balances academic rigor with the joyful curiosity of childhood.
                        <br /><br />
                        Our outstanding and dedicated faculty are the heart of our school, leading Babyland to become a local leader in education—from our foundational Early Childhood programs through Primary School. By combining the globally recognized CBSE curriculum with a nurturing, student-centered environment, we ensure that every child is prepared to excel in an ever-changing world.
                    </p>
                </ScrollAnimation>
            </section>

            {/* Our Mission */}
            <section style={{ marginBottom: "5rem", background: "#f8fafc", padding: "3rem", borderRadius: "20px" }}>
                <ScrollAnimation variant="scaleUp">
                    <h2 style={{
                        color: "var(--primary)",
                        fontSize: "clamp(2rem, 4vw, 3rem)",
                        fontFamily: "var(--font-great-vibes), cursive",
                        marginBottom: "1.5rem",
                        textAlign: "center"
                    }}>Our Mission</h2>
                    <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#334155", textAlign: "center", maxWidth: "900px", margin: "0 auto" }}>
                        Babyland English School educates children to meet the world with purpose, gratitude, and respect. Our CBSE-aligned curriculum is designed to progress alongside each child’s unique development—awakening a lifelong love for knowledge, strengthening their sense of moral responsibility, and empowering them to act with courage. Our aim is to nurture a diverse group of young learners distinguished by their sharp minds, integrity of character, and readiness to lead in a global society.
                    </p>
                </ScrollAnimation>
            </section>

            {/* Our History */}
            <section style={{ marginBottom: "6rem" }}>
                <ScrollAnimation variant="fadeUp">
                    <h2 style={{
                        color: "var(--accent)",
                        fontSize: "clamp(2rem, 4vw, 3rem)",
                        fontFamily: "var(--font-great-vibes), cursive",
                        marginBottom: "2rem",
                        textAlign: "center"
                    }}>Our History</h2>
                    <div style={{ columns: "1 2", gap: "3rem" }}>
                        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#334155", marginBottom: "1.5rem" }}>
                            Babyland English School began its journey in 1998 with a clear and heartfelt vision: to create a "home away from home" where the children of Jaipur could receive a high-quality English-medium education in a safe, nurturing environment.
                        </p>
                        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#334155", marginBottom: "1.5rem" }}>
                            Founded in the heart of Vidhyadhar Nagar (Sector 6), our school was uniquely established within a home-like setting to ensure that every child’s transition from their family to the classroom was filled with warmth and comfort. What started as a modest endeavor to serve our local community has grown into a cherished landmark of early education in the area.
                        </p>
                        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#334155", marginBottom: "1.5rem" }}>
                            Over the past 28 years, we have evolved while staying true to our foundational strengths. By integrating the CBSE curriculum with our signature personalized care, we have provided thousands of students with the strong academic and moral foundation they need—not just for their schooling years, but for their lives beyond our walls.
                        </p>
                        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#334155" }}>
                            Drawing on nearly three decades of experience as a trusted educational provider in Jaipur, Babyland English School continues to move forward with confidence. Everything we do today is tied to that original vision of excellence and care, which is why our alumni continue to make us proud as they lead successful and responsible lives.
                        </p>
                    </div>
                </ScrollAnimation>
            </section>

            {/* Founder Section */}
            <section style={{ marginBottom: "6rem" }}>
                <ScrollAnimation variant="fadeUp">
                    <div className="flex-responsive-founder" style={{ gap: "3rem", alignItems: "center" }}>
                        <div style={{ flex: 1, width: "100%" }}>
                            <div style={{ position: "relative", width: "100%", maxWidth: "400px", aspectRatio: "1/1", margin: "0 auto", borderRadius: "50%", overflow: "hidden", border: "5px solid var(--primary)", boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }}>
                                <Image
                                    src="/sketch-founder.png"
                                    alt="Mrs. Suman Varshney"
                                    fill
                                    style={{ objectFit: "cover" }}
                                />
                            </div>
                            <p style={{ textAlign: "center", marginTop: "1rem", fontFamily: "var(--font-great-vibes)", fontSize: "2rem", color: "var(--primary)" }}>Mrs. Suman Varshney</p>
                            <p style={{ textAlign: "center", color: "#64748b", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px" }}>Our Founder</p>
                        </div>
                        <div style={{ flex: 1.5, width: "100%" }}>
                            <h2 style={{
                                color: "var(--primary)",
                                fontSize: "clamp(2rem, 4vw, 3rem)",
                                fontFamily: "var(--font-great-vibes), cursive",
                                marginBottom: "1.5rem"
                            }}>A Legacy of Excellence</h2>
                            <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#334155", marginBottom: "1.5rem" }}>
                                Behind the legacy of Babyland English School is the inspiring story of Mrs. Suman Varshney, a visionary educator whose determination and focus transformed a small neighborhood initiative into a temple of learning.
                            </p>
                            <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#334155", marginBottom: "1.5rem" }}>
                                Driven by a singular passion for the all-round development of children, Mrs. Varshney began her journey in 1998 with just five children from the local colony. What started in a modest home-like setting was fueled by her immense grit and a belief that every child, if nurtured with the right values and academic focus, could reach the stars.
                            </p>
                            <div style={{ background: "#fff", padding: "1.5rem", borderRadius: "10px", borderLeft: "4px solid var(--accent)", boxShadow: "0 4px 15px rgba(0,0,0,0.05)" }}>
                                <h4 style={{ color: "var(--accent)", marginBottom: "0.5rem", fontWeight: "bold" }}>Babyland Alumni Success</h4>
                                <ul style={{ listStyle: "none", padding: 0 }}>
                                    <li style={{ marginBottom: "0.5rem", color: "#334155" }}>👨‍⚕️ <strong>Medical Pioneers:</strong> Graduates from prestigious Government Medical Colleges.</li>
                                    <li style={{ marginBottom: "0.5rem", color: "#334155" }}>👷‍♂️ <strong>Engineering Leaders:</strong> Alumni leading innovation from IITs.</li>
                                    <li style={{ color: "#334155" }}>🌍 <strong>Global Citizens:</strong> Success stories spanning industries worldwide.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </ScrollAnimation>
            </section>

            {/* Principal Section */}
            <section style={{ marginBottom: "4rem" }}>
                <ScrollAnimation variant="fadeUp">
                    <div className="flex-responsive-principal" style={{ gap: "3rem", alignItems: "center" }}>
                        <div style={{ flex: 1.5, width: "100%" }}>
                            <h2 style={{
                                color: "var(--primary)",
                                fontSize: "clamp(2rem, 4vw, 3rem)",
                                fontFamily: "var(--font-great-vibes), cursive",
                                marginBottom: "1.5rem"
                            }}>From the Principal’s Desk</h2>
                            <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#334155", marginBottom: "1.5rem" }}>
                                At the helm of Babyland English School is our Principal, Dr. Abhishek Varshney, a dedicated educator whose journey is defined by a lifelong passion for learning and mentorship.
                            </p>
                            <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#334155", marginBottom: "1.5rem" }}>
                                Although his academic excellence led him to a successful career as a practicing Dentist, Dr. Varshney realized his truest calling lay in the classroom. Bringing the precision of a medical professional and the heart of a teacher, he oversees the daily growth of every child.
                            </p>
                            <blockquote style={{
                                fontSize: "1.3rem",
                                fontStyle: "italic",
                                color: "var(--primary)",
                                borderLeft: "5px solid var(--primary)",
                                paddingLeft: "1.5rem",
                                margin: "2rem 0",
                                background: "#f1f5f9",
                                padding: "1.5rem",
                                borderRadius: "0 10px 10px 0"
                            }}>
                                "Education is not just about books; it is about finding one’s true passion. At Babyland, we strive to help every child find theirs."
                            </blockquote>
                        </div>
                        <div style={{ flex: 1, width: "100%" }}>
                            <div style={{ position: "relative", width: "100%", maxWidth: "400px", aspectRatio: "1/1", margin: "0 auto", borderRadius: "50%", overflow: "hidden", border: "5px solid var(--accent)", boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }}>
                                <Image
                                    src="/sketch-principal.png"
                                    alt="Dr. Abhishek Varshney"
                                    fill
                                    style={{ objectFit: "cover" }}
                                />
                            </div>
                            <p style={{ textAlign: "center", marginTop: "1rem", fontFamily: "var(--font-great-vibes)", fontSize: "2rem", color: "var(--accent)" }}>Dr. Abhishek Varshney</p>
                            <p style={{ textAlign: "center", color: "#64748b", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px" }}>Our Principal</p>
                        </div>
                    </div>
                </ScrollAnimation>
            </section>



            {/* Responsive Styles */}
            <style jsx>{`
                .flex-responsive-founder,
                .flex-responsive-principal {
                    display: flex;
                    flex-direction: column;
                }
                
                @media (min-width: 768px) {
                    .flex-responsive-founder {
                        flex-direction: row !important;
                    }
                    .flex-responsive-principal {
                        flex-direction: row !important;
                    }
                }
            `}</style>
        </main>
    );
}
