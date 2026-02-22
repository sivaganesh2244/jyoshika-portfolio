'use client';

import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-white/10 to-white/5 shadow-xl rounded-2xl p-8 md:p-12 border border-white/20 hover:shadow-2xl transition-all duration-300"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-center mb-8 text-white"
          >
            Career Objective
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-white/90 leading-relaxed"
          >
            <p className="text-lg text-center">
              Motivated and detail-oriented Computer Science undergraduate with a strong foundation in programming and problem-solving. Possess basic knowledge of Python, HTML, CSS, JavaScript, and SQL, with a keen interest in applying technical skills to real-world challenges. Quick learner with good communication skills, adaptability, and a strong willingness to grow in a professional environment. Seeking an opportunity to contribute effectively while gaining hands-on experience and enhancing my technical and analytical abilities.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 pt-8 border-t border-white/20"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <motion.div 
                className="space-y-2 p-4 rounded-lg hover:bg-purple-800/30 transition-all duration-300 hover:scale-105 cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-xl font-semibold text-purple-300 hover:text-purple-200 transition-colors duration-300">Education</h3>
                <p className="text-white/80 hover:text-white transition-colors duration-300">B.Tech Computer Science</p>
                <p className="text-sm text-white/60 hover:text-white/80 transition-colors duration-300">2023-2027</p>
              </motion.div>
              <motion.div 
                className="space-y-2 p-4 rounded-lg hover:bg-purple-800/30 transition-all duration-300 hover:scale-105 cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-xl font-semibold text-blue-300 hover:text-blue-200 transition-colors duration-300">Skills</h3>
                <p className="text-white/80 hover:text-white transition-colors duration-300">Programming & Web Dev</p>
                <p className="text-sm text-white/60 hover:text-white/80 transition-colors duration-300">Python, HTML, CSS, JS</p>
              </motion.div>
              <motion.div 
                className="space-y-2 p-4 rounded-lg hover:bg-green-800/30 transition-all duration-300 hover:scale-105 cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-xl font-semibold text-green-300 hover:text-green-200 transition-colors duration-300">Goal</h3>
                <p className="text-white/80 hover:text-white transition-colors duration-300">Professional Growth</p>
                <p className="text-sm text-white/60 hover:text-white/80 transition-colors duration-300">Hands-on Experience</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
