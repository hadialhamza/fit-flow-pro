import Image from "next/image";
import {
  Dumbbell,
  HeartPulse,
  Activity,
  Trophy,
  Apple,
  Timer,
} from "lucide-react";

const iconsMap = {
  feature1: Activity,
  feature2: Dumbbell,
  feature3: HeartPulse,
  feature4: Trophy,
  feature5: Apple,
  feature6: Timer,
};

const FeatureCard = ({ title, description, iconName, bgImage }) => {
  const Icon = iconsMap[iconName] || Activity;

  return (
    <div className="relative w-full max-w-[340px] aspect-[1.1/1] mx-auto group cursor-pointer mt-10">
      {/* Background Hexagon (Shadow) */}
      <div
        className="absolute inset-0 bg-[#E8E8E8]/60 transition-transform duration-500 ease-in-out group-hover:translate-x-3 group-hover:translate-y-3"
        style={{
          clipPath:
            "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
        }}
      ></div>

      {/* Slide-out Hover Image - Behind everything, slides to the right */}
      <div className="absolute top-1/2 right-[20%] w-[160px] h-[160px] -translate-y-1/2 translate-x-0 -z-10 transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100 group-hover:translate-x-[120px] group-hover:scale-110 pointer-events-none">
        <Image
          src={bgImage}
          alt={title || "Feature Image"}
          fill
          className="object-contain drop-shadow-2xl"
        />
      </div>

      {/* Main White Hexagon */}
      <div
        className="absolute inset-0 bg-white transition-all duration-500 ease-in-out group-hover:-translate-y-1 z-10 flex flex-col items-center justify-center p-6 text-center overflow-hidden"
        style={{
          clipPath:
            "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
        }}
      >
        <div className="transition-opacity duration-300 flex flex-col items-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-2 mt-4">
            {title}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed max-w-[200px]">
            {description}
          </p>
        </div>
      </div>

      {/* Floating Icon Circle on the Top-Left edge */}
      <div className="absolute top-[15%] left-0 -translate-x-4 w-[84px] h-[84px] bg-primary rounded-full flex items-center justify-center z-30 shadow-lg border-[3px] border-primary/20 transition-transform duration-500 group-hover:scale-110">
        <div className="w-16 h-16 rounded-full border-2 border-white/60 flex items-center justify-center">
          <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;
