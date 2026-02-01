"use client";

import Navbar from "@/components/Navbar";
import ScrollAnimation from "@/components/ScrollAnimation";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
    return (
        <main className="min-h-screen bg-background text-foreground font-sans">
            <Navbar />

            {/* Hero / Header */}
            <section style={{
                paddingTop: '120px',
                paddingBottom: '4rem',
                textAlign: 'center',
                background: 'linear-gradient(to bottom, #dbeafe, #fff)'
            }}>
                <div className="container">
                    <ScrollAnimation variant="fadeUp">
                        <h1 style={{
                            fontFamily: 'var(--font-titan)',
                            fontSize: '3rem',
                            color: 'var(--primary)',
                            marginBottom: '1rem'
                        }}>
                            Contact Us
                        </h1>
                        <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', color: '#1A3C6B', fontWeight: '500' }}>
                            We'd love to hear from you! Reach out to us for admissions, queries, or just to say hello.
                        </p>
                    </ScrollAnimation>
                </div>
            </section>

            {/* Contact Info & Map */}
            <section className="container" style={{ paddingBottom: '6rem' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '4rem',
                    alignItems: 'start'
                }}>
                    {/* Contact Details */}
                    <ScrollAnimation variant="slideRight" style={{ height: '100%' }}>
                        <div style={{
                            background: '#fff',
                            padding: '2rem',
                            borderRadius: '20px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                            border: '1px solid var(--border)',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center'
                        }}>
                            <h2 style={{ fontFamily: 'var(--font-titan)', fontSize: '1.8rem', marginBottom: '2rem', color: '#1A3C6B' }}>
                                Get in Touch
                            </h2>

                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                <a
                                    href="https://maps.app.goo.gl/RGzpT2Ec2FUPpUjbA"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ color: '#E94336', fontSize: '1.5rem', marginTop: '5px', cursor: 'pointer' }}
                                    aria-label="Open in Google Maps"
                                >
                                    <FaMapMarkerAlt />
                                </a>
                                <div>
                                    <a
                                        href="https://maps.app.goo.gl/RGzpT2Ec2FUPpUjbA"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ textDecoration: 'none', color: '#334155' }}
                                    >
                                        <h3 style={{ fontWeight: 'bold', marginBottom: '0.5rem', cursor: 'pointer', color: '#1A3C6B' }}>Visit Us</h3>
                                        <p style={{ lineHeight: 1.6, cursor: 'pointer' }}>
                                            Babyland English School,<br />
                                            Sector 6, Vidyadhar Nagar,<br />
                                            Jaipur, Rajasthan 302039
                                        </p>
                                    </a>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                <a
                                    href="https://wa.me/919587330825"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ color: '#E94336', fontSize: '1.5rem', marginTop: '5px' }}
                                >
                                    <FaPhone />
                                </a>
                                <div>
                                    <a
                                        href="https://wa.me/919587330825"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ textDecoration: 'none', color: '#334155' }}
                                    >
                                        <h3 style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: '#1A3C6B' }}>Call Us / WhatsApp</h3>
                                        <p>+91 95873 30825</p>
                                    </a>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ color: '#E94336', fontSize: '1.5rem', marginTop: '5px' }}><FaEnvelope /></div>
                                <div>
                                    <h3 style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: '#1A3C6B' }}>Email Us</h3>
                                    <p style={{ color: '#334155' }}>info@babylandjaipur.com</p>
                                </div>
                            </div>

                        </div>
                    </ScrollAnimation>

                    {/* Map */}
                    <ScrollAnimation variant="slideLeft" delay={200} style={{ height: '100%' }}>
                        <div style={{
                            borderRadius: '20px',
                            overflow: 'hidden',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                            height: '100%',
                            minHeight: '400px',
                            border: '4px solid #fff'
                        }}>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.066768326236!2d75.767!3d26.933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db3c3cb2230d3%3A0x6334533031023062!2sBabyland%20English%20School!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Babyland English School Location"
                            ></iframe>
                        </div>
                    </ScrollAnimation>
                </div>
            </section>

        </main>
    );
}
