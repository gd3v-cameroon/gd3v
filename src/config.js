export const backendBaseUrl = "http://localhost:9000/api";
export const frontendAppBaseUrl = "http://localhost:5173";
export const backendAppBaseUrl = "http://localhost:9000";
export const adminEntry = `${frontendAppBaseUrl}/myvirtualschool/admin`;
export const virtualschoolURL = `https://virtual-school-website-qeoi.vercel.app/`;
export const formvalidatorDocumentationURL = `https://gdev-form-validator-ten.vercel.app/`;
const website_url = "http://localhost:5174";
const gd3v_assets_url = `http://localhost:5174`;
const eSchuul_website = "http://localhost:3000";
const gd3v_advert_video = `${gd3v_assets_url}/gd3v_advert_video.mp4`;
const gd3v_logo = `${gd3v_assets_url}/gd3v_logo.png`;
const gd3v_mini_logo = `${gd3v_assets_url}/gd3v_mini_logo.png`;
const gd3v_logo_svg = `${gd3v_assets_url}/gd3v_logo.svg`;
const eSchool_showcase = `${gd3v_assets_url}/eSchuul_showcase.svg`;
const eSchool_logo = `${gd3v_assets_url}/eSchool_logo.png`;
const gd3v_form_validator_showcase = `${gd3v_assets_url}/gd3v_form_validator_showcase.png`;
const intenscam_showcase = `${gd3v_assets_url}/intenscam_showcase.png`;
const website_showcase = `${gd3v_assets_url}/website_showcase.png`;
const ai_girl = `${gd3v_assets_url}/ai_girl.png`;
const gd3v_advert_girl = `${gd3v_assets_url}/gd3v_advert_girl.png`;
const gd3v_customer_advert_girl = `${gd3v_assets_url}/gd3v_customer_advert_girl.svg`;
const gd3v_patner_parrain = `${gd3v_assets_url}/gd3v_patner_parrain.png`;

const companies = {
  eSchuul: {
    name: "eSchuul",
    website: "http://localhost:3000",
    logo: eSchool_logo,
    showcase: eSchool_showcase,
    signup_url: "http://localhost:3000/signup/admin",
  },

  gd3v_form_validator: {
    name: "gd3v form validator",
    website: formvalidatorDocumentationURL,
    logo: gd3v_logo,
    showcase: gd3v_form_validator_showcase,
  }
};

export {
  website_url,
  gd3v_assets_url,
  eSchuul_website,
  gd3v_advert_video,
  gd3v_logo,
  gd3v_mini_logo,
  gd3v_logo_svg,
  eSchool_showcase,
  eSchool_logo,
  gd3v_form_validator_showcase,
  intenscam_showcase,
  website_showcase,
  ai_girl,
  gd3v_advert_girl,
  gd3v_customer_advert_girl,
  gd3v_patner_parrain,
  companies,
};
