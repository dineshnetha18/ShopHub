import { useEffect } from 'react';
import Header from './Header';

const Layout = ({ children }) => {

  useEffect(()=>{
    window.scrollTo(0, 0);
  },[]);
  
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 w-full">
        {children}
      </main>
      <footer className="bg-luxury-black text-luxury-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-lg bg-gradient-gold flex items-center justify-center">
                  <span className="text-luxury-black font-bold text-lg">Sh</span>
                </div>
                <span className="font-bold text-2xl">ShopHub</span>
              </div>
              <p className="text-luxury-gray text-lg leading-relaxed">
                Curating the world's finest products for the discerning individual. 
                Experience luxury redefined.
              </p>
            </div>
            
            <div className="space-y-6">
              <h3 className="font-bold text-xl text-luxury-white">Discover</h3>
              <ul className="space-y-4 text-luxury-gray">
                <li><a href="#" className="hover:text-brand-gold transition-colors duration-300 text-lg">New Arrivals</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors duration-300 text-lg">Best Sellers</a></li>
                {/* <li><a href="#" className="hover:text-brand-gold transition-colors duration-300 text-lg">Collections</a></li> */}
                <li><a href="#" className="hover:text-brand-gold transition-colors duration-300 text-lg">Gift Guide</a></li>
              </ul>
            </div>
            
            <div className="space-y-6">
              <h3 className="font-bold text-xl text-luxury-white">Customer Care</h3>
              <ul className="space-y-4 text-luxury-gray">
                <li><a href="#" className="hover:text-brand-gold transition-colors duration-300 text-lg">Contact Us</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors duration-300 text-lg">Size Guide</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors duration-300 text-lg">Returns & Exchanges</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors duration-300 text-lg">Shipping Info</a></li>
              </ul>
            </div>
            
            <div className="space-y-6">
              <h3 className="font-bold text-xl text-luxury-white">Connect</h3>
              <ul className="space-y-4 text-luxury-gray">
                <li><a href="#" className="hover:text-brand-gold transition-colors duration-300 text-lg">Newsletter</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors duration-300 text-lg">Instagram</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors duration-300 text-lg">Twitter</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors duration-300 text-lg">LinkedIn</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-luxury-gray/30 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-luxury-gray text-lg">
              © 2024 LuxeShop. Crafted with excellence.
            </p>
            <div className="flex space-x-8 text-luxury-gray">
              <a href="#" className="hover:text-brand-gold transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-brand-gold transition-colors duration-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;