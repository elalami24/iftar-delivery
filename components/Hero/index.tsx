import Image from "next/image";

const Hero = () => {
  const scrollToSection = () => {
    const section = document.getElementById("descoverPack");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full h-[90vh] bg-white flex flex-col lg:flex-row">
      {/* Background Image (for mobile) */}
      <div className="absolute inset-0 lg:hidden">
        <Image
          src="/images/allInOne.png"
          alt="food"
          layout="fill"
          objectFit="cover"
          priority
        />
        {/* Dark Transparent Overlay */}
        <div className="absolute inset-0 bg-black opacity-70"></div>
      </div>

      {/* Text Content */}
      <div className="relative z-10 w-full lg:w-1/2 h-full py-10 px-2  lg:pl-10 flex flex-col items-center lg:items-end justify-center text-center lg:text-left">
        <h1 className="font-extrabold text-5xl lg:text-[2.7rem] w-full text-[#ec8b2a]">
          Un Iftar délicieux, sans effort et à votre porte en un <span className="text-[#2a6a42] bg-white h-4 z-0 rounded-md">instant !</span>
        </h1>
        <p className="text-white w-full lg:text-black mt-4">
          Gagnez du temps, profitez du goût <br /> Iftar-Delivery s’occupe du
          reste !
        </p>
        <div className="w-full ">
          <button
            onClick={scrollToSection}
            className="mt-5 px-6 py-3 bg-[#ec8b2a] text-white font-semibold rounded-lg shadow-md hover:bg-[#d77a23] transition-all duration-300"
          >
            Découvrir nos packs
          </button>
        </div>
      </div>

      {/* Image for Larger Screens */}
      <div className="hidden lg:flex w-3/6 lg:p-16 justify-start h-full items-center">
        <Image
          src="/images/allInOne.png"
          alt="food"
          width={600}
          height={600}
          layout="responsive"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default Hero;
