"use client";
import Image from "next/image";

const HEADLINE = "$20B in transactions managed annually by Kandor AI";

const LOGOS = [
  {
    logo: ( '/logo-01.png' ),
  },
  {
    logo: ( '/logo-02.png' ),
  },
  {
    logo: ( '/logo-03.png' ),
  },
  {
    logo: ( '/logo-05.png' ),
  },
  {
    logo: ( '/logo-06.png' ),
  },
  {
    logo: ( '/logo-07.png' ),
  },
  {
    logo: ( '/logo-08.png' ),
},
];

function LogoItem({ logo }: { logo: string }) {
  return (
    <div className="flex items-center gap-2 text-white shrink-0 px-6 md:px-8">
      <Image src={logo} alt="Logo" width={100} height={60} className="w-full h-auto brightness-0 invert" />
    </div>
  );
}

export default function LogoSlider() {
  return (
    <section className="relative overflow-hidden py-12 md:py-16 bg-red-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{HEADLINE}</h2>

        <div className="overflow-hidden mt-12">
          <div className="flex animate-logo-slide" style={{ width: "max-content" }}>
            {LOGOS.map((logo, i) => (
              <LogoItem key={`${logo.logo}-${i}`} logo={logo.logo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
