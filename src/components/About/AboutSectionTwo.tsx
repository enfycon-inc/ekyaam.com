import Image from "next/image";

const AboutSectionTwo = () => {
  return (
    <section id="mission-vision" className="bg-white py-14 md:py-16 lg:py-20">
      <div className="container">
        <div className="-mx-4 flex flex-wrap items-center">
          <div className="w-full px-4 lg:w-1/2">
            <div className="relative mx-auto mb-10 aspect-25/24 max-w-[460px] text-center lg:m-0">
              <Image
                src="/images/about/about-image-2.svg"
                alt="Ekyaam Technology mission and vision"
                fill
                className="drop-shadow-three"
              />
            </div>
          </div>
          <div className="w-full px-4 lg:w-1/2">
            <div className="max-w-[490px]">
              <div className="mb-8">
                <h3 className="mb-3 text-xl font-bold text-black sm:text-2xl">
                  Our Mission
                </h3>
                <p className="text-body-color text-base leading-relaxed font-normal sm:text-lg">
                  Deliver dependable software products, measurable digital
                  marketing growth, and vetted technical talent with honest
                  timelines, clean engineering, and transparent execution.
                </p>
              </div>
              <div className="mb-8">
                <h3 className="mb-3 text-xl font-bold text-black sm:text-2xl">
                  Our Vision
                </h3>
                <p className="text-body-color text-base leading-relaxed font-normal sm:text-lg">
                  Be a trusted Indian software and technology partner where
                  businesses turn for long-term application delivery, digital
                  growth, and engineering team building.
                </p>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-bold text-black sm:text-2xl">
                  Our Working Style
                </h3>
                <p className="text-body-color text-base leading-relaxed font-normal sm:text-lg">
                  Single-point accountability from architecture and sprint
                  delivery to SEO campaigns, IT staffing, and compliant
                  pan-India RPO onboarding.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionTwo;
