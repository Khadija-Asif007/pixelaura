export default function Home() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold mb-4 text-purple-600">Welcome to PixelAura</h2>
      <p className="text-lg mb-6 text-gray-700">
        PixelAura is a creative space where pixels tell stories and designs inspire emotions. 
        From vibrant digital art to elegant photography, our goal is to capture the aura of 
        imagination and transform it into visual masterpieces.
      </p>
      <img
        src="/home.jpg"
        alt="Digital creativity"
        className="rounded-2xl shadow-md mx-auto w-full max-w-3xl"
      />
    </section>
  );
}
