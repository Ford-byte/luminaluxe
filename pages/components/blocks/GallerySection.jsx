export default function GallerySection(props) {
  return (
    <section className="py-24 container">
      <div className="w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-display text-4xl font-bold mb-4">
              A Visual Journey
            </h2>
            <p className="text-slate-600">
              Step inside the most exclusive corners of our estate.
            </p>
          </div>
          <button className="flex group items-center gap-2 text-accent cursor-pointer font-bold hover:border-b pb-2">
            View Full Gallery{" "}
            <span className="material-symbols-outlined">
              <svg
                className="w-[20px] h-[20px] fill-primary group-hover:translate-x-2 duration-300"
                viewBox="0 0 448 512"
              >
                <path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"></path>
              </svg>
            </span>
          </button>
        </div>
        <div className="masonry-grid">
          <div className="masonry-item-tall group relative overflow-hidden rounded-xl">
            <img
              alt=""
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              data-alt="Minimalist luxury hotel bathroom"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxIBHiYoxhKbZaZABqkEJer3c4O-r58TTfUlHHsvjggD9NiAhm6YHAdaB0jx5W1BJIZ9n5SJgL9l3AAHpM6rWoEopqVWhcT1kieh3RtvEA6D2yZU8wnK4YefmPxS1BgAKuhgghurleVtWvUt0ZBfqZLV1BA2fTCitwpQZImkyqtUZBCJwFBZ3iTDye-5wNgecrRDlTsFs5hH_UVMCdBp0IdJ6_7jgOFnL6p10q1oVcyqPAMBSL9sor2IwxFhukYBRQ1wtDQ2nDNb46"
            />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <svg
                className="w-[30px] h-[30px] fill-[#8e8e8e]"
                viewBox="0 0 512 512"
              >
                <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"></path>
              </svg>
            </div>
          </div>
          <div className="masonry-item-wide group relative overflow-hidden rounded-xl">
            <img
              alt=""
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              data-alt="Luxury suite living area"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI-TUjAlxo6n-E88IJZi_suR0DhUJ-apWqRVQYkGoh0Jgu9IUwVFfW9yqoqiPkr8HXXJ6dxjCXThN7TXesoJxBAx99uRUVjow6FVKkan1ZDPzfRldqh4nREf3jZU7_8cR3P2cK2O4HUitaLwAjrvZsokKvTdHwgJQ3GasmZ7cvmeq_sD9C7UzgFJpyiEt7Vo6rPHd8_JBLTiuoLHjC8iYdvScEgBmD5KOyasLd_5AfgMj3Z6F8kgPWFBKqj53uB_TFBsGHr6PSHsmT"
            />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <svg
                className="w-[30px] h-[30px] fill-[#8e8e8e]"
                viewBox="0 0 512 512"
              >
                <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"></path>
              </svg>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl">
            <img
              alt=""
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              data-alt="Morning coffee on a hotel balcony"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0qCX9UDttNuU0mJfw_PUy7uqYRKOXRLYUIIJW9qMLQ5dOZOGKvXHIIvBLyI8LGixR5dd2LzIrPyk_Ox-5mlq-VrGhss2OgDnrPnLSA-IDs2FGrL-ejiI8JY6YkUzfCx4hoGoWROFJ_pWfw-0bxaiyeARwHElzyUon2y6q2csZcvt17EcT5LYdsnUH_YqmV5AFw4mHXOOQmnkTo9RPIp6y59LStSi-aOav4mHxCJpX8xr3hYkrNaX-uZWQ80ghTsIWhuicj8PSa9zl"
            />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <svg
                className="w-[30px] h-[30px] fill-[#8e8e8e]"
                viewBox="0 0 512 512"
              >
                <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"></path>
              </svg>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl">
            <img
              alt=""
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              data-alt="Rooftop pool at dusk"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp1S33F6qAl9ovM0g3bZNG4ApUWQhq7AG46biSBAbrhQ_HxTCET5szm7HVlisavL0TTGOOMbMc5G-hPLkptE1A6GlYkrBt-ghXray_bnmyq70KZarU8OCRqcWQw48LNTDBzrTMV42lRusi-SRTKGumK-YcKINsCTqUEmeO9CydC66QGZsFripZb9Jtaqv0EhMtHY8EhRQM_tDl_WWzlTWV0xX7S8AIFWBaV5h5gUWBZdVV0lfz50VyamTYIHnk9aIiUuhPa2To7ZPf"
            />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <svg
                className="w-[30px] h-[30px] fill-[#8e8e8e]"
                viewBox="0 0 512 512"
              >
                <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"></path>
              </svg>
            </div>
          </div>
          <div className="masonry-item-tall group relative overflow-hidden rounded-xl">
            <img
              alt=""
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              data-alt="Plush hotel bedroom interior"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDExoehU5j9IIuE5Fzt9AC_tR9E_gRmAqRXDT42umTqijDWlPnablQd-9W_OE2pjfRAxT3YTsAYhEczWohDJGUJTaWpAo8IdSe5q64og3mFDZ4-QT5-6m9zButyLFCIO4utL4yGbioZit0kpJ5CXAURW9CTLiQr0Vin7Oo5T46RnoW7Gw6B0BjUNv8DCNbBOx_O4iOfGdOwltctQgIDJV6GhuLNLgHBZWC35c600aLDBe2WXT9Nns8FMktXf7eGWZeiLCXScJBymbvO"
            />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <svg
                className="w-[30px] h-[30px] fill-[#8e8e8e]"
                viewBox="0 0 512 512"
              >
                <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
