export default function AboutSection(props) {
  return (
    <section class="py-24 bg-background-dark ">
      <div class="grid md:grid-cols-2 gap-16 items-center container">
        <div class="relative">
          <div class="aspect-4/5 rounded-2xl overflow-hidden border-8 border-white shadow-xl">
            <img
              alt=""
              class="w-full h-full object-cover"
              data-alt="Classic luxury hotel exterior with ivy"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPb6wAlZBviIx9R-NZ-_xNu_XXj93zZID-y47X6H87BVuCvdtWbztEYflVx5gKG9l6f-HYojj0ifCGUM8-8YhJfVkhLKifIFbpstxJZB9qU_eteVXli2byGsQL2ehD40_UcPnxtnOdFibWC-zf5xplvXO8nLhBQ1eflja65mi9BrH7ZldoxQB1cQ9UbwbF8J7557r-aGnEML_vR2TStImniP1jLHCErBDyJXggXbxvPamZw1fB-GF3yKiLqmyjSpg7nnbWprplcKJN"
            />
          </div>
          <div class="absolute -bottom-10 -right-10 w-64 aspect-square rounded-2xl overflow-hidden border-8 border-white shadow-xl hidden lg:block">
            <img
              alt=""
              class="w-full h-full object-cover"
              data-alt="Detail of a luxury hotel suite bed"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpRoeP9uL9Btk5R9dFPBC1pE8MX0kzKEariJhkSALTRL6rEo6492DwgOhe1ckSNHIb9blqZt6qi8YZiBGbKXAIXCNZJKYlqSbzWq2AC6hvYSNTCsbpuOgmO1ElN06X2F8I6qTkMiB8J4zpsULIQHHyrR0oEs0-bhh5HxAbumBCceHy-Ukm2oV2rcRO1vUdQZNwOrB0FOcFRld2d9n52ORqNg38X3neidGaV7HT4bMoBBepIHdB9uMXoS3qWmXteNRZMiU8nbhJv8cp"
            />
          </div>
        </div>
        <div>
          <span class="text-accent font-display text-lg mb-4 block">
            Since 1924
          </span>
          <h2 class="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
            A Legacy of Refined Hospitality
          </h2>
          <div class="space-y-6 text-charcoal/80 leading-relaxed font-sans">
            <p>
              Nestled in the historical district, Lumina Luxe has stood as a
              beacon of luxury for over a century. Our commitment to excellence
              is reflected in every architectural detail and personalized
              service we offer.
            </p>
            <p>
              Our philosophy is simple: to provide a home away from home where
              elegance meets modern innovation. Every guest at Lumina Luxe is a
              part of our continuing story of heritage and prestige.
            </p>
          </div>
          <button class="mt-10 px-8 py-3 bg-accent text-background-dark font-bold rounded-lg hover:shadow-lg transition-all">
            Discover Our Story
          </button>
        </div>
      </div>
    </section>
  );
}
