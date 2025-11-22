import { useState } from "react";
// @ts-ignore
import Searchbar from "./components/Searchbar";
// @ts-ignore
import Card from "./components/Card";
import "tailwindcss";

function App() {
  const [images, setImages] = useState([]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Search for an Image
      </h1>

      <div className="w-full max-w-xl mb-6">
        <Searchbar setImages={setImages} />
      </div>

      <div className="w-full max-w-5xl">
        <Card images={images} />
      </div>
    </div>
  );
}

export default App;
