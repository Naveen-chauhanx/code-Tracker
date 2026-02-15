import React, { useState, useEffect } from "react";
import styles from "../Homecss/SupportPage.module.css";
import Footer from "../Reuse/Footer";
import Header from "../Reuse/Header";

const SupportPage = () => {
  const [activeSection, setActiveSection] = useState("about");
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    const scrollToHash = (hash) => {
      const target = document.getElementById(hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    };

    const hash = window.location.hash.substring(1);
    if (["about", "services", "blog", "contact"].includes(hash)) {
      setActiveSection(hash);
      scrollToHash(hash);
    }

    const handleHashChange = () => {
      const newHash = window.location.hash.substring(1);
      if (["about", "services", "blog", "contact"].includes(newHash)) {
        setActiveSection(newHash);
        scrollToHash(newHash);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleSectionChange = (sectionId) => {
    setActiveSection(sectionId);
    window.location.hash = sectionId;
    const target = document.getElementById(sectionId);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className={styles.supportPage}>
      <Header />

      {/* Hero Section */}
      <section className={styles.supportHero}>
        <div className={styles.container}>
          <h1>About Us</h1>
          <p>Learn more about our company and what we offer</p>
        </div>
      </section>

      {/* Content Layout */}
      <div className={`${styles.container} ${styles.supportContainer}`}>
        {/* Sidebar */}
        <div className={styles.supportSidebar}>
          <div className={styles.sidebarMenu}>
            {["about", "services", "blog", "contact"].map((section) => (
              <div className={styles.menuItem} key={section}>
                <button
                  className={`${styles.menuButton} ${
                    activeSection === section ? styles.active : ""
                  }`}
                  onClick={() => handleSectionChange(section)}
                >
                  <i
                    className={`fas ${
                      section === "about"
                        ? "fa-info-circle"
                        : section === "services"
                        ? "fa-cogs"
                        : section === "blog"
                        ? "fa-blog"
                        : "fa-envelope"
                    } ${styles.menuIcon}`}
                  ></i>
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className={styles.supportContent}>
          {/* About */}
          <div
            id="about"
            className={`${styles.contentSection} ${
              activeSection === "about" ? styles.active : ""
            }`}
          >
            <h2>About Our Company</h2>
            <p>
              Welcome to our company! We are a team of passionate professionals
              dedicated to delivering high-quality solutions to our clients.
            </p>
            <h3>Our Mission</h3>
            <p>
              Our mission is to provide innovative solutions that help businesses
              grow and succeed in the digital age.
            </p>
            <h3>Our Team</h3>
            <p>
              We have a diverse team of experts in various fields including
              software development, design, and digital marketing.
            </p>
            <h3>Our Values</h3>
            <ol>
              <li>Customer satisfaction is our top priority</li>
              <li>We believe in continuous learning and improvement</li>
              <li>Integrity and transparency in all our dealings</li>
              <li>Innovation and creativity in our solutions</li>
            </ol>
          </div>

          {/* Services */}
          <div
            id="services"
            className={`${styles.contentSection} ${
              activeSection === "services" ? styles.active : ""
            }`}
          >
            <h2>Our Services</h2>
            <p>We offer a comprehensive range of services to meet your business needs.</p>

            {[
              {
                title: "Web Development",
                content:
                  "Custom website development tailored to your business needs, including e-commerce solutions, CMS development, and more.",
              },
              {
                title: "Mobile App Development",
                content:
                  "Native and cross-platform mobile application development for iOS and Android platforms.",
              },
              {
                title: "Digital Marketing",
                content:
                  "Comprehensive digital marketing services including SEO, social media marketing, and PPC advertising.",
              },
              {
                title: "UI/UX Design",
                content:
                  "User-centered design services to create intuitive and engaging user experiences for your digital products.",
              },
            ].map((faq, index) => (
              <div className={styles.faqItem} key={index}>
                <div
                  className={`${styles.faqQuestion} ${
                    activeFaq === index ? styles.active : ""
                  }`}
                  onClick={() => toggleFaq(index)}
                >
                  {faq.title}
                  <span className={styles.faqToggle}>{activeFaq === index ? "-" : "+"}</span>
                </div>
                <div
                  className={`${styles.faqAnswer} ${
                    activeFaq === index ? styles.show : ""
                  }`}
                >
                  <p>{faq.content}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Blog */}
          <div
            id="blog"
            className={`${styles.contentSection} ${
              activeSection === "blog" ? styles.active : ""
            }`}
          >
            <h2>Latest Blog Posts</h2>
            <p>Stay updated with our latest articles and industry insights.</p>
            {[
              {
                title: "The Future of Web Development in 2023",
                date: "May 15, 2023",
                text: "Explore the emerging trends and technologies that are shaping the future of web development this year...",
              },
              {
                title: "Mobile App Performance Optimization Techniques",
                date: "April 28, 2023",
                text: "Learn the best practices for optimizing your mobile applications to deliver the best user experience...",
              },
              {
                title: "SEO Strategies for E-commerce Websites",
                date: "April 10, 2023",
                text: "Discover effective SEO techniques specifically tailored for e-commerce platforms to boost your online sales...",
              },
            ].map((post, index) => (
              <div className={styles.blogPost} key={index}>
                <h4>{post.title}</h4>
                <p className={styles.blogMeta}>Posted on {post.date}</p>
                <p>{post.text}</p>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div
            id="contact"
            className={`${styles.contentSection} ${
              activeSection === "contact" ? styles.active : ""
            }`}
          >
            <h2>Contact Us</h2>
            <p>We'd love to hear from you! Reach out to us through any of these channels.</p>
            <h3>Contact Information</h3>
            <div className={styles.contactInfo}>
              <p>
                <i className={`fas fa-map-marker-alt ${styles.contactIcon}`}></i>
                123 Business Street, City, Country
              </p>
              <p>
                <i className={`fas fa-phone ${styles.contactIcon}`}></i> +1 (123) 456-7890
              </p>
              <p>
                <i className={`fas fa-envelope ${styles.contactIcon}`}></i> info@company.com
              </p>
            </div>

            <h3>Send Us a Message</h3>
            <form className={styles.contactForm}>
              <div className={styles.formGroup}>
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className={styles.formGroup}>
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className={styles.formGroup}>
                <textarea placeholder="Your Message" rows="5" required></textarea>
              </div>
              <button type="submit" className={styles.submitBtn}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SupportPage;
