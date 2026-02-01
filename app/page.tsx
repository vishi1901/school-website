"use client";

import ScrollAnimation from "@/components/ScrollAnimation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useLanguage } from "@/components/LanguageContext";

export default function Home() {
  const { t } = useLanguage();
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section style={{
        position: 'relative',
        height: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'url("/hero-school-v2.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        color: 'white',
        textAlign: 'center',
        padding: '0 1rem'
      }}>
        <div style={{ maxWidth: '800px', zIndex: 1 }}>
          <ScrollAnimation variant="fadeUp">
            <h1 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', marginBottom: '0.5rem', lineHeight: 1.1 }}>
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
          </ScrollAnimation>
          <ScrollAnimation variant="fadeUp" delay={200}>
            <p style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              marginBottom: '2rem',
              fontFamily: 'var(--font-great-vibes), cursive',
              textShadow: '0 2px 4px rgba(0,0,0,0.3)',
              letterSpacing: '2px'
            }}>
              Big Dreams for Little Minds
            </p>
          </ScrollAnimation>
          <ScrollAnimation variant="scaleUp" delay={400}>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link href="/admissions" style={{
                padding: '1rem 2rem',
                backgroundColor: 'var(--accent)',
                color: '#000',
                fontWeight: 'bold',
                borderRadius: '50px',
                transition: 'transform 0.2s',
                display: 'inline-block'
              }}
                className="hover-scale"
              >
                Admissions Open
              </Link>
              <Link href="/about" style={{
                padding: '1rem 2rem',
                backgroundColor: 'rgba(255,255,255,0.2)',
                backdropFilter: 'blur(5px)',
                color: '#fff',
                fontWeight: 'bold',
                borderRadius: '50px',
                border: '1px solid rgba(255,255,255,0.4)',
                transition: 'background 0.2s',
                display: 'inline-block'
              }}>
                Learn More
              </Link>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Experience Section */}
      <section style={{ padding: '6rem 1rem', background: '#fff', textAlign: 'center' }}>
        <div className="container">
          <ScrollAnimation variant="fadeUp">
            <h2 style={{
              fontSize: 'clamp(3.5rem, 6vw, 5rem)',
              color: 'var(--primary)',
              marginBottom: '0.5rem', // Reduced margin
              lineHeight: 1.1,
              fontFamily: 'var(--font-great-vibes), cursive', // Artistic Font
              fontWeight: '400'
            }}>
              Experience
            </h2>
            <h3 style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: 'var(--primary)',
              fontStyle: 'normal', // Removed italic as font is already cursive
              fontWeight: '400',
              marginBottom: '4rem',
              fontFamily: 'var(--font-great-vibes), cursive' // Artistic Font
            }}>
              Babyland English School
            </h3>
          </ScrollAnimation>

          {/* Grid of Sections */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            justifyContent: 'center'
          }}>
            {[
              { title: "About Us", img: "/sketch-about.png", link: "/about" },
              { title: "Programs", img: "/sketch-programs.png", link: "/programs" },
              { title: "Admissions", img: "/sketch-admissions.png", link: "/admissions" },
              { title: "News & Events", img: "/sketch-news.png", link: "/news" },
              { title: "Gallery", img: "/sketch-gallery.png", link: "/gallery" },
              { title: "Faculty", img: "/sketch-faculty.png", link: "/faculty" },
              { title: "Testimonials", img: "/sketch-testimonials.png", link: "/testimonials" }
            ].map((item, index) => (
              <ScrollAnimation key={index} variant="scaleUp" delay={index * 100}>
                <Link href={item.link} style={{ display: 'block', textDecoration: 'none' }}>
                  <div style={{
                    overflow: 'hidden',
                    borderRadius: '12px',
                    marginBottom: '1rem',
                    aspectRatio: '4/3',
                    position: 'relative',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                  }}
                    className="hover-card"
                  >
                    <div style={{
                      width: '100%',
                      height: '100%',
                      backgroundImage: `url(${item.img})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      transition: 'transform 0.3s ease'
                    }}
                    />
                  </div>
                  <h4 style={{
                    fontSize: '1.2rem',
                    color: 'var(--primary)',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    {item.title}
                  </h4>
                </Link>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '6rem 1rem', textAlign: 'center' }}>
        <div className="container">
          <ScrollAnimation variant="fadeUp">
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontStyle: 'italic' }}>
              "Education is the most powerful weapon which you can use to change the world."
            </h2>
            <p>- Nelson Mandela</p>
          </ScrollAnimation>
        </div>
      </section>

    </main>
  );
}
