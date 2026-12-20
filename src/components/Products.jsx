function Products() {
  return (
    <section className="h-full bg-[#DCCBB0]">
      <div>
        <div className="text-center p-5" data-aos="fade-up">
          <p className="text-2xl">Most Popular</p>
          <h2 className="text-3xl ">Birthday Cakes</h2>
        </div>
        <div className="flex gap-2 mx-auto justify-center">
           <img className="w-100  rounded-[20px] hover:border-2" data-aos="zoom-in" src="/src/images/birthdayCake.jpg" alt="" />
           <img className="w-100  rounded-[20px] hover:border-2" data-aos="zoom-in" data-aos-delay="150" src="/src/images/birthdayCake-1.jpg" alt="" />
          <img className="w-100  rounded-[20px] hover:border-2" data-aos="zoom-in" data-aos-delay="300" src="/src/images/birthdayCake-2.jpg" alt="" />
        </div>
      </div>
      <div className="flex flex-col mx-auto justify-center items-center font-inter" data-aos="fade-up">
        <h2 className="font-inter text-3xl p-4">Signature Birthday Cakes — Customer Favorite</h2>
        <p className="max-w-270">There is a reason our birthday cakes are our top-selling creation year after year. 
          Every cake is handcrafted to order using real butter, farm-fresh eggs, and premium
           ingredients—never frozen and never from a mix.</p>
           <h2 className="text-3xl p-4">Why Customers Love Them:</h2>
           <ol>
            <li>• Baked Fresh to Order: Soft, rich crumb that stays moist down to the very last slice.</li>
            <li>• Made-From-Scratch Frosting: Smooth, balanced sweetness that never feels heavy.</li>
            <li>• Fully Customizable: Choose your favorite flavors, fillings, colors, and custom messages
               to match your party theme.</li>
           </ol>
           <p className="p-4 mb-5 italic bg-[#1E1511] text-white">Tip: Because each cake is made fresh just for you, we recommend placing your order at least 48 hours in advance.</p>
      </div>
    </section>
  );
}

export default Products;
