function Languages() {
  const languages = [
    {
      flag: "🇬🇧",
      name: "English",
      desc: "Global language support"
    },
    {
      flag: "🇮🇳",
      name: "தமிழ்",
      desc: "Easy for Tamil users"
    },
    {
      flag: "🇮🇳",
      name: "हिन्दी",
      desc: "Accessible across India"
    },
    {
      flag: "🇮🇳",
      name: "తెలుగు",
      desc: "Native Telugu experience"
    }
  ];

  return (
    <section className="py-24 bg-slate-100">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-sky-700">
          🌍 Available in Multiple Languages
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-14">
          Healthcare should be easy for everyone.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {languages.map((lang, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl p-8 text-center hover:scale-105 transition duration-300"
            >
              <div className="text-6xl">
                {lang.flag}
              </div>

              <h3 className="text-2xl font-bold mt-5">
                {lang.name}
              </h3>

              <p className="text-gray-500 mt-3">
                {lang.desc}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Languages;