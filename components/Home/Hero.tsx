"use client";
import Image from "next/image";
import HeroImage from "@/public/HeroImage.jpg";
import { useState } from "react";
import { useRouter } from "next/navigation";

const ArrayForLable = [
  { label: "Property", type: "text", placeholder: "Keywords..." },
  { label: "City /Street", type: "select", placeholder: "Location" },
  { label: "Price", type: "select", placeholder: "Price" },
  { label: "Number of rooms", type: "select", placeholder: "2 Bedr Rooms" },
  { label: "Type of housing unit", type: "select", placeholder: "House" },
];

export default function Hero() {
  const router = useRouter();
  const [forType, setForType] = useState<"rent" | "sale">("rent");

  // إنشاء state ديناميكي لكل input
  const [formData, setFormData] = useState(
    ArrayForLable.reduce((acc, curr) => {
      acc[curr.label] = "";
      return acc;
    }, {} as Record<string, string>)
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    label: string
  ) => {
    setFormData((prev) => ({ ...prev, [label]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // إضافة forType كجزء من البيانات
    const queryData = { ...formData, forType };
    const query = new URLSearchParams(queryData).toString();
    router.push(`/search?${query}`);
  };

  return (
    <section className="relative w-full h-screen">
      {/* Background Image */}
      <Image
        src={HeroImage}
        alt="Hero Background"
        fill
        style={{ objectFit: "cover" }}
        priority
      />

      {/* Overlay */}
      <div className="absolute bg-black/30 inset-0 flex flex-col items-center justify-center">
        <h1 className="text-[64px] font-bold text-white text-center">
          Find Your Perfect Dream Home
        </h1>
        <p className="text-white text-center mb-[64px] text-[24px]">
          Discover thousands of properties with our advanced search platform.
          Your next home is just a click away.
        </p>

        {/* Buttons For Rent / For Sale */}
        <div className="flex gap-0.5 mb-1">
          <button
            type="button"
            className={`px-6 py-3 rounded-md font-semibold cursor-pointer ${
              forType === "rent"
                ? "bg-secondary text-white"
                : "bg-secondary/70 text-white"
            }`}
            onClick={() => setForType("rent")}
          >
            For Rent
          </button>
          <button
            type="button"
            className={`px-6 py-3 rounded-md font-semibold cursor-pointer ${
              forType === "sale"
                ? "bg-secondary text-white"
                : "bg-secondary/70 text-white"
            }`}
            onClick={() => setForType("sale")}
          >
            For Sale
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex justify-center rounded-md w-[1346px]"
        >
          {/* الحقول */}
          <div className="flex gap-1">
            {ArrayForLable.map((item, id) => (
              <div key={id} className="flex flex-wrap">
                {item.type === "text" ? (
                  <div className="px-[21px] py-[14px] w-[222px] h-[76px] flex flex-col justify-center bg-white rounded-tl-xl ">
                    <label
                      className="font-inter text-[14px] text-black/60"
                      htmlFor={item.label}
                    >
                      {item.label}
                    </label>
                    <input
                      type={item.type}
                      id={item.label}
                      placeholder={item.placeholder}
                      value={formData[item.label]}
                      onChange={(e) => handleChange(e, item.label)}
                      className="outline-none"
                    />
                  </div>
                ) : (
                  <div className="w-[222px] h-[76px] px-[21px] py-[14px] flex flex-col justify-center bg-white">
                    <label
                      className="font-inter text-[14px] text-black/60"
                      htmlFor={item.label}
                    >
                      {item.label}
                    </label>
                    <select
                      id={item.label}
                      value={formData[item.label]}
                      onChange={(e) => handleChange(e, item.label)}
                      className="outline-none cursor-pointer"
                    >
                      <option value="">{item.placeholder}</option>
                      <option value="1">Option 1</option>
                      <option value="2">Option 2</option>
                    </select>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* الزر خارج الـ gap */}
          <button
            type="submit"
            className="px-[67px] py-[14px] w-[222px] h-[76px] bg-primary flex
             justify-center items-center font-bold text-white rounded-tr-xl cursor-pointer"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
}
