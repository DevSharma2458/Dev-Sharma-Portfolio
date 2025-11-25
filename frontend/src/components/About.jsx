import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

/* ------------------------------------------
   SERVICE CARD (Tilt on Desktop Only)
-------------------------------------------*/

const ServiceCard = ({ index, title, icon }) => {
  const isMobile = window.innerWidth < 768;

  const CardContent = (
    <motion.div
      variants={fadeIn("right", "spring", index * 0.3, 0.75)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div className="bg-tertiary rounded-[20px] py-6 px-10 min-h-[230px] flex justify-evenly items-center flex-col">
        <img src={icon} alt={title} className="w-14 h-14 object-contain" />
        <h3 className="text-white text-[17px] font-bold text-center">{title}</h3>
      </div>
    </motion.div>
  );

  if (!isMobile) {
    return (
      <Tilt
        tiltMaxAngleX={30}
        tiltMaxAngleY={30}
        scale={1}
        transitionSpeed={400}
        className="xs:w-[250px] w-full"
      >
        {CardContent}
      </Tilt>
    );
  }

  return <div className="xs:w-[250px] w-full">{CardContent}</div>;
};

/* ------------------------------------------
   ABOUT SECTION (Optimized, 3 Paragraphs)
-------------------------------------------*/

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[16px] leading-[28px] space-y-4"
      >
        <p>
          I’m Dev Sharma, a backend focused developer specializing in Python,
          Django, and secure REST API development. I build systems that prioritize 
          reliability, scalability, and security, combining strong engineering 
          practice with clean, maintainable architecture.
        </p>

        <p>
          During my internship at BISAG-N (MeitY Government of india), I developed a
          cybersecurity automation platform for malware analysis, threat mapping, 
          and automated reporting and a project later recognized at the  
          Dewang Mehta IT Awards 2025. Parallel to backend engineering, I explore 
          AI assisted automation and work with tools like NumPy, Pandas, and JWT 
          authentication to integrate intelligent backend components where useful.
        </p>

        <p>
          I have also built accessibility driven applications, including a
          voice controlled e-commerce system for visually impaired users.  
          When needed, I design supporting UI and 3D elements using Figma and 
          Blender, ensuring both functionality and polished presentation.  
          My goal is to create dependable software that balances performance, 
          usability, and long term value.
        </p>
      </motion.div>

      <div className="mt-16 flex flex-wrap gap-8 justify-center">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
