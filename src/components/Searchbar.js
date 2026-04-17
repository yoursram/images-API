import React, { useState } from "react";

const Searchbar = ({ setImages }) => {
  const [query, setQuery] = useState("");

  const handleButton = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      alert("Please enter a search term");
      return;
    }

    const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=30&client_id=${
      import.meta.env.VITE_UNSPLASH_KEY
    }`;

    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`API Error: ${res.status} ${res.statusText}`);
      }
      const data = await res.json();
      setImages(data.results || []);
      setQuery("");
    } catch (error) {
      console.error("Error fetching images:", error);
      alert("Failed to fetch images. Please check your API key and try again.");
      setImages([]);
    }
  };

  return (
    <div className="flex items-center gap-6 w-full">
      <form onSubmit={handleButton}>
        <input
          value={query}
          placeholder="What do you want to see?"
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 px-4 py-2 rounded-xl border border-gray-300 shadow-sm focus:outline-none 
                   focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
        />
        <button
          type="submit"
          className="px-5 py-2 bg-blue-600 text-white font-medium rounded-xl shadow 
                   hover:bg-blue-700 transition-all"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default Searchbar;
