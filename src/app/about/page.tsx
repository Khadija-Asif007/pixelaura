export default function About() {
  return (
    <section className="max-w-3xl mx-auto text-center">
      <h2 className="text-3xl font-semibold mb-4 text-purple-600">About PixelAura</h2>
      <p className="text-gray-700 mb-6">
        At PixelAura, we believe creativity has no boundaries. Every design, 
        photograph, and artwork we create carries a unique aura that reflects 
        imagination and innovation. Our mission is to blend art with technology, 
        bringing visuals to life that inspire and connect people across the globe.
      </p>
      <img
        src="/about.jpg"
        alt="Creative workspace"
        className="rounded-2xl shadow-md mx-auto w-full max-w-2xl"
      />
    </section>
  );
}
