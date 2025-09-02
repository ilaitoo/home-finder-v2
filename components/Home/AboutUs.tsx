import Image from "next/image";
import property3 from "@/public/image/property3.jpg";
const AboutUs = () => {
  return (
    <section className="bg-white m-4 flex justify-center">
      <div className="w-full">
        <h1 className="text-center font-extrabold text-5xl text-[#0F1417] mb-16">
          About us
        </h1>

        <div className="flex flex-col md:flex-row md:items-start md:space-x-8 justify-around">
          {/* Text Section */}
          <div className="w-full px-[24px]">
            <h2 className="font-bold text-[#0F1417] text-5xl  mb-2">
              About us
            </h2>
            <p className="text-[#363636] w-[668.5px] text-[36px]">
              We specialize in helping you find the perfect property that fits
              your lifestyle in Algeria, whether you&apos;re looking for ...
            </p>
          </div>

          {/* Image Section */}
          <div className="">
            <Image
              src={property3}
              alt="Cityscape with white buildings, curved road, trees, and sea view under blue sky"
              width={668.5}
              height={475}
              className="rounded-[10px] w-auto max-w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
