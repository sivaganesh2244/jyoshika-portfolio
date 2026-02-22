'use client';

import { motion } from 'framer-motion';
import { Award, Cloud, Brain, Calendar, ExternalLink } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: 'APSSDC Cloud Computing Internship',
      issuer: 'Andhra Pradesh State Skill Development Corporation',
      date: '2024',
      description: 'Completed comprehensive internship program focusing on cloud computing fundamentals, deployment strategies, and practical implementation of cloud services.',
      icon: <Cloud className="w-6 h-6" />,
      color: 'blue',
      link: 'https://in.docworkspace.com/d/sILDNu-u4ArPW6swG'
    },
    {
      title: 'Oracle University AI Foundation Associate',
      issuer: 'Oracle University',
      date: '2025',
      description: 'Achieved certification demonstrating foundational knowledge in artificial intelligence concepts, machine learning principles, and AI applications in business contexts.',
      icon: <Brain className="w-6 h-6" />,
      color: 'blue',
      link: 'https://in.docworkspace.com/d/sIAHNu-u4AvHO6swG'
    }
  ];

  return (
    <section id="certifications" className="py-20 px-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-white"
        >
          Certifications
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -12, scale: 1.02 }}
              className="bg-gradient-to-br from-white/10 to-white/5 rounded-xl shadow-xl hover:shadow-2xl p-8 border border-white/20 hover:border-purple-300 transition-all duration-300"
            >
              <div className="p-8">
                {/* Header with icon */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-3 rounded-lg ${
                    cert.color === 'blue' ? 'bg-blue-800/20' : 'bg-purple-800/20'
                  }`}>
                    <div className={`${
                      cert.color === 'blue' ? 'text-blue-300' : 'text-purple-300'
                    }`}>
                      {cert.icon}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-white/60">
                    <Calendar className="w-4 h-4 text-purple-300" />
                    <span className="text-sm font-medium text-white/80">{cert.date}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-purple-300 font-medium">
                      {cert.issuer}
                    </p>
                  </div>

                  <p className="text-white/80 leading-relaxed">
                    {cert.description}
                  </p>

                  {/* View certificate button */}
                  <motion.a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      cert.color === 'blue' 
                        ? 'bg-gradient-to-r from-blue-800/30 to-blue-800/50 text-blue-300 hover:from-blue-700/40 hover:to-blue-700/50' 
                        : 'bg-gradient-to-r from-purple-800/30 to-purple-800/50 text-purple-300 hover:from-purple-700/40 hover:to-purple-700/50'
                    }`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Certificate
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-br from-purple-800/30 to-emerald-800/30 rounded-2xl p-8 max-w-3xl mx-auto hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Award className="w-6 h-6 text-purple-300" />
              <h3 className="text-xl font-semibold text-white">
                Continuous Learning
              </h3>
            </div>
            <p className="text-white/80 leading-relaxed">
              I am committed to continuous professional development and regularly pursue 
              certifications to enhance my technical skills and stay current with industry 
              trends and emerging technologies.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
