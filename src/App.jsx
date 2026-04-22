import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Plus } from "@phosphor-icons/react";

const heroBackground =
  "https://framerusercontent.com/images/SHxzqCfiapBpw0ObqD44fS6BL0.png";
const aboutImage =
  "https://framerusercontent.com/images/OOn1oIfa2850QA690c30bjCBgD0.jpeg?width=1200&height=908";

const services = [
  {
    title: "Digital Marketing",
    description:
      "Maximize online visibility with paid ads, social media, and strategic SEO to drive targeted traffic and higher conversions.",
  },
  {
    title: "Business Consulting",
    description:
      "Enhance business strategy, optimize core processes, and leverage real-time analytics for sustainable growth.",
  },
  {
    title: "Lead Generation",
    description:
      "Optimize advanced funnels, automate processes, and boost customer conversions to generate leads.",
  },
  {
    title: "Brand Strategy",
    description:
      "Building a powerful, data-driven brand identity that resonates, inspires, and drives long-term success.",
  },
  {
    title: "Content Writing",
    description:
      "Crafting compelling, SEO-optimized content that boosts engagement, authority, and conversions.",
  },
  {
    title: "Strategic Planning",
    description:
      "Generate high-quality leads through targeted campaigns and optimized funnels for maximum conversions.",
  },
];

const highlights = [
  { value: "10+", label: "Years of Experience" },
  { value: "98%", label: "Client Success Rate" },
  { value: "200+", label: "Campaigns Launched" },
  { value: "$250K+", label: "Revenue Generated" },
];

const projects = [
  {
    name: "Elevate Fashion",
    revenueGrowth: "85% Revenue Growth",
    trafficGrowth: "70% Organic Traffic Growth",
    description:
      "Increased sales through influencer marketing and social media ads",
    image:
      "https://framerusercontent.com/images/ThsWUl8oklHsrNuCgfGjAow8.jpeg?width=800&height=1200",
  },
  {
    name: "PureGlow Skincare",
    revenueGrowth: "75% Revenue Growth",
    trafficGrowth: "65% Organic Traffic Growth",
    description:
      "Boosted brand trust with content marketing and targeted ads.",
    image:
      "https://framerusercontent.com/images/yqkun2Cm26L9zwpuvFwknFFI3xw.jpeg?width=904&height=1200",
  },
  {
    name: "UrbanFit Gym",
    revenueGrowth: "88% Revenue Growth",
    trafficGrowth: "75% Organic Traffic Growth",
    description:
      "Increased sign-ups through engaging digital campaigns and targeted promotions.",
    image:
      "https://framerusercontent.com/images/Acnc7Erdw7skrU7J65p8Ke4S1g.jpeg?width=1200&height=799",
  },
  {
    name: "ChronoLux",
    revenueGrowth: "75% Revenue Growth",
    trafficGrowth: "70% Organic Traffic Growth",
    description:
      "Implemented a data-driven SEO and PPC strategy, boosting online visibility.",
    image:
      "https://framerusercontent.com/images/b5usxEwmKaqENSlhT7k72NBcx5c.jpeg?width=904&height=1200",
  },
];

const comparison = {
  heading: "Why Upreach Stands Out",
  description:
    "Here's how Upreach delivers more value, clarity, and results compared to typical service providers.",
  othersTitle: "Others Agencies",
  others: [
    "Generic, one-size-fits-all strategies",
    "Focus on vanity metrics (likes, shares)",
    "Use outdated marketing techniques",
    "Slow response times and poor communication",
    "Minimal post-launch support or guidance",
  ],
  upreachTitle: "Upreach",
  upreach: [
    "Custom strategies tailored to your business goals",
    "Focus on real KPIs like leads, conversions, and ROI",
    "Provide long-term support and optimization",
    "Transparent communication and dedicated support",
    "Use the latest tools and data-driven marketing tactics",
  ],
};

const testimonialsDesktop = [
  {
    quote:
      "Their platform transformed how we approach campaigns. The intuitive tools and seamless integrations saved us a lot of time.",
    name: "Jacob Williams",
    role: "Tech CEO",
    avatar:
      "https://framerusercontent.com/images/qUd9oht8UyuRp3d2nn4rVzBbp4.jpeg?width=466&height=472",
  },
  {
    quote:
      "Their marketing approach brought in more foot traffic and online orders. The data-driven insights made all the difference.",
    name: "Ethan Reynolds",
    role: "Café Owner,",
    avatar:
      "https://framerusercontent.com/images/JpeS8qrzodST5PXWDujw7be90mE.jpeg?width=800&height=1200",
  },
  {
    quote:
      "Their system improved our client engagement and lead conversions. The easy-to-use tools streamlined our entire sales process.",
    name: "Nathan Carter",
    role: "Fitness Founder,",
    avatar:
      "https://framerusercontent.com/images/M59qjN2JIvLxt69T1jl6ssM5lT4.jpeg?width=1200&height=1200",
  },
  {
    quote:
      "Their system improved our client engagement and lead conversions. The easy-to-use tools streamlined our entire sales process",
    name: "Daniel Foster",
    role: "Real Estate CEO",
    avatar:
      "https://framerusercontent.com/images/FI5meWxq4nQpg771yCDOc2WHfQE.jpeg?width=800&height=1200",
  },
  {
    quote:
      "They refined our brand’s digital presence and increased customer retention. The personalized strategies made a huge impact.",
    name: "Mitchell Apparel",
    role: "Fashion CEO",
    avatar:
      "https://framerusercontent.com/images/bg2iR8wN9XhZfFESJthzr3Q.jpeg?width=880&height=1165",
  },
  {
    quote:
      "Their platform enhanced project coordination and design workflow. The advanced tools helped us meet deadlines stress-free.",
    name: "Lucas Bennett",
    role: "Architect",
    avatar:
      "https://framerusercontent.com/images/ivAjBu0jtURXq62OGnI10kRyVY.jpeg?width=673&height=1200",
  },
];

const testimonialsMobile = [
  testimonialsDesktop[0],
  testimonialsDesktop[1],
  testimonialsDesktop[3],
  testimonialsDesktop[5],
];

const teamMembers = [
  {
    name: "James Carter",
    role: "CEO & Founder",
    image: "https://framerusercontent.com/images/aT01CLp8BGIoK1e0K5QTV6tK8NI.jpeg",
  },
  {
    name: "James Carter",
    role: "CEO & Founder",
    image: "https://framerusercontent.com/images/v1LBrkSC2EdfcnbSthaP6hMg4pA.jpeg",
  },
  {
    name: "James Carter",
    role: "CEO & Founder",
    image: "https://framerusercontent.com/images/UqkZYpSacW2mMmCJn8PuBmEncgc.jpeg",
  },
  {
    name: "James Carter",
    role: "CEO & Founder",
    image: "https://framerusercontent.com/images/VpjzpaVGWsIdiSP7HcoytVJfa7Y.jpeg",
  },
];

const teamCarouselDesktop = [...teamMembers, ...teamMembers];

const faqs = [
  {
    question: "How does your marketing approach stand out from competitors?",
    answer:
      "SaaS is subscription-based and centrally hosted. Users pay a recurring fee to access the software over the internet, eliminating the need for upfront costs and ongoing maintenance.",
  },
  {
    question: "What makes your lead generation strategies effective?",
    answer:
      "We use advanced targeting, AI-driven analytics, and high-converting funnels to attract and nurture quality leads that turn into loyal customers.",
  },
  {
    question: "How do you accurately measure the success of a campaign?",
    answer:
      "We track key performance indicators like conversions, ROI, engagement, and customer acquisition, providing transparent insights and continuous optimization.",
  },
  {
    question: "How can I easily get started with your services today?",
    answer:
      "Simply reach out through our contact page, and our team will guide you through a tailored strategy session to kickstart your growth.",
  },
  {
    question: "What platforms do you specialize in for digital marketing?",
    answer:
      "We leverage major platforms like Google Ads, Facebook, Instagram, LinkedIn, and TikTok, optimizing each for maximum impact and business growth.",
  },
  {
    question: "Do you offer tailored solutions for different industries?",
    answer:
      "es, we customize our strategies to fit your industry, business goals, and audience, ensuring a high-impact marketing approach that drives results.",
  },
];

export default function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  return (
    <main>
      <section id="hero" className="hero" aria-label="Hero">
        <div className="hero-overlay" />
        <div className="hero-container">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            Grow your business, master every move.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
          >
            Helping businesses thrive with innovative digital strategies,
            creative solutions, and measurable outcomes.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: "easeOut" }}
          >
            <a className="btn btn-primary" href="./contact-page">
              Book a call
            </a>
            <a className="btn btn-secondary" href="./#about">
              Learn more <ArrowRight size={16} weight="bold" />
            </a>
          </motion.div>
        </div>
        <img className="hero-bg" src={heroBackground} alt="" />
      </section>

      <section id="about" className="about" aria-label="About">
        <div className="about-container">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            At Upreach, we deliver real results through{" "}
            <span>high-converting marketing strategies</span> designed to scale
            your business, attract the right audience, and{" "}
            <span>maximize ROI with precision.</span>
          </motion.p>
          <motion.img
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            src={aboutImage}
            alt=""
          />
        </div>
      </section>

      <section id="services" className="services" aria-label="Services">
        <div className="services-container">
          <motion.header
            className="services-head"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2>What we offer</h2>
            <p>Comprehensive solutions for business success.</p>
          </motion.header>
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                className="service-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                  ease: "easeOut",
                }}
              >
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="why-choose-us" className="why-choose-us" aria-label="Why choose us">
        <div className="why-container">
          <motion.header
            className="why-head"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2>Why we’re the right choice</h2>
            <p>
              We create impactful strategies, refine brand positioning, and
              drive real results through smart content and scalable campaigns.
            </p>
          </motion.header>

          <div className="why-grid">
            {highlights.map((item, index) => (
              <motion.article
                key={item.label}
                className="why-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: "easeOut",
                }}
              >
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="work" aria-label="Work">
        <div className="work-container">
          <motion.header
            className="work-head"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2>Success You Can See</h2>
            <p>
              A glimpse into our most impactful projects and success stories.
            </p>
          </motion.header>

          <div className="work-grid">
            {projects.map((project, index) => (
              <motion.article
                key={project.name}
                className="work-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                  ease: "easeOut",
                }}
              >
                <img src={project.image} alt="" />
                <div className="work-content">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="work-metrics">
                    <span>{project.revenueGrowth}</span>
                    <span>{project.trafficGrowth}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="comparison" className="comparison" aria-label="Comparison">
        <div className="comparison-container">
          <motion.header
            className="comparison-head"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2>{comparison.heading}</h2>
            <p>{comparison.description}</p>
          </motion.header>

          <div className="comparison-grid">
            <motion.article
              className="comparison-card comparison-card-others"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <h3>{comparison.othersTitle}</h3>
              <ul>
                {comparison.others.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.article>

            <motion.article
              className="comparison-card comparison-card-upreach"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.06, ease: "easeOut" }}
            >
              <h3>{comparison.upreachTitle}</h3>
              <ul>
                {comparison.upreach.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.article>
          </div>
        </div>
      </section>

      <section id="testimonials" className="testimonials" aria-label="Testimonials">
        <div className="testimonials-container">
          <motion.header
            className="testimonials-head"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2>What Our Clients Say</h2>
            <p>Our clients’ words reflect our commitment to excellence.</p>
          </motion.header>

          <div className="testimonials-grid testimonials-grid-desktop">
            {testimonialsDesktop.map((item, index) => (
              <motion.article
                key={`${item.name}-${index}`}
                className="testimonial-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                  ease: "easeOut",
                }}
              >
                <p>{item.quote}</p>
                <div className="testimonial-author">
                  <img src={item.avatar} alt="" />
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="testimonials-grid testimonials-grid-mobile">
            {testimonialsMobile.map((item, index) => (
              <motion.article
                key={`${item.name}-${index}`}
                className="testimonial-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: "easeOut",
                }}
              >
                <p>{item.quote}</p>
                <div className="testimonial-author">
                  <img src={item.avatar} alt="" />
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="team" aria-label="Team">
        <div className="team-container">
          <motion.header
            className="team-head"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2>Meet our amazing team.</h2>
            <p>
              We are a team of strategists, designers, and innovators
              passionate about helping agencies grow.
            </p>
          </motion.header>

          <div className="team-carousel team-carousel-desktop" aria-hidden="true">
            <div className="team-track">
              {teamCarouselDesktop.map((member, index) => (
                <article key={`${member.image}-${index}`} className="team-card">
                  <img src={member.image} alt="" />
                  <div className="team-card-content">
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="team-carousel team-carousel-touch">
            {teamMembers.map((member, index) => (
              <motion.article
                key={`${member.name}-${index}`}
                className="team-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: "easeOut",
                }}
              >
                <img src={member.image} alt="" />
                <div className="team-card-content">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="faq" aria-label="FAQ">
        <div className="faq-container">
          <motion.header
            className="faq-head"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2>Your questions, answered.</h2>
            <p>
              Find quick answers to common queries about our services, process,
              and how we can help you achieve your goals.
            </p>
          </motion.header>

          <div className="faq-list">
            {faqs.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <article key={item.question} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <Plus size={18} weight="bold" className="faq-icon" />
                  </button>
                  {isOpen && <p className="faq-answer">{item.answer}</p>}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="cta" className="cta" aria-label="CTA">
        <div className="cta-container">
          <motion.header
            className="cta-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h2>Ready to elevate your brand and unlock new growth?</h2>
            <p>
              With years of experience, we’ve helped businesses generate
              millions partner with us to scale confidently.
            </p>
            <a className="btn btn-primary" href="./contact-page">
              Get started
            </a>
          </motion.header>
        </div>
      </section>

      <footer className="footer" aria-label="Footer">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-newsletter">
              <h3>Stay Connected &amp; Informed</h3>
              <p>
                Subscribe to our newsletter for the marketing insights, trends,
                &amp; growth strategies to scale your business.
              </p>
              <form className="footer-form" method="post">
                <input type="email" name="email" placeholder="Email Adress" />
                <button type="submit">Get Notified</button>
              </form>
            </div>

            <div className="footer-sitemap">
              <div className="footer-links-group">
                <h4>Sections</h4>
                <a href="./#services">Services</a>
                <a href="./#team">Team</a>
                <a href="./#testimonials">Testimonials</a>
              </div>
              <div className="footer-links-group">
                <h4>Information</h4>
                <a href="./#faq">FAQ&apos;s</a>
                <a href="./404">404</a>
                <a href="./contact-page">Contact</a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>Copyright © 2024 – All Right Reserved</p>
            <p>Created by Khurram</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
