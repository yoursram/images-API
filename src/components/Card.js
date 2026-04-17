import React from "react";

const Card = ({ images }) => {
  if (!images || images.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">
        <p>No images found. Try searching for something!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 p-4">
      {images.map((img) => (
        <div
          key={img.id}
          className="rounded-xl overflow-hidden shadow hover:shadow-lg transition-all"
        >
          <img
            src={img.urls.small}
            alt="img"
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  );
};

export default Card;
