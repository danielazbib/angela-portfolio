// Global site content migrated from the Wix source site's Home and About pages.
// See MIGRATION_NOTES.md for a full record of what was carried over, corrected, or flagged.

const img = (path) => `https://static.wixstatic.com/media/${path}`;

export const contact = {
  email: "angelasanchez2019@gmail.com",
  linkedin: "http://www.linkedin.com/in/angela-fernanda-sanchez-2503b61ba",
  name: "Angela Fernanda Sanchez",
};

export const home = {
  heroImage: img(
    "26e8d4_6cea6fb34c1c47eda21ec84846548a26~mv2.jpg/v1/fill/w_1600,h_900,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/26e8d4_6cea6fb34c1c47eda21ec84846548a26~mv2.jpg"
  ),
  heading: "Angela Fernanda Sanchez and Her Work",
  subheading:
    "Creative & social marketing strategist crafting inclusive, culture-forward work for brands including The LEGO Group, NYC Department of Health, UBS, and Blue Cross Blue Shield.",
  ctaLabel: "Take a Look",
  ctaHref: "/about",
  // NOTE: the original Home page linked to a different resume PDF than the About page.
  // The About page's file is used site-wide as the single, most current resume link.
  resumeLabel: "Read Now",
};

export const about = {
  heading: "Hello! I am Angela Fernanda Sanchez!",
  intro: [
    "I am an Ecuadorian New Yorker and a creative, passionate about crafting diverse, inclusive work that reflects and resonates with all audiences. Growing up multicultural, I rarely saw myself represented on screens, and I\u2019m committed to being part of that change. My career is dedicated to creating a world where everyone can see themselves in the stories we tell.",
    "I'm currently part of the LEGO Graduate Program at The LEGO Group. In this rotational program, I\u2019ve had the opportunity to work across two key teams: Global Social and Brand Management. In these roles, I\u2019ve created content, partnered with creators and agencies, and contributed to the launch of digital paid and earned campaigns.",
    "Beyond LEGO, I\u2019ve worked with brands such as the Department of Health and Education, UBS, and Blue Cross Blue Shield, and gained agency experience with Publicis Groupe and Vanguard. Across every project, my goal remains the same: to create work that is inclusive and representative.",
  ],
  introImage: img(
    "26e8d4_67ac2fc23e7b494c97eaf579ee742b80~mv2.png/v1/crop/x_83,y_54,w_1255,h_852/fill/w_1200,h_816,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screenshot%202025-06-25%20at%209_25_47%E2%80%AFAM.png"
  ),
  funFactHeading: "Fun Fact \u2014 I Designed My Own Degree!",
  funFactImage: img(
    "26e8d4_ca942d064468478eaf175b62ee7c8293~mv2.png/v1/crop/x_453,y_216,w_2066,h_3586/fill/w_540,h_938,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_6202_heic.png"
  ),
  degreeHeading: "Strategic Marketing \u2014 Cultural and Media Insights",
  degreeBody:
    "As someone with multiple identities, I wanted to learn more about culture and how society communicates in this new, evolving multicultural world. I did so by studying culture through policy, anthropology, and communication through marketing and media. This led me to design my two areas of concentration: Strategic Marketing and Cultural and Media Insights.",
  resumeIntro: "Check Out My Resume",
  resumeLabel: "Read Now",
  resumeHref:
    "https://4bca2211-9f80-4287-8cd1-9c72ce67d5d1.filesusr.com/ugd/26e8d4_42b1f3c5f9594e3e95debbd4de50fbd9.pdf",
};

export const nav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work", to: "/work" },
];
