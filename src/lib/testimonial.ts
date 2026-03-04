export interface Testimonial {
  id: string;
  logo: string;
  logoAlt: string;
  quote: string;
  author: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "rchilli",
    logo: "/r-chili.jpg",
    logoAlt: "Rchilli - PARSE | MATCH | ENRICH",
    quote:
      "Kandor Services transformed our financial processes, providing clarity and efficiency that propelled our growth.",
    author: "Vinay Johar",
  },
  {
    id: "tmpdirect",
    logo: "/tempdirect.jpg",
    logoAlt: "tmpdirect",
    quote:
      "Working with Kandor Services has been a good experience so far,When the need to outsource my overall business accounting and payroll function arose, Kandor Services was recommended by my friend.I was impressed by the hardwork and professionalism of the team.These guys are expert in their field.",
    author: "Gaurav Luthra",
  },
  {
    id: "neels",
    logo: "/neelreg.jpg",
    logoAlt: "NEELS REGNSKAB & RÅDGIVNING",
    quote:
      "The professionalism and expertise of the Kandor team have been instrumental in our financial success.",
    author: "Neel Ane Smed",
  },
];
