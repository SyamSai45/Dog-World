import { useState, useEffect } from "react";
import "./Gallery.css";

const images = [
  "https://tse4.mm.bing.net/th/id/OIP.3NCWwTOgxF9hbJacdjM7IwHaE8?pid=Api&P=0&h=180",
  "https://hips.hearstapps.com/hmg-prod/images/dog-quotes-psdmoment-1550865000.jpg?crop=1xw:1xh;center,top&resize=980:*",
  "https://images.petpress.net/wp-content/uploads/2024/02/7-dog-love-quotes.jpg?strip=all&lossy=1&resize=662%2C993&ssl=1"
];

function DogGallery() {
  const [index, setIndex] = useState(0);

  const nextImage = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  /* Auto slide every 3 seconds */

  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="aboutus" className="gallery">

      <div className="slider">

        <button className="arrow left" onClick={prevImage}>❮</button>

        <img src={images[index]} alt="dog lifestyle" />

        <button className="arrow right" onClick={nextImage}>❯</button>

      </div>

    </div>
  );
}

export default DogGallery;