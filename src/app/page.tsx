// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-amber-50 p-8">
      <h1 className="text-5xl font-extrabold text-amber-800 mb-4">☕ Coffee Corner</h1>
      <p className="text-gray-700 text-lg mb-6 text-center max-w-2xl">
        Brewed fresh, served warm. Discover the rich aroma and taste of our handcrafted coffee.
      </p>
      <img
        src="/coffee.jpg"
        alt="Coffee"
        className="rounded-2xl shadow-lg max-w-lg w-full mb-6"
      />
      <div className="space-x-4">
        <button className="px-6 py-3 rounded-lg bg-amber-800 text-white font-semibold hover:bg-amber-900 transition">
          Order Coffee
        </button>
        <button className="px-6 py-3 rounded-lg border border-amber-800 text-amber-800 font-semibold hover:bg-amber-100 transition">
          Visit Café
        </button>
      </div>
    </main>
  );
}
