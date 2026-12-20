
function Gallery() {
  return (
    <section className="flex-col bg-[#E9DAC4]">
        <div className="flex mx-auto justify-center">
            <h2 className="text-3xl p-5 mt-5" data-aos="fade-up">
            Explore Our Wide Range Of Products</h2>
        </div>

        <div className="flex flex-wrap mx-auto mt-5 justify-center gap-5 ">
            <div className="w-70 overflow-hidden" data-aos="zoom-in">
                <img className="h-80 w-70 transition-transform duration-300 hover:scale-110" src="/src/images/bread-1.jpg" alt="" />
            </div>
            <div className="w-70 overflow-hidden" data-aos="zoom-in">
                <img className="h-80 w-70 transition-transform duration-300 hover:scale-110 " src="/src/images/bread-2.jpg" alt="" />
            </div>
            <div className="w-70 overflow-hidden" data-aos="zoom-in">
                <img className="h-80 w-70 transition-transform duration-300 hover:scale-110" src="/src/images/cake-1.jpg" alt="" />
            </div>
            <div className="w-70 overflow-hidden" data-aos="zoom-in">
                <img className="h-80 w-70 transition-transform duration-300 hover:scale-110" src="/src/images/cake-2.jpg" alt="" />
            </div>
            <div className="w-70 overflow-hidden" data-aos="zoom-in">
                <img className="h-80 w-70 transition-transform duration-300 hover:scale-110" src="/src/images/cake-3.jpg" alt="" />
            </div>
            <div className="w-70 overflow-hidden" data-aos="zoom-in">
                <img className="h-80 w-70 transition-transform duration-300 hover:scale-110" src="/src/images/cake-4.jpg" alt="" />
            </div>
            <div className="w-70 overflow-hidden" data-aos="zoom-in">
                <img className="h-80 w-70 transition-transform duration-300 hover:scale-110" src="/src/images/capcake.jpg" alt="" />
            </div>
            <div className="w-70 overflow-hidden" data-aos="zoom-in">
                <img className="h-80 w-70 transition-transform duration-300 hover:scale-110" src="/src/images/chocolate.jpg" alt="" />
            </div>
            <div className="w-70 overflow-hidden" data-aos="zoom-in">
                <img className="h-80 w-70 transition-transform duration-300 hover:scale-110" src="/src/images/chocolate-1.jpg" alt="" />
            </div>
            <div className="w-70 overflow-hidden" data-aos="zoom-in">
                <img className="h-80 w-70 transition-transform duration-300 hover:scale-110" src="/src/images/chcolate-2.jpg" alt="" />
            </div>
            <div className="w-70 overflow-hidden" data-aos="zoom-in">
                <img className="h-80 w-70 transition-transform duration-300 hover:scale-110" src="/src/images/ice.jpg" alt="" />
            </div>
            <div className="w-70 overflow-hidden" data-aos="zoom-in">
                <img className="h-80 w-70 transition-transform duration-300 hover:scale-110" src="/src/images/ice-2.jpg" alt="" />
            </div>
        </div>
    </section>
  )
}

export default Gallery