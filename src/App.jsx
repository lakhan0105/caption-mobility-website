import React, { useEffect, useState } from "react";
import { Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// shadcn carousel imports
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between bg-white/70 backdrop-blur-lg border-b border-gray-200">
      <div className="flex items-center gap-2">
        <img src="src/assets/logo.png" alt="logo" width="45px" />
        <h1 className="text-xl font-semibold text-[#02CD5A] tracking-tight">
          Caption Mobility
        </h1>
      </div>

      <button className="p-2 hover:bg-[#02CD5A]/10 rounded-lg transition">
        <Menu className="text-gray-700 w-6 h-6" />
      </button>
    </nav>
  );
}

export default function App() {
  const [riderCount, setRiderCount] = useState(0);

  useEffect(() => {
    const end = 5000;
    const durationMs = 1400;
    const frameMs = 30;
    const steps = Math.ceil(durationMs / frameMs);
    const increment = Math.ceil(end / steps);

    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= end) {
        current = end;
        clearInterval(interval);
      }
      setRiderCount(current);
    }, frameMs);

    return () => clearInterval(interval);
  }, []);

  const img =
    "https://images.unsplash.com/photo-1520962922320-2038eebab146?auto=format&fit=crop&w=1200&q=80";

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f7f7f7] via-white to-[#f1fff7] text-[#040404]">
      <Navbar />

      {/* HERO SECTION */}
      <section className="pt-28 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">
        <div className="max-w-lg text-center md:text-left">
          <h1 className="text-5xl font-extrabold leading-tight text-gray-900">
            Earn More with a{" "}
            <span className="text-[#02CD5A]">Smart E-Bike</span>
          </h1>
          <p className="text-gray-600 mt-4 text-base leading-relaxed">
            Spend less on fuel and complete more orders per hour. Specially
            designed for delivery heroes working day & night.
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

        {/* HERO IMAGE CAROUSEL */}
        <div className="w-full md:w-[55%] rounded-3xl overflow-hidden shadow-2xl">
          <Carousel className="w-full">
            <CarouselContent>
              <CarouselItem>
                <img src={img} className="object-cover w-full h-[400px]" />
              </CarouselItem>

              <CarouselItem>
                <img src={img} className="object-cover w-full h-[400px]" />
              </CarouselItem>

              <CarouselItem>
                <img src={img} className="object-cover w-full h-[400px]" />
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* ⭐ NEW — 5000+ Riders Highlight (RIGHT BELOW HERO) */}
      <section className="mt-6 px-6 md:px-16">
        <div className="bg-[#02CD5A]/10 border border-[#02CD5A]/20 rounded-2xl py-4 px-6 text-center shadow-sm">
          <h3 className="text-3xl md:text-4xl font-bold text-[#02CD5A]">
            {riderCount >= 5000 ? "5000+" : `${riderCount}+`} Riders
          </h3>
          <p className="text-gray-700 text-sm mt-1">
            Trusted by delivery riders across Bengaluru.
          </p>
        </div>
      </section>

      {/* ⭐ CLEAN THIN MARQUEE STRIP */}
      <section className="mt-8 px-6 md:px-16">
        <div className="overflow-hidden whitespace-nowrap py-3">
          <div className="animate-marquee flex gap-12 text-gray-600 font-medium text-lg opacity-80">
            <span>Swiggy</span>
            <span>Zomato</span>
            <span>Blinkit</span>
            <span>Zepto</span>
            <span>Eatsure</span>
            <span>Flipkart</span>
            <span>Box8</span>
            <span>ShadowFox</span>
            <span>BigBasket</span>
          </div>
        </div>

        <style>
          {`
    .animate-marquee {
      display: inline-flex;
      animation: scroll 15s linear infinite;
    }
    @keyframes scroll {
      0% { transform: translateX(0); } 
      100% { transform: translateX(-100%); }
    }
  `}
        </style>
      </section>

      {/* PLANS */}
      <section className="mt-24 px-6 md:px-16">
        <h2 className="text-2xl font-bold text-center mb-10 text-[#040404]">
          Plans for Every Rider
        </h2>

        <div className="w-full grid md:grid-cols-3 gap-8">
          <div className="rounded-3xl p-8 shadow-md bg-[#02CD5A]/10 border border-[#02CD5A] w-full">
            <h3 className="text-xl font-semibold">Weekly Plan</h3>
            <p className="text-3xl font-bold mt-2 text-[#02CD5A]">₹1780/week</p>

            <ul className="mt-6 space-y-2 text-gray-700 text-sm">
              {[
                "Best for full-time riders",
                "Fast-charging battery",
                "Free servicing",
                "Swap station access",
              ].map((f, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#02CD5A] rounded-full" />
                  {f}
                </li>
              ))}
            </ul>

            <Button className="mt-6 w-full rounded-full bg-[#02CD5A] hover:bg-[#00b94f] text-white font-semibold">
              Choose Plan
            </Button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mt-24 px-6 md:px-16">
        <h2 className="text-2xl font-bold text-center mb-10 text-[#040404]">
          What Riders Say
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Rahul (Swiggy)",
              text: "Battery lasts my whole shift. Zero downtime. Easily doing 25–30 orders daily.",
              img: "https://randomuser.me/api/portraits/men/32.jpg",
            },
            {
              name: "Arjun (Zomato)",
              text: "The weekly plan saves me so much money. Smooth ride and no maintenance stress.",
              img: "https://randomuser.me/api/portraits/men/22.jpg",
            },
            {
              name: "Sandeep (Blinkit)",
              text: "Super reliable for heavy usage. Even after long shifts, no issues with range.",
              img: "https://randomuser.me/api/portraits/men/45.jpg",
            },
          ].map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition"
            >
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={t.img}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <h3 className="font-semibold">{t.name}</h3>
              </div>
              <p className="text-gray-700 text-sm">“{t.text}”</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE — CAROUSEL */}
      <section className="mt-20 px-6 md:px-16">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#040404]">
          Why Choose Us?
        </h2>

        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {[
              {
                img,
                title: "Smart Connectivity",
                text: "Track rides, lock your bike, and monitor battery from your phone.",
              },
              {
                img,
                title: "Long Battery Life",
                text: "Up to 120km on a single charge — pure freedom.",
              },
              {
                img,
                title: "Built for Riders",
                text: "Heavy-duty build designed for long daily shifts.",
              },
            ].map((item, i) => (
              <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
                <div className="bg-white rounded-3xl shadow-md overflow-hidden">
                  <img src={item.img} className="w-full h-48 object-cover" />
                  <div className="p-5">
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-gray-600 text-sm mt-2">{item.text}</p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>

      {/* FOOTER */}
      <footer className="mt-24 bg-[#02CD5A]/10 border-t border-[#02CD5A]/20 pt-12 pb-8 px-6 md:px-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* BRAND */}
          <div>
            <h2 className="text-xl font-bold text-[#02CD5A]">
              Caption Mobility
            </h2>
            <p className="text-gray-600 text-sm mt-3 leading-relaxed">
              Affordable electric bikes for delivery riders. Save more every
              week — ride smarter.
            </p>

            <div className="mt-4">
              <p className="text-gray-700 font-medium">
                📍 Bengaluru, Mahadevapura
              </p>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="font-semibold text-gray-900">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-gray-600 text-sm">
              <li className="hover:text-[#02CD5A] cursor-pointer">Plans</li>
              <li className="hover:text-[#02CD5A] cursor-pointer">
                Rider Benefits
              </li>
              <li className="hover:text-[#02CD5A] cursor-pointer">
                Testimonials
              </li>
              <li className="hover:text-[#02CD5A] cursor-pointer">
                Why Choose Us
              </li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h4 className="font-semibold text-gray-900">Support</h4>
            <ul className="mt-3 space-y-2 text-gray-600 text-sm">
              <li className="hover:text-[#02CD5A] cursor-pointer">
                Contact Us
              </li>
              <li className="hover:text-[#02CD5A] cursor-pointer">FAQs</li>
              <li className="hover:text-[#02CD5A] cursor-pointer">Warranty</li>
              <li className="hover:text-[#02CD5A] cursor-pointer">Servicing</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="font-semibold text-gray-900">Get in Touch</h4>

            <ul className="mt-3 space-y-2 text-gray-600 text-sm">
              <li>📞 +91 98765 43210</li>
              <li>✉️ support@captionmobility.com</li>
              <li>🕒 Mon–Sun, 7 AM – 11 PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-300 text-center">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Caption Mobility. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
