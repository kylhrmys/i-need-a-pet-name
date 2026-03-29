import { useState } from "react";
import heroImg from "./assets/hero.png";
import "./App.css";

const genders = ["Male", "Female", "Both"];
const filters = [
  "Famous",
  "Pet's size",
  "Joyful",
  "Funny",
  "Food and drinks",
  "International",
  "Others",
];
const alphabet = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "Ñ",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

function App() {
  const [gender, setGender] = useState("Both");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedLetter, setSelectedLetter] = useState("A");

  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#2d2d2d]">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 lg:px-8">
        <section className="mb-8 rounded-xl bg-white p-4 text-center shadow-sm sm:p-6">
          <h1 className="text-lg font-semibold text-zinc-800 sm:text-xl">
            Choose your pet’s gender
          </h1>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {genders.map((item) => (
              <button
                key={item}
                onClick={() => setGender(item)}
                className={`rounded-md px-5 py-2 text-sm font-semibold transition ${gender === item ? "bg-red-600 text-white shadow-md" : "border border-red-400 text-red-600 hover:bg-red-50"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="mb-6 flex flex-wrap items-center gap-2 text-sm text-zinc-600">
          <span className="font-semibold">Filters:</span>
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setActiveFilter(item)}
              className={`rounded-full border px-3 py-1 transition ${activeFilter === item ? "border-red-600 bg-red-50 text-red-700" : "border-zinc-300 hover:bg-zinc-100"}`}
            >
              {item}
            </button>
          ))}
        </section>

        <section className="mb-8 bg-white p-4 shadow-sm sm:p-6">
          <h2 className="mb-4 text-2xl font-semibold text-zinc-800">
            All pets names
          </h2>
          <div className="flex flex-wrap items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-2">
            {alphabet.map((letter) => (
              <button
                key={letter}
                onClick={() => setSelectedLetter(letter)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${selectedLetter === letter ? "bg-red-600 text-white" : "text-zinc-600 hover:bg-zinc-100"}`}
              >
                {letter}
              </button>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-xl bg-white p-6 shadow-sm sm:p-8">
          <div className="pointer-events-none absolute inset-0 opacity-10">
            <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-7xl font-black uppercase tracking-wide text-red-600 opacity-70 sm:text-[8rem]">
              I NEED A NAME
            </h1>
          </div>
          <div className="relative mx-auto max-w-lg text-center">
            <img
              src={heroImg}
              alt="Pet hero"
              className="mx-auto h-[300px] w-auto rounded-xl object-cover shadow-lg"
            />
            <div className="mt-5 space-y-2 text-center">
              <p className="text-sm text-zinc-500">
                Selected gender: <strong>{gender}</strong>
              </p>
              <p className="text-sm text-zinc-500">
                Active filter: <strong>{activeFilter}</strong>
              </p>
              <p className="text-sm text-zinc-500">
                Selected letter: <strong>{selectedLetter}</strong>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
