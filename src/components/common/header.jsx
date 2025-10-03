//import bootstrap

import "./header.css";
import {Link} from "react-router-dom";
import SEOHelmet from "./helmet";
import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import LanguageSwitcher from "./languageSwitcher";
import {companies, formvalidatorDocumentationURL, gd3v_logo} from "../../config";
//create header component
function Header() {
  const [sideNav, setSideNav] = useState(false);

  const {t} = useTranslation();

  useEffect(() => {
    window.scrollTo({top: 0, behavior: "instant"});
  }, []);
  return (
    <>
      <nav
        className="header py-2 fixed-top mobile-px-2 border-b-1 "
        style={{borderColor: "rgb(32, 35, 38)"}}
      >
        <div className="container d-flex flex-row align-items-center justify-content-between gap-5">
          {" "}
          <Link to="/" className="nav-link " id="page" aria-current="page">
            <img
              className="img-responsive"
              id="logo"
              src={gd3v_logo}
              alt="logo"
            />
          </Link>
          <div
            className="d-flex flex-row align-items-center gap-3 px-3 lift-2 rounded-pill bg-dark cursor-ptr  desktop-d-none laptop-d-none"
            onClick={() => {
              setSideNav("showSideNav");
            }}
          >
            <i className="bi bi-list text-light fw-bold gt-15"></i>
            <span className="text-light">Menu</span>
          </div>
          <div
            className={`d-flex flex-row align-items-center justify-content-between flex-grow-1 gap-3 tablet-d-none ipad-d-none mobile-d-none ${sideNav}`}
          >
            <div className="w-100 my-2  d-none tablet-d-block ipad-d-block mobile-d-block">
              <i
                className="bi bi-chevron-right text-light cursor-ptr gt-12 rounded-circle d-flex align-items-center justify-content-center border-b-2 border-l-2 sideCloser border-color-jira"
                onClick={() => setSideNav("hideSideNav")}
              ></i>
            </div>

            <div className="d-flex flex-row mobile-flex-column mobile-h-1  gap-4 align-items-center">
              <Link
                className="text-decoration-none wh-2 tablet-px-4 ipad-px-4 mobile-px-4 gt-4 fw-bold  p-2 br-2 hover-bg-secondary tablet-m-0 ipad-m-0 mobile-m-0"
                aria-current="page"
                to="/"
              >
                {t("home")}
              </Link>
              <Link
                className="text-decoration-none wh-2 tablet-px-4 ipad-px-4 mobile-px-4 gt-4 fw-bold  p-2 br-2 hover-bg-secondary tablet-m-0 ipad-m-0 mobile-m-0"
                aria-current="page"
                to="/contact"
              >
                {t("ContactUs")}
              </Link>
              <Link
                className="text-decoration-none wh-2 tablet-px-4 ipad-px-4 mobile-px-4 gt-4 fw-bold p-2 br-2 hover-bg-secondary"
                aria-current="page"
                to="/about-us"
              >
                {t("AboutUs")}
              </Link>
              <Link
                className="text-decoration-none wh-2 tablet-px-4 ipad-px-4 mobile-px-4 gt-4 fw-bold  p-2 br-2 hover-bg-secondary tablet-m-0 ipad-m-0 mobile-m-0"
                aria-current="page"
                to="/FAQ"
              >
                {/* {t("ContactUs")} */}
                FAQ
              </Link>
              <a
                className="text-decoration-none wh-2 gt-4 tablet-px-4 ipad-px-4 mobile-px-4 fw-bold p-2 br-2 hover-bg-secondary me-5 tablet-m-0 ipad-m-0 mobile-m-0"
                href={formvalidatorDocumentationURL}
                translate="no"
                target="_blank"
              >
                gdev_form_validator
              </a>
            </div>

            <div className="d-flex flex-row mobile-flex-column mobile-h-100 gap-3 align-items-center">
              <a
                target="_blank"
                href="/myvirtualschool/signin/trainee/Gd3v university/YUEIU-RT-YIOJOIT8ORE[]THTOIJ8H_87623FECWUDVSYRTFDT7W6EFKSDYS80W43"
                className="btn btn-success gt-4 fw-bold flex-shrink-0 tablet-mx-4 ipad-mx-4 mobile-mx-4"
              >
                {t("startLearning")} ?
              </a>
              <a
                href={companies.eSchuul.signup_url}
                target="_blank"
                className="btn bg-light vs_create_hero_btn  gt-4 fw-bold flex-shrink-0 tablet-mx-4 ipad-mx-4 mobile-mx-4"
                style={{textDecoration: "none"}}
              >
                {t("CreateASkul")}
              </a>

              <div className="mobile-d-none ipad-d-none">
                <LanguageSwitcher />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;
