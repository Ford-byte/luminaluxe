import Link from "next/link";

export default function Menu(props) {
  const menus = [
    {
      label: "Home",
      url: "/",
    },
    {
      label: "Rooms",
      url: "/rooms",
    },
    {
      label: "Amenities",
      url: "/amenities",
    },
    {
      label: "Dining",
      url: "/dining",
    },
    {
      label: "Experience",
      url: "/experience",
    },
  ];
  return (
    <div>
      <nav className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg
              className="w-[50px] h-[50px] fill-[#000]"
              viewBox="0 0 640 512"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M32 32c17.7 0 32 14.3 32 32V320H288V160c0-17.7 14.3-32 32-32H544c53 0 96 43 96 96V448c0 17.7-14.3 32-32 32s-32-14.3-32-32V416H352 320 64v32c0 17.7-14.3 32-32 32s-32-14.3-32-32V64C0 46.3 14.3 32 32 32zm144 96a80 80 0 1 1 0 160 80 80 0 1 1 0-160z"></path>
            </svg>
            <h1 className="font-display text-2xl font-bold tracking-tight text-charcoal">
              Lumina <span className="text-accent">Luxe</span>
            </h1>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {menus.map((item) => (
              <Link
                href={item?.url}
                key={item.label}
                className="text-sm font-medium text-charcoal/70 hover:text-accent transition-colors "
              >
                {item?.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block px-6 py-2.5 bg-primary text-white font-bold rounded-lg">
              Book Now
            </button>

            <button className="p-2">
              <svg
                className="w-[20px] h-[20px] fill-[#000]"
                viewBox="0 0 512 512"
              >
                <path d="M399 384.2C376.9 345.8 335.4 320 288 320H224c-47.4 0-88.9 25.8-111 64.2c35.2 39.2 86.2 63.8 143 63.8s107.8-24.7 143-63.8zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm256 16a72 72 0 1 0 0-144 72 72 0 1 0 0 144z"></path>
              </svg>
            </button>

            <button className="p-2 md:hidden">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
