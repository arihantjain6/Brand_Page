const NavLinks = [
  {
    title: "Menu",
  },
  {
    title: "Location",
  },
  {
    title: "About",
  },
  {
    title: "Conatct",
  },
];

const Navbar = () => {
  return (
    <nav className="flex h-16 items-center justify-between px-16">
      <div>
        <img className="w-[65px] cursor-pointer" src="./brand_logo.png" alt="logo" />
      </div>
      <div>
        <ul className="flex gap-5 uppercase font-semibold text-sm">
            {NavLinks.map((item, index)=>(
                <li className="cursor-pointer"  key={index}>{item.title}</li>
            ))}
        </ul>
      </div>
      <div>
        <button className="py-1 px-6 text-white hover:bg-red-800 cursor-pointer  bg-[#D01C28] transition-all duration-300 rounded-lg">Login</button>
      </div>
    </nav>
  );
};

export default Navbar;
