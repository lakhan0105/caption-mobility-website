import React from "react";
import { Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between bg-white/70 backdrop-blur-lg border-b border-gray-200">
      {/* LOGO */}
      <div className="flex items-center gap-2">
        <img src="src/assets/logo.png" alt="logo" width="45px" />
        <h1 className="text-xl font-semibold text-[#02CD5A] tracking-tight">
          E-Ride
        </h1>
      </div>

      {/* HAMBURGER */}
      <button className="p-2 hover:bg-[#02CD5A]/10 rounded-lg transition">
        <Menu className="text-gray-700 w-6 h-6" />
      </button>
    </nav>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f7f7f7] via-white to-[#f1fff7] text-[#040404]">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="pt-28 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">
        {/* Left Content */}
        <div className="max-w-lg text-center md:text-left">
          <h1 className="text-5xl font-extrabold leading-tight text-gray-900">
            Revolutionize <br />
            Your <span className="text-[#02CD5A]">Commute</span>
          </h1>
          <p className="text-gray-600 mt-4 text-base leading-relaxed">
            Step into the future of clean and effortless travel with our
            intelligent e-bikes — designed for city life, powered by innovation.
          </p>

          <div className="flex items-center justify-center md:justify-start gap-4 mt-8">
            <Button className="bg-[#02CD5A] hover:bg-[#00b94f] text-white rounded-full px-8 py-4 font-semibold shadow-lg">
              Get Started <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              className="rounded-full border-[#02CD5A] text-[#02CD5A] hover:bg-[#02CD5A] hover:text-white px-8 py-4 font-semibold"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="w-full md:w-[55%]">
          <img
            src="https://images.unsplash.com/photo-1600345478005-375b1cbbac5c?auto=format&fit=crop&w=1200&q=80"
            alt="E-bike"
            className="rounded-3xl shadow-2xl object-cover w-full h-[400px]"
          />
        </div>
      </section>

      {/* FEATURE STRIP */}
      <section className="mt-20 px-6 md:px-16">
        <div className="bg-[#02CD5A]/10 rounded-3xl py-6 px-5 text-center md:text-left md:flex md:items-center md:justify-between shadow-sm">
          <div>
            <h3 className="font-semibold text-lg text-[#02CD5A]">
              10,000+ Happy Riders
            </h3>
            <p className="text-gray-700 text-sm mt-1">
              Trusted by eco-warriors and city commuters alike.
            </p>
          </div>
          <Button className="mt-4 md:mt-0 bg-[#02CD5A] text-white rounded-full px-6 py-3 font-semibold hover:bg-[#00b94f] transition">
            Join the Movement
          </Button>
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section className="mt-20 px-6 md:px-16">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#040404]">
          Why Choose E-Ride
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              img: "https://images.unsplash.com/photo-1604147706283-d8d3b0c9f8b1?auto=format&fit=crop&w=600&q=80",
              title: "Smart Connectivity",
              text: "Track rides, lock your bike, and monitor battery — all from your phone.",
            },
            {
              img: "https://images.unsplash.com/photo-1615397349754-c923a7e7883e?auto=format&fit=crop&w=600&q=80",
              title: "Long Battery Life",
              text: "Go up to 120km on a single charge — freedom with no limits.",
            },
            {
              img: "https://images.unsplash.com/photo-1604147706283-3b6c8f5e935d?auto=format&fit=crop&w=600&q=80",
              title: "Eco Friendly Design",
              text: "Reduce emissions and help build a greener, cleaner planet.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-gray-600 text-sm mt-2">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="mt-24 mb-20 px-6 md:px-16 text-center">
        <div className="bg-gradient-to-br from-[#02CD5A] to-[#00b94f] rounded-3xl py-12 px-8 text-white shadow-xl">
          <h2 className="text-3xl font-bold mb-3">Ready to Ride Smarter?</h2>
          <p className="text-white/90 text-sm mb-6 max-w-md mx-auto">
            Your journey to clean, effortless travel starts now.
          </p>
          <Button className="bg-white text-[#02CD5A] hover:bg-gray-100 rounded-full px-8 py-4 font-semibold shadow-md">
            Start Today
          </Button>
        </div>
      </section>
    </div>
  );
}

export default App;
