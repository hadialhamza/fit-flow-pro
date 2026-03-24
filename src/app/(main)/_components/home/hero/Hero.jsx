import Container from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import HeroVideoBackground from "./HeroVideoBackground";

export default function Hero({ data }) {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center py-20 overflow-hidden">
      <HeroVideoBackground mediaUrl={data?.mediaUrl} mediaType={data?.mediaType} />

      {/* Decorative Dumbbell */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        <div className="hidden lg:block absolute bottom-10 -right-10 opacity-3">
          <div className=" translate-y-1/4 animate-in zoom-in-90 fade-in-100 duration-15000 direction-alternate repeat-infinite">
            <Image
              src="https://cdn-icons-png.flaticon.com/512/2871/2871284.png"
              alt="Decorative Dumbbell"
              width={400}
              height={400}
              className="object-contain brightness-0 invert -rotate-15"
            />
          </div>
        </div>
      </div>

      <Container className="relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="w-full lg:w-[50%]">
            <div className="flex flex-col items-start mb-8 text-left animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out fill-mode-both">
              {/* Badge */}
              <div className="relative inline-block mb-4 px-10 py-1.5 text-sm font-bold tracking-widest md:tracking-[0.15em] text-white uppercase bg-[url('/brush-stroke.png')] bg-size-[100%_100%] bg-no-repeat bg-center">
                Start Your Journey
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-white uppercase tracking-wider my-4 leading-[1.15]">
                {data?.title || "Transform Your Body, Mind, and Soul"}
              </h1>

              {/* Subtitle */}
              <p className="mt-5 text-base md:text-lg text-white/80 leading-relaxed max-w-[90%]">
                {data?.subtitle ||
                  "Join Fit-Flow Pro and experience the ultimate fitness journey. Our tailored programs are designed to help you achieve your goals and beyond."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 mt-8">
              <Link href="/login">
                <Button
                  variant="primary"
                  className="rounded-lg uppercase"
                  icon={<ArrowRight />}
                >
                  Get Started
                </Button>
              </Link>
              <Link href="/about-us">
                <Button
                  variant="outline"
                  className=" text-white rounded-lg uppercase"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
          {/* Right side is empty to showcase the background video */}
          <div className="hidden lg:block lg:w-[50%]"></div>
        </div>
      </Container>
    </section>
  );
}
