export default function Homepage() {
    return (
        <main className="min-h-screen">

        <section className="flex flex-col items-center justify-center text-center !py-20 !px-4 !my-5">
            <h1 className="text-4xl md:text-5xl font-bold text-green-800 !mb-4">
            Book Your Dentist Easily 🦷
            </h1>
            <p className="text-gray-600 max-w-xl !mb-6">
            Find the best dentists, check availability, and book your appointment in seconds.
            </p>
            <div className="flex gap-4">
            <a href="/dentist" className="bg-green-600 text-white !px-6 !py-3 rounded-lg shadow hover:bg-green-700 transition">
                Browse Dentists
            </a>
            <a href="/booking" className="bg-white border border-green-600 text-green-600 px-6 py-3 rounded-lg hover:bg-green-100 transition">
                My Booking
            </a>
            </div>
        </section>

        <section className="grid md:grid-cols-3 gap-6 px-6 pb-16 max-w-6xl mx-auto">
        
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-green-700 mb-2">🦷 Easy Booking</h3>
            <p className="text-gray-600 text-sm">
                Book appointments in just a few clicks.
            </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-green-700 mb-2">⏰ Real-time Availability</h3>
            <p className="text-gray-600 text-sm">
                Check dentist schedules instantly.
            </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-green-700 mb-2">👨‍⚕️ Trusted Dentists</h3>
            <p className="text-gray-600 text-sm">
                Experienced professionals ready to help you.
            </p>
            </div>

        </section>

        <section className="text-center !mt-5 !py-15 bg-green-200">
            <h2 className="text-2xl font-semibold text-green-800 mb-4">
            Ready to take care of your smile? 😊
            </h2>
            <a href="/register" className="bg-green-600 text-white px-8 py-3 rounded-lg shadow hover:bg-green-700 transition">
            Get Started
            </a>
        </section>

        </main>
  )
}