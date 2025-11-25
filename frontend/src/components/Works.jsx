import React, { useEffect, useState } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  live_demo_link,
  isMobile,
}) => {
  const CardWrapper = ({ children }) => {
    if (isMobile) {
      return (
        <div className="bg-tertiary p-4 rounded-xl w-full shadow-lg">
          {children}
        </div>
      );
    }

    return (
      <Tilt
        tiltMaxAngleX={35}
        tiltMaxAngleY={35}
        scale={1}
        transitionSpeed={350}
        className="bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full shadow-xl"
      >
        {children}
      </Tilt>
    );
  };

  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.35, 0.75)}>
      {/* CLICKABLE ENTIRE CARD */}
      <a
        href={live_demo_link ? live_demo_link : "#"}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <CardWrapper>
          <div className="relative w-full h-[180px] sm:h-[230px]">
            <img
              src={image}
              alt="project"
              loading="lazy"
              className="w-full h-full object-cover rounded-xl"
            />

            {/* Github icon */}
            <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
              <div
                onClick={(e) => {
                  e.preventDefault(); // prevent card-click navigation
                  window.open(source_code_link, "_blank");
                }}
                className="black-gradient w-10 h-10 sm:w-12 sm:h-12 rounded-full flex justify-center items-center cursor-pointer"
              >
                <img
                  src={github}
                  alt="source code"
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </div>
          </div>

          <div className="mt-4">
            <h3 className="text-white font-bold text-[19px] sm:text-[24px]">
              {name}
            </h3>

            <p className="mt-2 text-secondary text-[13px] sm:text-[14px] leading-relaxed">
              {description}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <p
                key={`${name}-${tag.name}`}
                className={`text-[12px] sm:text-[14px] ${tag.color}`}
              >
                #{tag.name}
              </p>
            ))}
          </div>
        </CardWrapper>
      </a>
    </motion.div>
  );
};

const Works = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);

    const handleChange = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handleChange);

    return () => mq.removeEventListener("change", handleChange);
  }, []);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText}`}>My Work</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[14px] sm:text-[17px] max-w-3xl leading-[24px] sm:leading-[30px]"
        >
          These projects highlight my expertise across backend engineering,
          full stack development, cybersecurity, and building real-world
          scalable applications. Each project includes its repository and is
          built with production-level practices.
        </motion.p>
      </div>

      <div className="mt-12 sm:mt-20 flex flex-wrap gap-7 justify-center">
        {projects.map((project, index) => (
          <ProjectCard
            key={`project-${index}`}
            index={index}
            isMobile={isMobile}
            {...project}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "");
