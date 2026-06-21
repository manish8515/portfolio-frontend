import React from 'react';
import ProjectCard from '../components/ProjectCard';
import { motion } from "framer-motion";
import portfolio from '../assets/portfolio.png';
import gymmanagement from '../assets/gymmanagement.png';
import HungerBuddy from '../assets/HungerBuddy.png';
import { FaArrowRight } from "react-icons/fa";


const projectData = [
  {
    title: "Portfolio Website",
    description: "Modern portfolio built with React and Tailwind CSS.",
    image: portfolio,
    tech: ["React", "Tailwind", "Vite"]
  },
  {
    title: "Gym Management System",
    description: "Full-stack MERN application for gym management.",
    image: gymmanagement,
    tech: ["React", "Node.js", "MongoDB"]
  },
  {
    title: "HungerBuddy Food Ordering Website",
    description: "Online Food Ordering platform with admin dashboard.",
    image: HungerBuddy,
    tech: ["React", "Express", "MongoDB"]
  }
];


const Projects = () => {
  return (
    <motion.div 
    initial={{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition= {{duration:0.9, ease:'easeOut'}}
    viewport = {{once:false, amount:0.2}}
    id='projects'
    className='py-20 bg-dark-200'
    >
      <div className='container mx-auto px-6' >
        <h2 className='text-3xl font-bold text-center mb-4' >
          My
          <span className='text-purple' >Projects</span>
        </h2>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16' > A Selection of my recent work</p>

        <div   className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto' >
          {/* Project Card */}
          {
            projectData.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))
          }

        </div>

        <div className='text-center mt-12' >
          <a href="#" className='inline-flex items-center px-6 py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300' >
            <span>View More Projects</span>
            <FaArrowRight  className='ml-2' />
          </a>
        </div>
      </div>
    

    </motion.div>
  )
}

export default Projects