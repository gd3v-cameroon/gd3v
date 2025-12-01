import "./footer.css";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import Aos from "aos";
import "aos/dist/aos.css";
import {Link} from "react-router-dom";

import {
  faTiktok,
  faWhatsapp,
  faTelegram,
  faFacebook,
  faUpwork,
  faLinkedin,
  faGithub,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import {useEffect} from "react";
import {useTranslation} from "react-i18next";
import {gd3v_logo} from "../../config";

export default function Footer() {
  const {t} = useTranslation();

  const LINKS = [""];
  const iconsAndLinks = [
    {
      icon: (
        <FontAwesomeIcon
          key="tiktok"
          className="socialMedia"
          style={{color: "rgb(0, 0, 90)"}}
          icon={faTiktok}
        />
      ),
      link: "https://www.tiktok.com/@gd3v_cameroun?is_from_webapp=1&sender_device=pc",
    },
    {
      icon: (
        <FontAwesomeIcon
          key="whatsapp"
          className="socialMedia text-success"
          icon={faWhatsapp}
        />
      ),
      link: "https://whatsapp.com/channel/0029Vb2tRgJBfxoDP6K2Di1S",
    },
    {
      icon: (
        <FontAwesomeIcon
          key="telegram"
          className="socialMedia text-info"
          icon={faTelegram}
        />
      ),
      link: "https://t.me/gd3vCameroon",
    },
    {
      icon: (
        <FontAwesomeIcon
          key="facebook"
          className="socialMedia text-primary"
          icon={faFacebook}
        />
      ),
      link: "https://www.facebook.com/profile.php?id=61574013251017",
    },
    {
      icon: (
        <FontAwesomeIcon
          key="linkedin"
          className="socialMedia text-info"
          icon={faLinkedin}
        />
      ),
      link: "https://www.linkedin.com/company/gd3v/",
    },
    {
      icon: (
        <FontAwesomeIcon
          key="youtube"
          className="socialMedia text-danger"
          icon={faYoutube}
        />
      ),
      link: "https://www.youtube.com/channel/UCRiiZseSiKoZwFUWdtuQEhQ",
    },
  ];

  const borderStyles = [
    {
      background: "linear-gradient(to bottom, rgb(203, 8, 122), blue)",
      borderRadius: "50%",
    },

    {
      background:
        "linear-gradient(to right, rgb(11, 225, 132), rgb(203, 8, 122))",
      borderRadius: "50%",
    },

    {
      background: "linear-gradient(to bottom, cyan, purple)",
      borderRadius: "50%",
    },

    {
      background: "linear-gradient(to left, lime, blue)",
      borderRadius: "50%",
    },

    {
      background: "linear-gradient(to right, violet, cyan)",
      borderRadius: "50%",
    },

    {
      background: "linear-gradient(to bottom, purple, aqua)",
      borderRadius: "50%",
    },
  ];
  const halfLength = Math.floor(iconsAndLinks.length / 2); // Pre-calculate half length
  const animationDirections = ["fade-up", "fade-down"]; // Pre-define directions

  // Pre-calculate an array of delays
  const iconDelays = [2500, 1500, 500, 0, 1000, 2000];
  useEffect(() => {
    Aos.init({duration: 500});
  }, []);
  return (
    <footer>
      <div className="container">
        <div className="socialMediaSection" id="socials">
          {iconsAndLinks.map((item, index) => (
            <div
              style={borderStyles[index]}
              key={index}
              data-aos={
                index < halfLength
                  ? animationDirections[0]
                  : animationDirections[1]
              }
              data-aos-delay={iconDelays[index]}
              data-aos-once="true"
              className={index === 0 ? "delayedIcon" : ""} // Alternate direction every other icon
            >
              {/* <div className="socialIconHolder">{item.icon}</div> */}
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{textDecoration: "none"}}
              >
                <div className="socialIconHolder">{item.icon}</div>
              </a>
            </div>
          ))}
        </div>
        <div id="footerSection2">
          <div id="footerSection2Left" data-aos="fade-up" data-aos-once="true">
            <img
              src={gd3v_logo}
              alt="gdev"
              className="tablet-height-100 mobile-height-100"
              style={{height: "150px"}}
            />
            <p className="wh-2 gt-4">{t("bridgeTheTechGap")}</p>
          </div>

          <div id="footerSection2Right" className="width-fit-content">
            <ul>
              <li className="text-white gt-5">{t("company")}</li>

              <Link className="text-decoration-none gt-2" to={"/about-us"}>
                <li className="wh-2 fw-normal gt-4">{t("AboutUs")}</li>
              </Link>
              <Link className="text-decoration-none gt-2" to={"/contact"}>
                <li className="wh-2 fw-normal gt-4">{t("ContactUs")}</li>
              </Link>
            </ul>
            <ul className="wh-2 fw-normal gt-5">
              <li className="text-white gt-5">Resources</li>

              <li>
                <a
                  href="https://veli.gd3v.com"
                  target="_blank"
                  className="gt-4 text-decoration-none wh-2"
                >
                  Veli
                </a>
              </li>
              <li>
                {" "}
                <a
                  href="https://eschuul.com"
                  target="_blank"
                  className="gt-4 text-decoration-none wh-2"
                >
                  eschuul
                </a>
              </li>
            </ul>
            <ul className="wh-2 fw-normal gt-5">
              <li className="text-white gt-5">Contact</li>

              <li className="gt-4">email: hello@gd3v.com</li>
              <li className="gt-4">call1: +237 679 04 18 37</li>
              <li className="gt-4">call2: +237 679 04 18 37</li>
              <li className="gt-4">whatsapp: +237 679 04 18 37</li>
            </ul>
            <ul className="wh-2 fw-normal gt-5">
              <li className="text-white gt-5">{t("training")}</li>

              <li className="gt-4">Design</li>
              <li className="gt-4">{t("mobileDev")}</li>
              <li className="gt-4">{t("webDev")}</li>
              <li className="gt-4">{t("programmingBasics")}</li>
            </ul>
          </div>
        </div>
        <hr />
        <div id="footerSection3">
          <p className="wh-2 gt-5">&copy;{t("allRightReserved")}</p>
        </div>
      </div>
    </footer>
  );
}
