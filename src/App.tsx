import { BundleProvider } from './context/BundleContext';
import { Accordion } from './components/Builder/Accordion';
import { ReviewPanel } from './components/Review/ReviewPanel';
import styles from './App.module.css';

function App() {
  return (
    <BundleProvider>
      <div className={styles.appContainer}>
        <header className={styles.header}>
          <h1>Let's get started!</h1>
        </header>

        <main className={styles.mainLayout}>
          {/* Builder Column — the 4-step accordion */}
          <div className={styles.builderColumn}>
            <Accordion />
          </div>

          {/* Review Panel */}
          <div className={styles.reviewColumn}>
            <ReviewPanel />
          </div>
        </main>
      </div>
    </BundleProvider>
  );
}

export default App;
