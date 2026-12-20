
function ContactUs() {
  return (
    <section className="h-full flex justify-center mx-auto  bg-[#D8C7B0] font-inter">
        <div className="mt-50 mr-7" data-aos="fade-right">
          <h2>Have questions? Need to place an order?</h2>
          <p>Fill in your details in the form. We will reach out as soon as possible</p>
        </div>
        <div className="h-120 mt-30" data-aos="fade-left" data-aos-delay="150">
          <form action="" className="flex flex-col h-80 w-110 bg-[#E9DAC4]  p-5">
            <label htmlFor="">Full Name</label>
            <input type="text" placeholder="John Does" className="border p-1" />
            <label htmlFor="">Email</label>
            <input type="text" placeholder="johndoe@gmail.com" className="border p-1"/>
            <label htmlFor="">Your Message</label>
            <textarea name="" placeholder="enter your text here" id="" className="border p-4">
            </textarea>
            <button className="bg-[#1E1511] p-1 w-50 mt-5 text-white
             hover:bg-[#D9B06A] hover:text-black">
                    SEND</button>
          </form>
        </div>
    </section>
  )
}

export default ContactUs