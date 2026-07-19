import { BundleProvider } from './context/BundleContext';
import styles from './App.module.css';

function App() {
  return (
    <BundleProvider>
      <div className={styles.appContainer}>
        <header className={styles.header}>
          <h1>Let's get started!</h1>
        </header>
        
        <main className={styles.mainLayout}>
          {/* Builder Column will go here */}
          <div className={styles.builderColumn}>
            <p>Builder steps coming in Phase 2...</p>
          </div>
          
          {/* Review Panel will go here */}
          <aside className={styles.reviewColumn}>
            <p>Review panel coming in Phase 3...</p>
          </aside>
        </main>
      </div>
    </BundleProvider>
  );
}

export default App;
