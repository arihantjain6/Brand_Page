
const Hero = () => {
  return (
    <div className="flex h-[84vh] items-center justify-between mt-6 px-35">
      <div>
        <h1 className="font-extrabold text-7xl">YOUR FEET DESERVE <br /> THE BEST</h1>
        <p className="text-gray-500 w-100 mt-5 font-bold">YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.</p>
        <div className="flex gap-6 mt-4">
            <button className="bg-[#D01C28] text-white py-1 px-4 cursor-pointer font-bold">Shop Now</button>
            <button className="border border-gray-600  text-gray-600 py-1 px-4 cursor-pointer font-bold text-lg ">Category</button>
        </div>
        <div className="mt-6">
            <p >Also Avaliable on</p>
            <div className="flex gap-5 mt-3 cursor-pointer">
                <img src="./flipkart.png" alt="" />
                <img src="./amazon.png" alt="" />
            </div>
        </div>
      </div>
      <div>
        <img className="w-[700px] mt-40" src="./shoe_image.png" alt="" />
      </div>
    </div>
  )
}

export default Hero
