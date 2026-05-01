import styles from "./GallerySection.module.css";


import img1 from '../../assets/img/gallery/img1.jpg'
import img2 from '../../assets/img/gallery/img2.jpg'
import img3 from '../../assets/img/gallery/img3.jpg'
import img4 from '../../assets/img/gallery/img4.jpg'
import img5 from '../../assets/img/gallery/img5.jpg'
import img6 from '../../assets/img/gallery/img6.jpg'

interface GalleryImage {
  src?: string;
  alt: string;
  caption?: string;
  span?: "normal" | "wide" | "tall";
}

interface GallerySectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  images?: GalleryImage[];
  layout?: "grid" | "masonry";
}

const defaultImages: GalleryImage[] = [
  { alt: "School Images", src: img1, caption: "Caption for image one", span: "wide" },
  { alt: "School Images", src: img2, caption: "Caption for image two" },
  { alt: "School Images", src: img3, caption: "Caption for image three" },
  { alt: "School Images", src: img4, caption: "Caption for image four", span: "tall" },
  { alt: "School Images", src: img5, caption: "Caption for image five" },
  { alt: "School Images", src: img6, caption: "Caption for image six" },
];

export default function GallerySection({
  eyebrow = "Gallery",
  title = "A visual of our school and your children's future second home.",
  subtitle = "A gallery of memories, milestones, and moments that make Juanita Clerigo Elementary School a place your child is proud to call their second home.",
  images = defaultImages,
}: GallerySectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>

        <div className={styles.grid}>
          {images.map((img, i) => (
            <div key={i} className={`${styles.item} ${img.span ? styles[img.span] : ""}`}>
              {img.src ? (
                <img src={img.src} alt={img.alt} className={styles.image} />
              ) : (
                <div className={styles.placeholder}>
                  <span className={styles.placeholderLabel}>{img.alt}</span>
                </div>
              )}
              {img.caption && (
                <div className={styles.captionOverlay}>
                  <span className={styles.caption}>{img.caption}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
