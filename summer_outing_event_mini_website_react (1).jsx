export default function SummerOutingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-300 via-cyan-100 to-yellow-50 text-slate-900">
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <p className="tracking-[0.4em] text-sm font-semibold text-slate-700">
          SUREWAY ASSEMBLIES OF GOD COVENTRY
        </p>
        <h1 className="mt-6 text-6xl md:text-8xl font-extrabold">SUMMER</h1>
        <p className="text-4xl md:text-5xl italic mt-2">Outing</p>

        <div className="mt-8 inline-block rounded-3xl bg-white shadow-xl px-8 py-4">
          <p className="text-2xl md:text-4xl font-bold">Saturday, July 26</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6 pb-16">
        <div className="bg-white rounded-3xl shadow-xl p-6">
          <h2 className="text-lg font-semibold">Venue</h2>
          <p className="text-3xl font-bold mt-2">Portsmouth</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6">
          <h2 className="text-lg font-semibold">Side Attractions</h2>
          <ul className="mt-3 space-y-2 text-lg font-medium">
            <li>BBQ</li>
            <li>Inter Church Games</li>
          </ul>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6">
          <h2 className="text-lg font-semibold">Pricing</h2>
          <p className="mt-3 text-xl">£10 per person</p>
          <p className="text-xl font-bold">£20 per family</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
          <h3 className="text-3xl font-bold">Register for the Outing</h3>
          <p className="mt-2 text-slate-600">
            Reserve your seat for a day of fellowship, food, and fun.
          </p>

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <input className="p-4 rounded-2xl border" placeholder="Full name" />
            <input className="p-4 rounded-2xl border" placeholder="Phone number" />
            <input
              className="p-4 rounded-2xl border md:col-span-2"
              placeholder="Number of attendees"
            />
          </div>

          <button className="mt-6 px-8 py-4 rounded-2xl bg-sky-600 text-white font-semibold shadow-lg">
            Register Now
          </button>

          <p className="mt-6 text-sm text-slate-500">
            For more info: +44 7951215046, +44 7427332696
          </p>
        </div>
      </section>
    </main>
  );
}
