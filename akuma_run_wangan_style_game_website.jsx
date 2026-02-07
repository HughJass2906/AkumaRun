import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Flame, Gauge, Map, Trophy, Car } from "lucide-react";

export default function AkumaRunApp() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/cars" element={<Cars />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b border-zinc-800">
      <h1 className="text-2xl font-bold tracking-wide">AKUMA RUN</h1>
      <div className="flex gap-6 text-zinc-300">
        <Link to="/" className="hover:text-white">Home</Link>
        <Link to="/cars" className="hover:text-white">Cars</Link>
        <Link to="/leaderboard" className="hover:text-white">Leaderboard</Link>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center py-32 px-6">
      <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-6xl font-extrabold">
        AKUMA RUN
      </motion.h2>
      <p className="mt-6 max-w-2xl text-lg text-zinc-300">
        Wangan-style midnight racing where speed decides everything.
      </p>
      <div className="mt-10 flex gap-4">
        <Button size="lg" className="rounded-2xl">Play Demo</Button>
        <Button size="lg" variant="outline" className="rounded-2xl">Watch Trailer</Button>
      </div>
    </section>
  );
}

function Cars() {
  const cars = [
    { name: "Akuma RX-7", power: "550HP", drive: "RWD" },
    { name: "Night Devil GT-R", power: "720HP", drive: "AWD" },
    { name: "Midnight Oni Supra", power: "680HP", drive: "RWD" },
  ];

  return (
    <section className="px-10 py-24">
      <h2 className="text-4xl font-bold mb-10">Cars</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {cars.map((car) => (
          <Card key={car.name} className="bg-zinc-900 border-zinc-800 rounded-2xl">
            <CardContent className="p-6">
              <Car className="text-red-500 mb-4" />
              <h3 className="text-2xl font-semibold">{car.name}</h3>
              <p className="text-zinc-400 mt-2">Power: {car.power}</p>
              <p className="text-zinc-400">Drivetrain: {car.drive}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Leaderboard() {
  const leaders = [
    { rank: 1, name: "Kuro", time: "6:42.11" },
    { rank: 2, name: "Raijin", time: "6:45.88" },
    { rank: 3, name: "Vanta", time: "6:49.02" },
  ];

  return (
    <section className="px-10 py-24">
      <h2 className="text-4xl font-bold mb-10">Midnight Leaderboard</h2>
      <div className="max-w-xl">
        {leaders.map((r) => (
          <div key={r.rank} className="flex justify-between border-b border-zinc-800 py-4">
            <span className="text-zinc-400">#{r.rank}</span>
            <span className="font-semibold">{r.name}</span>
            <span className="text-red-500">{r.time}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-6 text-center text-sm text-zinc-500">
      © 2026 Akuma Run. All rights reserved.
    </footer>
  );
}
