'use client';

import { motion } from 'framer-motion';
import { 
  FaPython, 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaGitAlt, 
  FaGithub,
  FaDatabase 
} from 'react-icons/fa';
import { Users, Clock, MessageSquare, Lightbulb, GitBranch, Database } from 'lucide-react';

const Skills = () => {
  const technicalSkills = [
    { name: 'Python', icon: <FaPython className="w-5 h-5 text-blue-500" /> },
    { name: 'HTML', icon: <FaHtml5 className="w-5 h-5 text-orange-500" /> },
    { name: 'CSS', icon: <FaCss3Alt className="w-5 h-5 text-blue-600" /> },
    { name: 'JavaScript', icon: <FaJs className="w-5 h-5 text-yellow-500" /> },
    { name: 'SQL', icon: <FaDatabase className="w-5 h-5 text-green-600" /> },
    { name: 'Git', icon: <FaGitAlt className="w-5 h-5 text-red-500" /> },
    { name: 'GitHub', icon: <FaGithub className="w-5 h-5 text-gray-800" /> }
  ];

  const softSkills = [
    'Problem Solving',
    'Adaptability',
    'Team Work',
    'Time Management',
    'Communication',
    'Quick Learning'
  ];

  const getIcon = (skill: string) => {
    const iconMap: { [key: string]: React.ReactElement } = {
      'Problem Solving': <Lightbulb className="w-4 h-4" />,
      'Adaptability': <GitBranch className="w-4 h-4" />,
      'Team Work': <Users className="w-4 h-4" />,
      'Time Management': <Clock className="w-4 h-4" />,
      'Communication': <MessageSquare className="w-4 h-4" />,
      'Quick Learning': <Database className="w-4 h-4" />
    };
    return iconMap[skill] || <Database className="w-4 h-4" />;
  };

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-white"
        >
          Skills
        </motion.h2>

        <div className="space-y-16">
          {/* Technical Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold text-white mb-2">
                Technical Skills
              </h3>
              <p className="text-white/80">Technologies and tools I work with</p>
            </div>
            
            <div className="flex flex-wrap gap-3 justify-center">
              {technicalSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.4, 
                    delay: 0.3 + index * 0.1,
                    ease: 'easeOut'
                  }}
                  whileHover={{ scale: 1.08, rotateY: 5 }}
                  className="bg-gradient-to-r from-white/10 to-white/5 shadow-lg rounded-full px-6 py-3 flex items-center gap-2 hover:shadow-2xl transition-all duration-300 border border-white/20 hover:border-purple-300 cursor-pointer"
                >
                  {skill.icon}
                  <span className="text-white font-medium">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold text-white mb-2">
                Soft Skills
              </h3>
              <p className="text-white/80">Personal attributes and strengths</p>
            </div>
            
            <div className="flex flex-wrap gap-3 justify-center">
              {softSkills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.4, 
                    delay: 0.5 + index * 0.1,
                    ease: 'easeOut'
                  }}
                  whileHover={{ scale: 1.08, rotateY: 5 }}
                  className="bg-gradient-to-r from-purple-800/30 to-indigo-800/30 shadow-lg rounded-full px-6 py-3 flex items-center gap-2 hover:shadow-2xl hover:from-purple-700/40 hover:to-indigo-700/40 transition-all duration-300 border border-purple-400/50 hover:border-purple-300 cursor-pointer"
                >
                  <div className="text-blue-300">
                    {getIcon(skill)}
                  </div>
                  <span className="text-white font-medium">{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl shadow-xl p-8 max-w-2xl mx-auto hover:shadow-2xl transition-all duration-300 border border-white/20">
            <p className="text-white/90 leading-relaxed">
              Strong foundation in programming with basic knowledge of Python, HTML, CSS, JavaScript, and SQL. 
              Quick learner with good communication skills, adaptability, and a strong willingness to grow in a professional environment. 
              Seeking hands-on experience to enhance technical and analytical abilities.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
