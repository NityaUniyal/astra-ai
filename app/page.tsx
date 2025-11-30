"use client";

export default function Home() {
  return (
    <div className="bg-black text-white font-sans">

      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-black via-gray-900 to-black">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Meet <span className="text-blue-400">AstraAI</span> – Your Smartest Digital Companion
        </h1>
        <p className="text-gray-300 max-w-2xl mb-8 text-lg">
          Boost your productivity with AI-powered answers, automation tools, and instant insights. 
          Designed for creators, developers, and professionals.
        </p>
        <button className="px-8 py-3 bg-blue-500 text-black font-semibold rounded-full text-lg hover:bg-blue-600 transition">
          Start Free Trial
        </button>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 bg-black px-6">
        <h2 className="text-4xl font-bold text-center mb-16">Why Choose AstraAI?</h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-700 hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4 text-blue-400">Smart Responses</h3>
            <p className="text-gray-400">
              Get instant answers to your queries with super-fast and accurate AI responses.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-700 hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4 text-blue-400">Task Automation</h3>
            <p className="text-gray-400">
              Automate daily tasks like writing, coding, planning, and calculations effortlessly.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-700 hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4 text-blue-400">Multilingual Support</h3>
            <p className="text-gray-400">
              AstraAI understands multiple languages and gives smooth, localized responses.
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-gray-900 px-6">
        <h2 className="text-4xl font-bold text-center mb-16">What Users Say</h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10">
          <div className="p-8 bg-black border border-gray-700 rounded-2xl">
            <p className="text-gray-300 mb-6">
              “AstraAI helps me write faster and plan smarter. It’s my daily partner now!”
            </p>
            <h4 className="text-blue-400 font-semibold">— Priya Sharma</h4>
          </div>

          <div className="p-8 bg-black border border-gray-700 rounded-2xl">
            <p className="text-gray-300 mb-6">
              “Amazing AI tool! The responses are so accurate and helpful.”
            </p>
            <h4 className="text-blue-400 font-semibold">— Rahul Verma</h4>
          </div>

          <div className="p-8 bg-black border border-gray-700 rounded-2xl">
            <p className="text-gray-300 mb-6">
              “Perfect assistant for creators and students. Highly recommended.”
            </p>
            <h4 className="text-blue-400 font-semibold">— Ananya Singh</h4>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 bg-black px-6">
        <h2 className="text-4xl font-bold text-center mb-16">Choose Your Plan</h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          <div className="p-10 bg-gray-900 border border-gray-700 rounded-2xl text-center hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">Basic</h3>
            <p className="text-4xl font-bold mb-4">₹0</p>
            <p className="text-gray-400 mb-6">Limited responses per day</p>
            <button className="px-6 py-3 bg-blue-500 rounded-full font-semibold hover:bg-blue-600 transition">
              Get Started
            </button>
          </div>

          <div className="p-10 bg-blue-500 text-black rounded-2xl text-center hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">Pro</h3>
            <p className="text-4xl font-bold mb-4">₹499/mo</p>
            <p className="mb-6">Unlimited AI Responses</p>
            <button className="px-6 py-3 bg-black text-white rounded-full font-semibold hover:bg-gray-900 transition">
              Start Pro
            </button>
          </div>

          <div className="p-10 bg-gray-900 border border-gray-700 rounded-2xl text-center hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">Enterprise</h3>
            <p className="text-4xl font-bold mb-4">Custom</p>
            <p className="text-gray-400 mb-6">Team Access + Support</p>
            <button className="px-6 py-3 bg-blue-500 rounded-full font-semibold hover:bg-blue-600 transition">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-400 bg-gray-950">
        <p>© 2025 AstraAI. All rights reserved.</p>
      </footer>

    </div>
  );
}
