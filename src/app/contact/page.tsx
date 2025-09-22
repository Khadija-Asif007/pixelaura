export default function Contact() {
  return (
    <section className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-semibold mb-4 text-purple-600">Get in Touch</h2>
      <p className="text-gray-700 mb-6">
        Whether you’re an artist, a brand, or simply someone who loves visuals, 
        PixelAura would love to collaborate with you. Reach out to us with your ideas, 
        projects, or just to say hello—we’re always excited to connect with creative minds.
      </p>
      <img
        src="/contact.jpg"
        alt="Contact PixelAura"
        className="rounded-2xl shadow-md mx-auto w-full max-w-xl mb-6"
      />
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded-lg p-3"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border rounded-lg p-3"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border rounded-lg p-3 h-32"
        ></textarea>
        <button
          type="submit"
          className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
