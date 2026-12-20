
function Navbar() {
  return (
    <section className=" font-inter bg-[#8A5A1E] flex justify-around h-15
     text-white fixed inset-0 z-100" data-aos="fade-down">
        <div className="flex">
            <nav>
                <ul className="flex p-5 gap-5">
                <li>BAKERY</li>
                <li>CAKES</li>
                <li>OUR CRAFT</li>
            </ul>
            </nav>
            <div className="flex p-5 gap-5">
                <h2>MAURICE BAKERY</h2>
            </div>
        </div>
    </section>
  )
}

export default Navbar