import { motion } from 'framer-motion'
import { Github, Twitter, Linkedin, Mail, Zap } from 'lucide-react'
import { author } from '../data/mockData'
import { useScrollPosition } from '../hooks/useScrollAnimation'

export default function AboutPage() {
  const scrollPosition = useScrollPosition()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <section
        className="relative py-20 px-4 bg-gradient-to-br from-comic-blue via-comic-purple to-comic-pink overflow-hidden"
        style={{ transform: `translateY(${scrollPosition * 0.3}px)` }}
      >
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="inline-block mb-8"
          >
            <img
              src={author.avatar}
              alt={author.name}
              className="w-48 h-48 rounded-full comic-border-thick mx-auto bg-white p-2"
            />
          </motion.div>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-6xl md:text-8xl font-comic text-white comic-text-shadow mb-4"
          >
            {author.name.toUpperCase()}
          </motion.h1>

          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl md:text-3xl font-body text-white mb-8"
          >
            {author.role}
          </motion.p>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7 }}
            className="inline-block bg-comic-yellow comic-border-thick px-6 py-3"
          >
            <p className="text-xl font-body text-comic-black">{author.bio}</p>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-10 left-10 text-6xl opacity-20"
        >
          💪
        </motion.div>

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-10 right-10 text-6xl opacity-20"
        >
          🦸
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-5xl md:text-6xl font-comic text-comic-black mb-6">
              THE ORIGIN STORY!
            </h2>
            <div className="h-3 bg-comic-red comic-border w-48" />
          </motion.div>

          <motion.div
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-white comic-border-thick p-8 mb-8 shadow-comic-lg"
          >
            <p className="text-lg font-body text-gray-800 leading-relaxed mb-4">
              Every superhero has an origin story, and mine began in the depths of the digital
              universe. Armed with a keyboard and an endless curiosity, I embarked on a quest to
              master the art of web development.
            </p>

            <p className="text-lg font-body text-gray-800 leading-relaxed mb-4">
              Through countless battles with bugs 🐛, epic struggles with CSS layouts, and heroic
              victories over complex algorithms, I've evolved into the developer you see today.
            </p>

            <p className="text-lg font-body text-gray-800 leading-relaxed">
              This blog is my way of sharing the knowledge I've gained on my journey. Together,
              we'll explore the ever-evolving world of technology, design, and development. Ready to
              level up your skills? Let's go! 🚀
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 bg-comic-yellow">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-comic text-comic-black text-center mb-16"
          >
            SUPERPOWERS!
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '⚛️', title: 'React Master', level: 95 },
              { icon: '🎨', title: 'UI/UX Design', level: 90 },
              { icon: '📱', title: 'Responsive Design', level: 92 },
              { icon: '🚀', title: 'Performance Optimization', level: 88 },
              { icon: '🎭', title: 'Animation & Motion', level: 85 },
              { icon: '🛠️', title: 'Problem Solving', level: 98 },
            ].map((skill, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="bg-white comic-border-thick p-6"
              >
                <div className="text-5xl mb-3">{skill.icon}</div>
                <h3 className="text-2xl font-comic text-comic-black mb-3">{skill.title}</h3>
                
                {/* Progress Bar */}
                <div className="h-4 bg-gray-200 comic-border overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-full bg-comic-red flex items-center justify-end pr-1"
                  >
                    <Zap size={12} className="text-white" />
                  </motion.div>
                </div>
                <p className="text-right font-body font-bold text-comic-black mt-1">
                  {skill.level}%
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h2
            initial={{ y: -50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-comic text-comic-black mb-8"
          >
            LET'S TEAM UP!
          </motion.h2>

          <motion.p
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl font-body text-gray-700 mb-12"
          >
            Have a project idea? Want to collaborate? Or just want to chat about tech? Reach out!
          </motion.p>

          <div className="flex flex-wrap justify-center gap-6">
            {[
              { Icon: Mail, label: 'Email', color: 'bg-comic-red' },
              { Icon: Github, label: 'GitHub', color: 'bg-comic-black' },
              { Icon: Twitter, label: 'Twitter', color: 'bg-comic-blue' },
              { Icon: Linkedin, label: 'LinkedIn', color: 'bg-comic-blue' },
            ].map(({ Icon, label, color }) => (
              <motion.button
                key={label}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className={`${color} text-white px-8 py-4 comic-border-thick hover:shadow-comic-lg flex items-center gap-3`}
              >
                <Icon size={24} />
                <span className="font-comic text-xl">{label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  )
}

