"use client";

import { motion } from "motion/react";
import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import ScrollAnimation from "@/components/ui/ScrollAnimation";

const PageHeader = ({
  title,
  imageSrc,
  imageAlt = "Page Illustration",
  icon1,
  icon2,
}) => {
  return (
    <section className="relative w-full max-h-96 flex items-center bg-[url('https://res.cloudinary.com/djmfhatti/image/upload/v1773862948/page-header_veth1t.jpg')] bg-cover bg-center bg-no-repeat pt-24 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-transparent pointer-events-none z-0"></div>

      {/* Icon 1 */}
      <motion.div
        animate={{
          y: [0, 30, 0],
          x: [0, -10, 0],
          rotate: [0, -10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-50 hidden xl:block z-0 w-28 h-28"
      >
        <Image
          src={
            icon1 || "https://cdn-icons-png.flaticon.com/512/2871/2871284.png"
          }
          alt="Top Decorative Icon"
          width={112}
          height={112}
          className="object-contain invert opacity-15"
        />
      </motion.div>

      {/* Icon 2 */}
      <motion.div
        animate={{
          x: [-40, 40, -40],
          y: [0, 15, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-10 left-40 hidden xl:block z-0 w-36 h-36"
      >
        <Image
          src={
            icon2 || "https://cdn-icons-png.flaticon.com/512/2871/2871284.png"
          }
          alt="Bottom Decorative Icon"
          width={144}
          height={144}
          className="object-contain invert opacity-15"
        />
      </motion.div>

      {/* Main Content */}
      <Container className="relative z-10 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left Side: White Dynamic Heading */}
          <div className="w-full">
            <ScrollAnimation direction="left" delay={0.1}>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-lg">
                {title}
              </h1>
            </ScrollAnimation>
          </div>

          {/* Right Side: Dynamic Illustration Image */}
          <div className="flex justify-center md:justify-end p-5">
            <ScrollAnimation direction="right" delay={0.2}>
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={450}
                height={450}
                className="object-contain"
                priority
              />
            </ScrollAnimation>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PageHeader;
