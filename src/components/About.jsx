function About() {
  return (
    <section className="bg-slate-50 py-24">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}

        <div className="flex justify-center">

          <div className="bg-white shadow-2xl rounded-3xl p-12 text-center w-full max-w-md">

            <div className="text-8xl mb-6">
              🏥
            </div>

            <h3 className="text-3xl font-bold text-sky-700">
              Digital Hospital
            </h3>

            <p className="mt-4 text-gray-600">
              Live AI-powered Hospital Digital Twin
            </p>

          </div>

        </div>

        {/* Right */}

        <div>

          <h2 className="text-5xl font-bold text-sky-700">
            About MediTwin AI
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-600">

            MediTwin AI is an intelligent hospital management platform
            designed to reduce waiting time, improve patient care,
            optimize hospital resources, and provide a complete
            Digital Twin of hospital operations.

          </p>

          <div className="grid sm:grid-cols-2 gap-6 mt-12">

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-xl">
                🤖 AI Powered
              </h3>

              <p className="mt-2 text-gray-600">
                AI predicts waiting time and optimizes queues.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-xl">
                ⏳ Live Queue
              </h3>

              <p className="mt-2 text-gray-600">
                Patients can monitor queues in real time.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-xl">
                🏥 Digital Twin
              </h3>

              <p className="mt-2 text-gray-600">
                Visualize hospital activities instantly.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-xl">
                📊 Smart Analytics
              </h3>

              <p className="mt-2 text-gray-600">
                Real-time hospital performance dashboard.
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;