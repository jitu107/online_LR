function App() {
  return (
    <main className="page-shell">
      <section className="welcome-card" aria-labelledby="welcome-title">
        <div className="brand-mark" aria-hidden="true">LR</div>
        <p className="eyebrow">Your workspace is ready</p>
        <h1 id="welcome-title">Welcome to online LR</h1>
        <p className="intro">
          Your React application is up and running. Start building something
          great by editing this page.
        </p>
        <div className="status-pill">
          <span className="status-dot" />
          React is ready
        </div>
      </section>
      <footer>Built with React + Vite</footer>
    </main>
  );
}

export default App;
