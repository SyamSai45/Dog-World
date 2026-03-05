import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Gallery  from "./Components/Gallery";
import DogList from "./Components/DogList";
import Footer from "./Components/Footer";

const dogs = [
  {
    name: "Labrador Retriever",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d",
    description: "Friendly and great family dogs."
  },
  {
    name: "German Shepherd",
    image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95",
    description: "Loyal, protective and intelligent."
  },
  {
    name: "Golden Retriever",
    image: "https://petdogowner.com/wp-content/uploads/2021/04/AdobeStock_133322407-scaled.jpeg",
    description: "Gentle and loving companion."
  },
  {
    name: "Golden Retriever",
    image: "https://petdogowner.com/wp-content/uploads/2021/04/AdobeStock_133322407-scaled.jpeg",
    description: "Gentle and loving companion."
  },
  {
    name: "Golden Retriever",
    image: "https://petdogowner.com/wp-content/uploads/2021/04/AdobeStock_133322407-scaled.jpeg",
    description: "Gentle and loving companion."
  }
];

function App() {
  const [selectedDog, setSelectedDog] = useState(null);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      <Navbar />
      <Hero />
      <Gallery />
      <DogList dogs={dogs} onSelect={setSelectedDog} />

      {selectedDog && (
        <div className="text-center py-10 bg-gray-100">
          <h2 className="text-2xl font-bold mb-4">{selectedDog.name}</h2>

          <img
            src={selectedDog.image}
            alt={selectedDog.name}
            className="mx-auto w-80 rounded-lg mb-4"
          />

          <p className="text-gray-600 mb-4">
            {selectedDog.description}
          </p>

          <button
            onClick={() => setSelectedDog(null)}
            className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      )}

      <Footer />

    </div>
  );
}

export default App;