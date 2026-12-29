// import React from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub, FaYoutube } from "react-icons/fa";
// import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

// const socialLinks = [
//   { name: "Facebook", url: "https://www.facebook.com/share/1HwsQpAfbm/", icon: FaFacebookF, color: "text-[#1877F2]" },
//   { name: "Instagram", url: "https://www.instagram.com/debox_technology?igsh=N3g2eXZ6eWZxNDg%3D", icon: FaInstagram, color: "text-[#E4405F]" },
//   { name: "LinkedIn", url: "https://www.linkedin.com/company/debox-technology/", icon: FaLinkedinIn, color: "text-[#0A66C2]" },
//   { name: "GitHub", url: "https://github.com/deboxtechnologyy", icon: FaGithub, color: "text-[#181717]" },
//   { name: "YouTube", url: "https://www.youtube.com/@deboxtechnology", icon: FaYoutube, color: "text-[#FF0000]" },
// ];

// const footerSections = [
//   {
//     title: "WEBSITE SERVICES",
//     links: [
//       { name: "Website Development", path: "/services/website-development" },
//       { name: "Website Maintenance", path: "/services/website-maintenance" },
//       { name: "Search Engine Optimization", path: "/services/search-engine-optimization" },
//       { name: "Advertisment", path: "/services/advertisement" },
//     ],
//   },
//   {
//     title: "COMPANY",
//     links: [
//       { name: "Home", path: "/" },
//       { name: "About", path: "/about" },
//       { name: "Careers", path: "/career-page" },
//       { name: "Our Team", path: "/our-team" },
//     ],
//   },
//   {
//     title: "RESOURCES",
//     links: [
//       { name: "Technology", path: "/technology" },
//       { name: "Blog", path: "/blog" },
//       { name: "Contact", path: "/contact" },
//     ],
//   },
//   {
//     title: "OTHER SERVICES",
//     links: [
//       { name: "Social Media Marketing", path: "/services/social-media-marketing" },
//       { name: "Graphic Design", path: "/services/graphic-design" },
//       { name: "Google Listing", path: "/services/google-listing" },
//       { name: "Custom Software Development", path: "/services/google-listing" },

//     ],
//   },
// ];

// const fade = {
//   initial: { opacity: 0, y: 20 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true },
//   transition: { duration: 0.5 },
// };

// const ContactBlock = ({ icon: Icon, children }) => (
//   <div className="flex gap-4 p-6 lg:p-8 bg-zinc-800 border border-zinc-900 hover:border-[#4795fe] transition-colors">
//     <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#4795fe]">
//       <Icon className="w-4 h-4 text-[#4795fe]" />
//     </span>
//     <div className="space-y-2 text-sm leading-relaxed text-gray-400 min-w-0 break-words">{children}</div>
//   </div>
// );

// const Footer = () => (
//   <footer className="relative bg-black text-white overflow-hidden border-t-2 border-[#4795fe]">
//     <div
//       className="absolute inset-0 opacity-10 pointer-events-none [mask-image:linear-gradient(to_bottom,black,transparent_60%)]"
//       style={{ backgroundImage: "linear-gradient(#4795fe 1px, transparent 1px), linear-gradient(90deg, #4795fe 1px, transparent 1px)", backgroundSize: "50px 50px" }}
//     />
//     <motion.div {...fade} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
//       {/* Brand + social */}
//       <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10">
//         <div>
//           <img src="/logo/footer-logo.png" alt="Debox Technology" className="w-40 sm:w-48 lg:w-56 object-contain" />
//           <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-xl -mt-6">
//             Building the future of digital innovation, one solution at a time.
//           </p>
//         </div>
//         <div className="flex flex-wrap gap-3">
//           {socialLinks.map(({ name, url, icon: Icon, color }) => (
//             <a
//               key={name}
//               href={url}
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label={name}
//               title={name}
//               className={`flex h-11 w-11 items-center justify-center rounded-full bg-white transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4795fe] ${color}`}
//             >
//               <Icon className="h-5 w-5" />
//             </a>
//           ))}
//         </div>
//       </div>

//       {/* Links */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 py-10 sm:py-14 border-t border-zinc-800">
//         {footerSections.map((section) => (
//           <div key={section.title} className="border-l border-zinc-800 pl-4 sm:pl-6 hover:border-[#4795fe] transition-colors">
//             <h3 className="text-[rgb(71,149,254)] text-sm font-bold mb-5 tracking-widest">{section.title}</h3>
//             <ul className="space-y-3">
//               {section.links.map((link) => (
//                 <li key={link.path}>
//                   <Link to={link.path} className="inline-block text-sm text-gray-400 hover:text-white hover:translate-x-1 transition-all">
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         ))}
//       </div>

//       {/* Contact + addresses */}
//       <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr_1fr] gap-4">
//         <ContactBlock icon={FiMail}>
//           <p><a href="mailto:info@deboxtechnology.com" className="hover:text-white">info@deboxtechnology.com</a></p>
//           <p className="flex gap-2 items-start">
//             <FiPhone className="mt-1 shrink-0 text-[#4795fe]" />
//             <span>
//               <a href="tel:+919708455757" className="hover:text-white">+91-97084 55757</a><br />
//               <a href="tel:+911206502774" className="hover:text-white">+91-12065 02774</a>
//             </span>
//           </p>
//         </ContactBlock>
//         <ContactBlock icon={FiMapPin}>
//           <p>MAIN OFFICE ADDRESS - </p>
//           <p>OFFICE NO. 1529, 15Th FLOOR, GALAXY DIAMOND PLAZA, SECTOR 4, GREATER NOIDA LINE RD, GREATER NOIDA, NOIDA, UTTAR PRADESH - 201016</p>
//         </ContactBlock>
//         <ContactBlock icon={FiMapPin}>
//           <p>ALTERNATE ADDRESS - </p>
//           <p>BAKARGANJ LAHERIASARAI DARBHANGA <br /> BIHAR - 846001</p>
//         </ContactBlock>
//       </div>

//       {/* Bottom bar */}
//       <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-10 pt-8 border-t border-zinc-800 text-center">
//         <p className="text-gray-500 text-sm">© 2020 Debox Technology. ALL RIGHTS RESERVED.</p>
//         <Link to="/policy/privacyPolicy" className="text-xs text-gray-600 hover:text-[#4795fe]">Privacy policy</Link>
//       </div>
//     </motion.div>
//   </footer>
// );

// export default Footer;

import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaYoutube,
} from "react-icons/fa";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import WordReveal from "../common-component/WordReavel";

const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/1HwsQpAfbm/",
    icon: FaFacebookF,
    color: "text-[#1877F2]",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/debox_technology?igsh=N3g2eXZ6eWZxNDg%3D",
    icon: FaInstagram,
    color: "text-[#E4405F]",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/company/debox-technology/",
    icon: FaLinkedinIn,
    color: "text-[#0A66C2]",
  },
  {
    name: "GitHub",
    url: "https://github.com/deboxtechnologyy",
    icon: FaGithub,
    color: "text-[#181717]",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@deboxtechnology",
    icon: FaYoutube,
    color: "text-[#FF0000]",
  },
];

const footerSections = [
  {
    title: "WEBSITE SERVICES",
    links: [
      { name: "Website Development", path: "/services/website-development" },
      { name: "Website Maintenance", path: "/services/website-maintenance" },
      {
        name: "Search Engine Optimization",
        path: "/services/search-engine-optimization",
      },
      { name: "Advertisment", path: "/services/advertisement" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
      { name: "Careers", path: "/career-page" },
      { name: "Our Team", path: "/our-team" },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      { name: "Technology", path: "/technology" },
      { name: "Blog", path: "/blog" },
      { name: "Contact", path: "/contact" },
    ],
  },
  {
    title: "OTHER SERVICES",
    links: [
      {
        name: "Social Media Marketing",
        path: "/services/social-media-marketing",
      },
      { name: "Graphic Design", path: "/services/graphic-design" },
      { name: "Google Listing", path: "/services/google-listing" },
      {
        name: "Custom Software Development",
        path: "/services/custom-software-development",
      },
    ],
  },
];

const fade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const ContactBlock = ({ icon: Icon, children }) => (
  <div className="flex gap-4 p-6 lg:p-8 bg-zinc-800 border border-zinc-900 hover:border-[#4795fe] transition-colors">
    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#4795fe]">
      <Icon className="w-4 h-4 text-[#4795fe]" />
    </span>
    <div className="space-y-2 text-sm leading-relaxed text-gray-400 min-w-0 break-words">
      {children}
    </div>
  </div>
);

const Footer = () => (
  <footer className="relative bg-black text-white overflow-hidden border-t-2 border-[#4795fe]">
    <motion.div
      {...fade}
      className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
    >
      {/* Brand + social */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10">
        <div>
          <img
            src="/logo/footer-logo.png"
            alt="Debox Technology"
            className="w-40 sm:w-48 lg:w-56 object-contain"
          />
          <WordReveal
            text="Building the future of digital innovation, one solution at a time."
            className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-xl -mt-6"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          {socialLinks.map(({ name, url, icon: Icon, color }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              title={name}
              className={`flex h-11 w-11 items-center justify-center rounded-full bg-white transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4795fe] ${color}`}
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>

      {/* Links */}
      <div className="[display:grid] grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 py-10 sm:py-14 border-t border-zinc-800">
        {footerSections.map((section) => (
          <div
            key={section.title}
            className="border-l border-zinc-800 pl-4 sm:pl-6 hover:border-[#4795fe] transition-colors"
          >
            <h3 className="text-[rgb(71,149,254)] text-sm font-bold mb-5 tracking-widest">
              <WordReveal as="span" text={section.title} />
            </h3>
            <ul className="space-y-3">
              {section.links.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="inline-block text-sm text-gray-400 hover:text-white hover:translate-x-1 transition-all"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Contact + addresses */}
      <div className="[display:grid] grid-cols-1 md:grid-cols-[1fr_1.5fr_1fr] gap-4">
        <ContactBlock icon={FiMail}>
          <p>
            <a
              href="mailto:info@deboxtechnology.com"
              className="hover:text-white"
            >
              <b>info@deboxtechnology.com</b>
            </a>
          </p>
          <p className="flex gap-2 items-start">
            <FiPhone className="mt-1 shrink-0 text-[#4795fe]" />
            <span>
              <b>
                <a href="tel:+919708455757" className="hover:text-white">
                  +91-97084 55757
                </a>
                <br />
                <a href="tel:+911206502774" className="hover:text-white">
                  +91-12065 02774
                </a>
              </b>
            </span>
          </p>
        </ContactBlock>
        <ContactBlock icon={FiMapPin}>
          <p>
            <b>MAIN OFFICE ADDRESS -</b>
          </p>
          <p>
            <b>
              OFFICE NO. 1529, 15Th FLOOR, GALAXY DIAMOND PLAZA, SECTOR 4,
              GREATER NOIDA LINE RD, GREATER NOIDA, NOIDA, UTTAR PRADESH -
              201016
            </b>
          </p>
        </ContactBlock>
        <ContactBlock icon={FiMapPin}>
          <p>
            <b>ALTERNATE ADDRESS -</b>
          </p>
          <p>
            <b>
              BAKARGANJ LAHERIASARAI DARBHANGA <br /> BIHAR - 846001
            </b>
          </p>
        </ContactBlock>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-10 pt-8 border-t border-zinc-800 text-center">
        <p className="text-gray-500 text-sm">
          © 2020 Debox Technology. ALL RIGHTS RESERVED.
        </p>
        <Link
          to="/policy/privacyPolicy"
          className="text-xs text-gray-600 hover:text-[#4795fe]"
        >
          Privacy policy
        </Link>
      </div>
    </motion.div>
  </footer>
);

export default Footer;
