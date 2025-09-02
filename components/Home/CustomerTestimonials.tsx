"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ProfilePhoto from "@/public/ProfilePhoto.jpg";

interface Testimonial {
  name: string;
  image: StaticImageData;
  rating: number;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Kenneth Marquardt",
    image: ProfilePhoto,
    rating: 4,
    text: `"I found my dream home through this platform in just a few days! The process was smooth, and the listings were very accurate. Highly recommended!"`,
  },
  {
    name: "Jane Doe",
    image: ProfilePhoto,
    rating: 5,
    text: `"I found my dream home through this platform in just a few days! The process was smooth, and the listings were very accurate. Highly recommended!"`,
  },
  {
    name: "John Smith",
    image: ProfilePhoto,
    rating: 4,
    text: `"I found my dream home through this platform in just a few days! The process was smooth, and the listings were very accurate. Highly recommended!"`,
  },
  {
    name: "Emily Johnson",
    image: ProfilePhoto,
    rating: 5,
    text: `"I found my dream home through this platform in just a few days! The process was smooth, and the listings were very accurate. Highly recommended!"`,
  },
  {
    name: "Michael Brown",
    image: ProfilePhoto,
    rating: 5,
    text: `"I found my dream home through this platform in just a few days! The process was smooth, and the listings were very accurate. Highly recommended!"`,
  },
];

export default function CustomerTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < testimonials.length - 4) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const visibleTestimonials = testimonials.slice(
    currentIndex,
    currentIndex + 4
  );

  return (
    <section className="w-full bg-white text-titles overflow-hidden">
      <div>
        <div className="flex items-center justify-center">
          <h2 className="flex items-center justify-center text-5xl font-extrabold text-center w-full mb-[16px]">
            Here Are Few Words From Customers
          </h2>
        </div>
        {/* Navigation buttons */}
        <div className="flex justify-end gap-6 mr-[87px] mb-[16px]">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="size-[65px] p-4 flex items-center justify-center bg-titles rounded-md disabled:opacity-50"
          >
            <ArrowLeft className="size-[32.5px] text-white" />
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex >= testimonials.length - 4}
            className="size-[65px] p-4 flex items-center justify-center bg-titles rounded-md disabled:opacity-50"
          >
            <ArrowRight className="size-[32.5px] text-white" />
          </button>
        </div>
      </div>

      {/* Testimonials grid with fade animation */}
      <div className="mx-[75px] relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
          >
            {visibleTestimonials.map((testimonial, idx) => (
              <article
                key={idx}
                className="h-auto border border-black rounded-[10px] p-5 flex flex-col"
              >
                {/* Stars */}
                <div className="flex space-x-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={37}
                      className={
                        i < testimonial.rating
                          ? "text-yellow-400 fill-yellow-400 mb-5"
                          : "text-[#E6E6E6] fill-none mb-5"
                      }
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="w-[265px] leading-7 text-[24px] text-primary">
                  {testimonial.text}
                </p>

                {/* User info */}
                <div className="flex items-center gap-x-3.5 mt-[40px]">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={54}
                    height={54}
                    className="rounded-full object-cover"
                  />
                  <span className="text-[20px] font-medium text-black">
                    {testimonial.name}
                  </span>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
