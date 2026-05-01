import { FiTwitter, FiFacebook, FiInstagram, } from "react-icons/fi";
import styles from "./Footer.module.css";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

interface FooterProps {
  siteName?: string;
  tagline?: string;
  columns?: FooterColumn[];
  showSocials?: boolean;
  copyrightName?: string;
}

const defaultColumns: FooterColumn[] = [
  {
    heading: "About the School",
    links: [
      { label: "Our School", href: "#" },
      { label: "Teach with Us", href: "#" },
      { label: "News & Updates", href: "#" },
    ],
  },
  {
    heading: "Academics",
    links: [
      { label: "Curriculum", href: "#" },
      { label: "Enrollment Info", href: "#" },
      { label: "Announcements", href: "#" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
];

export default function Footer({
  siteName = "Juanita Clerigo Elementary School",
  tagline = "Where young learners grow with heart, knowledge, and purpose.",
  columns = defaultColumns,
  showSocials = true,
  copyrightName = "The Arpie Project",
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.siteName}>{siteName}</span>
            <p className={styles.tagline}>{tagline}</p>
            {showSocials && (
              <div className={styles.socials}>
                <a href="#" aria-label="Twitter"><FiTwitter /></a>
                <a href="#" aria-label="Facebook"><FiFacebook /></a>
                <a href="#" aria-label="Instagram"><FiInstagram /></a>
              </div>
            )}
          </div>

          <div className={styles.columns}>
            {columns.map((col) => (
              <div key={col.heading} className={styles.column}>
                <h4 className={styles.columnHeading}>{col.heading}</h4>
                <ul className={styles.columnLinks}>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className={styles.columnLink}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {year} {copyrightName}. All rights reserved.
          </p>
          <div className={styles.legal}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
