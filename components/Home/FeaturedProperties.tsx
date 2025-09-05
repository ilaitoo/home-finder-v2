"use client";

import React, { useEffect, useState } from "react";
import { Heart, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";

import property1 from "@/public/image/property1.jpg";
import property2 from "@/public/image/property2.jpg";
import property3 from "@/public/image/property3.jpg";

interface Property {
  title: string;
  price: string;
  description: string;
  location: string;
  code: string;
  images: string[];
}

const propertyData: Property[] = [
  {
    title: "Modern Family Home",
    price: "$850,000",
    description:
      "90 m² - 2 bedrooms - Ground floor Equipped kitchen-storage 2 bathrooms - 2 halls",
    location: "Egypt, Cairo",
    code: "11255",
    images: [property1.src, property2.src, property3.src],
  },
  {
    title: "Cozy Apartment",
    price: "$950,000",
    description:
      "120 m² - 3 bedrooms - 1st floor Equipped kitchen-storage 2 bathrooms - 2 halls",
    location: "Egypt, Alexandria",
    code: "22011",
    images: [property3.src, property2.src, property1.src],
  },
  {
    title: "Luxury Villa",
    price: "$1,200,000",
    description:
      "200 m² - 4 bedrooms - Private garden - Swimming pool - 3 bathrooms - 2 halls",
    location: "Egypt, Giza",
    code: "11511",
    images: [property2.src, property1.src, property3.src],
  },
];

const FeaturedProperties: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState<number[]>(
    Array(propertyData.length).fill(0)
  );
  const [hearts, setHearts] = useState<boolean[]>(
    Array(propertyData.length).fill(false)
  );
  const [activeZip, setActiveZip] = useState<boolean[]>(
    Array(propertyData.length).fill(false)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) =>
        prev.map((index, i) => (index + 1) % propertyData[i].images.length)
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="px-6 py-10">
      {/* Section Header */}
      <div className="flex justify-between items-center mb-8 max-w-[1400px] mx-auto">
        <h2 className="text-5xl font-bold">Featured Properties</h2>
        <a
          href="#"
          className="flex items-center justify-center text-sm font-semibold text-gray-700 hover:text-gray-900"
        >
          See all Properties <ArrowRight size={18} className="ml-1 " />
        </a>
      </div>

      {/* Properties Grid */}
      <div className="grid md:grid-cols-3 gap-6 max-w-[1400px] mx-auto px-4 justify-items-center">
        {propertyData.map((property, i) => (
          <div
            key={i}
            className={`w-[425px] border border-t-0 border-gray-300 rounded-xl shadow-lg overflow-hidden relative transition-transform duration-300 
              ${i === 1 ? "scale-110" : "scale-90"}`}
          >
            <div className="relative group">
              {/* Property Image */}
              <Image
                src={property.images[currentImageIndex[i]]}
                alt={property.title}
                width={425}
                height={222}
                className="w-full h-56 object-cover rounded-t-xl"
              />

              {/* Status */}
              <div className="absolute top-3 left-3 bg-[#E7ECEF] text-xs font-medium p-[10px] rounded-[10px]">
                For sale
              </div>

              {/* Favorite Button */}
              <button
                onClick={() =>
                  setHearts((prev) =>
                    prev.map((h, idx) => (idx === i ? !h : h))
                  )
                }
                className="absolute top-3 right-3 p-1 flex justify-center items-center bg-[#E7ECEF] size-[50px] rounded-[40px] transition"
              >
                <Heart
                  size={25}
                  stroke="currentColor"
                  className={`cursor-pointer ${
                    hearts[i] ? "fill-red-500 text-red-500" : "text-secondary"
                  }`}
                />
              </button>

              {/* Image dots */}
              <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {property.images.map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      currentImageIndex[i] === idx ? "bg-white" : "bg-white/60"
                    }`}
                  ></span>
                ))}
              </div>
            </div>

            {/* Card Content */}
            <div className="p-4 bg-white">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-gray-900">
                  {property.title}
                </h3>
                <span className="font-semibold text-gray-900">
                  {property.price}
                </span>
              </div>
              <p className="my-[21px] text-[#898989] text-sm leading-relaxed">
                {property.description}
              </p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <div className="flex items-center gap-1 text-black/60">
                  <MapPin size={14} /> {property.location}
                </div>

                {/* Zip Code Button */}
                <button
                  onClick={() =>
                    setActiveZip((prev) =>
                      prev.map((z, idx) => (idx === i ? !z : z))
                    )
                  }
                  className={`px-5 py-2 cursor-pointer rounded-[12px] text-xs font-semibold border transition-colors
                    ${
                      activeZip[i]
                        ? "bg-secondary text-white border-secondary"
                        : "bg-white text-secondary border-icon"
                    }`}
                >
                  {property.code}
                </button>
              </div>

              <button className="cursor-pointer mt-[34px] w-full h-[55px] bg-primary hover:bg-green-button-hover text-white font-semibold text-base rounded-[10px]">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProperties;
