"use client"

// This is a placeholder component.
// You can replace this with your actual marquee implementation.
export function CompanyMarquee() {
  const logos = ['Logo', 'IPSUM', 'Logo', 'IPSUM', 'Logo', 'Logo'];

  return (
    <div className="w-full overflow-hidden">
      <div className="flex animate-marquee-slow whitespace-nowrap">
        {logos.map((logo, index) => (
          <div key={index} className="mx-8 text-gray-400 text-2xl font-bold">
            {logo}
          </div>
        ))}
        {/* Duplicate for seamless loop */}
        {logos.map((logo, index) => (
          <div key={`dup-${index}`} className="mx-8 text-gray-400 text-2xl font-bold">
            {logo}
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee-slow {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee-slow {
          animation: marquee-slow 40s linear infinite;
        }
      `}</style>
    </div>
  );
} 