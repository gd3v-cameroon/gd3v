import React from "react";
import { useTranslation } from "react-i18next";

const VisionAndMission = () => {

  const {t} = useTranslation();

  return (
    <div className="py-5">
      <div className="container d-flex flex-row gap-5 mobile-flex-column ipad-flex-column">
        <div className="col-6 mobile-w-100 ipad-w-100">
          <div className="d-flex align-items-center gap-3">
            <span className="display-3 text-primary fw-bolder">01</span>
            <span className="fw-bolder text-light gt-13 ">Vision</span>
          </div>
          <p className="gt-8 wh-3 text-justify">
{t("VisionAndMissionVision")}
          </p>
        </div>

        <div className="col-6 mobile-w-100">
          <div className="d-flex align-items-center gap-3">
            <span className="display-3 text-primary fw-bolder">02</span>
            <span className="fw-bolder text-light gt-13">Mission</span>
          </div>
          <p className="gt-8 wh-3 text-justify">
            
            {t("VisionAndMissionMission")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VisionAndMission;
