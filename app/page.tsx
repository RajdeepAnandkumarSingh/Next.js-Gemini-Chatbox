// In app/page.tsx
import Chatbox from "./components/Chatbox";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Video Background */}
      <video autoPlay muted loop className={styles.backgroundVideo}>
        <source src="/videos/background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Page Content */}
      <div className={styles.content}>
        <div className={styles.titleContainer}>
          <h1>Standalone Gemini Chatbot</h1>
          <p>This page demonstrates the chatbot component in action.</p>
        </div>
        <Chatbox />
      </div>
    </main>
  );
}