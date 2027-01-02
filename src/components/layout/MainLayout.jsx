import Header from './Header';

function MainLayout({ children, onMenu }) {
  return (
    <main className="main-content" id="main-content">
      <Header onMenu={onMenu} />
      {children}
    </main>
  );
}

export default MainLayout;
