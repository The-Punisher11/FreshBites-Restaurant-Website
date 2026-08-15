import Header from '../Categories/Header';
import Footer from '../Categories/Footer';

function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="grow max-w-6xl mx-auto px-4 py-6 w-full pt-24">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default Layout;