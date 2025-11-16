import { motion } from "framer-motion";
import './VyomGarudLanding.css';

export default function VyomGarudLanding() {
  return (
    <div className="bg-[#0d0d0d] text-white font-poppins">
      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-black to-[#1a1a1a]">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-7xl font-bold tracking-wide"
        >
          Vyom<span className="text-[#ff7b00]">Garud</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-4 text-lg md:text-2xl text-gray-300 max-w-2xl"
        >
          Precision UAV Systems Built for Mission-Critical Operations
        </motion.p>
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 px-8 py-3 bg-[#ff7b00] text-black font-semibold rounded-xl hover:bg-orange-600 transition-all shadow-lg"
        >
          Explore Our Systems
        </motion.button>
      </section>

      {/* About Section */}
      <section className="px-6 py-20 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">About Us</h2>
        <p className="text-gray-300 text-lg leading-relaxed">
          VyomGarud designs and manufactures advanced UAV platforms engineered for
          defense, surveillance, and industrial missions. Our systems deliver
          reliability, autonomy, and tactical precision for the harshest
          environments.
        </p>
      </section>

      {/* Capabilities / Products */}
      <section className="px-6 py-20 bg-[#111]">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-10">
          Our Capabilities
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {["AI-Powered Autonomy", "Long-Range Surveillance", "Rugged Tactical Design"].map(
            (item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.04 }}
                className="bg-[#1a1a1a] p-8 rounded-2xl shadow-xl border border-[#2a2a2a]"
              >
                <h3 className="text-xl font-semibold mb-3 text-[#ff7b00]">{item}</h3>
                <p className="text-gray-400 text-sm">
                  High-performance UAV technologies engineered for mission
                  superiority.
                </p>
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* Highlights */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-10">
          Why VyomGarud
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Military-grade reliability tested in extreme conditions",
            "Advanced autonomy stack with AI-driven navigation",
            "Modular systems for surveillance, mapping, and ISR missions",
          ].map((point, idx) => (
            <div
              key={idx}
              className="bg-[#1a1a1a] p-6 rounded-xl border border-[#2a2a2a]"
            >
              <p className="text-gray-300 text-lg">• {point}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact / Footer */}
      <footer className="px-6 py-16 bg-black text-center">
        <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
        <form className="max-w-xl mx-auto grid gap-4">
          <input
            className="p-3 rounded bg-[#1a1a1a] border border-[#333] focus:outline-none"
            placeholder="Your Name" required
          />
          <input
            className="p-3 rounded bg-[#1a1a1a] border border-[#333] focus:outline-none"
            placeholder="Email Address" required
          />
          <textarea
            className="p-3 rounded bg-[#1a1a1a] border border-[#333] h-28 focus:outline-none"
            placeholder="Message" required
          ></textarea>
          <button className="mt-4 px-6 py-3 bg-[#ff7b00] text-black font-semibold rounded-xl hover:bg-orange-600 transition-all">
            Submit
          </button>
        </form>

        <p className="text-gray-500 mt-10 text-sm">© 2025 VyomGarud. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
