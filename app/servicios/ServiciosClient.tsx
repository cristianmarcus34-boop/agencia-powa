// app/servicios/ServiciosClient.tsx
'use client';

import React, { useState, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import {
    FaLaptopCode, FaShoppingCart, FaTools, FaSearchDollar,
    FaLightbulb, FaMobileAlt, FaChevronDown, FaRocket, FaWhatsapp,
    FaShieldAlt, FaClock, FaCheckCircle, FaStar, FaAward,
    FaHandshake, FaCloudUploadAlt, FaBrain,
} from 'react-icons/fa';
import Link from 'next/link';
import styles from './servicios.module.css';

interface ServiceData {
    icon: React.ReactNode;
    title: string;
    description: string;
    fullDescription: string;
    stack: string[];
    benefits: string[];
}

interface ProcessStep {
    phase: string;
    title: string;
    desc: string;
}

interface ServiceCardProps {
    service: ServiceData;
    index: number;
}

const SERVICES_DATA: ServiceData[] = [
    {
        icon: <FaLaptopCode />,
        title: 'Sitios y sistemas web',
        description:
            'Creamos desde sitios para presentar tu negocio hasta sistemas que ayudan a tu equipo a organizar tareas e información.',
        fullDescription:
            'Primero definimos qué páginas o funciones necesitás y quiénes van a usar el sistema. Después elegimos las herramientas adecuadas y dejamos por escrito el alcance, las pruebas y los servicios externos que hagan falta.',
        stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Core Web Vitals'],
        benefits: [
            '📱 Adaptado a celulares y computadoras',
            '🧭 Páginas y funciones definidas antes de empezar',
            '🔎 Preparación para buscadores según el alcance',
            '🧪 Pruebas de las funciones acordadas',
        ],
    },
    {
        icon: <FaMobileAlt />,
        title: 'Aplicaciones para celulares',
        description:
            'Aplicaciones para que tus clientes o tu equipo puedan hacer desde el celular las tareas que necesitan resolver.',
        fullDescription:
            'Definimos qué podrán hacer las personas que usen la app, qué información hace falta y si hay que conectarla con otros sistemas. La publicación para Android o iPhone y funciones como usarla sin conexión se acuerdan según el proyecto.',
        stack: ['Expo Native', 'React Native', 'SQLite', 'Real-time Sync'],
        benefits: [
            '📱 Funciones pensadas para usar desde el celular',
            '🔗 Conexión con otros sistemas, si se necesita',
            '📲 Plataforma de publicación definida en la propuesta',
            '🔐 Accesos y uso de datos acordados para el proyecto',
        ],
    },
    {
        icon: <FaShoppingCart />,
        title: 'Tienda online e integraciones',
        description:
            'Mostrá tus productos, recibí pedidos y cobrá por internet con una tienda organizada según la forma de trabajar de tu negocio.',
        fullDescription:
            'Acordamos cómo se cargan los productos, qué medios de pago y envíos vas a usar y quién administrará los pedidos. También definimos qué herramientas externas conectar y qué pruebas hacer antes de publicar.',
        stack: ['MercadoPago / Stripe', 'Headless Commerce', 'Automation Pipelines'],
        benefits: [
            '💳 Medios de pago y envíos definidos para tu negocio',
            '📦 Catálogo y gestión de pedidos acordados',
            '🧪 Pruebas del proceso de compra antes de publicar',
            '🔌 Integraciones detalladas en la propuesta',
        ],
    },
    {
        icon: <FaSearchDollar />,
        title: 'Mejoras para buscadores (SEO)',
        description:
            'Ordenamos la información del sitio para ayudar a Google a entender de qué trata; no se puede asegurar una posición en los resultados.',
        fullDescription:
            'Revisamos cómo están organizadas las páginas, qué información muestran y si los buscadores pueden encontrarlas. Te compartimos los cambios recomendados. Aparecer en Google también depende del contenido, la competencia y los propios buscadores, así que no prometemos posiciones ni cantidad de visitas.',
        stack: ['Technical SEO', 'Schema Markup', 'Data Analytics', 'Semrush'],
        benefits: [
            '📊 Revisión del sitio y prioridades de mejora',
            '🧭 Organización de páginas y contenidos',
            '🧩 Títulos y descripciones según el alcance',
            '📅 Seguimiento de las métricas acordadas',
        ],
    },
    {
        icon: <FaTools />,
        title: 'Mantenimiento de sitios y sistemas',
        description:
            'Cuidamos tu sitio o sistema con las tareas incluidas en el plan. El canal de atención y los tiempos de respuesta quedan acordados por escrito.',
        fullDescription:
            'Según el plan, podemos revisar el funcionamiento, aplicar actualizaciones, configurar alertas y hacer copias de seguridad. Antes de empezar dejamos claro qué tareas incluye, con qué frecuencia y cómo pedir ayuda.',
        stack: ['Docker', 'Vercel Enterprise', 'CI/CD Git Automation'],
        benefits: [
            '🔄 Actualizaciones según el plan',
            '🛡️ Revisiones de seguridad incluidas en el servicio',
            '📦 Copias de seguridad según lo acordado',
            '📞 Canal y tiempos de respuesta definidos',
        ],
    },
    {
        icon: <FaLightbulb />,
        title: 'Planificación de una primera versión',
        description:
            'Te ayudamos a decidir qué conviene construir primero para probar tu idea sin arrancar con un proyecto más grande de lo necesario.',
        fullDescription:
            'Una primera versión funcional reúne lo esencial para que puedas probar una idea con usuarios. Definimos sus funciones, qué queremos aprender con esa prueba y qué podría agregarse más adelante.',
        stack: ['MVP Architecture', 'UI/UX Audit', 'Cloud Cost Optimization'],
        benefits: [
            '🧪 Funciones prioritarias para una primera versión',
            '💰 Alcance acorde a tus objetivos y presupuesto',
            '📊 Una forma clara de recoger comentarios',
            '🔄 Posibilidad de sumar mejoras por etapas',
        ],
    },
    {
        icon: <FaRocket />,
        title: 'Software por suscripción',
        description:
            'Desarrollamos plataformas que permiten ofrecer un servicio digital con pago periódico, como una membresía o una herramienta online.',
        fullDescription:
            'Definimos cómo se registran las personas, qué reciben con cada plan y cómo se procesa el cobro. También detallamos las comisiones y los costos de alojamiento u otros servicios que puedan aplicar.',
        stack: ['Next.js', 'Supabase', 'Stripe'],
        benefits: [
            '👤 Registro y acceso de usuarios según el proyecto',
            '💳 Flujo de suscripción y cobro definido',
            '📋 Planes y funciones acordados',
            '🧾 Costos de servicios externos explicados',
        ],
    },
    {
        icon: <FaCloudUploadAlt />,
        title: 'Automatización de tareas',
        description:
            'Conectamos herramientas que ya usás para reducir tareas repetidas, como copiar pedidos o mandar avisos.',
        fullDescription:
            'Revisamos qué pasos se repiten en tu trabajo y qué herramientas usás, por ejemplo planillas, sistemas de clientes o canales de consulta. Si es posible conectarlas, definimos qué tareas se automatizan y cuáles siguen necesitando revisión de una persona.',
        stack: ['Node.js', 'APIs', 'Webhooks', 'Automatización'],
        benefits: [
            '🔗 Conexión entre herramientas, si está disponible',
            '🔁 Menos pasos manuales en las tareas acordadas',
            '📊 Seguimiento del proceso, cuando se necesita',
            '🧭 Reglas claras para revisar excepciones',
        ],
    },
    {
        icon: <FaBrain />,
        title: 'Productos digitales propios',
        description:
            'Llevamos tu conocimiento o servicio a internet, por ejemplo con un curso, una herramienta o una plataforma.',
        fullDescription:
            'Definimos cómo se va a presentar y entregar el producto, qué materiales hacen falta y qué funciones necesita. La propuesta también aclara qué contenido aportás vos y qué costos externos pueden aplicar.',
        stack: ['Next.js', 'Tailwind CSS', 'UI/UX', 'Vercel'],
        benefits: [
            '💼 Un producto digital pensado para tu propuesta',
            '🧭 Forma de acceso y entrega definida',
            '📦 Materiales y contenidos acordados',
            '🔄 Posibilidad de sumar mejoras por etapas',
        ],
    },
];

const PROCESS_STEPS: ProcessStep[] = [
    {
        phase: '01',
        title: 'Entendemos el proyecto',
        desc: 'Conversamos sobre tu negocio, el problema que querés resolver y las herramientas que ya usás. Con eso definimos qué conviene hacer primero.',
    },
    {
        phase: '02',
        title: 'Desarrollamos por etapas',
        desc: 'Construimos las funciones acordadas y te mostramos los avances en un espacio de prueba antes de publicar el proyecto.',
    },
    {
        phase: '03',
        title: 'Probamos lo acordado',
        desc: 'Revisamos que las funciones principales respondan como esperamos y corregimos los problemas que encontremos antes de la entrega.',
    },
    {
        phase: '04',
        title: 'Publicamos y seguimos',
        desc: 'Preparamos la publicación y te entregamos el proyecto. El soporte y las mejoras posteriores se acuerdan según el servicio que necesites.',
    },
];

const ServiceCardItem = ({ service, index }: ServiceCardProps) => {
    const { icon, title, description, fullDescription, stack, benefits } = service;
    const [isExpanded, setIsExpanded] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = cardRef.current;
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            className={`${styles.serviceCard} ${isExpanded ? styles.expanded : ''}`}
            style={{ animationDelay: `${index * 0.1}s` }}
        >
            <div className={styles.cardInner}>
                <div className={styles.iconBox} aria-hidden="true">
                    {icon}
                </div>

                <h3 className={styles.cardTitle}>{title}</h3>

                <div className={styles.descriptionContainer}>
                    <p className={styles.cardDescription}>{description}</p>

                    <div
                        id={`service-desc-${index}`}
                        className={`${styles.expandableContent} ${isExpanded ? styles.visible : ''}`}
                        aria-hidden={!isExpanded}
                    >
                        <div>
                            <span className={styles.detailSectionLabel}>QUÉ HARÍAMOS</span>
                            <p className={styles.fullDescription}>{fullDescription}</p>

                            <div className={styles.benefitsList}>
                                {benefits.map((benefit, idx) => (
                                    <span key={idx} className={styles.benefitItem}>
                                        {benefit}
                                    </span>
                                ))}
                            </div>

                            <span className={styles.detailSectionLabel}>HERRAMIENTAS POSIBLES PARA CONSTRUIRLO</span>
                            <div className={styles.techStack}>
                                {stack.map((tech) => (
                                    <span key={tech} className={styles.techBadge}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className={styles.actionBtn}
                    aria-expanded={isExpanded}
                    aria-controls={`service-desc-${index}`}
                >
                    <span>{isExpanded ? 'MENOS DETALLES' : 'VER MÁS'}</span>
                    <FaChevronDown
                        className={`${styles.iconChevron} ${isExpanded ? styles.rotate180 : ''}`}
                    />
                </button>
            </div>
        </div>
    );
};

export default function ServiciosClient() {
    const trustSignals = [
        { text: '✅ Entrega de código según propuesta', icon: <FaShieldAlt /> },
        { text: '✅ Avances durante el desarrollo', icon: <FaClock /> },
        { text: '✅ Accesos y materiales documentados', icon: <FaHandshake /> },
        { text: '✅ Opciones de soporte después de publicar', icon: <FaRocket /> },
    ];

    const faqTrust = [
        {
            q: '¿El código es mío al finalizar?',
            a: 'Sí. La propuesta detalla qué código y materiales se entregan al finalizar, para que puedas continuar con nosotros o con otro equipo.',
        },
        {
            q: '¿Puedo ver avances durante el desarrollo?',
            a: 'Sí. Compartimos avances durante el desarrollo. La frecuencia y las instancias de revisión se acuerdan al definir el proyecto.',
        },
        {
            q: '¿Qué pasa si necesito cambios después del lanzamiento?',
            a: 'Podemos acordar un plan de mantenimiento o dejarte indicaciones para que puedas hacer ciertos cambios por tu cuenta.',
        },
        {
            q: 'No tengo mucho presupuesto, ¿pueden ayudarme?',
            a: 'Podemos definir las funciones prioritarias y conversar sobre pagos por etapas, según el alcance del proyecto.',
        },
    ];

    return (
        <main className={styles.servicesWrapper}>
            <Container>
                {/* ===== HERO SECTION ===== */}
                <header className="text-center mb-5">
                    <span className={styles.badgePowa}>QUÉ PODEMOS HACER POR TU NEGOCIO</span>
                    <h1 className={styles.titleMain}>
                        Servicios de{' '}
                        <span className={styles.textGradient}>Desarrollo Web en Quilmes</span>
                    </h1>
                    <p className={styles.subtitle}>
                        Ayudamos a emprendimientos y empresas de Quilmes y Zona Sur a resolver
                        necesidades concretas con sitios web, sistemas, aplicaciones y automatizaciones.
                    </p>
                </header>

                {/* ===== TRUST SIGNALS ===== */}
                <Row className="g-3 mb-5">
                    {trustSignals.map((item, index) => (
                        <Col key={index} xs={12} sm={6} md={3}>
                            <div className={styles.trustSignalCard}>
                                <div className={styles.trustSignalIcon}>{item.icon}</div>
                                <div className={styles.trustSignalText}>{item.text}</div>
                            </div>
                        </Col>
                    ))}
                </Row>

                {/* ===== CARDS DE SERVICIOS ===== */}
                <section aria-label="Servicios para tu negocio" className="mb-5">
                    <div className={styles.sectionDivider}>
                        <FaStar className={styles.dividerIcon} />
                        <span>SERVICIOS PARA TU NEGOCIO</span>
                        <FaStar className={styles.dividerIcon} />
                    </div>
                    <Row className="g-4">
                        {SERVICES_DATA.map((service, index) => (
                            <Col key={index} xs={12} md={6} lg={4}>
                                <ServiceCardItem service={service} index={index} />
                            </Col>
                        ))}
                    </Row>
                </section>

                {/* ===== SECCIÓN: PARA QUIÉN ES POWA ===== */}
                <section className="my-5">
                    <div className="text-center mb-4">
                        <span className={styles.badgePowa}>A QUIÉNES AYUDAMOS</span>
                        <h2 className={styles.titleMain}>
                            ¿Tu negocio encaja con <span className={styles.textGradient}>POWA</span>?
                        </h2>
                        <p className={styles.subtitle} style={{ marginBottom: 0 }}>
                            Trabajamos con personas y empresas que necesitan tecnología para crecer.
                        </p>
                    </div>
                    <Row className="g-4">
                        <Col md={4}>
                            <div className={styles.audienceCard}>
                                <div className={styles.audienceIcon}>🚀</div>
                                <h3 className={styles.audienceTitle}>Emprendedores</h3>
                                <p className={styles.audienceDesc}>
                                    Tenés una idea y querés definir una primera versión con las funciones esenciales antes de invertir en algo más grande.
                                </p>
                            </div>
                        </Col>
                        <Col md={4}>
                            <div className={styles.audienceCard}>
                                <div className={styles.audienceIcon}>🏢</div>
                                <h3 className={styles.audienceTitle}>Empresas que quieren mejorar su web</h3>
                                <p className={styles.audienceDesc}>
                                    Tu sitio quedó desactualizado, cuesta usarlo desde el celular o no explica bien lo que ofrecés. Podemos revisar qué conviene mejorar.
                                </p>
                            </div>
                        </Col>
                        <Col md={4}>
                            <div className={styles.audienceCard}>
                                <div className={styles.audienceIcon}>🛒</div>
                                <h3 className={styles.audienceTitle}>Negocios que quieren vender online</h3>
                                <p className={styles.audienceDesc}>
                                    Querés mostrar tus productos, recibir pedidos y cobrar por internet. Definimos la tienda y las herramientas que necesita tu operación.
                                </p>
                            </div>
                        </Col>
                    </Row>
                </section>

                {/* ===== SECCIÓN: SIN RIESGO ===== */}
                <section className="my-5">
                    <div className={styles.riskFreeSection}>
                        <Row className="align-items-center g-4">
                            <Col lg={5}>
                                <span className={styles.badgePowa}>CONDICIONES CLARAS</span>
                                <h2
                                    className={styles.titleMain}
                                    style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)' }}
                                >
                                    Empezamos con <span className={styles.textGradient}>acuerdos claros</span>
                                </h2>
                                <p className={styles.subtitle} style={{ marginBottom: 0 }}>
                                    Antes de empezar, dejamos por escrito qué incluye el trabajo, cómo se paga y qué vas a recibir.
                                </p>
                            </Col>
                            <Col lg={7}>
                                <div className={styles.riskFreeGrid}>
                                    <div className={styles.riskFreeItem}>
                                        <FaCheckCircle className={styles.riskFreeIcon} />
                                        <div>
                                            <h4>Condiciones por escrito</h4>
                                            <p>
                                                La duración del servicio y las condiciones para finalizarlo quedan detalladas antes de empezar.
                                            </p>
                                        </div>
                                    </div>
                                    <div className={styles.riskFreeItem}>
                                        <FaCheckCircle className={styles.riskFreeIcon} />
                                        <div>
                                            <h4>Modalidad de pago definida</h4>
                                            <p>La propuesta indica el monto, las fechas y, si corresponde, los pagos asociados a cada etapa.</p>
                                        </div>
                                    </div>
                                    <div className={styles.riskFreeItem}>
                                        <FaCheckCircle className={styles.riskFreeIcon} />
                                        <div>
                                            <h4>Código y accesos acordados</h4>
                                            <p>
                                                La propuesta detalla qué código, documentación y accesos recibís al finalizar.
                                            </p>
                                        </div>
                                    </div>
                                    <div className={styles.riskFreeItem}>
                                        <FaCheckCircle className={styles.riskFreeIcon} />
                                        <div>
                                            <h4>Consulta gratuita</h4>
                                            <p>
                                                Sin compromiso. Analizamos tu proyecto y te damos un plan claro.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </section>

                {/* ===== SECCIÓN: EL PROCESO TÉCNICO BLINDADO ===== */}
                <section aria-label="Nuestro Proceso de Trabajo" className="my-5 pt-4">
                    <div className="text-center mb-5">
                        <span className={styles.badgePowa}>CÓMO TRABAJAMOS</span>
                        <h2 className={styles.titleMain}>
                            Cómo protegemos <span className={styles.textGradient}>tu desarrollo</span>
                        </h2>
                        <p className={styles.subtitle} style={{ marginBottom: 0 }}>
                            Un proceso para que sepas qué esperar, cómo revisar los avances y qué incluye cada etapa.
                        </p>
                    </div>
                    <Row className="g-4">
                        {PROCESS_STEPS.map((step, index) => (
                            <Col key={index} xs={12} sm={6} lg={3}>
                                <div
                                    className={`${styles.processCard}`}
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className={styles.processNumber}>{step.phase}</div>
                                    <div className={styles.processIconWrapper}>
                                        {index === 0 && <FaSearchDollar />}
                                        {index === 1 && <FaCloudUploadAlt />}
                                        {index === 2 && <FaShieldAlt />}
                                        {index === 3 && <FaRocket />}
                                    </div>
                                    <h4 className={styles.processTitle}>{step.title}</h4>
                                    <p className={styles.processDesc}>{step.desc}</p>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </section>

                {/* ===== SECCIÓN: ¿POR QUÉ ELEGIRNOS? ===== */}
                <section className="my-5">
                    <div className={styles.whyUsSection}>
                        <Row className="align-items-center g-4">
                            <Col lg={6}>
                                <span className={styles.badgePowa}>NUESTRO COMPROMISO</span>
                                <h2
                                    className={styles.titleMain}
                                    style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}
                                >
                                    ¿Por qué <span className={styles.textGradient}>Powa</span>?
                                </h2>
                                <div className={styles.whyUsList}>
                                    <div className={styles.whyUsItem}>
                                        <FaCheckCircle className={styles.whyUsIcon} />
                                        <div>
                                            <h4>Una solución acorde a tu proyecto</h4>
                                            <p>
                                                Elegimos una forma de construir que tenga sentido para las funciones y el uso previstos. Si el negocio cambia, evaluamos juntos los siguientes pasos.
                                            </p>
                                        </div>
                                    </div>
                                    <div className={styles.whyUsItem}>
                                        <FaCheckCircle className={styles.whyUsIcon} />
                                        <div>
                                            <h4>Código y accesos acordados</h4>
                                            <p>
                                                La propuesta detalla qué código, documentación y accesos se entregan al finalizar.
                                            </p>
                                        </div>
                                    </div>
                                    <div className={styles.whyUsItem}>
                                        <FaCheckCircle className={styles.whyUsIcon} />
                                        <div>
                                            <h4>Entregas Parciales</h4>
                                            <p>
                                                Revisás los avances en las etapas acordadas y podés compartir tus comentarios durante el desarrollo.
                                            </p>
                                        </div>
                                    </div>
                                    <div className={styles.whyUsItem}>
                                        <FaCheckCircle className={styles.whyUsIcon} />
                                        <div>
                                            <h4>Soporte según el plan</h4>
                                            <p>
                                                El canal, el horario y los tiempos de respuesta dependen del servicio contratado y quedan definidos por escrito.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                            <Col lg={6}>
                                <div className={styles.whyUsVisual}>
                                    <div className={styles.whyUsBadge}>
                                        <FaAward className={styles.whyUsBadgeIcon} />
                                        <div>
                                            <strong>15+ años</strong>
                                            <span>de experiencia en software</span>
                                        </div>
                                    </div>
                                    <div className={styles.whyUsBadge}>
                                        <FaHandshake className={styles.whyUsBadgeIcon} />
                                        <div>
                                            <strong>Fundador</strong>
                                            <span>de agencia digital POWA</span>
                                        </div>
                                    </div>
                                    <div className={styles.whyUsBadge}>
                                        <FaBrain className={styles.whyUsBadgeIcon} />
                                        <div>
                                            <strong>Fullstack</strong>
                                            <span>Next.js · TypeScript · Node.js</span>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </section>

                {/* ===== MINI FAQ DE CONFIANZA ===== */}
                <section className="my-5">
                    <div className="text-center mb-4">
                        <span className={styles.badgePowa}>PREGUNTAS FRECUENTES</span>
                        <h2
                            className={styles.titleMain}
                            style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)' }}
                        >
                            Lo que siempre preguntan{' '}
                            <span className={styles.textGradient}>antes de empezar</span>
                        </h2>
                    </div>
                    <Row className="g-3">
                        {faqTrust.map((faq, idx) => (
                            <Col key={idx} md={6}>
                                <div className={styles.miniFaqItem}>
                                    <h4 className={styles.miniFaqQ}>❓ {faq.q}</h4>
                                    <p className={styles.miniFaqA}>{faq.a}</p>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </section>

                {/* ===== BANNER ESTRATÉGICO ===== */}
                <section className="my-5">
                    <div className={styles.ctaGlass} style={{ padding: '50px 40px', textAlign: 'left' }}>
                        <Row className="align-items-center g-4">
                            <Col lg={8}>
                                <h3
                                    className={styles.cardTitle}
                                    style={{ fontSize: '1.6rem', marginBottom: '12px' }}
                                >
                                ¿Tenés dudas sobre costos, tiempos o qué solución necesitás?
                                </h3>
                                <p
                                    className={styles.cardDescription}
                                    style={{ marginBottom: 0, maxWidth: '90%' }}
                                >
                                    En las preguntas frecuentes explicamos cómo trabajamos, qué se entrega,
                                    cuánto puede llevar y qué opciones de soporte ofrecemos.
                                </p>
                            </Col>
                            <Col lg={4} className="text-lg-end">
                                <Link
                                    href="/faq"
                                    className={`text-decoration-none ${styles.btnPowaOutline}`}
                                >
                                    VER PREGUNTAS FRECUENTES
                                </Link>
                            </Col>
                        </Row>
                    </div>
                </section>

                {/* ===== SECTION CTA FINAL ===== */}
                <section className={styles.footerCta} aria-label="Llamado a la acción">
                    <div className={styles.ctaGlass}>
                        <div className={styles.ctaGlow} />
                        <h2 className={styles.ctaTitle}>
                            ¿Listo para escalar tu{' '}
                            <span className={styles.textGradient}>infraestructura</span>?
                        </h2>
                        <p className={styles.ctaText}>
                            Agendemos una breve consultoría técnica para analizar los cuellos de botella
                            de tu plataforma actual.
                        </p>
                        <div className={styles.ctaTrustBadges}>
                            <span>🔒 Sin compromiso</span>
                            <span>⚡ Respuesta en 1 día hábil</span>
                            <span>📋 Diagnóstico gratuito</span>
                        </div>
                        <div className={styles.ctaActions}>
                            <Link
                                href="/contact"
                                className={`text-decoration-none ${styles.btnPowaMain}`}
                            >
                                RESERVÁ TU CONSULTORÍA GRATIS <FaRocket className="ms-2" />
                            </Link>
                            <a
                                href="https://wa.me/5491138305837"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`text-decoration-none ${styles.btnPowaOutline}`}
                            >
                                HABLAR POR WHATSAPP <FaWhatsapp className="ms-2" />
                            </a>
                        </div>
                    </div>
                </section>
            </Container>
        </main>
    );
}