
function Message() {
  return (
    <section  className="h-full pt-6 bg-[#DCCBB0]">
        <div className="bg-[#1E1511] flex w-300 h-screen justify-center mx-auto">
            <div className="p-5" data-aos="fade-right">
                <img className="w-400 border-2 h-130 border-[#D9B06A]" src="/src/images/baker.jpg" alt="" />
            </div>
            <div className="my-auto text-white font-inter" data-aos="fade-left">
                <h2 className="text-[#D9B06A] p-5 text-2xl">OUR CRAFT</h2>
                <p className="p-3 text-2xl">Time is our most <span className="text-[#D9B06A]">important</span> ingredient </p>
                <p className="p-3 text-[#C9B28D]">We start before dawn, when the dough has rested through the night.
                     Nothing is rushed and nothing is hidden: just flour, water, salt, butter 
                     and the patience to let each one do its work.</p>
                <p className="p-3 text-[#C9B28D]">The result is bread with character, pastry with a proper shatter, 
                    and cakes made to be remembered.</p>
                <h2 className="p-3 italic">Maurice, Head Baker</h2>
            </div>
        </div>
    </section>
  )
}

export default Message