import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Filter, Droplet, Wind, Brush, Bot, Award, MapPin, Users } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      {/* NEEDS TO CHANGE */}
      <section className="relative min-h-[600px] flex items-center justify-center bg-[url('/images/1.jpeg')] bg-cover bg-center">
      {/* <section className="relative min-h-[600px] flex items-center justify-center bg-cover bg-center"> */}
        {/* Navigation */}
        <nav className="absolute top-0 left-0 right-0 z-10">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between bg-[#a7bfce]/90 backdrop-blur-sm rounded-2xl px-8 py-4">
              <div className="flex items-center gap-2">
                <div className="text-white font-bold text-2xl">NN</div>
                <div className="text-white text-sm leading-tight">
                  <div className="font-bold">NOBLE</div>
                  <div className="font-bold">NAUTICA</div>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <Link href="/" className="text-[#1e3a4f] hover:text-[#1e3a4f]/80 font-medium">
                  Home
                </Link>
                <Link href="/products" className="text-[#1e3a4f] hover:text-[#1e3a4f]/80 font-medium">
                  Products
                </Link>
                <Link href="/about" className="text-[#1e3a4f] hover:text-[#1e3a4f]/80 font-medium">
                  About
                </Link>
                <Link href="/contact" className="text-[#1e3a4f] hover:text-[#1e3a4f]/80 font-medium">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-6 text-balance">
            Engineering the Future of Aquatic Infrastructure
          </h1>
          <p className="text-white text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
            From Olympic-sized pools to wellness retreats, Noble Nautica delivers precision-engineered systems and
            exclusive products, defined by a legacy of craftsmanship and trusted by professionals across the globe
          </p>
          <Link href="/products">
            <Button className="bg-[#a7bfce] text-[#1e3a4f] hover:bg-[#8fa9be] px-8 py-6 text-lg rounded-lg">
              Explore Our Product
            </Button>
          </Link>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 bg-[#f5f3ed]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-r from-[#4e6d8c] to-[#6b8aaa] rounded-3xl p-12 relative overflow-hidden">
            <div className="flex flex-wrap justify-center gap-8 relative z-10">
              <div className="flex flex-col items-center gap-3">
                <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center">
                  <Filter className="w-12 h-12 text-[#4e6d8c]" strokeWidth={1.5} />
                </div>
                <span className="text-white font-semibold">Filtration</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center">
                  <Droplet className="w-12 h-12 text-[#4e6d8c]" strokeWidth={1.5} />
                </div>
                <span className="text-white font-semibold">Pumps</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center">
                  <Wind className="w-12 h-12 text-[#4e6d8c]" strokeWidth={1.5} />
                </div>
                <span className="text-white font-semibold">Air Blowers</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center">
                  <Brush className="w-12 h-12 text-[#4e6d8c]" strokeWidth={1.5} />
                </div>
                <span className="text-white font-semibold text-center">
                  Pool Cleaning
                  <br />
                  Equipment
                </span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center">
                  <Bot className="w-12 h-12 text-[#4e6d8c]" strokeWidth={1.5} />
                </div>
                <span className="text-white font-semibold text-center">
                  Robotic Pool
                  <br />
                  Cleaners
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-[#f5f3ed]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-[#4e6d8c] text-4xl font-bold mb-6 text-balance">
                Crafting the Future of Water Spaces
              </h2>
              <p className="text-[#4e6d8c] text-lg leading-relaxed mb-8">
                We're enabling a new era of swimming pool infrastructure - where design meets technology, and every
                solution is as functional as it is visually transparent. Our digital catalogue brings this vision to
                life: design-driven layouts, technically advanced details and crystal-clear product presentation. From
                precision specifications to stunning visuals, it's everything you need to build with confidence, all in
                one place.
              </p>
              <Button className="bg-[#3a8fc7] text-white hover:bg-[#2d7ab0] px-8 py-6 text-lg rounded-lg">
                Learn More About Us
              </Button>
            </div>
            <div className="bg-[#b8d1dd] rounded-3xl p-16 flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6">
                <Award className="w-12 h-12 text-[#3a8fc7]" />
              </div>
              <h3 className="text-[#4e6d8c] text-2xl font-bold">Excellence in Innovation</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-2 bg-[#f5f3ed]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-r from-[#4e6d8c] to-[#6b8aaa] rounded-3xl p-12">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 flex items-center justify-center">
                  <Droplet className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-white text-xl font-bold">Installed in 12,000+ sites</h3>
              </div>
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 flex items-center justify-center">
                  <MapPin className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-white text-xl font-bold">Exporting to 80+ countries</h3>
              </div>
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 flex items-center justify-center">
                  <Users className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-white text-xl font-bold">100+ worldwide distributors</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="py-16 bg-[#f5f3ed]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-[#4e6d8c] text-4xl font-bold text-center mb-12 text-balance">
            Trusted leader in pool equipment and technology solutions
          </h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white border-4 border-[#4e6d8c] rounded-lg p-8">
              <div className="bg-[#b8d1dd] rounded-lg h-64 mb-6 flex items-center justify-center">
                <img
                  src="/images/5.jpeg?height=200&width=200"
                  alt="Filtration System"
                  className="w-48 h-48 object-contain"
                />
              </div>
              <p className="text-[#4e6d8c] leading-relaxed">
                Designed for easy setup of domestic pools, the NN-FC-TM SERIES Filtration Combo offers the ideal
                solution for home users seeking user-friendly operation and excellent filtration performance.
              </p>
            </div>
            <div className="bg-white border-4 border-[#4e6d8c] rounded-lg p-8">
              <div className="bg-[#b8d1dd] rounded-lg h-64 mb-6 flex items-center justify-center">
                <img
                  src="/images/3.jpeg?height=200&width=200"
                  alt="Variable Speed Pump"
                  className="w-48 h-48 object-contain"
                />
              </div>
              <p className="text-[#4e6d8c] leading-relaxed">
                NN-VSP-PP variable-speed pumps continuously adjust their water flow to match real-time system demand.
                This intelligent modulation not only optimizes energy use but also enhances the overall efficiency of
                plant operations.
              </p>
            </div>
            <div className="bg-white border-4 border-[#4e6d8c] rounded-lg p-8">
              <div className="bg-[#b8d1dd] rounded-lg h-64 mb-6 flex items-center justify-center">
                <img src="/images/4.jpeg?height=200&width=200" alt="Gas Pump" className="w-48 h-48 object-contain" />
              </div>
              <p className="text-[#4e6d8c] leading-relaxed">
                The Radial Flow Gas Pump is a high-performance air-moving solution, also known as a ring blower,
                designed to deliver consistent high-pressure airflow for demanding industrial applications.
              </p>
            </div>
          </div>
          <div className="text-center">
            <Link href="/products">
              <Button className="bg-[#4e6d8c] text-white hover:bg-[#3d5870] px-8 py-6 text-lg rounded-lg">
                Explore Our Product
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Catalogue Section */}
      <section className="py-16 bg-[#f5f3ed]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-r from-[#6b8aaa] to-[#8fa9be] rounded-3xl p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-white text-4xl font-bold mb-6">Our Catalogue</h2>
                <p className="text-white text-lg leading-relaxed mb-8">
                  Our digital catalogue redefines product discovery: visually immersive, technically robust, and
                  intuitively structured. From spec sheets to standout visuals, everything you need to specify with
                  confidence, all in one place.
                </p>
                <Button className="bg-[#4e6d8c] text-white hover:bg-[#3d5870] px-8 py-6 text-lg rounded-lg">
                  Download Now
                </Button>
              </div>
              <div className="bg-[#d8dfe5] rounded-2xl p-8 flex items-center justify-center">
                <img src="/pool-cleaning-equipment.jpg" alt="Catalogue Preview" className="w-full max-w-md" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="py-16 bg-[#f5f3ed]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-[#4e6d8c] text-4xl font-bold mb-6 text-balance">
                Crafting the Future of Water Spaces
              </h2>
            </div>
            <div className="bg-[#b8d1dd] rounded-3xl h-64"></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* NEEDS TO CHANGE */}
      {/* <footer className="relative bg-[url('/images/footer.png')] bg-cover bg-center"> */}
      <footer className="relative bg-cover bg-center">
        <div className="bg-[#1e3a4f]/90">
          <div className="max-w-7xl mx-auto px-6 py-12">
            {/* CTA Section */}
            <div className="bg-[#6b8aaa] rounded-2xl p-8 mb-12 flex items-center justify-between">
              <div>
                <p className="text-white text-sm italic mb-2">Get a Quote for Your Pool Business</p>
                <h3 className="text-white text-3xl font-semibold">Talk to us today.</h3>
              </div>
              <Button className="bg-[#a7bfce] text-[#1e3a4f] hover:bg-[#8fa9be] px-8 py-4 rounded-lg">
                Contact our experts
              </Button>
            </div>

            {/* Footer Content */}
            <div className="grid md:grid-cols-2 gap-12 items-center mb-8">
              <div className="flex items-center gap-4">
                <div className="text-white font-bold text-5xl">NN</div>
              </div>
              <div>
                <h3 className="text-white text-2xl font-bold mb-4">Subscribe To Our Newsletter</h3>
                <p className="text-white mb-4">Be the first to know about new arrivals and offers</p>
                <div className="flex gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-lg bg-white text-[#1e3a4f] placeholder:text-gray-400"
                  />
                  <Button className="bg-[#4e6d8c] text-white hover:bg-[#3d5870] px-6 rounded-lg">Subscribe</Button>
                </div>
              </div>
            </div>

            {/* WIBI */}
            <div className="text-right">
              <p className="text-[#6b8aaa] text-2xl font-light tracking-wider">WIBI</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
