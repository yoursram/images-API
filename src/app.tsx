import { useState } from "react";
// @ts-ignore
import Searchbar from "./components/Searchbar";
// @ts-ignore
import Card from "./components/Card";
import "tailwindcss";

function App() {
  const [displayedImages, setDisplayedImages] = useState<any[]>([]);
  const [allImages, setAllImages] = useState<any[]>([]);

  const handleSetImages = (fetchedImages: any[]) => {
    setAllImages(fetchedImages);
    setDisplayedImages(fetchedImages.slice(0, 4));
  };

  const handleLoadMore = () => {
    const currentCount = displayedImages.length;
    const newImages = allImages.slice(0, currentCount + 4);
    setDisplayedImages(newImages);
  };

  const hasMore = displayedImages.length < allImages.length;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Search for an Image
      </h1>

      <div className="w-full max-w-xl mb-6">
        <Searchbar setImages={handleSetImages} />
      </div>

      <div className="w-full max-w-5xl">
        <Card images={displayedImages} />
      </div>

      {hasMore && (
        <button
          onClick={handleLoadMore}
          className="mt-8 px-6 py-3 bg-blue-600 text-white font-medium rounded-xl shadow hover:bg-blue-700 transition-all"
        >
          Load More
        </button>
      )}
    </div>
  );
}

export default App;
