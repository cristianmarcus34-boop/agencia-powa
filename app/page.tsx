// app/page.tsx
// ✅ SERVER COMPONENT: sin 'use client'
// Hero, tech stack, stats, metodología, servicios, quilmes, demos, security y CTA
// se renderizan en el servidor.
// Solo las secciones con estado (dólar, ROI, diagnóstico) son Client Components.

import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Link from 'next/link';
import Image from 'next/image';

// Iconos
import {
    FaCode, FaArrowRight, FaDatabase, FaMobileAlt, FaRocket,
    FaMapMarkerAlt, FaSearch, FaCogs, FaCheckCircle, FaShieldAlt,
    FaFileContract, FaLock, FaClock, FaCloudUploadAlt, FaBrain, FaSyncAlt,
    FaAws, FaGooglePlay,
} from 'react-icons/fa';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';
import {
    SiReact, SiNodedotjs, SiTypescript, SiNextdotjs, SiDocker,
    SiPostgresql, SiSupabase, SiTailwindcss, SiVercel,
    SiGit, SiGithub, SiFigma, SiStripe, SiPosthog,
} from 'react-icons/si';

import styles from './page.module.css';
import HeroWrapper from '../components/hero3d/HeroWrapper';
import PromosSection from '../components/PromosSection/PromosSection';

// Client Components (solo las secciones con estado)
import DolarSection from '@/components/home/DolarSection';
import RoiSection from '@/components/home/RoiSection';
import DiagnosticoSection from '@/components/home/DiagnosticoSection';

// ===== DATA ESTÁTICA =====
const featuredTechStack = [
    { id: 'react', icon: <SiReact color="#61DAFB" />, name: 'React' },
    { id: 'nextjs', icon: <SiNextdotjs color="#ffffff" />, name: 'Next.js' },
    { id: 'typescript', icon: <SiTypescript color="#3178C6" />, name: 'TypeScript' },
    { id: 'nodejs', icon: <SiNodedotjs color="#339933" />, name: 'Node.js' },
    { id: 'postgres', icon: <SiPostgresql color="#4169E1" />, name: 'PostgreSQL' },
    { id: 'supabase', icon: <SiSupabase color="#3ECF8E" />, name: 'Supabase' },
    { id: 'tailwind', icon: <SiTailwindcss color="#38BDF8" />, name: 'Tailwind' },
    { id: 'vercel', icon: <SiVercel color="#ffffff" />, name: 'Vercel' },
    { id: 'docker', icon: <SiDocker color="#2496ED" />, name: 'Docker' },
    { id: 'git', icon: <SiGit color="#F05032" />, name: 'Git' },
    { id: 'github', icon: <SiGithub color="#ffffff" />, name: 'GitHub' },
    { id: 'figma', icon: <SiFigma color="#F24E1E" />, name: 'Figma' },
    { id: 'stripe', icon: <SiStripe color="#635BFF" />, name: 'Stripe' },
    { id: 'aws', icon: <FaAws color="#FF9900" />, name: 'AWS' },
    { id: 'posthog', icon: <SiPosthog color="#F54E00" />, name: 'PostHog' },
    { id: 'ia', icon: <FaBrain color="#22d3ee" />, name: 'IA' },
];

const processItems = [
    { id: 'req', step: '01', icon: <FaSearch />, title: 'Entendemos lo que necesitás', desc: 'Conversamos sobre tu negocio, qué problema querés resolver y qué herramientas necesitás conectar. Con eso definimos juntos el alcance y las prioridades.' },
    { id: 'dev', step: '02', icon: <FaCode />, title: 'Desarrollamos y revisás avances', desc: 'Construimos el proyecto por etapas y te mostramos los avances en un espacio de prueba. Así podés darnos tu opinión antes de la entrega final.' },
    { id: 'qa', step: '03', icon: <FaCheckCircle />, title: 'Probamos antes de publicar', desc: 'Revisamos las funciones acordadas en celulares y computadoras, corregimos los problemas encontrados y preparamos el lanzamiento.' },
    { id: 'delivery', step: '04', icon: <FaRocket />, title: 'Te entregamos el proyecto', desc: 'Al finalizar, recibís el código, los accesos y la documentación incluidos en la propuesta. También dejamos claro cómo seguir con el mantenimiento, si lo necesitás.' },
];

// 🔥 SERVICIOS SUPERIORMENTE PROFESIONALIZADOS Y PERSUASIVOS
const serviceItems = [
    {
        id: 'web',
        icon: <FaCode />,
        title: 'Sitios y sistemas web',
        desc: 'Desde una web para presentar tu negocio hasta un sistema para organizar tareas, consultas, ventas o información de tu equipo.',
        link: '/planes/servicios/desarrollo',
        tag: 'A medida'
    },
    {
        id: 'mobile',
        icon: <FaMobileAlt />,
        title: 'Aplicaciones para celulares',
        desc: 'Creamos aplicaciones para que tus clientes o tu equipo puedan hacer desde el celular las tareas que hoy necesitan resolver.',
        link: '/apps',
        tag: 'Android y más'
    },
    {
        id: 'data',
        icon: <FaDatabase />,
        title: 'Organización de datos',
        desc: 'Ordenamos la información de tu negocio para que puedas consultarla, actualizarla y compartirla con las personas adecuadas.',
        link: '/planes/servicios/desarrollo',
        tag: 'Información ordenada'
    },
    {
        id: 'auto',
        icon: <FaCogs />,
        title: 'Automatización de tareas',
        desc: 'Conectamos herramientas que ya usás para reducir tareas repetidas, como cargar pedidos o enviar avisos.',
        link: '/planes/servicios/desarrollo',
        tag: 'Menos tareas manuales'
    },
    {
        id: 'ai',
        icon: <FaBrain />,
        title: 'Herramientas con inteligencia artificial',
        desc: 'Evaluamos si la inteligencia artificial puede ayudarte a responder consultas, encontrar información o agilizar una tarea concreta.',
        link: '/planes/servicios/desarrollo',
        tag: 'Según tu necesidad'
    },
    {
        id: 'maint',
        icon: <FaCloudUploadAlt />,
        title: 'Mantenimiento y soporte',
        desc: 'Mantenemos tu sitio o sistema según el plan acordado: revisamos su funcionamiento, atendemos consultas y hacemos las tareas incluidas.',
        link: '/planes',
        tag: 'Planes mensuales'
    },
];

const securityItems = [
    { id: 'nda', icon: <FaFileContract className={styles.securityListIcon} />, boldText: 'Confidencialidad:', text: ' Si el proyecto lo requiere, acordamos por escrito cómo cuidar la información que compartas.' },
    { id: 'rls', icon: <FaLock className={styles.securityListIcon} />, boldText: 'Accesos protegidos:', text: ' Configuramos permisos para que cada persona pueda acceder solo a la información que necesita, según la plataforma.' },
    { id: 'repo', icon: <FaCode className={styles.securityListIcon} />, boldText: 'Código resguardado:', text: ' Guardamos el trabajo en un espacio privado y acordamos cómo se entrega al finalizar el proyecto.' },
];

const stats = [
    { value: '01', label: 'Alcance definido antes de empezar', icon: <FaFileContract /> },
    { value: '02', label: 'Avances revisables por etapas', icon: <FaSyncAlt /> },
    { value: '03', label: 'Pruebas antes del lanzamiento', icon: <FaCheckCircle /> },
    { value: '04', label: 'Código y accesos entregados', icon: <FaLock /> },
];

// ===== SERVER COMPONENT =====
export default function HomePage() {
    return (
        <div className={styles.homepageWrapper}>
            {/* Grilla sutil arquitectónica de fondo */}
            <div className={styles.architecturalGrid} aria-hidden="true" />

            {/* HERO (server + client wrapper) */}
            <HeroWrapper>
                <section className={styles.heroSectionModern}>
                    <Container className="position-relative z-3 px-3 px-sm-4 pt-3 pt-md-4">
                        <Row className="align-items-center gy-4 gx-lg-5">
                            <Col lg={7}>
                                <div className={styles.badgePowa}>
                                    <span className={styles.badgePulseDot} />
                                    <FaMapMarkerAlt className="me-1 flex-shrink-0" />
                                    <span>Quilmes, Buenos Aires · Desarrollo web y software a medida</span>
                                </div>
                                <h1 className={styles.heroTitleMain}>
                                    Agencia de <span className={styles.textGradient}>Desarrollo Web en Quilmes</span> para PYMES y empresas
                                </h1>
                                <p className={styles.heroSubtitleModern}>
                                    <strong>¿Querés que tu negocio tenga una mejor presencia online?</strong> Diseñamos sitios, sistemas y automatizaciones para ayudarte a atender consultas y organizar tareas. Te explicamos las opciones con claridad y acordamos qué incluye cada proyecto.
                                </p>
                                <div className="d-flex flex-wrap gap-3 mt-4">
                                    <Link href="/contact" className={`${styles.btnPowaPrimary} text-decoration-none`}>
                                        Presupuesto sin cargo <FaArrowRight className="ms-2" />
                                    </Link>
                                    <Link href="/portfolio" className={`${styles.btnPowaOutline} text-decoration-none`}>
                                        Ver casos reales <HiOutlineArrowNarrowRight className="ms-2" />
                                    </Link>
                                </div>
                                <div className={styles.heroTrustBadges}>
                                    <span className={styles.trustBadge}><FaShieldAlt className={styles.trustBadgeIcon} /> Código 100% tuyo</span>
                                    <span className={styles.trustBadge}><FaClock className={styles.trustBadgeIcon} /> Entrega por etapas</span>
                                    <span className={styles.trustBadge}><FaLock className={styles.trustBadgeIcon} /> NDA y confidencialidad</span>
                                    <span className={styles.trustBadge}><FaRocket className={styles.trustBadgeIcon} /> Respuesta en 24h</span>
                                    <Link href="/planes/servicios/desarrollo" className={styles.trustBadgeLink}><FaCode className={styles.trustBadgeIcon} /> Desarrollo Web</Link>
                                    <Link href="/apps" className={styles.trustBadgeLink}><FaGooglePlay className={styles.trustBadgeIcon} /> Apps Android</Link>
                                </div>
                            </Col>
                            <Col lg={5} className="d-none d-lg-block">
                                <div className={styles.heroVisualFrame}>
                                    <div className={styles.heroVisualGlow} />
                                    <div className={styles.heroImageContainer}>
                                        <Image
                                            src="/logo-agenciadigitalpowa-redondo.png"
                                            alt="Agencia Digital Powa - Desarrollo Web en Quilmes"
                                            width={640}
                                            height={427}
                                            className="rounded-4"
                                            priority
                                        />
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </section>
            </HeroWrapper>

            {/* TECH STACK (server) */}
            <section className={styles.techStackSection}>
                <Container>
                    <h2 className={styles.techLabel}>Tecnologías que usamos</h2>
                    <p className={styles.sectionSubtitle}>Elegimos las herramientas según lo que necesite cada proyecto. Los costos de alojamiento, dominios y servicios externos se aclaran en la propuesta.</p>
                    <div className={styles.stackSlider}>
                        <div className={styles.stackTrack}>
                            {[...featuredTechStack, ...featuredTechStack].map((tech, idx) => (
                                <div key={`tech-${tech.id}-${idx}`} className={styles.stackItem}>
                                    <div className={styles.techIconWrapper}>{tech.icon}</div>
                                    <span className={styles.techName}>{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>

            {/* STATS (server) */}
            <section className={styles.statsSection}>
                <Container>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>NUESTRO COMPROMISO</span>
                        <h2 className={styles.sectionTitle}>
                            Cómo <span className={styles.textGradient}>trabajamos</span>
                        </h2>
                        <p className={styles.sectionSubtitle}>
                            Un proceso claro, transparente y sin sorpresas. Estos son los 4 pilares de cada proyecto.
                        </p>
                    </div>
                    <Row className="g-4">
                        {stats.map((stat, index) => (
                            <Col key={index} md={3} sm={6}>
                                <div className={styles.statCard}>
                                    <div className={styles.statCardTop}>
                                        <div className={styles.statCardIcon}>{stat.icon}</div>
                                        <span className={styles.statCardValue}>{stat.value}</span>
                                    </div>
                                    <div className={styles.statCardLabel}>{stat.label}</div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* METODOLOGÍA (server) */}
            <section className={styles.processSection}>
                <Container>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>METODOLOGÍA</span>
                        <h2 className={styles.sectionTitle}>Un proceso claro para <span className={styles.textGradient}>tu proyecto</span></h2>
                        <p className={styles.sectionSubtitle}>Te contamos qué vamos a hacer, revisás los avances y acordamos cada etapa antes de seguir.</p>
                    </div>
                    <Row className="g-4">
                        {processItems.map((item) => (
                            <Col lg={3} md={6} key={item.id}>
                                <div className={styles.processCard}>
                                    <div className={styles.stepNumber}>{item.step}</div>
                                    <div className={styles.iconContainer}>
                                        <div className={styles.processIcon}>{item.icon}</div>
                                    </div>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* SERVICIOS (server) - 🔥 REDISEÑADO CON TAGS Y MÁS IMPACTO */}
            <section className={styles.homeServices}>
                <Container>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>SERVICIOS</span>
                        <h2 className={styles.sectionTitle}>Tecnología para resolver <span className={styles.textGradient}>necesidades concretas</span></h2>
                        <p className={styles.sectionSubtitle}>Te ayudamos a elegir una solución acorde a tu negocio, desde una mejora puntual hasta un desarrollo hecho a medida.</p>
                    </div>
                    <Row className="g-4">
                        {serviceItems.map((item) => (
                            <Col lg={4} md={6} key={item.id}>
                                <div className={styles.powaServiceCard}>
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <div className={styles.iconContainer} style={{ marginBottom: 0 }}>
                                            <div className={styles.iconBox}>{item.icon}</div>
                                        </div>
                                        {item.tag && (
                                            <span style={{
                                                fontSize: '0.68rem',
                                                fontWeight: 700,
                                                color: 'var(--cyan-powa)',
                                                background: 'rgba(34, 211, 238, 0.08)',
                                                border: '1px solid rgba(34, 211, 238, 0.2)',
                                                padding: '4px 10px',
                                                borderRadius: '100px',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.06em'
                                            }}>
                                                {item.tag}
                                            </span>
                                        )}
                                    </div>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                    <Link href={item.link} className={styles.cardLink}>
                                        Saber más <FaArrowRight className="ms-2" />
                                    </Link>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* PROMOS (client) */}
            <PromosSection />

            {/* BANNER QUILMES (server) */}
            <section className={styles.quilmesBannerSection}>
                <Container>
                    <div className={styles.quilmesBanner}>
                        <div className={styles.quilmesBannerGlow} />
                        <Row className="align-items-center g-4">
                            <Col lg={8}>
                                <div className={styles.quilmesBannerContent}>
                                    <span className={styles.quilmesBannerBadge}><FaMapMarkerAlt /> QUILMES · ZONA SUR</span>
                                    <h3 className={styles.quilmesBannerTitle}>¿Buscás una agencia de <span className={styles.textGradient}>desarrollo web en Quilmes</span>?</h3>
                                    <p className={styles.quilmesBannerText}>Base en Quilmes, trabajamos con PYMES y empresas de Bernal, Avellaneda, Lanús, Berazategui y toda Zona Sur — y también de forma 100% remota con clientes de Argentina, Latinoamérica y el mundo.</p>
                                    <div className={styles.quilmesBannerTags}>
                                        <span className={styles.quilmesBannerTag}>📍 Quilmes</span>
                                        <span className={styles.quilmesBannerTag}>📍 Bernal</span>
                                        <span className={styles.quilmesBannerTag}>📍 Avellaneda</span>
                                        <span className={styles.quilmesBannerTag}>📍 Lanús</span>
                                        <span className={styles.quilmesBannerTag}>🌍 Remoto internacional</span>
                                    </div>
                                </div>
                            </Col>
                            <Col lg={4} className="text-lg-end text-center">
                                <Link href="/desarrollo-web-quilmes" className={styles.quilmesBannerButton}>
                                    Ver más sobre Quilmes <FaArrowRight className="ms-2" />
                                </Link>
                            </Col>
                        </Row>
                    </div>
                </Container>
            </section>

            {/* DÓLAR / PRECIOS (client) */}
            <DolarSection />

            {/* ROI (client) */}
            <RoiSection />

            {/* DIAGNÓSTICO (client) */}
            <DiagnosticoSection />

            {/* DEMOS (server) */}
            <section className={styles.testimonialsSection}>
                <Container>
                    <div className={styles.demosBox}>
                        <div className={styles.sectionHeader} style={{ marginBottom: '2rem' }}>
                            <span className={styles.sectionBadge}>DEMOS DE PRODUCTO</span>
                            <h2 className={styles.sectionTitle}>Explorá soluciones <span className={styles.textGradient}>en funcionamiento</span></h2>
                            <p className={styles.sectionSubtitle}>Estos proyectos muestran capacidades y conceptos funcionales; no son casos de resultados de clientes.</p>
                        </div>
                        <div className="text-center d-flex flex-wrap justify-content-center gap-3">
                            <Link href="/portfolio" className={`${styles.btnPowaPrimary} text-decoration-none`}>
                                Ver demos y proyectos <FaArrowRight className="ms-2" />
                            </Link>
                            <Link href="/apps" className={`${styles.btnPowaOutline} text-decoration-none`}>
                                Ver apps nativas <FaGooglePlay className="ms-2" />
                            </Link>
                        </div>
                    </div>
                </Container>
            </section>

            {/* SECURITY (server) */}
            <section className={styles.securitySection}>
                <Container className="px-3 px-sm-4">
                    <Row className="align-items-center gy-4 gx-lg-5">
                        <Col lg={6}>
                            <div className={styles.badgeSecurity}><FaShieldAlt className="me-2" /> Cuidado de tu información</div>
                            <h2 className={styles.sectionTitle} style={{ marginBottom: '1.5rem' }}>
                                Tu proyecto, <br /><span className={styles.textGradient}>con reglas claras.</span>
                            </h2>
                            <p className={styles.sectionSubtitle} style={{ marginBottom: '2rem', fontSize: '1.05rem', lineHeight: '1.7', marginLeft: 0, textAlign: 'left' }}>
                                Antes de empezar, acordamos cómo se cuidan los accesos, la información y el código de tu proyecto. Las medidas concretas quedan detalladas según el tipo de desarrollo.
                            </p>
                            <ul className={styles.securityList}>
                                {securityItems.map((item) => (
                                    <li key={item.id} className={styles.securityListItem}>
                                        <span className={styles.securityIconWrapper}>{item.icon}</span>
                                        <span><strong>{item.boldText}</strong>{item.text}</span>
                                    </li>
                                ))}
                            </ul>
                        </Col>
                        <Col lg={6} className="text-center d-none d-lg-block">
                            <div className={styles.securityVisualBox}>
                                <FaShieldAlt className="shieldBigIcon" />
                                <div className={styles.shieldPulse}></div>
                                <div className={styles.shieldPulseSecondary}></div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* CTA FINAL (server) */}
            <section className={styles.ctaHomeMinimal}>
                <Container>
                    <div className={styles.ctaMinimalBox}>
                        <div className={styles.ctaGlow}></div>
                        <div className={styles.ctaContent}>
                            <div className={styles.ctaIconBadge}>
                                <FaRocket className={styles.ctaRocketIcon} />
                            </div>
                            <h2 className={styles.ctaTitle}>¿Listo para profesionalizar tu empresa?</h2>
                            <p className={styles.ctaText}>
                                Hablemos sobre cómo la tecnología puede resolver tus cuellos de botella actuales y potenciar tu crecimiento.
                            </p>
                            <div className={styles.ctaButtons}>
                                <Link href="/contact" className={styles.btnPowaWhite}>Agendar Consultoría Técnica</Link>
                                <Link href="/faq" className={styles.ctaSecondary}>Ver Preguntas Frecuentes</Link>
                                <Link href="/planes/servicios/desarrollo" className={styles.btnCtaSecondary}>Ver opciones de desarrollo</Link>
                                <Link href="/apps" className={styles.btnCtaSecondary}>Ver apps nativas</Link>
                            </div>
                            <div className={styles.ctaTrustBadges}>
                                <span>✅ Sin compromiso</span>
                                <span>🔒 100% confidencial</span>
                                <span>⚡ Respuesta en 1 día hábil</span>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </div>
    );
}