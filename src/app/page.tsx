export default function Home() {
  return (
    <div className="relative bg-gradient-to-r from-green-400 via-green-600 to-emerald-700 text-white flex flex-col items-center justify-center min-h-[80vh] p-8">
      
      <h1 className="text-6xl font-extrabold mb-6 text-center drop-shadow-lg">
        Welcome to My Shopping Store
      </h1>

      <p className="text-2xl mb-8 text-center drop-shadow-md">
        Discover the best Clothes, Watches, Shoes & More!
      </p>

      <div className="flex space-x-4">
        <a
          href="/shop"
          className="bg-white text-green-700 font-bold py-3 px-6 rounded shadow hover:bg-gray-100 transition"
        >
          Shop Now
        </a>

        <a
          href="/about"
          className="border border-white font-bold py-3 px-6 rounded hover:bg-white hover:text-green-700 transition"
        >
          Learn More
        </a>
      </div>

    </div>
  );
}