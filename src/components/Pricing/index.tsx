import SectionTitle from "../Common/SectionTitle";
import OfferList from "./OfferList";
import PricingBox from "./PricingBox";

const Pricing = () => {
  return (
    <section
      id="engagement-models"
      className="bg-gray-light relative z-10 py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <SectionTitle
          title="Flexible Engagement Models"
          paragraph="Choose technical consultant staffing, embedded Recruitment Process Outsourcing (RPO), or dedicated engineering pods tailored for pan-India hiring."
          center
          width="665px"
        />

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          <PricingBox
            badge="Consultant Staffing"
            packageName="Contract & C2H"
            subtitle="Deploy pre-vetted Indian technology consultants quickly with optional permanent conversion."
          >
            <OfferList text="48–72 hour vetted shortlists" status="active" />
            <OfferList text="On-site, hybrid & remote India" status="active" />
            <OfferList text="PF, ESI & GST compliant payroll" status="active" />
            <OfferList text="Flexible C2H absorption terms" status="active" />
            <OfferList text="Background-verified onboarding" status="active" />
          </PricingBox>
          <PricingBox
            badge="Most Popular for Scale"
            packageName="Enterprise & Project RPO"
            subtitle="Dedicated Ekyaam recruiters embedded within your talent team for direct permanent hiring."
            featured
          >
            <OfferList text="End-to-end hiring funnel ownership" status="active" />
            <OfferList text="Technical screening under your brand" status="active" />
            <OfferList text="Notice-period & offer-drop tracking" status="active" />
            <OfferList text="Hiring velocity & SLA reporting" status="active" />
            <OfferList text="Pan-India sprint & GCC scaling" status="active" />
          </PricingBox>
          <PricingBox
            badge="Managed Capacity"
            packageName="Dedicated Tech Pods"
            subtitle="Cross-functional engineering squads assembled across India for sustained product delivery."
          >
            <OfferList text="Full-stack, Cloud, Data & QA roles" status="active" />
            <OfferList text="Coordinated multi-role onboarding" status="active" />
            <OfferList text="Dedicated account & delivery lead" status="active" />
            <OfferList text="Rapid replacement guarantee" status="active" />
            <OfferList text="Pan-India Tier-1 & Tier-2 reach" status="active" />
          </PricingBox>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 z-[-1]">
        <svg
          width="239"
          height="601"
          viewBox="0 0 239 601"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            opacity="0.3"
            x="-184.451"
            y="600.973"
            width="196"
            height="541.607"
            rx="2"
            transform="rotate(-128.7 -184.451 600.973)"
            fill="url(#paint0_linear_93:235)"
          />
          <rect
            opacity="0.3"
            x="-188.201"
            y="385.272"
            width="59.7544"
            height="541.607"
            rx="2"
            transform="rotate(-128.7 -188.201 385.272)"
            fill="url(#paint1_linear_93:235)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_93:235"
              x1="-90.1184"
              y1="420.414"
              x2="-90.1184"
              y2="1131.65"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" />
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_93:235"
              x1="-159.441"
              y1="204.714"
              x2="-159.441"
              y2="915.952"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" />
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
};

export default Pricing;
