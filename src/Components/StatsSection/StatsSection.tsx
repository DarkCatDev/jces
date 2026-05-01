import styles from "./StatsSection.module.css";

interface Stat {
  value: string;
  label: string;
  description?: string;
}

interface StatsSectionProps {
  eyebrow?: string;
  title?: string;
  stats?: Stat[];
  variant?: "light" | "dark";
}

const defaultStats: Stat[] = [
  { value: "900+", label: "Enrolled Students", description: "Active learners this school year" },
  { value: "5+", label: "Dedicated Teachers", description: "Licensed and DepEd-certified educators" },
  { value: "6", label: "Grade Levels", description: "From Kinder to Grade 6" },
  { value: "19XX", label: "Year Established", description: "Decades of quality public education" },
];

export default function StatsSection({
  eyebrow = "School at a Glance",
  title = "Juanita Clerigo Elementary School in Numbers",
  stats = defaultStats,
  variant = "light",
}: StatsSectionProps) {
  return (
    <section className={`${styles.section} ${styles[variant]}`}>
      <div className={styles.container}>
        {(eyebrow || title) && (
          <div className={styles.header}>
            {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
            {title && <h2 className={styles.title}>{title}</h2>}
          </div>
        )}
        <div className={styles.grid}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.statItem}>
              <span className={styles.value}>{stat.value}</span>
              <span className={styles.label}>{stat.label}</span>
              {stat.description && <span className={styles.desc}>{stat.description}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}