const HeroCard = ({ icon, title, description, color = "primary" }) => {
  return (
    <div className="clay-card p-10 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-2 transition-transform">
      <div
        className={`w-[70px] h-[70px] rounded-full bg-primary/20 flex items-center justify-center mb-6 border border-primary/30 group-hover:bg-primary group-hover:text-white transition-all`}
      >
        <span className="material-symbols-outlined text-3xl">{icon}</span>
      </div>
      <h3 className="text-2xl font-display font-bold mb-4 text-charcoal">
        {title}
      </h3>
      <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
};

const amenities = [
  {
    title: "The Serene Spa",
    description:
      "Escape to tranquility with bespoke treatments inspired by ancient wellness traditions.",
    color: "primary",
    icon: (
      <svg className="w-[50px] h-[50px] fill-[#000] p-2" viewBox="0 0 576 512">
        <path
          d="M183.1 235.3c33.7 20.7 62.9 48.1 85.8 80.5c7 9.9 13.4 20.3 19.1 31
        c5.7-10.8 12.1-21.1 19.1-31c22.9-32.4 52.1-59.8 85.8-80.5C437.6 207.8 490.1 192 546 192h9.9c11.1 0 20.1 9 20.1 20.1
        C576 360.1 456.1 480 308.1 480H288 267.9C119.9 480 0 360.1 0 212.1C0 201 9 192 20.1 192H30
        c55.9 0 108.4 15.8 153.1 43.3zM301.5 37.6c15.7 16.9 61.1 71.8 84.4 164.6c-38 21.6-71.4 50.8-97.9 85.6
        c-26.5-34.8-59.9-63.9-97.9-85.6c23.2-92.8 68.6-147.7 84.4-164.6C278 33.9 282.9 32 288 32s10 1.9 13.5 5.6z"
        ></path>
      </svg>
    ),
  },
  {
    title: "Infinity Vista Pool",
    description:
      "Soak in the skyline from our temperature-controlled rooftop infinity pool.",
    color: "accent",
    icon: (
      <svg className="w-[50px] h-[50px] fill-[#000] p-2" viewBox="0 0 576 512">
        <path
          d="M309.5 178.4L447.9 297.1c-1.6 .9-3.2 2-4.8 3c-18 12.4-40.1 20.3-59.2 20.3
        c-19.6 0-40.8-7.7-59.2-20.3c-22.1-15.5-51.6-15.5-73.7 0c-17.1 11.8-38 20.3-59.2 20.3
        c-10.1 0-21.1-2.2-31.9-6.2C163.1 193.2 262.2 96 384 96h64c17.7 0 32 14.3 32 32s-14.3 32-32 32H384
        c-26.9 0-52.3 6.6-74.5 18.4zM160 160A64 64 0 1 1 32 160a64 64 0 1 1 128 0zM306.5 325.9C329 341.4 356.5 352
        384 352c26.9 0 55.4-10.8 77.4-26.1c11.9-8.5 28.1-7.8 39.2 1.7c14.4 11.9 32.5 21 50.6 25.2
        c17.2 4 27.9 21.2 23.9 38.4s-21.2 27.9-38.4 23.9c-24.5-5.7-44.9-16.5-58.2-25
        C449.5 405.7 417 416 384 416c-31.9 0-60.6-9.9-80.4-18.9c-5.8-2.7-11.1-5.3-15.6-7.7
        c-4.5 2.4-9.7 5.1-15.6 7.7c-19.8 9-48.5 18.9-80.4 18.9c-33 0-65.5-10.3-94.5-25.8
        c-13.4 8.4-33.7 19.3-58.2 25c-17.2 4-34.4-6.7-38.4-23.9s6.7-34.4 23.9-38.4
        c18.1-4.2 36.2-13.3 50.6-25.2c11.1-9.4 27.3-10.1 39.2-1.7z"
        ></path>
      </svg>
    ),
  },
  {
    title: "L'Artiste Dining",
    description:
      "A Michelin-starred culinary journey featuring the finest seasonal ingredients.",
    color: "primary",
    icon: (
      <svg className="w-[50px] h-[50px] fill-[#000] p-2" viewBox="0 0 448 512">
        <path
          d="M416 0C400 0 288 32 288 176V288c0 35.3 28.7 64 64 64h32V480c0 17.7 14.3 32 32 32s32-14.3
        32-32V352 240 32c0-17.7-14.3-32-32-32zM64 16C64 7.8 57.9 1 49.7 .1S34.2 4.6 32.4 12.5
        L2.1 148.8C.7 155.1 0 161.5 0 167.9c0 45.9 35.1 83.6 80 87.7V480c0 17.7 14.3 32 32 32s32-14.3
        32-32V255.6c44.9-4.1 80-41.8 80-87.7c0-6.4-.7-12.8-2.1-19.1L191.6 12.5c-1.8-8-9.3-13.3-17.4-12.4
        S160 7.8 160 16V150.2c0 5.4-4.4 9.8-9.8 9.8c-5.1 0-9.3-3.9-9.8-9L127.9 14.6
        C127.2 6.3 120.3 0 112 0s-15.2 6.3-15.9 14.6L83.7 151c-.5 5.1-4.7 9-9.8 9c-5.4 0-9.8-4.4-9.8-9.8V16zm48.3 152l-.3 0-.3 0 .3-.7 .3 .7z"
        ></path>
      </svg>
    ),
  },
];

export default function HeroSection() {
  return (
    <section className="py-24 container">
      <div className="text-center mb-16">
        <h2 className="font-display text-4xl font-bold mb-4 text-charcoal">
          Exquisite Amenities
        </h2>
        <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
        <p className="max-w-2xl mx-auto text-slate-600">
          Indulge in a world where every detail is curated for your comfort and
          rejuvenation.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {amenities.map((item, index) => (
          <HeroCard
            key={index}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}
