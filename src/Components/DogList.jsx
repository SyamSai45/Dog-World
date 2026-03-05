import DogCard from "./DogCard";

function DogList({ dogs, onSelect }) {
  return (
    <section  id = "breeds" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12">

      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
        Popular Dog Breeds
      </h2>

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          gap-6
        "
      >
        {dogs.map((dog, index) => (
          <DogCard key={index} dog={dog} onSelect={onSelect} />
        ))}
      </div>

    </section>
  );
}

export default DogList;