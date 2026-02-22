'use client';

import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { MdEmail, MdPhone } from 'react-icons/md';
import Image from 'next/image';
import profileImage from '../app/image.jpeg';

const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-32 pb-20 px-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-40 h-40 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-40 h-40 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-40 h-40 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center lg:text-left mb-10 lg:mb-0"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
            SUSARLA RAJYA LAKSHMI JYOSHIKA
          </h1>
          <p className="text-xl md:text-2xl font-light mb-6">
            Kakinada, Andhra Pradesh
          </p>
          <p className="text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 mb-8">
            Motivated and detail-oriented Computer Science undergraduate with a strong foundation in programming and problem-solving. Possess basic knowledge of Python, HTML, CSS, JavaScript, and SQL, with a keen interest in applying technical skills to real-world challenges. Quick learner with good communication skills, adaptability, and a strong willingness to grow in a professional environment.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
            <motion.a
              href="tel:+918919791845"
              className="flex items-center text-white hover:text-purple-300 transition-all duration-300 hover:scale-105"
              aria-label="Phone"
              whileHover={{ scale: 1.05 }}
            >
              <MdPhone className="w-6 h-6 mr-2" />
              <span>+91 8919791845</span>
            </motion.a>
            <motion.a
              href="mailto:jyoshikasusarla@gmail.com"
              className="flex items-center text-white hover:text-purple-300 transition-all duration-300 hover:scale-105"
              aria-label="Email"
              whileHover={{ scale: 1.05 }}
            >
              <MdEmail className="w-6 h-6 mr-2" />
              <span>jyoshikasusarla@gmail.com</span>
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/jyoshik"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-white hover:text-purple-300 transition-all duration-300 hover:scale-105"
              aria-label="LinkedIn"
              whileHover={{ scale: 1.05 }}
            >
              <FaLinkedin className="w-6 h-6 mr-2" />
              <span>LinkedIn</span>
            </motion.a>
            <motion.a
              href="https://github.com/jyoshik"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-white hover:text-purple-300 transition-all duration-300 hover:scale-105"
              aria-label="GitHub"
              whileHover={{ scale: 1.05 }}
            >
              <FaGithub className="w-6 h-6 mr-2" />
              <span>GitHub</span>
            </motion.a>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            <motion.button 
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-900 transition-all duration-300 hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden lg:block"
        >
          <div className="relative max-w-md">
            <Image
              src={profileImage}
              alt="Jyoshika"
              width={384}
              height={512}
              className="object-contain rounded-2xl shadow-2xl border-4 border-white/20"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
