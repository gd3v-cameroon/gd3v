import React, {useEffect, useState} from "react";
import GrowthPhases from "./GrowthPhases";
import "./section2.css";
import useObserver from "../../hooks/useObserver";
import { useTranslation } from "react-i18next";
const Inspiration = () => {

const {t} = useTranslation();

  const handleIntersect = (entry) => {
    const target = entry.target;
    let lineId = `${target
      .querySelector(".lineContainer")
      .getAttribute("data-linenum")}`;
    let icon = target
      .querySelector(".lineContainer")
      .querySelector(".indicatorIcon");
    const left = target.querySelector(".left-side");
    const right = target.querySelector(".right-side");
    document.getElementById(lineId).style.height = "100%";
    icon.style.scale = "1";
    left.style.scale = "1";
    right.style.scale = "1";
    left.style.opacity = "1";
    right.style.opacity = "1";
  };
  useEffect(() => {
    const elements = document.querySelectorAll(".growthphase");
    //console.log(elements);
    const {observer} = useObserver({
      components: elements,
      threshold: 0.4,
      onVisible: handleIntersect,
    });
    observer.observe();
    return () => {
      observer.disconnect();
    };
  });

  const phases = [
    {
      id: "line2",
      step: t("InspirationPhraseStep1"),
      title: t("InspirationPhraseTitle1"),
      description:
        t("InspirationPhraseDescription1"),
      icon: (className) => (
        <i className={`bi bi-lightbulb i border-0 ${className}`}></i>
      ),
      iconId: "icon2",
      image: null,
    },
    {
      id: "line3",
      step: t("InspirationPhraseStep2"),
      title: t("InspirationPhraseTitle2"),
      description:
        t("InspirationPhraseDescription2"),
      icon: (className) => (
        <i className={`bi bi-lightning i border-0 ${className}`}></i>
      ),
      iconId: "icon3",
    },
    {
      id: "line4",
      step: t("InspirationPhraseStep3"),
      title: t("InspirationPhraseTitle3"),
      description:
        t("InspirationPhraseDescription3"),
      icon: (className) => (
        <i className={`bi bi-mortarboard i border-0 ${className}`}></i>
      ),
      iconId: "icon4",
    },
    {
      id: "line5",
      step: t("InspirationPhraseStep4"),
      title: t("InspirationPhraseTitle4"),
      description:
        t("InspirationPhraseDescription4"),
      icon: (className) => (
        <i className={`bi bi-people i border-0 ${className}`}></i>
      ),
      iconId: "icon5",
      image: null,
    },
  ];

  return (
    <>
      <section className="container">
        <div className="pb-5 mb-5">
          <div className="d-flex align-items-center justify-content-center">
            <span className="fw-bold gt-6" style={{color: "#3399FF"}}>
              {t("InspirationFromInspiration")}
            </span>
          </div>
          <div className="d-flex align-items-center justify-content-center text-center">
            <span className="fw-bold gt-13 text-light">
              {t("InspirationTheGd3v")}
            </span>
          </div>
        </div>
        <div className="d-flex flex-column gap-3">
          {phases.map((phase, i) => (
            <GrowthPhases key={i} phase={phase} index={i} />
          ))}
        </div>
      </section>
      <hr className="my-8 mobile-my-10" style={{color: "rgb(32, 35, 38)"}} />
    </>
  );
};

export default Inspiration;
