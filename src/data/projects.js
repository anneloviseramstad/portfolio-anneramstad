import polkadotImg from "@/assets/polkadot.PNG";
import socialsphereImg from "@/assets/socialsphere.PNG";
import nextbidImg from "@/assets/nextbid.PNG";

export const projects = [
  {
    slug: "polkadot",
    title: "Polkadot",
    image: polkadotImg,
    caption: "Homepage of the Polkadot eCommerce store",
    liveUrl: "https://polkadotshop.netlify.app/",
    githubUrl:
      "https://github.com/anneloviseramstad/polkadot/blob/main/README.md",
    content: `
Polkadot is a fully responsive eCommerce front-end application built with Vue 3
as part of a JavaScript framework assignment. The goal of the project was to apply
core Vue concepts such as component-based architecture, state management,
routing, and API integration.

The application consumes data from the Noroff Online Shop API and includes a
complete shopping flow, from browsing products to checkout success.
`,
    images: [{ src: polkadotImg, caption: "Homepage screenshot" }],
  },
  {
    slug: "socialsphere",
    title: "Socialsphere",
    image: socialsphereImg,
    caption: "Authentication interface of the Socialsphere app",
    liveUrl: "https://socialsphere-app.netlify.app/",
    githubUrl:
      "https://github.com/anneloviseramstad/css-frameworks/blob/css-frameworks/README.md",
    content: `
SocialSphere is a responsive front-end social media application built as part of
a CSS frameworks assignment. The goal of the project was to apply Tailwind CSS to create a structured, responsive, and scalable user interface.
`,
    images: [{ src: socialsphereImg, caption: "Feed interface screenshot" }],
  },
  {
    slug: "nextbid",
    title: "NextBid",
    image: nextbidImg,
    caption: "Home page of the NextBid app",
    liveUrl: "https://nextbidapp.netlify.app/",
    githubUrl:
      "https://github.com/anneloviseramstad/nextbid/blob/main/README.md",
    content: `
NextBid is a web application designed to manage, post, and bid on listings.
The project focuses on building a functional, user-driven platform with
clear separation of concerns and reusable components.
`,
    images: [{ src: nextbidImg, caption: "Listing overview screenshot" }],
  },
];
