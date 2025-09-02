import { Mail, Facebook, Instagram, Twitter, Asterisk } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-titles text-gray-300 p-16">
      <div className="w-full ">
        {/* Top Section */}
        <div className="flex justify-between border-b-primary border-b pb-[58px]">
          <div className="flex gap-4 items-center justify-center">
            <Asterisk
              strokeWidth={5}
              className="size-[51px] mt-2 text-primary"
            />
            <h2 className="text-[64px] font-bold text-primary">HomeFinder</h2>
          </div>
          <div className="flex gap-4 items-center">
            <p className="text-[24px] ">Discover Dream House</p>
            <button className="cursor-pointer w-[290px] bg-primary font-medium text-white px-[16px] py-[15px] rounded-[4px] hover:bg-green-button-hover transition">
              Find Property
            </button>
          </div>
        </div>

        {/* Middle Section */}
        <div className="flex px-[64px] justify-between py-10 pt-[58px]">
          {/* Subscribe */}

          <div className="">
            <h3 className="text-[36px] font-bold text-white ">
              Are you a Home Owner?
            </h3>
            <p className="text-[24px] mt-[36px] mb-[28px]">
              Put your email and get Listed
            </p>
            <div className="flex items-center justify-center">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-[10px]  py-[15px] rounded-l-md bg-titles text-[#E8EDF5] focus:outline-none border"
              />
              <button className="bg-gray-600 px-4 py-2 rounded-r-md flex text-center mb-[0.5px]">
                <Mail className="size-[40px] text-white" />
              </button>
            </div>
          </div>

          {/* Explore */}
          <div className="flex justify-around gap-[64px]  items-center">
            <div className="flex flex-col justify-center items-center">
              <h3 className="text-[24px] font-bold text-white">Explore</h3>
              <ul className="gap-y-3 text-[20px] mt-[22px] items-center flex flex-col">
                <li className="mb-[21px]">
                  <a href="#" className="hover:text-primary">
                    Home
                  </a>
                </li>
                <li className="mb-[21px]">
                  <a href="#" className="hover:text-primary">
                    Property
                  </a>
                </li>
                <li className="mb-[21px]">
                  <a href="#" className="hover:text-primary">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="flex flex-col justify-center items-center">
              <h3 className="text-[24px] font-bold text-white">Services</h3>
              <ul className="gap-y-3 text-[20px] mt-[22px] items-center flex flex-col">
                <li className="mb-[21px]">
                  <a href="#" className="hover:text-primary">
                    Property management
                  </a>
                </li>
                <li className="mb-[21px]">
                  <a href="#" className="hover:text-primary">
                    Property valuation
                  </a>
                </li>
                <li className="mb-[21px]">
                  <a href="#" className="hover:text-primary">
                    Mortgage services
                  </a>
                </li>
                <li className="mb-[21px]">
                  <a href="#" className="hover:text-primary">
                    Conveyancing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary">
                    Currency Exchange
                  </a>
                </li>
              </ul>
            </div>

            {/* HomeFinder */}
            <div className="flex flex-col justify-center items-center">
              <h3 className="text-[24px] font-bold text-white">HomeFinder</h3>
              <ul className="gap-y-3 text-[20px] mt-[22px] items-center flex flex-col">
                <li className="mb-[21px]">
                  <a href="#" className="hover:text-primary">
                    Our Story
                  </a>
                </li>
                <li className="mb-[21px]">
                  <a href="#" className="hover:text-primary">
                    Our Management
                  </a>
                </li>
                <li className="mb-[21px]">
                  <a href="#" className="hover:text-primary">
                    Our Branches
                  </a>
                </li>
                <li className="mb-[21px]">
                  <a href="#" className="hover:text-primary">
                    Complaints
                  </a>
                </li>
                <li className="mb-[21px]">
                  <a href="#" className="hover:text-primary">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary">
                    Partners
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex justify-between px-[64px]">
          <div className="flex gap-4 items-center justify-center text-[20px]">
            <a href="#" className="hover:text-primary">
              Terms & Conditions
            </a>
            <a href="#" className="hover:text-primary">
              Privacy Policy
            </a>
          </div>
          <p className="text-[20px]">
            © 2025 <span className="font-bold text-white">HomeFinder</span>. All
            Rights Reserved.
          </p>
          <div className="flex gap-4">
            <a
              className="flex justify-center items-center size-[42.64px] bg-black text-white rounded-full"
              href="#"
            >
              <Facebook size={25.47} className="" />
            </a>
            <a
              className="flex justify-center items-center size-[42.64px] bg-black text-white rounded-full"
              href="#"
            >
              <Instagram size={25.47} className="" />
            </a>
            <a
              className="flex justify-center items-center size-[42.64px] bg-black text-white rounded-full"
              href="#"
            >
              <Twitter size={25.47} className="" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
