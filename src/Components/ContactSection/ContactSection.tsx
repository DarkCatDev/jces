import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import styles from "./ContactSection.module.css";

interface ContactInfo {
  email?: string;
  phone?: string;
  address?: string;
}

interface ContactSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  contact?: ContactInfo;
  mapEmbedUrl?: string;
}

export default function ContactSection({
  eyebrow = "About Us",
  title = "Get in touch",
  subtitle = "We'd love to hear from you. Visit us or reach out through any of the details below.",
  contact = {
    email: "jces@deped.gov.ph",
    phone: "(+639) XXX-XXXX",
    address: "San Francisco, Tigaon, Camarines Sur",
  },
  mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.2843502692117!2d123.49607587508815!3d13.640459286739866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a1c1a481a807bb%3A0xf9a5f13121c4eb6b!2sJuanita%20Clerigo%20Elementary%20School!5e0!3m2!1sen!2sph!4v1777607800724!5m2!1sen!2sph",
}: ContactSectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>

        <div className={styles.layout}>
          <div className={styles.info}>
            {contact.email && (
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}><FiMail /></div>
                <div>
                  <span className={styles.infoLabel}>Email</span>
                  <a href={`mailto:${contact.email}`} className={styles.infoValue}>{contact.email}</a>
                </div>
              </div>
            )}
            {contact.phone && (
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}><FiPhone /></div>
                <div>
                  <span className={styles.infoLabel}>Phone</span>
                  <a href={`tel:${contact.phone}`} className={styles.infoValue}>{contact.phone}</a>
                </div>
              </div>
            )}
            {contact.address && (
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}><FiMapPin /></div>
                <div>
                  <span className={styles.infoLabel}>Address</span>
                  <span className={styles.infoValue}>{contact.address}</span>
                </div>
              </div>
            )}
          </div>

          {/* Replaced form with Google Map */}
          <div className={styles.mapWrap}>
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="School Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}