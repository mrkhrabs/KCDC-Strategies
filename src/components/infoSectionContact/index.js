import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../App.css";
import { InfoContainer, InfoWrapper, Subtitle, Title } from "./infoElements";
import { ButtonBasicInv } from "../ButtonElements";

export const InfoSectionContact = ({
  id,
  title,
  subtitle,
  text,
  image,
  contact,
  company,
  address,
  supervisor,
  contactnumber,
  contactSup,
  btnText,
}) => {
  return (
    <>
      <InfoContainer id={id} className="bg-white">
        <InfoWrapper>
          <div className="row expand-row gx-5">
            <div className="col-lg-6 col-sm-12 img-wrap">
              <img src={image} alt="" className="fit-img"></img>
            </div>
            <div className="col-lg-6 col-sm-12 my-auto">
              <Title className="text-black mb-1">{title}</Title>
              <Subtitle>{subtitle}</Subtitle>
              <p className="text-black mb-1">{contact}</p>
              <p className="text-black mb-1">{address}</p>
              <p className="text-black mb-1">{contactnumber}</p>
              <p className="text-black mb-1">{supervisor}</p>
              <p className="text-black mb-1">{contactSup}</p>
              {/* <ButtonBasicInv to="" primary="false" dark="true" className="mx-auto">
                {btnText}
              </ButtonBasicInv> */}
            </div>
          </div>
        </InfoWrapper>
      </InfoContainer>
    </>
  );
};

export default InfoSectionContact;

