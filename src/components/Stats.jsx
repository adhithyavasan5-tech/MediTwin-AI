function Stats() {
  const stats = [
    {
      title: "Patients Today",
      value: "1,250",
      icon: "🧑‍🤝‍🧑",
      color: "text-sky-600",
    },
    {
      title: "Doctors Online",
      value: "148",
      icon: "👨‍⚕️",
      color: "text-green-600",
    },
    {
      title: "Emergency Cases",
      value: "18",
      icon: "🚑",
      color: "text-red-500",
    },
    {
      title: "Average Wait",
      value: "12 min",
      icon: "⏳",
      color: "text-orange-500",
    },
    {
      title: "Hospital Occupancy",
      value: "82%",
      icon: "🛏️",
      color: "text-purple-600",
    },
    {
      title: "Patient Satisfaction",
      value: "99%",
      icon: "😊",
      color: "text-yellow-500",
    },
  ];

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-sky-700">
          Hospital Live Dashboard
        </h2>

        <p className="text-center text-gray-500 mt-4 mb-14">
          Real-time hospital performance powered by AI
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {stats.map((item, index) => (

            <div
              key={index}
              className="bg-gradient-to-br from-sky-50 to-white shadow-xl rounded-3xl p-8 hover:scale-105 transition duration-300"
            >

              <div className="text-5xl">
                {item.icon}
              </div>

              <h3 className={`text-4xl font-bold mt-6 ${item.color}`}>
                {item.value}
              </h3>

              <p className="text-gray-600 mt-3">
                {item.title}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Stats;