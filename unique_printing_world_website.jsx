export default function UniquePrintingWorldWebsite() {
  const services = [
    {
      title: "Flex & Banner Printing",
      desc: "High-quality flex, banner, hoarding, and event backdrop printing in custom sizes.",
    },
    {
      title: "Visiting Cards",
      desc: "Premium visiting cards, PVC cards, business cards, and ID card printing.",
    },
    {
      title: "Photo & Mug Printing",
      desc: "Custom photo prints, framed photos, mug printing, and personalized gift items.",
    },
    {
      title: "School & Office Printing",
      desc: "Letterheads, certificates, report cards, pamphlets, brochures, and office stationery.",
    },
    {
      title: "Sticker & Label Printing",
      desc: "Product labels, custom stickers, shop branding stickers, and packaging print solutions.",
    },
    {
      title: "Wedding & Event Design",
      desc: "Invitation cards, welcome boards, stage backdrops, and decorative event print materials.",
    },
  ];

  const highlights = [
    "Fast Delivery",
    "Custom Design Support",
    "Affordable Pricing",
    "High Print Quality",
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-red-600">Unique Printing World</h1>
            <p className="text-sm text-slate-500">All Types of Printing Solutions</p>
          </div>
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#home" className="hover:text-red-600">Home</a>
            <a href="#services" className="hover:text-red-600">Services</a>
            <a href="#about" className="hover:text-red-600">About</a>
            <a href="#contact" className="hover:text-red-600">Contact</a>
          </nav>
        </div>
      </header>

      <section id="home" className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-semibold">
              Welcome to Unique Printing World
            </p>
            <h2 className="text-4xl font-black leading-tight md:text-6xl">
              Professional Printing for Business, Events & Personal Needs
            </h2>
            <p className="mt-5 max-w-xl text-base text-white/90 md:text-lg">
              We provide flex printing, banners, cards, photo printing, sticker printing, school stationery,
              office materials, and custom design work with attractive quality and reliable service.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-2xl bg-white px-6 py-3 text-sm font-bold text-red-600 shadow-lg transition hover:scale-105"
              >
                Contact Now
              </a>
              <a
                href="#services"
                className="rounded-2xl border border-white px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-red-600"
              >
                View Services
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item) => (
              <div key={item} className="rounded-3xl bg-white/15 p-6 shadow-2xl backdrop-blur">
                <div className="mb-3 text-3xl">★</div>
                <h3 className="text-lg font-bold">{item}</h3>
                <p className="mt-2 text-sm text-white/85">
                  Trusted printing support for shops, schools, offices, and events.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-600">Our Services</p>
          <h3 className="mt-3 text-3xl font-black md:text-4xl">Printing Services We Offer</h3>
          <p className="mt-4 text-slate-600">
            From daily business printing to custom event materials, we deliver attractive and professional print work.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-xl text-red-600">
                ✦
              </div>
              <h4 className="text-xl font-bold">{service.title}</h4>
              <p className="mt-3 text-sm leading-6 text-slate-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
          <div className="rounded-[2rem] bg-white p-8 shadow-lg">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-600">About Us</p>
            <h3 className="mt-3 text-3xl font-black">Why Customers Choose Unique Printing World</h3>
            <p className="mt-5 text-slate-600 leading-7">
              We focus on quality printing, sharp colors, strong material, and customer satisfaction. Whether you need
              flex banners, invitation cards, business print items, or personalized designs, we work to give you a neat,
              attractive, and timely result.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-2xl bg-red-50 p-4 font-semibold text-red-700">Custom Sizes Available</div>
              <div className="rounded-2xl bg-orange-50 p-4 font-semibold text-orange-700">Bulk Orders Accepted</div>
              <div className="rounded-2xl bg-yellow-50 p-4 font-semibold text-yellow-700">Modern Design Support</div>
              <div className="rounded-2xl bg-green-50 p-4 font-semibold text-green-700">Friendly Service</div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[2rem] bg-gradient-to-r from-red-600 to-orange-500 p-8 text-white shadow-xl">
              <h4 className="text-2xl font-black">Best for Shops, Schools, Offices & Events</h4>
              <p className="mt-3 text-white/90 leading-7">
                We create print solutions for business branding, school needs, celebrations, and everyday promotional work.
              </p>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h4 className="text-2xl font-black text-slate-900">Design + Print in One Place</h4>
              <p className="mt-3 text-slate-600 leading-7">
                Customers can get both designing and printing support together, making the process easy and quick.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-[2rem] bg-slate-900 px-8 py-14 text-white md:px-12">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300">Our Promise</p>
              <h3 className="mt-3 text-3xl font-black">Print That Looks Professional</h3>
            </div>
            <div className="text-white/80 leading-7">
              We believe every print should look clean, bright, and impressive. Small order or bulk order, every customer matters.
            </div>
            <div className="flex items-center md:justify-end">
              <a href="#contact" className="rounded-2xl bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:scale-105">
                Get a Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-600">Contact Us</p>
            <h3 className="mt-3 text-3xl font-black">Let’s Print Something Great</h3>
            <p className="mt-4 max-w-xl text-slate-600 leading-7">
              Contact Unique Printing World for banners, cards, photos, stickers, school materials, office printing, and custom design work.
            </p>
            <div className="mt-8 space-y-4 text-sm text-slate-700">
              <div className="rounded-2xl bg-white p-4 shadow-sm"><span className="font-bold">Phone:</span> +91 98765 43210</div>
              <div className="rounded-2xl bg-white p-4 shadow-sm"><span className="font-bold">Email:</span> uniqueprintingworld@email.com</div>
              <div className="rounded-2xl bg-white p-4 shadow-sm"><span className="font-bold">Address:</span> Your Shop Address Here</div>
              <div className="rounded-2xl bg-white p-4 shadow-sm"><span className="font-bold">Working Hours:</span> Mon - Sun | 9:00 AM - 8:00 PM</div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-8 shadow-lg">
            <h4 className="text-2xl font-black">Send Your Requirement</h4>
            <div className="mt-6 grid gap-4">
              <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-red-500" placeholder="Your Name" />
              <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-red-500" placeholder="Phone Number" />
              <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-red-500" placeholder="What do you want to print?" />
              <textarea className="min-h-[120px] rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-red-500" placeholder="Message"></textarea>
              <button className="rounded-2xl bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700">
                Submit
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Unique Printing World. All rights reserved.</p>
          <p>Designed for printing business growth.</p>
        </div>
      </footer>
    </div>
  );
}
