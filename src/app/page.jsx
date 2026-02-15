'use client'
import Cta from "@/app/ui/Cta";
import Div from "@/app/ui/Div";
import FunFact2 from "@/app/ui/FunFact/FunFact2";
import Hero5 from "@/app/ui/Hero/Hero5";
import LogoList from "@/app/ui/LogoList";
import MovingText from "@/app/ui/MovingText";
import PricingTableList from "@/app/ui/PricingTable/PricingTableList";
import SectionHeading from "@/app/ui/SectionHeading";
import ServiceList from "@/app/ui/ServiceList";
import TestimonialSlider from "@/app/ui/Slider/TestimonialSlider";
import Spacing from "@/app/ui/Spacing";
import VideoModal from "@/app/ui/VideoModal";
import aboutImg4 from '../../public/images/about_img_4.jpeg'
import Image from "next/image";

const heroSocialLinks = [
  {
    name: 'Behance',
    links: '/',
  },
  {
    name: 'Twitter',
    links: '/',
  },
];
const funfaceData = [
  {
    title: 'Successful Campaigns',
    factNumber: '120',
  },
  {
    title: 'Brands Scaled',
    factNumber: '35',
  },
  {
    title: 'Years Experience',
    factNumber: '6',
  },
  {
    title: 'Client Retention',
    factNumber: '98%',
  },
];

export default function MarketingAgencyHome() {
  return (
    <>
      {/* Start Hero Section */}
      <Hero5
        title="Scale Your Brand <br />With Smart Marketing"
        subtitle="Nexora is a growth-driven marketing agency helping ambitious brands scale through strategy, creative execution, and performance marketing."
        btnLink="contact"
        btnText="Book a Strategy Call"
        socialLinksHeading="Follow Us"
        heroSocialLinks={heroSocialLinks}
      />
      {/* End Hero Section */}

      {/* Start Video Block Section */}
      <Div className="cs-video_block_1_wrap">
        <Div className="container">
          <VideoModal
            videoSrc="https://youtu.be/Kv3a_4wRU9I?si=vrzxm3RUEouK0s3v"
            bgUrl="/images/video_bg_2.jpeg"
          />
        </Div>
      </Div>
      {/* End Video Block Section */}

      <Spacing lg="100" md="80" />
      <Div className="container" id="about">
        <Div className="row">
          <Div className="col-xl-5 col-lg-6">
            <Div className="cs-image_layer cs-style1">
              <Div className="cs-image_layer_in">
                <Image
                  src={aboutImg4}
                  alt="About"
                  className="w-100 cs-radius_15"
                />
              </Div>
            </Div>
            <Spacing lg="0" md="40" />
          </Div>
          <Div className="col-xl-5 offset-xl-1 col-lg-6">
            <SectionHeading
              title="Strategy-Driven. Results-Focused"
              subtitle="Why Choose Us"
            >
              <Spacing lg="30" md="20" />
              <p className="cs-m0">
                At Nexora, we don’t just run campaigns — we build growth systems.
                Our team combines strategy, creativity, and data to deliver measurable results across every digital channel.
              </p>
              <Spacing lg="15" md="15" />
              <p className="cs-m0">
                We focus on performance, brand positioning, and scalable marketing strategies that drive long-term success.
              </p>
              <Spacing lg="30" md="30" />
              <Div className="cs-separator cs-accent_bg"></Div>
              <Spacing lg="25" md="0" />
            </SectionHeading>
          </Div>
        </Div>
      </Div>


      {/* Start Services Section */}
      <Spacing lg="145" md="80" />
      <Div className="container" id="services">
        <SectionHeading
          title="Our core services"
          subtitle="Services"
          variant="cs-style1 text-center"
        />
        <Spacing lg="70" md="45" />
        <ServiceList />
      </Div>
      {/* End Services Section */}


      {/* Start FunFact Section */}
      <Spacing lg="150" md="80" />
      <Div className="container">
        <FunFact2
          data={funfaceData}
          variant="cs-no_shadow"
          bgUrl="/images/funfact_shape_bg.svg"
        />
      </Div>
      {/* End FunFact Section */}

      {/* Start Pricing Section */}
      <Spacing lg="145" md="80" />
      <Div className="container">
        <SectionHeading
          title="Flexible Growth <br/>Packages"
          subtitle="Pricing & Packaging"
        />
        <Spacing lg="85" md="40" />
        <PricingTableList />
      </Div>
      <Spacing lg="125" md="55" />
      {/* End Pricing Section */}

      {/* Start Testimonial Section */}
      <TestimonialSlider />
      {/* End Testimonial Section */}

      {/* Start MovingText Section */}
      <Spacing lg="125" md="70" />
      <MovingText text="Trusted By Growing Brands" />
      <Spacing lg="100" md="70" />
      {/* End MovingText Section */}

      {/* Start LogoList Section */}
      <Div className="container">
        <LogoList />
      </Div>
      <Spacing lg="130" md="80" />
      {/* End LogoList Section */}

      {/* Start CTA Section */}
      <Div className="container" id="contact">
        <Cta
          title="Let’s build a growth strategy <br />tailored to your goals."
          btnText="Book Your Free Strategy Call"
          btnLink="#"
          bgSrc="/images/cta_bg_3.jpeg"
        />
      </Div>
      {/* End CTA Section */}
    </>
  );
}
