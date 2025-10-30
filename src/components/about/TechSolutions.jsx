import React from "react";
import { useTranslation } from "react-i18next";

const TechSolutions = () => {
  // TechSolutions

  const {t} = useTranslation();

  return (
    <div className="pt-5 bg-dark">
      <div className="container d-flex flex-column align-items-center">
        <div className="col-7 text-center d-flex flex-column gap-4 wh-2 mobile-w-100 ipad-w-100 mobile-py-10">
          <h2 className="fw-bold text-light">
            <span className="text-primary ">{t("TechSolutionsTechnological")}</span> {t("TechSolutionsSolution")}
          </h2>
          <p>
            {t("TechSolutionsAtThe")}
            <span className="text-light fw-bold">
              {" "}
              {t("TechSolutionsconnected")}
            </span>
            , etc.
          </p>
          <p>
            {t("TechSolutionsWeFavor")}
            <span className="text-light fw-bold">
              {" "}
              {t("TechSolutionsReactNative")}{" "}
            </span>
            {t("TechSolutionsForthe")}
          </p>
        </div>
      </div>
      <div className="border-t-1 mt-4 border-secondary wh-2 mobile-d-none ipad-d-none">
        <div className="container d-flex flex-row">
          <div className="col-4 border-r-1 px-4 py-10  d-flex flex-column gap-4">
            <div className="bg-primary rounded-circle height-fit-content width-fit-content p-2">
              <div
                className="bg-primary rounded-circle border d-flex align-items-center justify-content-center"
                style={{height: "50px", width: "50px"}}
              >
                <i className="bi text-light bi-arrow-down-right"></i>
              </div>
            </div>
            <p style={{lineHeight: "2"}}>
              {t("TechSolutionsWeLike")}{" "}
              <span className="text-light fw-bold">
                {" "}
                {t("TechSolutionsTheUx")}{" "}
              </span>{" "}
              , {t("TechSolutionsThen")}
              <span className="text-light fw-bold">
                {" "}
                {t("TechSolutionsTheUi")}{" "}
              </span>{" "}
              {t("TechSolutionsToEnsure")}
            </p>
          </div>

          <div className="col-4 border-r-1 px-4 py-10  d-flex flex-column gap-4">
            <div className="bg-primary rounded-circle height-fit-content width-fit-content p-2">
              <div
                className="bg-primary rounded-circle border d-flex align-items-center justify-content-center"
                style={{height: "50px", width: "50px"}}
              >
                <i className="bi text-light bi-arrow-down-right"></i>
              </div>
            </div>
            <p style={{lineHeight: "2"}}>
              {t("TechSolutionsWeBelieve")}{" "}
              <span className="text-light fw-bold"> {t("TechSolutionsCollab")} </span> {t("TechSolutionsFromThe")}{" "}
              <span className="text-light fw-bold">{t("TechSolutionsKey")}</span> {t("TechSolutionsToRapid")}
              <span className="text-light fw-bold"> {t("TechSolutionsdevelopement")} </span> ,
              {t("TechSolutionsEnsuringThe")}
            </p>
          </div>

          <div className="col-4 px-4 py-10  d-flex flex-column gap-4">
            <div className="bg-primary rounded-circle height-fit-content width-fit-content p-2">
              <div
                className="bg-primary rounded-circle border d-flex align-items-center justify-content-center"
                style={{height: "50px", width: "50px"}}
              >
                <i className="bi text-light bi-arrow-down-right"></i>
              </div>
            </div>
            <p style={{lineHeight: "2"}}>
              {t("TechSolutionsTHisFirst")}{" "}
              <span className="text-light fw-bold">
                {" "}
                {t("TechSolutionsDefiningThe")}{" "}
              </span>{" "}
              {t("TechSolutionsOfYour")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechSolutions;
