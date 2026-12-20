
export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white">
      <section className="container-custom section-padding">
        <p className="section-label mb-5">
          Welcome to CaterPro
        </p>

        <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-7xl">
          Exceptional Catering
          <span className="gold-text"> Experiences </span>
          for Every Occasion.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-400">
          Discover premium catering packages for weddings,
          corporate events, birthdays and special celebrations.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a href="/packages" className="primary-button">
            Explore Packages
          </a>

          <a href="/register" className="secondary-button">
            Become a Partner
          </a>
        </div>
      </section>
    </div>
  );
}
