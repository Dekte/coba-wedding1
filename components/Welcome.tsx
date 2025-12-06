
import React from 'react';
import { motion } from 'framer-motion';
import { COUPLE_DATA, UI_TEXT } from '../constants';

interface WelcomeProps {
  guestName: string;
  onEnter: () => void;
}

export const Welcome: React.FC<WelcomeProps> = ({ guestName, onEnter }) => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ y: '-100%', transition: { duration: 0.8, ease: "easeInOut" } }}
      className="fixed inset-0 z-50 bg-[#fffbeb] flex flex-col items-center justify-center p-6 text-center overflow-hidden"
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-4 bg-indigo-900 checker-pattern opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-full h-4 bg-indigo-900 checker-pattern opacity-20"></div>
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-md w-full border-4 border-black p-8 bg-white shadow-[10px_10px_0px_0px_rgba(76,29,149,1)]"
      >
        <div className="mb-6">
            <h2 className="text-xl tracking-widest uppercase text-indigo-900 font-bold mb-2">{UI_TEXT.welcome.supertitle}</h2>
            <h1 className="text-5xl md:text-6xl font-display text-indigo-900 leading-tight">
              {COUPLE_DATA.groomName} <span className="text-yellow-500">&</span> {COUPLE_DATA.brideName}
            </h1>
        </div>

        <div className="my-8 py-6 border-t-2 border-b-2 border-dashed border-gray-300">
          <p className="text-gray-600 mb-2">{UI_TEXT.welcome.inviteLabel}</p>
          <h3 className="text-2xl font-bold text-indigo-900 capitalize">{guestName}</h3>
        </div>

        <button 
          onClick={onEnter}
          className="group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white transition-all duration-200 bg-indigo-900 font-display focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-900 hover:bg-indigo-800"
        >
          <span className="absolute bottom-0 right-0 w-full h-12 -mb-1 -mr-1 transition-all duration-200 ease-linear bg-yellow-400 rounded-lg group-hover:mb-0 group-hover:mr-0" data-rounded="rounded-lg"></span>
          <span className="relative mr-2">{UI_TEXT.welcome.button}</span>
          <svg className="relative w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
        </button>
      </motion.div>

      <motion.p 
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 text-sm text-indigo-900 font-bold"
      >
        {UI_TEXT.welcome.footer}
      </motion.p>
    </motion.div>
  );
};
