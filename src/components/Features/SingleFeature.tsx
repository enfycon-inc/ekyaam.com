import { Feature } from "@/types/feature";

const SingleFeature = ({ feature }: { feature: Feature }) => {
  const { icon, title, paragraph } = feature;
  return (
    <div className="w-full">
      <div className="border-stroke-stroke hover:shadow-one h-full rounded-xs border bg-[#FCFCFC] p-7 transition duration-200">
        <div className="bg-primary/10 text-primary mb-6 flex h-[60px] w-[60px] items-center justify-center rounded-md">
          {icon}
        </div>
        <h3 className="mb-3 text-xl font-bold text-black">
          {title}
        </h3>
        <p className="text-body-color text-base leading-relaxed font-normal">
          {paragraph}
        </p>
      </div>
    </div>
  );
};

export default SingleFeature;
