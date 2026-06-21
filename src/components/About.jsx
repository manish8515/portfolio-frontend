import React from 'react';
import { motion } from 'framer-motion';
import profileimg from '../assets/profileimg.png';


import { FaCode, FaLaptopCode, FaBriefcase, FaProjectDiagram } from "react-icons/fa";

const aboutInfo = [
  {
    icon: FaCode,
    title: "2+ Years Experience",
    description: "Building modern and responsive web applications."
  },
  {
    icon: FaLaptopCode,
    title: "Full Stack Developer",
    description: "Frontend and backend development with modern technologies."
  },
  {
    icon: FaBriefcase,
    title: "Freelance Projects",
    description: "Delivered projects for clients and personal brands."
  },
  {
    icon: FaProjectDiagram,
    title: "20+ Projects",
    description: "Developed multiple web applications and portfolios."
  }
];

const About =  () => {
  return (
    <motion.div
    initial={{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition= {{duration:0.6, ease:'easeOut'}}
    viewport = {{once:true}}
    id='about'
    className='py-20 bg-dark-200'

    >
      <div className='container mx-0 px-6' >
         {/* Heading */}
         <h2 className='text-3xl font-bold text-center mb-4' >About 
          <span className='text-purple' > Me </span>
         </h2>
         <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16 ' >Get to know mora about my background and passion</p>


         {/* Image + my journey */}

         <div className='flex flex-col md:flex-row items-center gap-12' >
          {/* Images */}
          <div className='md:w-1/2 rounded-2xl overflow-hidden  ' >
          <motion.img 
           initial={{opacity:0, y:50}}
           whileInView={{opacity:1, y:0}}
           transition= {{duration:0.9, ease:'easeOut'}}
           viewport = {{once:false, amount:0.2}}
           className='w-full h-full object-cover'
          src={profileimg} alt="profile" />
    </div>

    {/* Text Content */}

    <motion.div 
          initial={{opacity:0, y:50}}
           whileInView={{opacity:1, y:0}}
           transition= {{duration:0.9, ease:'easeOut'}}
           viewport = {{once:false, amount:0.2}}
           className='md:w-1/2' >

            <div className='rounded-2xl p-8' >
              <h3 className='text-2xl font-semibold mb-6' >My Journey</h3>
              <p className='text-gray-300 mb-12' >I am a passionate Full Stack Developer with 2 years of experience in building modern, responsive, and user-friendly web applications. I specialize in both frontend and backend development using technologies like React, JavaScript, Node.js, Express.js, and MongoDB. I enjoy transforming ideas into functional digital solutions and continuously learning new technologies to improve my skills. My goal is to create high-quality web experiences that are fast, scalable, and visually appealing. </p>
              <p className='text-gray-300 mb-12' >When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge through tech blogs and tutorials . I believe in continuous learning and pushing the boundaries of what's possible on the web .</p>

              {/* Cards */}

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6' >
                {
                  aboutInfo.map((data, index)=> {
                    return (
                    <div 
                    key={index}
                     className='bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer' >
                     <div className='text-purple text-4xl mb-4' >
                      <data.icon />
                     </div>
                     <h3 className='text-xl font-semibold mb-4' >{data.title}</h3>
                     <p className='text-gray-400' >{data.description}</p>
                    </div>
                    );
                  })
                }

              </div>
            </div>
    </motion.div>

         </div>
      </div>
   
    </motion.div>
  )
}

export default About;
