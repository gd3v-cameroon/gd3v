import "./section2.css";
import {useEffect} from "react";
import {useTranslation} from "react-i18next";

export default function Section2() {
  const {t} = useTranslation();

  useEffect(() => {
    const targetElement = document.getElementById("section2-1"); // Replace with the actual target element ID

    const options = {
      root: null, // Observe relative to viewport
      threshold: 0.5, // Trigger callback when 100% of target is visible
    };

    const observer = new IntersectionObserver(handleIntersection, options);

    // This function will trigger when the target element is in the viewport
    function handleIntersection(entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const path = document.querySelector("#logoSvg path");

          // Ensure that the path exists
          if (path) {
            const length = path.getTotalLength(); // Get total length of the path

            path.style.strokeDasharray = `${length}`;
            path.style.strokeDashoffset = `${length}`; // Start fully hidden

            // Animate the path after a small delay
            setTimeout(() => {
              document.getElementById("logoSvg").style.opacity = "1";
              path.style.transition = "stroke-dashoffset 10s linear";
              path.style.strokeDashoffset = "0"; // Animate to fully drawn
            }, 500);
          }

          // Stop observing after the animation starts
          observer.unobserve(targetElement);
        }
      });
    }

    // Start observing the target element
    observer.observe(targetElement);

    // Cleanup observer when the component unmounts or dependencies change
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <section id="section2" className="w-100 mt-5">
        <div
          id="section2-1"
          className="w-100 d-flex flex-row gap-5 align-items-center container tablet-w-100 ipad-w-100 mobil-w-100 mobile-flex-column ipad-flex-column justify-content-center moblie-my-3"
        >
          <div
            className="custom-section text-white col-6 ipad-w-100 mobile-w-100"
            data-aos="fade-up"
            data-aos-duration="2000"
            data-aos-once="true"
          >
            <div className="width-fit-content my-3">
              <span className="fw-bold gt-4 " style={{color: " #3399FF"}}>
                E-LEARNING
              </span>
            </div>
            <h2 className="display-4 fw-bold">
              <span className="text-primary">{t("codeLikeABoss")} </span>
              <br />
              <span className="text-light">{t("masterTechSkills")}</span>
            </h2>
            <br />
            <p className="gt-5 text-secondary">{t("stuckInTech")}</p>
            <p>
              <a
                target="_blank"
                href="https://eschuul.com/gd3v-multiversity-h6v3b"
                className="btn btn-primary text-light"
              >
                {t("enrollNow")}
              </a>
            </p>
          </div>
          <div
            className="br-2"
            style={{
              padding: "1px",
              background:
                "linear-gradient(-140deg, #3399ff8b 0%, #3399ff10 50%)",
            }}
          >
            <div
              className="p-3 br-2 lift- flex-grow-1 d-flex align-items-center justify-content-center"
              style={{
                backgroundColor: " black",
              }}
            >
              <svg
                id="logoSvg"
                width="458"
                height="458"
                viewBox="0 0 458 458"
                fill="none"
              >
                <defs>
                  <filter id="glow-filter">
                    <feGaussianBlur
                      in="SourceGraphic"
                      stdDeviation="10"
                      result="blur"
                    />{" "}
                    <feComposite
                      in="SourceGraphic"
                      in2="blur"
                      operator="over"
                    />
                    <feColorMatrix
                      values="0 0 0 0 1 0 0 0 0 0.8 0 0 0 0 0.5"
                      result="colorized"
                    />{" "}
                  </filter>

                  <linearGradient
                    id="paint0_linear_796_6"
                    x1="229"
                    y1="3"
                    x2="229"
                    y2="455"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#03011C" />
                    <stop offset="0.5" stopColor="#2393A2" />
                    <stop offset="1" stopColor="#F01FCF" />
                  </linearGradient>
                </defs>
                <path
                  d="M111.5 154.5V424C152.73 448.226 180.637 455.335 240 455C397.156 425.084 449.374 374.539 456 203C430.904 73.1133 386.134 27.13 240 3C90.784 25.6929 12.1845 94.568 2 219.5C57.8722 99.0615 112.782 69.1389 240 62.5C334.61 83.4188 365.504 116.719 393 203C379.904 337.186 335.528 368.933 229.5 394V214M111.5 154.5L229.5 92L347 154.5M111.5 154.5L229.5 214M347 154.5V305.5L229.5 363.5M347 154.5L229.5 214"
                  stroke="url(#paint0_linear_796_6)"
                  strokeWidth="1"
                  filter="url(#glow-filter)"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <hr className="my-8 mobile-my-10" style={{color: "rgb(32, 35, 38)"}} />
    </>
  );
}
