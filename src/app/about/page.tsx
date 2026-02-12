import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-10 flex flex-col items-center">
      <div className="max-w-4xl w-full mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">
          About Our Store
        </h1>

        <p className="mb-4 text-gray-700 leading-7">
          Welcome to our online shopping store. We provide high quality 
          Clothes, Watches, Shoes and many more products at affordable prices.
        </p>

        <p className="mb-4 text-gray-700 leading-7">
          Our mission is to give customers the best shopping experience 
          with trusted products and fast service.
        </p>

        <p className="text-gray-700 leading-7">
          Thank you for visiting our store. We hope you enjoy shopping with us.
        </p>

        {/* Back to Home Button */}
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-block bg-green-700 text-white font-bold py-3 px-6 rounded shadow hover:bg-green-800 transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}