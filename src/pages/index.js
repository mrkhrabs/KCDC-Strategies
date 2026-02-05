import React, { useState } from "react";
import HeroSection from "../components/heroSection";
import InfoSection from "../components/infoSection";
import { Navbar } from "./../components/navbar";
import { Sidebar } from "./../components/sidebar";

import Image1 from "../images/design-notes.svg";
import Image2 from "../images/space.svg";
import InfoSectionLight from "../components/infoSectionLight";
import Services from "../components/services";
import Footer from "../components/footer";
import InfoSectionContact from "../components/infoSectionContact";
import aboutImage from "../images/AboutIcon.png";
import contactImage from "../images/ContactUs.png";
export const Home = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <Sidebar isOpen={isOpen} toggle={toggle} />
      <Navbar toggle={toggle} />
      <HeroSection />
      <InfoSectionLight
        image={aboutImage}
        id="about"
        subtitle="KCDC Strategies"
        text="Helps businesses share their stories in clear and engaging ways. Whether it’s a news release to announce a milestone, advertising copy that captures attention, user manuals that guide customers, catalogs that showcase products, or blogs that build thought leadership, We create content that connects. Our goal is to make every piece of communication professional, easy to understand, and tailored to your audience — so your message always makes the right impact."
      />
      {/* <InfoSectionLight
        image={Image2}
        id="discover"
        subtitle="Morbi iaculis enim"
        title="In hac habitasse"
        text="Phasellus porta sagittis sapien. Nam quis odio eu libero tempus rutrum. Suspendisse nec eros eget ex cursus rhoncus. Proin at velit quis ante pretium porta. Quisque pulvinar, elit et tincidunt ultricies, mauris odio luctus risus, vitae auctor elit risus a tortor. Nunc pulvinar purus id est rutrum vulputate. Mauris venenatis lectus vel nisi semper scelerisque."
        btnText="Explore"
      /> */}
      <Services />
      <InfoSectionContact
        image={contactImage}
        id="contact"
        subtitle="KCDC Strategies, Inc."
        title="Contact Us"
        text="Address: 10333 Summerview Cir, Riverview, FL 33578"
        contact="Founder/Owner: Doug Kalbach"
        company="KCDC Strategies, Inc."
        address="Address: 10333 Summerview Cir, Riverview, FL 33578"
        supervisor="Senior Account Manager: James Kalbach"
        contactnumber="cell: 813-205-3717"
        contactSup="cell: 813-360-7065"
        btnText="Read more"
      />
      <Footer />
    </>
  );
};
