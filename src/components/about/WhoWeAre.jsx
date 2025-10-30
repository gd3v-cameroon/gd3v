import React from "react";
import { useTranslation } from "react-i18next";

const WhoWeAre = () => {

  const {t}= useTranslation();

  return (
    <div className="py-5" style={{backgroundColor: " black"}}>
      <div className="container d-flex flex-column align-items-center py-5">
        <h2 className="text-light fw-bold  my-4">{t("WhoWeAreWhoWeAre")}</h2>
        <div className="gt-9 d-flex flex-column gap-3 col-9 text-start wh-3 mobile-w-100 ipad-w-100 mobilt-gt-7">
          <p
            className="text-lighter"
            style={{textAlign: "justify", lineHeight: "40px"}}
          >
            {t("GdevIs")}
            <span className="text-light">{t("WhoWeAreYoungAnd")}</span>, {t("WhoWeAreBasedIn")}{" "}
            <span className="text-light">{t("WhoWeAreSmartAndFlexible")}</span>
            , {t("WhoWeAreDesignedTo")}
          </p>
          <p
            className="text-lighter"
            style={{textAlign: "justify", lineHeight: "40px"}}
          >
            {t("WeAreATeamOf")} <span className="text-light">{t("WhoWeAreDevelopers")}</span>,{" "}
            <span className="text-light">{t("WhoWeAreDesigner")}</span>, {t("and")}{" "}
            <span className="text-light">{t("WhoWeAreProjectMangers")}</span>, {t("WhoWeAreAllExpert")}
          </p>

          <p
            className="text-lighter"
            style={{textAlign: "justify", lineHeight: "40px"}}
          >
            {t("WhoWeAreWhether")} <span className="text-light">{t("WhoWeAreGrowingStartup")}</span>{" "}
            {t("WhoWeAreOrAnd")} <span className="text-light">{t("WhoWeAreEstablished")}</span>{" "}
            {t("WhoWeAreLookingTo")}{" "}
            <span className="text-light">{t("WhoWeAreTurnYour")}</span> {t("WhoWeAreIntoConcrete")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhoWeAre;
