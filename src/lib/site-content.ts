import hero1 from "@/assets/hero-1.jpg.asset.json";
import hero2 from "@/assets/hero-2.jpg.asset.json";
import hero3 from "@/assets/hero-3.jpg.asset.json";
import hero4 from "@/assets/hero-4.jpg.asset.json";
import pharma from "@/assets/industry-pharma.jpg.asset.json";
import glass from "@/assets/industry-glass.jpg.asset.json";
import engineering from "@/assets/industry-engineering.jpg.asset.json";
import paper from "@/assets/industry-paper.jpg.asset.json";
import agriculture from "@/assets/industry-agriculture.jpg.asset.json";
import multiple from "@/assets/industry-multiple.jpg.asset.json";
import work1 from "@/assets/work-1.jpg.asset.json";
import work2 from "@/assets/work-2.jpg.asset.json";
import work3 from "@/assets/work-3.jpg.asset.json";
import work4 from "@/assets/work-4.jpg.asset.json";
import work5 from "@/assets/work-5.jpg.asset.json";
import work6 from "@/assets/work-6.jpg.asset.json";
import work7 from "@/assets/work-7.jpg.asset.json";
import aboutStall from "@/assets/about-stall.jpg.asset.json";
import logo from "@/assets/logo.jpg.asset.json";

/** Everything below is the original Builder Exhibitions content, unchanged. */

export const ORIGINAL_SITE = "https://builderexhibitions.in";

export const logoImage = { src: logo.url, width: 2560, height: 1056 };
export const aboutImage = { src: aboutStall.url, width: 418, height: 235 };

export const heroSlides = [hero1.url, hero2.url, hero3.url, hero4.url];

export const about = {
  title: "About us",
  body: "At Builder Exhibitions Pvt Ltd., we specialize in designing and building creative stalls that enable brands to make a powerful impact at large commercial events, exhibitions, and trade shows. With a strong focus on innovation, aesthetics, and functionality, we transform empty spaces into engaging brand experiences that attract visitors and leave a lasting impression.",
  href: `${ORIGINAL_SITE}/about-us/`,
};

export const industries = [
  {
    name: "Pharma",
    text: "Seamless pharma events designed to connect, engage, and inspire professionals",
    image: pharma.url,
    href: `${ORIGINAL_SITE}/pharma/`,
  },
  {
    name: "Food Industry",
    text: "Engaging food industry events that showcase innovation, trends, and culinary excellence",
    image: hero2.url,
    href: `${ORIGINAL_SITE}/food/`,
  },
  {
    name: "Glass Industry",
    text: "Impactful glass industry events designed to showcase innovation and build powerful networks.",
    image: glass.url,
    href: `${ORIGINAL_SITE}/glass-industry/`,
  },
  {
    name: "Electrical & Electronics",
    text: "Impactful electrical and electronics industry events designed to showcase innovation and build powerful networks.",
    image: hero4.url,
    href: `${ORIGINAL_SITE}/electrical-and-electronics/`,
  },
  {
    name: "Engineering & Machinery",
    text: "Impactful engineering and machinery events designed to showcase innovation and build powerful networks.",
    image: engineering.url,
    href: `${ORIGINAL_SITE}/engineering-machinery/`,
  },
  {
    name: "Paper Industries",
    text: "Impactful paper industry events designed to showcase innovation and build powerful networks.",
    image: paper.url,
    href: `${ORIGINAL_SITE}/paper/`,
  },
  {
    name: "Agriculture",
    text: "Impactful agriculture industry events designed to showcase innovation and build powerful networks.",
    image: agriculture.url,
    href: `${ORIGINAL_SITE}/agriculture/`,
  },
  {
    name: "Multiple Industries",
    text: "Impactful multi-industry events designed to showcase innovation and build powerful networks.",
    image: multiple.url,
    href: `${ORIGINAL_SITE}/multiple-industries/`,
  },
];

export const creative = {
  title: "Creative Stalls That Stand Out",
  body: "We specialize in creating innovative and customized stalls for large commercial events. Our designs not only capture attention but also reflect your brand’s identity, ensuring maximum visitor engagement and long-lasting impact. From planning to flawless execution, we make your presence unforgettable",
  galleryHref: `${ORIGINAL_SITE}/gallery/`,
};

/** Original gallery order. Width and height are each photo's own pixel size. */
export const works = [
  { src: work1.url, width: 696, height: 391 },
  { src: work2.url, width: 738, height: 391 },
  { src: work3.url, width: 657, height: 316 },
  { src: engineering.url, width: 1280, height: 720 },
  { src: paper.url, width: 1280, height: 720 },
  { src: multiple.url, width: 1280, height: 720 },
  { src: glass.url, width: 1280, height: 720 },
  { src: work4.url, width: 539, height: 357 },
  { src: work5.url, width: 554, height: 311 },
  { src: work6.url, width: 564, height: 353 },
  { src: work7.url, width: 1280, height: 720 },
];

export const testimonials = [
  {
    quote:
      "We partnered with Builder Exhibitions for our exhibition stall, and the results were outstanding. The design was innovative, the execution flawless, and it truly helped our brand stand out. Their team is highly professional and reliable",
    name: "Priya Sharma",
    role: "Marketing Manager (Pharma Industry)",
  },
  {
    quote:
      "The team delivered exactly what we needed — a creative and engaging stall that attracted maximum visitors. From concept to setup, everything was handled with perfection. Highly recommended for large-scale events",
    name: "Rajesh Kumar",
    role: "Director (Food Industry)",
  },
];

export const contact = {
  address:
    "H.No. 7-1-77/2. Flat No:302, B Block, Star GBR PRK Enclave, Dharam Karam Road, Ameerpet, Hyderabad, Telangana, India -500016",
  phone: "+91 6305 732 124",
  phoneHref: "tel:+916305732124",
  email: "info@builderexhibitions.in",
  page: `${ORIGINAL_SITE}/contact-us/`,
};

export const socials = [
  { name: "Linkedin", href: "https://www.linkedin.com/company/109300152/" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61582501551469" },
  { name: "Instagram", href: "https://www.instagram.com/builder_exhibitions/" },
  { name: "Youtube", href: "https://www.youtube.com/@BuilderExhibitions" },
  { name: "Pinterest", href: "https://in.pinterest.com/builderexhibitions99/" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About us", href: "#about" },
  { label: "Industries", href: "#industries" },
  { label: "Gallery", href: "#works" },
  { label: "Contact Us", href: "#contact" },
];

export const copyright =
  "© 2025 All Copyrights Reserved Builder Exhibitions | Designed By nfoSoft Innovations";
