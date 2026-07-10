import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans antialiased selection:bg-brand-500 selection:text-white relative overflow-x-hidden">
      {/* Background Decorative Art Elements */}
      <div className="absolute top-0 right-0 w-[45rem] h-[45rem] bg-gradient-to-b from-brand-100/30 to-brand-50/0 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-[35rem] h-[35rem] bg-gradient-to-t from-stone-200/20 to-stone-50/0 rounded-full blur-[80px] pointer-events-none -z-10" />

      <Toaster 
        position="top-right" 
        toastOptions={{
          duration: 4000,
          style: {
            background: '#ffffff',
            color: '#1c1917',
            borderRadius: '16px',
            border: '1px solid #e7e5e4',
            padding: '12px 18px',
            fontWeight: '600',
            fontSize: '14px',
            boxShadow: '0 10px 30px -5px rgba(0,0,0,0.06)',
          },
          success: {
            iconTheme: {
              primary: '#d4722a',
              secondary: '#ffffff',
            },
          },
        }} 
      />
      
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      
      <div className="lg:ml-66 flex flex-col min-h-screen transition-all duration-300">
        <Navbar toggleSidebar={toggleSidebar} />
        
        <main className="flex-1 p-4 md:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="max-w-7xl mx-auto"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="py-6 px-10 border-t border-stone-200/50 bg-white/60 text-center backdrop-blur-sm">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-semibold text-stone-400 uppercase tracking-widest">
            <p>© 2026 BuffetGo Executive POS. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-brand-500 transition-colors">Privacy</a>
              <a href="#" className="hover:text-brand-500 transition-colors">Terms</a>
              <a href="#" className="hover:text-brand-500 transition-colors">Support</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
