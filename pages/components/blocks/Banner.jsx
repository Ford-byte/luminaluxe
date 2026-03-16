export default function Banner(props) {
  return (
    <section class="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <img
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsJtzp6EarNRn6stzfNWRgA0cOGYIvYN6tr0mulk1-Zb47MtST3HiBeDekixP47GaBUQZBdDjFeii-UgYL83_3RM-uRA83IyioQDIh2vWpior1v5xHG6ljfNRrnXJeUU9OF2UMSSY0pD-7mwoHBmNjS854Ls4U0_K6CIMCX-6_tdU8a75KFzV1IWtJ2wA38gYUy5Ah1caS9Ie4VcUqX2gFcs2z5K37s8qc7O6zyy_cECKjscoVCmLMQ0XK5hLUY4hu-4MZ3am_KxCp"
        alt="Luxury hotel lobby with grand chandeliers"
        class="w-full h-full object-cover absolute inset-0 z-0"
      />
      <div className="w-full h-full absolute inset-0 z-1 bg-white/30"></div>
      <div class="relative z-10 text-center px-6 max-w-4xl font-noto mt-10">
        <span class="text-accent font-display italic text-xl mb-4 block">
          Elegance Redefined
        </span>
        <h2 class="text-5xl md:text-7xl font-display font-bold mb-8 leading-tight text-charcoal">
          Your Private Sanctuary in the Heart of the City
        </h2>
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button class="w-full cursor-pointer sm:w-auto px-10 py-4 bg-primary text-white font-bold rounded-xl text-lg hover:shadow-[0_0_20px_rgba(18,65,161,0.5)] transition-all">
            Secure Your Stay
          </button>
          <button class="w-full cursor-pointer sm:w-auto px-10 py-4 bg-white/20 border-2 border-charcoal/20 text-charcoal font-bold rounded-xl text-lg hover:bg-white/40 backdrop-blur-sm transition-all">
            Explore Our Suites
          </button>
        </div>
      </div>
      {/* <div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
        <div class="w-12 h-1 bg-accent rounded-full"></div>
        <div class="w-12 h-1 bg-white/20 rounded-full"></div>
        <div class="w-12 h-1 bg-white/20 rounded-full"></div>
      </div> */}
    </section>
  );
}
