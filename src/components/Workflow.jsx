function Workflow() {
  const steps = [
    {
      number: "01",
      title: "Book Appointment",
      icon: "📅",
      desc: "Patients can book appointments within seconds.",
    },
    {
      number: "02",
      title: "AI Recommendation",
      icon: "🤖",
      desc: "AI recommends the best doctor based on symptoms.",
    },
    {
      number: "03",
      title: "Live Queue",
      icon: "⏳",
      desc: "Track waiting time in real time.",
    },
    {
      number: "04",
      title: "Consultation",
      icon: "👨‍⚕️",
      desc: "Doctor consults and updates records instantly.",
    },
    {
      number: "05",
      title: "Digital Health Record",
      icon: "📄",
      desc: "Patient history is securely stored in the cloud.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-sky-700">
          How MediTwin AI Works
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-16">
          A simple and intelligent healthcare workflow.
        </p>

        <div className="grid md:grid-cols-5 gap-6">

          {steps.map((step) => (

            <div
              key={step.number}
              className="bg-white rounded-3xl shadow-xl p-6 text-center hover:scale-105 transition duration-300"
            >

              <div className="text-sm font-bold text-sky-600">
                STEP {step.number}
              </div>

              <div className="text-6xl mt-4">
                {step.icon}
              </div>

              <h3 className="text-xl font-bold mt-5">
                {step.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {step.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Workflow;
