function About() {
  return (
    <div className="max-w-3xl mx-auto py-10">
      <h2 className="text-4xl font-bold text-[#1b4332] mb-6">About FreshBites</h2>
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <p className="text-gray-600 leading-relaxed mb-4">
          Welcome to FreshBites! We are a cozy cafe dedicated to serving
          delicious, wholesome food made from the freshest seasonal ingredients.
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          Our menu features a variety of vibrant salads, hearty warm bowls,
          tasty sides, refreshing drinks, and indulgent desserts  all crafted
          with love and attention to detail.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Whether you are looking for a quick lunch, a healthy dinner, or a
          sweet treat, we have got something for everyone. Come visit us and
          experience the FreshBites difference!
        </p>
        <div className="mt-6 flex gap-4">
          <span className="inline-block bg-[#f8f4f0] text-[#2d6a4f] px-4 py-2 rounded-full text-sm font-medium">
            🥗 Fresh Ingredients
          </span>
          <span className="inline-block bg-[#f8f4f0] text-[#2d6a4f] px-4 py-2 rounded-full text-sm font-medium">
            🌱 Seasonal Menu
          </span>
          <span className="inline-block bg-[#f8f4f0] text-[#2d6a4f] px-4 py-2 rounded-full text-sm font-medium">
            ☕ Cozy Atmosphere
          </span>
        </div>
      </div>
    </div>
  );
}

export default About;