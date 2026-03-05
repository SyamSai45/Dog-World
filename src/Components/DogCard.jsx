function DogCard({ dog, onSelect }) {
  return (
    <div
      onClick={() => onSelect(dog)}
      className="
        bg-white
        rounded-xl
        shadow-md
        hover:shadow-xl
        transition-all
        duration-300
        overflow-hidden
        cursor-pointer
        hover:scale-[1.03]
      "
    >
      <img
        src={dog.image}
        alt={dog.name}
        className="w-full h-52 sm:h-56 object-cover"
      />

      <div className="p-4 text-center">
        <h3 className="font-semibold text-lg text-gray-800">
          {dog.name}
        </h3>
      </div>
    </div>
  );
}

export default DogCard;