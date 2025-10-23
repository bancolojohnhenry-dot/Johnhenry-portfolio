import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Linkedin, Mail } from "lucide-react";

const Section = ({ children }) => (
  <motion.section
    className="max-w-4xl mx-auto my-16 p-6"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
  >
    {children}
  </motion.section>
);

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className={`min-h-screen font-sans ${darkMode ? "dark bg-gray-900 text-gray-100" : "bg-white text-gray-900"}`}>
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 shadow-md sticky top-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur z-50">
        <h1 className="text-lg font-semibold">John Henry Bancolo</h1>
        <div className="flex gap-4 items-center">
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full bg-gray-200 dark:bg-gray-700">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <Section>
        <div className="text-center mt-12">
          <h2 className="text-3xl font-bold">Driving Excellence Across Industries—From Real Estate to E-Commerce</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Sales visionary, operational strategist, and trusted partner in growth. I build high-performing teams and systems that deliver results.
          </p>
          <a
            href="#"
            className="mt-6 inline-block bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all"
          >
            Download My CV
          </a>
        </div>
      </Section>

      {/* About */}
      <Section>
        <h3 className="text-2xl font-semibold mb-4">About Me</h3>
        <p>
          A results-driven leader with over a decade of experience spanning real estate, automotive retail, and global e-commerce. 
          I specialize in strategic sales, operational management, and professional team development. 
          My journey reflects adaptability, discipline, and a relentless pursuit of excellence.
        </p>
      </Section>

      {/* Career Timeline */}
      <Section>
        <h3 className="text-2xl font-semibold mb-4">Career Timeline</h3>
        <ul className="space-y-3">
          <li>Assistant General Manager – Real Estate | Oversaw tenant relations, financials, and operations</li>
          <li>Branch Manager – Auto Solutions, Inc. | Led branch performance and customer service</li>
          <li>Store Manager – Motortrade | Managed store operations and sales targets</li>
          <li>Area Manager – Premiumbikes Corp. | Supervised multiple branches and regional growth</li>
          <li>Branch Manager – Yamaha Motorcycle | Achieved record-breaking national sales</li>
          <li>Senior Account Officer – One Puhunan | Handled client portfolios and financial services</li>
          <li>General VA – LANG Consulting Group Inc. | Supported SAP and Amazon FBA clients</li>
          <li>VA – My Online Trading Shop LLC | Managed product listings and customer support</li>
          <li>Wholesale Relationship Director – S&R eCommerce LLC | Built vendor relationships and procurement systems</li>
          <li>Sales/VA Purchasing – SKC Brands LLC | Led purchasing and supplier coordination</li>
          <li>Senior Buyer – Tribeleaf LLC | Directed sourcing and inventory strategy</li>
        </ul>
      </Section>

      {/* Skills */}
      <Section>
        <h3 className="text-2xl font-semibold mb-4">Skills & Strengths</h3>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <li>Strategic Sales Leadership</li>
          <li>Operational Excellence</li>
          <li>Vendor Sourcing & Procurement</li>
          <li>Team Culture & Training</li>
          <li>Global Service Standards</li>
          <li>Freelance Discipline & Adaptability</li>
        </ul>
      </Section>

      {/* Projects */}
      <Section>
        <h3 className="text-2xl font-semibold mb-4">My Work Portfolio</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "E-Commerce Growth Strategy", desc: "Streamlined vendor operations and procurement systems." },
            { title: "Motorcycle Retail Expansion", desc: "Boosted multi-branch sales performance across regions." },
            { title: "Real Estate Operations Optimization", desc: "Enhanced tenant relations and financial management." }
          ].map((proj) => (
            <motion.div
              key={proj.title}
              className="p-5 border rounded-xl shadow hover:shadow-lg transition"
              whileHover={{ scale: 1.03 }}
            >
              <h4 className="font-semibold mb-2">{proj.title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{proj.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Philosophy */}
      <Section>
        <blockquote className="italic text-lg text-center max-w-2xl mx-auto">
          “Leadership is not just about results—it’s about building trust, culture, and legacy.”
        </blockquote>
      </Section>

      {/* Contact */}
      <Section>
        <h3 className="text-2xl font-semibold mb-4 text-center">Contact</h3>
        <p className="text-center">📞 bancolojohnhenry@gmail.com</p>
        <p className="text-center">🌍 Kabankalan, Negros Island Region, Philippines</p>
      </Section>

      {/* Footer */}
      <footer className="text-center py-6 text-sm border-t dark:border-gray-700">
        © 2025 John Henry Bancolo. All rights reserved.
      </footer>

      {/* Floating Contact Icons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3">
        <a
          href="https://linkedin.com/in/johnhenrybancolo"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700"
        >
          <Linkedin size={22} />
        </a>
        <a
          href="mailto:bancolojohnhenry@gmail.com"
          className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600"
        >
          <Mail size={22} />
        </a>
      </div>
    </div>
  );
}
