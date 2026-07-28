function DigitalTwin() {
  const modules = [
    {
      icon: "🩺",
      title: "Patients",
      desc: "Monitor patient status and appointments in real time.",
    },
    {
      icon: "👨‍⚕️",
      title: "Doctors",
      desc: "Track doctor availability and consultation schedules.",
    },
    {
      icon: "🏥",
      title: "Departments",
      desc: "View department workload and performance instantly.",
    },
    {
      icon: "📊",
      title: "Analytics",
      desc: "Live dashboards for hospital insights and reports.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-sky-100 to-emerald-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-sky-700">
          🏥 Hospital Digital Twin
        </h2>

        <p className="text-center text-gray-600 mt-5 max-w-3xl mx-auto">
          Visualize every part of your hospital in real time. Manage
          patients, doctors, departments, and analytics from a single
          intelligent dashboard.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {modules.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
            >
              <div className="text-6xl">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-sky-700 mt-6">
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

export default DigitalTwin;