import React, { useEffect, useState } from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background: "#1d1836",
        color: "#fff",
      }}
      contentArrowStyle={{ borderRight: "7px solid  #232631" }}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className='flex justify-center items-center w-full h-full'>
          <img
            src={experience.icon}
            alt={experience.company_name}
            className='w-[60%] h-[60%] object-contain'
          />
        </div>
      }
    >
      <div>
        <h3 className='text-white text-[24px] font-bold'>{experience.title}</h3>
        <p
          className='text-secondary text-[16px] font-semibold'
          style={{ margin: 0 }}
        >
          {experience.company_name}
        </p>
      </div>

      <ul className='mt-5 list-disc ml-5 space-y-2'>
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className='text-white-100 text-[14px] pl-1 tracking-wider'
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  // DETECT MOBILE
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
        <p className={`${styles.sectionSubText} text-center`}>
          What I have done so far
        </p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Work Experience.
        </h2>
      </motion.div>

      <div className="mt-20 flex flex-col">

        {/* ⭐ MOBILE VERSION — SIMPLE CLEAN CARDS */}
        {isMobile ? (
          <div className="flex flex-col gap-10">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-[#1d1836] p-6 rounded-2xl shadow-lg border border-[#232631]"
              >
                <div className="flex items-center gap-4 mb-3">
                  <img
                    src={exp.icon}
                    alt={exp.company_name}
                    className="w-12 h-12 object-contain"
                  />
                  <div>
                    <h3 className="text-white text-[18px] font-bold">
                      {exp.title}
                    </h3>
                    <p className="text-secondary text-[14px] font-medium">
                      {exp.company_name}
                    </p>
                    <p className="text-white mt-1 text-[12px] opacity-60">
                      {exp.date}
                    </p>
                  </div>
                </div>

                <ul className="list-disc ml-5 space-y-2">
                  {exp.points.map((point, idx) => (
                    <li
                      key={idx}
                      className="text-white-100 text-[14px] leading-relaxed"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          // ⭐ DESKTOP VERSION — ORIGINAL VERTICAL TIMELINE
          <VerticalTimeline>
            {experiences.map((experience, index) => (
              <ExperienceCard
                key={`experience-${index}`}
                experience={experience}
              />
            ))}
          </VerticalTimeline>
        )}

      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
