'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: 'Bachelor of Technology in Computer Science',
      institution: 'Godavari Global University',
      location: 'Andhra Pradesh',
      period: '2023 – 2027',
      description: 'Currently pursuing B.Tech in Computer Science with focus on software development and emerging technologies.'
    },
    {
      degree: 'Intermediate Education',
      institution: 'Aditya Junior College',
      location: 'Andhra Pradesh',
      period: '2021 – 2023',
      description: 'Completed intermediate education with specialization in Mathematics, Physics, and Chemistry.'
    },
    {
      degree: 'Secondary School Education',
      institution: 'Sri Chaitanya Techno School',
      location: 'Andhra Pradesh',
      period: '2020 – 2021',
      description: 'Completed secondary school education with strong foundation in sciences and mathematics.'
    }
  ];

  return (
    <section id="education" className="py-20 px-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-white"
        >
          Education
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-400 to-indigo-400"></div>

          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full border-4 border-white shadow-lg z-10 hover:scale-125 transition-transform duration-300"></div>

              {/* Content card */}
              <div className={`ml-16 md:ml-0 md:w-5/12 ${
                index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'
              }`}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="bg-gradient-to-br from-white/15 to-white/5 rounded-xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 border border-white/20 hover:border-purple-400 backdrop-blur-sm"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <GraduationCap className="w-5 h-5 text-purple-400 flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-1">
                        {edu.degree}
                      </h3>
                      <h4 className="text-lg font-medium text-purple-200 mb-2">
                        {edu.institution}
                      </h4>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-white/90 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-purple-300" />
                      <span className="text-white/85">{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-purple-300" />
                      <span className="text-white/85">{edu.location}</span>
                    </div>
                  </div>

                  <p className="text-white/90 leading-relaxed">
                    {edu.description}
                  </p>
                </motion.div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block md:w-5/12"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
