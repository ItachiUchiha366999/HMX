import React from 'react';

const Footer = React.forwardRef<HTMLDivElement>((props, ref) => {
  return (
    <footer ref={ref} className="bg-black text-white py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center space-x-3 mb-8">
          <div className="w-8 h-8 bg-cyan-400 rounded-sm flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-sm"></div>
          </div>
          <span className="text-white font-bold text-xl tracking-wide">Hanumatrix</span>
        </div>
        <p className="text-gray-400 text-lg">A new era of web interaction.</p>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer; 