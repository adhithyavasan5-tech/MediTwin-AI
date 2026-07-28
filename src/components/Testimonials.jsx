function Testimonials() {
  const reviews = [
    {
      name: "Priya S",
      role: "Patient",
      review:
        "Booking appointments became incredibly simple. The live queue tracking saved me hours.",
    },
    {
      name: "Rahul K",
      role: "Patient",
      review:
        "The AI doctor recommendation helped me find the right specialist instantly.",
    },
    {
      name: "Dr. Arjun",
      role: "Doctor",
      review:
        "Managing appointments is much easier. Patients arrive on time and queues are optimized.",
    },
  ];

  return (
    <section className="py-24 bg-sky-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-sky-700">
          What Our Users Say
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-14">
          Trusted by thousands of patients and healthcare professionals.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
            >
              <div className="text-yellow-500 text-2xl">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="mt-6 text-gray-600 italic">
                "{item.review}"
              </p>

              <div className="mt-8">
                <h3 className="font-bold text-xl">
                  {item.name}
                </h3>

                <p className="text-sky-600">
                  {item.role}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;