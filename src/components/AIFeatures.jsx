function AIFeatures() {
  const aiFeatures = [
    {
      icon: "🧠",
      title: "AI Waiting Time Prediction",
      description:
        "Predicts patient waiting time using real-time hospital data.",
    },
    {
      icon: "👨‍⚕️",
      title: "AI Doctor Recommendation",
      description:
        "Suggests the best doctor based on symptoms and availability.",
    },
    {
      icon: "📈",
      title: "AI Queue Optimization",
      description:
        "Automatically balances queues to reduce waiting time.",
    },
    {
      icon: "💬",
      title: "AI Health Chatbot",
      description:
        "24/7 intelligent virtual assistant for patients.",
    },
    {
      icon: "🏥",
      title: "Digital Twin Monitoring",
      description:
        "Live visualization of hospital operations and patient flow.",
    },
    {
      icon: "📊",
      title: "AI Hospital Insights",
      description:
        "Real-time analytics and performance dashboards.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-sky-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-sky-700">
          🤖 AI Powered Features
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-14">
          Intelligent healthcare solutions designed for smarter hospitals.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {aiFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
            >
              <div className="text-5xl">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mt-5 text-sky-700">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default AIFeatures;