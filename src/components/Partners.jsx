function Partners() {
  const partners = [
    {
      name: "City Care Hospital",
      icon: "🏥",
      location: "Coimbatore",
    },
    {
      name: "LifeLine Medical Center",
      icon: "❤️",
      location: "Chennai",
    },
    {
      name: "Sunrise Hospital",
      icon: "🌅",
      location: "Bengaluru",
    },
    {
      name: "HealthPlus Hospital",
      icon: "💙",
      location: "Hyderabad",
    },
    {
      name: "MediCare Institute",
      icon: "🩺",
      location: "Madurai",
    },
    {
      name: "Smart Emergency Center",
      icon: "🚑",
      location: "Salem",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-sky-700">
          🏥 Trusted Hospital Partners
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-14">
          Connected with leading healthcare institutions for better patient care.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-sky-50 rounded-3xl shadow-xl p-8 text-center hover:scale-105 hover:shadow-2xl transition duration-300"
            >
              <div className="text-6xl mb-5">
                {partner.icon}
              </div>

              <h3 className="text-2xl font-bold text-sky-700">
                {partner.name}
              </h3>

              <p className="mt-3 text-gray-500">
                📍 {partner.location}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Partners;