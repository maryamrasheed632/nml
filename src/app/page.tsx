import Image from "next/image";

export default function HomePage() {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section id="home" className="grid gap-8 md:grid-cols-2 items-center">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            “Welcome to GreenLife 🌿”
          </h2>
          <p className="text-gray-700">
            “Discover the joy of planting! We bring nature closer to your home with easy tips, healthy plants, and eco-friendly solutions.”.
          </p>
          <div className="flex gap-3">
            <a
              href="#about"
              className="inline-flex items-center rounded-md bg-yellow-600 px-4 py-2 text-red hover:bg-yellow-700"
            >
              “At GreenLife, we believe every plant adds life to your space. Our mission is to inspire people to grow and care for plants, making the world greener one home at a time.”
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-md border px-4 py-2 hover:bg-gray-50"
            >
              Contact Us
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full">
          {/* public/hero.jpg zaroori hai */}
          <Image
            src="/gardening.webp"
            alt="Homepage hero image"
            fill
            className="object-cover rounded-lg shadow"
            priority
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="space-y-6">
        <h2 className="text-3xl font-bold text-blue-600">About Us</h2>
        <p className="text-purple-700 leading-relaxed">
          “Have questions about plants or gardening? Reach out and we’ll be happy to guide you..
        </p>
        <div className="p-6 bg-blue-50 rounded-lg shadow-md">
          <p className="font-medium text-gray-800">
            ✨ “Get in Touch”.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="space-y-6">
        <h2 className="text-3xl font-bold text-blue-600">Contact Us</h2>
        <form className="space-y-4 max-w-lg">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border rounded-lg"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 border rounded-lg"
            rows={4}
          ></textarea>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
