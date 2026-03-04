import Image from "next/image";
import Link from "next/link";

type CallToActionProps = {
  heading: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  imageSrc: string;
  imageAlt: string;
};

export default function CallToAction({
  heading,
  description,
  buttonText,
  buttonHref,
  imageSrc,
  imageAlt,
}: CallToActionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-red-50 to-red-100 py-20">
      <div className="absolute top-0 left-0 w-64 h-64 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
        <div className="text-center lg:text-left z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">{heading}</h2>
          <p className="mt-4 max-w-3xl mx-auto text-base md:text-lg text-gray-600 leading-relaxed">{description}</p>
          <div className="flex justify-center lg:justify-start gap-4 mt-4">
            <Link href={buttonHref} className="px-8 py-4 bg-red-700 text-white font-semibold rounded-xl shadow-lg hover:bg-red-700 hover:shadow-xl transition-all">{buttonText}</Link>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end z-10">
          <div className="relative rounded-2xl overflow-hidden p-10">
            <Image src={imageSrc} alt={imageAlt} className="animate-float-slow rounded-3xl drop-shadow-xl transform hover:-translate-y-2 transition-all duration-500 relative z-10 object-cover" width={500} height={500} />
            <div className="absolute -top-20 -right-20 h-140 w-140 bg-gradient-to-br from-red-400 to-orange-300 opacity-30 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}