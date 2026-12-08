import SectionTitle from "../Common/SectionTitle";
import SingleFeature from "./SingleFeature";
import featuresData from "./featuresData";

const Features = () => {
  return (
    <>
      <section id="services" className="bg-white py-14 md:py-16 lg:py-20">
        <div className="container">
          <SectionTitle
            title="Our Core Services"
            paragraph="Practical technology delivery across custom software development, digital marketing, IT staffing, and Recruitment Process Outsourcing (RPO)."
            center
            mb="60px"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuresData.map((feature) => (
              <SingleFeature key={feature.id} feature={feature} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Features;
