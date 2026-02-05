import React from "react";
import {ServicesContainer, ServicesH1, ServicesWrapper, ServicesCard, ServicesIcon, ServicesH2, ServicesP} from "./ServicesElements";
import Icon1 from "../../images/space.svg"
import Icon2 from "../../images/online.svg"
import Icon3 from "../../images/real-time.svg"
import AdvertisingCopyIcon from "../../images/NewsReleaseIcon.png"
import NewsReleaseIcon from "../../images/NewsReleaseIcon2.png"
import UserManualIcon from "../../images/UserManualIcon.png"
import CatalogIcon from "../../images/CatalogIcon.png"
const Services = () => {
  return (
    <ServicesContainer id="services">
      <ServicesH1>Our Services</ServicesH1>
      <ServicesWrapper>
        <ServicesCard>
          <ServicesIcon src={NewsReleaseIcon} />
          <ServicesH2>News Releases</ServicesH2>
          <ServicesP>
          Clear, timely updates that keep stakeholders informed about company milestones, announcements, and achievements.
          </ServicesP>
        </ServicesCard>
        <ServicesCard>
          <ServicesIcon src={AdvertisingCopyIcon} />
          <ServicesH2>Advertising Copy</ServicesH2>
          <ServicesP>
           Engaging, persuasive content crafted to highlight products and services while strengthening brand identity.
          </ServicesP>
        </ServicesCard>
        <ServicesCard>
          <ServicesIcon src={UserManualIcon} />
          <ServicesH2>User Manuals</ServicesH2>
          <ServicesP>
            Step‑by‑step guides designed to help customers understand, operate, and maximize the value of your offerings.
          </ServicesP>
        </ServicesCard>
        <ServicesCard>
          <ServicesIcon src={Icon2} />
          <ServicesH2>Blog</ServicesH2>
          <ServicesP>
           Insightful articles and thought leadership pieces that share expertise, industry trends, and company perspectives.
          </ServicesP>
        </ServicesCard>
        <ServicesCard>
          <ServicesIcon src={CatalogIcon} />
          <ServicesH2>Catalogs</ServicesH2>
          <ServicesP>
            Organized product listings with detailed descriptions and visuals, making it easy for clients to explore and choose.
          </ServicesP>
        </ServicesCard>
        <ServicesCard>
          <ServicesIcon src={Icon3} />
          <ServicesH2>Other Web Content</ServicesH2>
          <ServicesP>
            Flexible space for FAQs, case studies, or additional resources tailored to diverse audience needs.
          </ServicesP>
        </ServicesCard>
      </ServicesWrapper>
    </ServicesContainer>
  );
};

export default Services;
