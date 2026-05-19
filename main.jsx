import React, { useRef, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import "./style.css";

const destinations = [
  { name: "Maldives", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80" },
  { name: "Dubai", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80" },
  { name: "Paris", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80" },
  { name: "Jamaica", image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80" },
  { name: "Bali", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80" },
  { name: "Greece", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=80" },
  { name: "Mexico", image: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=900&q=80" },
  { name: "US Virgin Islands", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80" },
];

function Button({ children, className = "", ...props }) {
  return <button className={`rounded-full px-6 py-3 font-medium transition ${className}`} {...props}>{children}</button>;
}

function LogoWatermark() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.07]">
      <div className="relative flex h-[34rem] w-[34rem] items-center justify-center rounded-full border border-[#D8A84E]">
        <div className="absolute h-[27rem] w-[27rem] rounded-full border border-[#D8A84E]/70" />
        <div className="absolute h-[20rem] w-[20rem] rounded-full border border-[#D8A84E]/50" />
        <div className="text-center font-serif text-[#D8A84E]">
          <div className="text-7xl tracking-[0.25em]">NOIR</div>
          <div className="mt-5 text-5xl tracking-[0.35em]">ATLAS</div>
          <div className="mx-auto mt-8 h-px w-72 bg-[#D8A84E]" />
          <div className="mt-8 text-xl uppercase tracking-[0.45em]">Travel</div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.volume = 0.15;
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <>
      {showLoader && (
        <motion.div initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: 2, duration: 0.8 }} className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2 }} className="text-center">
            <div className="font-serif text-6xl tracking-[0.35em] text-[#D8A84E] md:text-8xl">NOIR</div>
            <div className="mt-4 font-serif text-4xl tracking-[0.45em] text-white md:text-5xl">ATLAS</div>
            <div className="mx-auto mt-8 h-px w-56 bg-[#D8A84E]" />
            <p className="mt-8 text-sm uppercase tracking-[0.45em] text-white/70">Curated Journeys • Timeless Experiences</p>
          </motion.div>
        </motion.div>
      )}

      <div className="min-h-screen overflow-hidden bg-[#050505] text-white">
        <audio ref={audioRef} loop src="https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=luxury-lounge-ambient-110998.mp3" />

        <button onClick={toggleMusic} className="fixed bottom-6 right-6 z-[100] flex items-center gap-3 rounded-full border border-[#D8A84E]/40 bg-black/70 px-5 py-3 text-sm uppercase tracking-[0.2em] text-[#D8A84E] shadow-2xl backdrop-blur-xl transition hover:scale-105 hover:bg-[#D8A84E] hover:text-black">
          <span className="text-lg">🎵</span>{isPlaying ? "Music On" : "Play Vibes"}
        </button>

        <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div className="font-serif text-xl tracking-[0.35em] text-[#D8A84E]">NOIR ATLAS</div>
            <nav className="hidden gap-8 text-sm uppercase tracking-[0.25em] text-white/75 md:flex">
              <a href="#about" className="hover:text-[#D8A84E]">About</a>
              <a href="#services" className="hover:text-[#D8A84E]">Services</a>
              <a href="#destinations" className="hover:text-[#D8A84E]">Destinations</a>
              <a href="#contact" className="hover:text-[#D8A84E]">Contact</a>
            </nav>
            <Button className="bg-[#D8A84E] text-black hover:bg-[#f1c66a]">Plan a Trip</Button>
          </div>
        </header>

        <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
          <LogoWatermark />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,122,89,0.25),transparent_28%),radial-gradient(circle_at_85%_15%,rgba(79,209,197,0.18),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(216,168,78,0.2),transparent_34%),linear-gradient(to_bottom,rgba(0,0,0,0.2),#050505)]" />
          <div className="absolute inset-0 opacity-35" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=80')", backgroundSize: "cover", backgroundPosition: "center" }} />
          <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute right-16 top-36 hidden rounded-full border border-[#D8A84E]/40 bg-black/40 px-5 py-3 text-sm text-[#D8A84E] backdrop-blur-md md:block">✈ Dream trip loading...</motion.div>
          <motion.div animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute bottom-28 left-12 hidden rounded-3xl border border-white/10 bg-white/10 px-5 py-4 text-white/80 backdrop-blur-md md:block">Champagne views. Zero stress.</motion.div>

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8A84E]/40 bg-black/40 px-4 py-2 text-sm uppercase tracking-[0.25em] text-[#D8A84E] backdrop-blur-md"><span>✨</span> Luxury Travel, But Make It Fun</div>
              <h1 className="max-w-3xl font-serif text-5xl leading-tight md:text-7xl">Your passport to <span className="text-[#D8A84E]">luxury</span>, laughter, and unforgettable escapes.</h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-white/78">Noir Atlas Travel creates polished vacations with personality — romantic getaways, birthday trips, girls trips, family escapes, and bucket-list adventures planned beautifully from start to finish.</p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Button className="bg-[#D8A84E] px-8 py-4 text-black hover:bg-[#f1c66a]">Plan My Escape</Button>
                <Button className="border border-white/30 bg-white/10 px-8 py-4 text-white hover:bg-white hover:text-black">See Trip Vibes</Button>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} className="hidden md:block">
              <div className="relative rounded-[2.5rem] border border-[#D8A84E]/40 bg-black/55 p-6 shadow-2xl shadow-[#D8A84E]/10 backdrop-blur-md">
                <div className="absolute -right-6 -top-6 rounded-full bg-[#FF7A59] px-5 py-3 font-semibold text-black shadow-xl">Fun Approved</div>
                <div className="rounded-[2rem] bg-white/5 p-6">
                  <div className="mb-8 flex items-center gap-3 text-[#D8A84E]"><span className="text-2xl">🧭</span><span className="uppercase tracking-[0.3em]">Choose Your Vibe</span></div>
                  <div className="grid gap-4">
                    {["Luxury beach escape", "Birthday celebration", "Romantic getaway", "Group adventure"].map((item) => (
                      <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/50 px-5 py-4 text-white/85">
                        <span>{item}</span><span className="text-[#4FD1C5]">Bookable</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="relative mx-auto max-w-7xl px-6 py-24">
          <LogoWatermark />
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#D8A84E]">About Noir Atlas</p>
              <h2 className="font-serif text-4xl leading-tight md:text-5xl">Luxury travel with joy, style, and main-character energy.</h2>
            </div>
            <p className="text-lg leading-9 text-white/70">Noir Atlas Travel is for people who want the trip to feel elevated without feeling stiff. We mix luxury planning with a fun, personal touch — beautiful hotels, smooth details, photo-worthy moments, and memories your group will talk about long after you get home.</p>
          </div>
        </section>

        <section id="services" className="bg-white/[0.03] px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#D8A84E]">Services</p>
              <h2 className="font-serif text-4xl md:text-5xl">Pick Your Travel Mood</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                ["👑", "Luxury Escapes", "Premium resorts, private experiences, romantic getaways, and elevated vacations."],
                ["📸", "Content-Worthy Trips", "Beautiful stays, photo moments, chic dinners, excursions, and experiences made for memories."],
                ["🌴", "Group Celebrations", "Birthday trips, family vacations, retreats, girls trips, and special celebrations."],
              ].map(([icon, title, text]) => (
                <div key={title} className="rounded-3xl border border-[#D8A84E]/20 bg-black/60 p-8 text-white shadow-xl">
                  <div className="mb-6 text-4xl">{icon}</div>
                  <h3 className="mb-4 font-serif text-2xl text-[#D8A84E]">{title}</h3>
                  <p className="leading-7 text-white/70">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="destinations" className="relative mx-auto max-w-7xl px-6 py-24">
          <LogoWatermark />
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#D8A84E]">Destinations</p>
              <h2 className="font-serif text-4xl md:text-5xl">Where Luxury Meets Good Vibes</h2>
            </div>
            <p className="max-w-lg text-white/65">From island luxury to cultural city escapes, each journey is curated with intention.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {destinations.map((place) => (
              <div key={place.name} className="group relative h-80 overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/30">
                <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${place.image})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                <div className="absolute right-4 top-4 rounded-full bg-black/45 px-4 py-2 text-xs uppercase tracking-[0.25em] text-[#D8A84E] backdrop-blur-md">Noir Pick</div>
                <div className="absolute bottom-6 left-6">
                  <div className="mb-2 text-2xl text-[#D8A84E]">📍</div>
                  <h3 className="font-serif text-3xl">{place.name}</h3>
                  <p className="mt-2 text-sm text-white/70">Luxury stays • curated experiences</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden px-6 py-24">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=80')", backgroundSize: "cover", backgroundPosition: "center" }} />
          <div className="relative mx-auto max-w-5xl rounded-[2rem] border border-[#D8A84E]/30 bg-[#D8A84E] p-10 text-center text-black md:p-16">
            <h2 className="font-serif text-4xl md:text-5xl">Ready for a trip that feels expensive and exciting?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-black/70">Submit your travel inquiry and let Noir Atlas create a vacation that feels smooth, stylish, personal, and fun from the first idea to the final toast.</p>
            <Button className="mt-8 bg-black px-9 py-4 text-white hover:bg-black/80">Start My Travel Glow-Up</Button>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#D8A84E]">Signature Experiences</p>
            <h2 className="font-serif text-4xl md:text-5xl">Curated Noir Escapes</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: "Noir Romance", location: "Maldives", vibe: "Private villas • sunset dinners • luxury spa days" },
              { title: "Noir Celebration", location: "Jamaica", vibe: "Birthday dinners • beach clubs • yacht vibes" },
              { title: "Noir Luxe Escape", location: "Dubai", vibe: "Rooftop dining • desert adventures • VIP luxury" },
            ].map((trip) => (
              <motion.div whileHover={{ y: -10 }} key={trip.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-md">
                <div className="mb-4 inline-flex rounded-full bg-[#D8A84E]/15 px-4 py-2 text-xs uppercase tracking-[0.25em] text-[#D8A84E]">Signature Trip</div>
                <h3 className="font-serif text-3xl text-white">{trip.title}</h3>
                <p className="mt-3 text-lg text-[#D8A84E]">{trip.location}</p>
                <p className="mt-5 leading-8 text-white/70">{trip.vibe}</p>
                <Button className="mt-8 bg-[#D8A84E] text-black hover:bg-[#f1c66a]">Explore Experience</Button>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#D8A84E]">Travel Gallery</p>
            <h2 className="font-serif text-4xl md:text-5xl">Luxury Looks Better Here</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {[
              "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
            ].map((img, index) => (
              <motion.div whileHover={{ scale: 1.03 }} key={index} className="group relative h-72 overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${img})` }} />
                <div className="absolute inset-0 bg-black/20" />
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 pb-24">
          <div className="rounded-[2rem] border border-[#D8A84E]/20 bg-white/5 p-10 backdrop-blur-xl md:p-16">
            <div className="text-center">
              <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#D8A84E]">Book Your Escape</p>
              <h2 className="font-serif text-4xl md:text-5xl">Tell Us Your Travel Vibe</h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <input placeholder="Full Name" className="rounded-2xl border border-white/10 bg-black/40 p-5 text-white outline-none" />
              <input placeholder="Email Address" className="rounded-2xl border border-white/10 bg-black/40 p-5 text-white outline-none" />
              <input placeholder="Dream Destination" className="rounded-2xl border border-white/10 bg-black/40 p-5 text-white outline-none" />
              <input placeholder="Budget Range" className="rounded-2xl border border-white/10 bg-black/40 p-5 text-white outline-none" />
              <input placeholder="Travel Dates" className="rounded-2xl border border-white/10 bg-black/40 p-5 text-white outline-none" />
              <input placeholder="Vacation Vibe" className="rounded-2xl border border-white/10 bg-black/40 p-5 text-white outline-none" />
            </div>
            <Button className="mt-10 w-full rounded-2xl bg-[#D8A84E] py-5 text-lg text-black hover:bg-[#f1c66a]">Submit Luxury Inquiry</Button>
          </div>
        </section>

        <footer id="contact" className="border-t border-white/10 px-6 py-12">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="font-serif text-2xl tracking-[0.35em] text-[#D8A84E]">NOIR ATLAS</div>
              <p className="mt-3 text-white/55">Curated Journeys. Timeless Experiences.</p>
            </div>
            <div className="flex items-center gap-3 text-white/70"><span className="text-[#D8A84E]">☎</span> info@noiratlastravel.com</div>
          </div>
        </footer>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
