
function OrderProcess() {
  return (
    <section className="flex flex-col h-screen font-inter">
        <div className="flex flex-col justify-center mx-auto" data-aos="fade-up">
            <h4 className="flex justify-center mx-auto">Celebrations</h4>
            <h1 className="text-5xl">Celebration cakes, made to order</h1>
            <p className="text-xl max-w-170 p-5">Birthdays, weddings and the quiet milestones in between.
                Tell us the occasion and we will bake the rest.</p>
        </div>
        <div className="flex justify-center mx-auto">
            <div className="m-6" data-aos="fade-up">
                <hr />
                <h1 className="text-[#D9B06A] text-3xl">01</h1>
                <h2 className="text-3xl">Choose</h2>
                <p className="max-w-80">Pick a size, a sponge and a filling from our seasonal list.</p>
            </div>
            <div className="m-6" data-aos="fade-up" data-aos-delay="150">
                <hr />
                <h1 className="text-[#D9B06A] text-3xl">02</h1>
                <h2 className="text-3xl">Personalise</h2>
                <p className="max-w-80">Tell us the occasion, the flavours and the message you would like piped.</p>
            </div>
            <div className="m-6" data-aos="fade-up" data-aos-delay="300">
                <hr />
                <h1 className="text-[#D9B06A] text-3xl">03</h1>
                <h2 className="text-3xl">Collect</h2>
                <p className="max-w-80">Pick up from the bakery, boxed and ready to celebrate.</p>
            </div>
        </div>
        <div className="flex justify-center mx-auto mt-10" data-aos="fade-up">
                <button className="bg-[#1E1511] p-4 w-70 text-white hover:bg-[#D9B06A] hover:text-black">
                    Start A Cake Request</button>
            </div>
    </section>
  )
}

export default OrderProcess