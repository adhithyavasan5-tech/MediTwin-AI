function Features() {
  const features = [
    {
      icon: "🩺",
      title: "Smart Appointment",
      desc: "Book appointments quickly with AI assistance.",
    },
    {
      icon: "⏳",
      title: "Live Queue Tracking",
      desc: "Track waiting time and queue position in real time.",
    },
    {
      icon: "🤖",
      title: "AI Doctor Recommendation",
      desc: "Find the best doctor based on your symptoms.",
    },
    {
      icon: "🚑",
      title: "Emergency Support",
      desc: "Priority handling for emergency patients.",
    },
    {
      icon: "📊",
      title: "Hospital Analytics",
      desc: "Live reports and performance insights.",
    },
    {
      icon: "🔒",
      title: "Secure Records",
      desc: "Protected patient records with advanced security.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-sky-700">
          Why Choose MediTwin AI?
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-12 max-w-3xl mx-auto">
          A next-generation AI-powered hospital management platform that
          improves patient care and hospital efficiency.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-sky-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mt-6">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                {item.desc}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Features;