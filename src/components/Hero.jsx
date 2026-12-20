import { IoIosArrowRoundForward } from "react-icons/io"


function Hero() {
  return (
    <section className="h-screen w-full bg-[url(./images/hero-image.jpg)] 
    bg-cover bg-center  inset-0">
      <div className="relative z-10 top-50  font-inter text-white
       bg-[#3A2A21]/70 text-center" data-aos="fade-up">
      <h2 className="text-4xl p-5">A LITTLE BIT OF <span className="text-[#D9B06A]">HEAVEN</span>,FRESH FROM THE OVEN.</h2>
      <p className="text-2xl">Discover handcrafted pastries, artisan breads, and sweet treats made to make every moment special.</p>
      <h3 className="p-4">Discover Our Bakery·Shop Now</h3>
      <button className="bg-[#B98A46] w-100 p-3 m-4 hover:bg-[#8A5A1E] transition-colors duration-500 hover:text-[#1E1511] ">
        <div className="flex justify-center items-center mx-auto "><IoIosArrowRoundForward className="text-4xl" />EXPLORE THE BAKERY</div>
        </button>
      </div>
     </section>
  )
}

export default Hero