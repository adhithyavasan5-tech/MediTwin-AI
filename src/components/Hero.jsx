function Hero() {
  return (
    <section className="bg-gradient-to-br from-sky-100 via-white to-emerald-100 min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div className="text-center lg:text-left">

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-sky-700 leading-tight">
              MediTwin AI
            </h1>

            <h2 className="mt-4 text-xl sm:text-2xl md:text-3xl font-semibold text-gray-700">
              Smart Hospital Digital Twin
            </h2>

            <p className="mt-6 text-base sm:text-lg text-gray-600 leading-8 max-w-2xl mx-auto lg:mx-0">
              Experience the future of healthcare with AI-powered appointment
              booking, live queue tracking, intelligent doctor recommendations,
              real-time hospital monitoring, and smart digital healthcare.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">

              <button className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-4 rounded-xl font-semibold transition">
                📅 Book Appointment
              </button>

              <button className="border-2 border-sky-600 text-sky-700 hover:bg-sky-100 px-8 py-4 rounded-xl font-semibold transition">
                ⏳ Track Live Queue
              </button>

            </div>

          </div>

          {/* Right Illustration */}
          <div className="flex justify-center">

            <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md text-center">

              <div className="text-8xl">
                🏥
              </div>

              <h3 className="mt-6 text-3xl font-bold text-sky-700">
                Digital Hospital
              </h3>

              <p className="mt-4 text-gray-600">
                AI Powered Healthcare Platform
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">

                <div className="bg-sky-100 rounded-xl p-4">
                  👨‍⚕️
                  <p className="font-bold mt-2">500+</p>
                  <span className="text-sm text-gray-600">Doctors</span>
                </div>

                <div className="bg-emerald-100 rounded-xl p-4">
                  😊
                  <p className="font-bold mt-2">50K+</p>
                  <span className="text-sm text-gray-600">Patients</span>
                </div>

                <div className="bg-blue-100 rounded-xl p-4">
                  🏥
                  <p className="font-bold mt-2">120+</p>
                  <span className="text-sm text-gray-600">Hospitals</span>
                </div>

                <div className="bg-yellow-100 rounded-xl p-4">
                  ⭐
                  <p className="font-bold mt-2">99%</p>
                  <span className="text-sm text-gray-600">Satisfaction</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;