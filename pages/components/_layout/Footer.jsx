export default function Footer(props) {
  return (
    <footer class="bg-background-dark pt-20 pb-10 border-t border-black/5">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div class="space-y-6">
          <div class="flex items-center gap-3">
            <span class="material-symbols-outlined text-accent text-3xl">
              <svg
                className="w-[50px] h-[50px] fill-[#000]"
                viewBox="0 0 640 512"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M32 32c17.7 0 32 14.3 32 32V320H288V160c0-17.7 14.3-32 32-32H544c53 0 96 43 96 96V448c0 17.7-14.3 32-32 32s-32-14.3-32-32V416H352 320 64v32c0 17.7-14.3 32-32 32s-32-14.3-32-32V64C0 46.3 14.3 32 32 32zm144 96a80 80 0 1 1 0 160 80 80 0 1 1 0-160z"></path>
              </svg>
            </span>
            <h1 class="font-display text-2xl font-bold tracking-tight text-charcoal">
              Lumina <span class="text-accent">Luxe</span>
            </h1>
          </div>
          <p class="text-slate-600 text-sm leading-relaxed">
            Defining the pinnacle of urban luxury since 1924. Experience the
            standard of refined elegance and unparalleled hospitality.
          </p>
          <div class="flex gap-4">
            <a class="text-slate-600 text-sm leading-relaxed" href="#">
              <span class="material-symbols-outlined text-xl">
                <svg
                  className="w-[20px] h-[20px] fill-primary"
                  viewBox="0 0 448 512"
                >
                  <path d="M352 224c53 0 96-43 96-96s-43-96-96-96s-96 43-96 96c0 4 .2 8 .7 11.9l-94.1 47C145.4 170.2 121.9 160 96 160c-53 0-96 43-96 96s43 96 96 96c25.9 0 49.4-10.2 66.6-26.9l94.1 47c-.5 3.9-.7 7.8-.7 11.9c0 53 43 96 96 96s96-43 96-96s-43-96-96-96c-25.9 0-49.4 10.2-66.6 26.9l-94.1-47c.5-3.9 .7-7.8 .7-11.9s-.2-8-.7-11.9l94.1-47C302.6 213.8 326.1 224 352 224z"></path>
                </svg>
              </span>
            </a>
            <a class="text-slate-600 text-sm leading-relaxed" href="#">
              <span class="material-symbols-outlined text-xl">
                <svg
                  className="w-[20px] h-[20px] fill-primary"
                  viewBox="0 0 512 512"
                >
                  <path d="M149.1 64.8L138.7 96H64C28.7 96 0 124.7 0 160V416c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V160c0-35.3-28.7-64-64-64H373.3L362.9 64.8C356.4 45.2 338.1 32 317.4 32H194.6c-20.7 0-39 13.2-45.5 32.8zM256 192a96 96 0 1 1 0 192 96 96 0 1 1 0-192z"></path>
                </svg>
              </span>
            </a>
          </div>
        </div>
        <div>
          <h4 class="font-bold text-charcoal mb-6 uppercase tracking-widest text-xs">
            Reservations
          </h4>
          <ul class="text-slate-600 text-sm leading-relaxed">
            <li>
              <a class="hover:text-accent transition-colors" href="#">
                Rooms &amp; Suites
              </a>
            </li>
            <li>
              <a class="hover:text-accent transition-colors" href="#">
                Special Offers
              </a>
            </li>
            <li>
              <a class="hover:text-accent transition-colors" href="#">
                Dining Experiences
              </a>
            </li>
            <li>
              <a class="hover:text-accent transition-colors" href="#">
                Meetings &amp; Events
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold text-charcoal mb-6 uppercase tracking-widest text-xs">
            Hotel Information
          </h4>
          <ul class="text-slate-600 text-sm leading-relaxed">
            <li>
              <a class="hover:text-accent transition-colors" href="#">
                Our History
              </a>
            </li>
            <li>
              <a class="hover:text-accent transition-colors" href="#">
                Spa &amp; Wellness
              </a>
            </li>
            <li>
              <a class="hover:text-accent transition-colors" href="#">
                Local Guide
              </a>
            </li>
            <li>
              <a class="hover:text-accent transition-colors" href="#">
                Careers
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold text-charcoal mb-6 uppercase tracking-widest text-xs">
            Contact Us
          </h4>
          <div class="text-slate-600 text-sm leading-relaxed">
            <div class="flex gap-3">
              <span class="material-symbols-outlined text-accent">
                <svg
                  className="w-[20px] h-[20px] fill-primary"
                  viewBox="0 0 384 512"
                >
                  <path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"></path>
                </svg>
              </span>
              <span>
                124 Luxury Avenue, Central District
                <br />
                New York, NY 10001
              </span>
            </div>
            <div class="flex gap-3">
              <span class="material-symbols-outlined text-accent">
                <svg
                  className="w-[20px] h-[20px] fill-primary"
                  viewBox="0 0 512 512"
                >
                  <path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"></path>
                </svg>
              </span>
              <span>+1 (212) 555-LUXE</span>
            </div>
            <div class="flex gap-3">
              <span class="material-symbols-outlined text-accent">
                <svg
                  className="w-[20px] h-[20px] fill-primary"
                  viewBox="0 0 512 512"
                >
                  <path d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"></path>
                </svg>
              </span>
              <span>concierge@luminaluxe.com</span>
            </div>
          </div>
        </div>
      </div>
      <div class="max-w-7xl mx-auto px-6 pt-10 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest">
        <p>© 2024 Lumina Luxe Hotel Group. All Rights Reserved.</p>
        <div class="flex gap-6">
          <a class="hover:text-charcoal" href="#">
            Privacy Policy
          </a>
          <a class="hover:text-charcoal" href="#">
            Terms of Service
          </a>
          <a class="hover:text-charcoal" href="#">
            Cookies
          </a>
        </div>
      </div>
    </footer>
  );
}
