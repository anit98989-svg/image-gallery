import React from "react";
import ImageCard from "./ImageCard";
import "./App.css";

// Data lives in an array of objects. Add a new object here and
// it appears in the gallery automatically - no JSX changes needed.
const images = [
  {
    id: 1,
    url: "https://picsum.photos/id/1015/600/400",
    title: "River Valley",
    description: "A winding river cutting through a quiet green valley.",
  },
  {
    id: 2,
    url: "https://picsum.photos/id/1018/600/400",
    title: "Mountain Mist",
    description: "Morning fog rolling over the mountain ridges.",
  },
  {
    id: 3,
    url: "https://picsum.photos/id/1039/600/400",
    title: "Waterfall",
    description: "Water tumbling down mossy rocks in the forest.",
  },
  {
    id: 4,
    url: "https://picsum.photos/id/1043/600/400",
    title: "Lakeside Dock",
    description: "A calm lake at sunset with a wooden dock.",
  },
  {
    id: 5,
    url: "https://picsum.photos/id/1050/600/400",
    title: "Alpine Peaks",
    description: "Snow-capped peaks under a clear blue sky.",
  },
  {
    id: 6,
    url: "https://picsum.photos/id/1067/600/400",
    title: "Coastal Cliffs",
    description: "Waves meeting rugged cliffs along the coast.",
  },
];

function App() {
  return (
    <>
      <header className="gallery-header">
        <h1>Image Gallery</h1>
      </header>

      <main className="gallery">
        {images.map((img) => (
          <ImageCard
            key={img.id}
            image={img.url}
            title={img.title}
            description={img.description}
          />
        ))}
      </main>
    </>
  );
}

export default App;
