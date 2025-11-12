'use client';

import { motion } from 'framer-motion';
import { BookOpen, Users, Award, Target, Heart, Lightbulb } from 'lucide-react';
import FacultyCard from '@/components/FacultyCard';

const values = [
  {
    icon: BookOpen,
    title: 'Knowledge',
    description: 'We believe in the transformative power of education and the pursuit of lifelong learning.'
  },
  {
    icon: Heart,
    title: 'Integrity',
    description: 'We uphold the highest standards of honesty, respect, and ethical behavior in all our interactions.'
  },
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for excellence in everything we do, encouraging our students to reach their full potential.'
  }
];

const milestones = [
  {
    year: '2010',
    title: 'Foundation Laid',
    description: 'Crestwood International School was established with a vision to provide world-class education in Bangalore.'
  },
  {
    year: '2016',
    title: 'Global Outreach',
    description: 'Launched international exchange programs and partnerships with schools in Europe and Asia.'
  },
  {
    year: '2020',
    title: 'STEM Innovation',
    description: 'Inaugurated state-of-the-art STEM laboratories and introduced robotics and AI curriculum.'
  },
  {
    year: '2024',
    title: 'Digital Excellence',
    description: 'Achieved full digital transformation with smart classrooms and personalized learning platforms.'
  }
];

const facultyMembers = [
  {
    name: 'Dr. Priya Sharma',
    position: 'Principal',
    department: 'Administration',
    bio: 'Leading educational excellence with 20+ years of experience in curriculum development and institutional leadership.',
    image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
    achievements: [
      'PhD in Educational Leadership',
      'Former CBSE Board Member',
      'International Education Awards 2022'
    ],
    email: 'principal@crestwood.edu.in'
  },
  {
    name: 'Mr. Rajesh Kumar',
    position: 'Head of Sciences',
    department: 'Science Department',
    bio: 'Passionate science educator specializing in innovative teaching methodologies and student research programs.',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
    achievements: [
      'MSc in Physics, IIT Delhi',
      'National Teaching Excellence Award',
      'Published 15+ research papers'
    ],
    email: 'rajesh.kumar@crestwood.edu.in'
  },
  {
    name: 'Ms. Anjali Reddy',
    position: 'Arts & Culture Coordinator',
    department: 'Creative Arts',
    bio: 'Nurturing creativity and artistic expression through comprehensive arts programs and cultural initiatives.',
    image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg',
    achievements: [
      'MFA in Fine Arts',
      'State Arts Council Recognition',
      'Mentor to 50+ award-winning students'
    ],
    email: 'anjali.reddy@crestwood.edu.in'
  }
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-r from-royal-red to-navy flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/30" />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center"
        >
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">
            Our Legacy of Excellence
          </h1>
          <p className="text-xl md:text-2xl opacity-90">
            Shaping minds, building character, inspiring futures
          </p>
        </motion.div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-20 w-32 h-32 border-4 border-royal-gold/20 rounded-full animate-pulse" />
        <div className="absolute bottom-20 left-20 w-24 h-24 border-4 border-royal-gold/20 rounded-full animate-pulse" />
      </section>

      {/* School Story Section */}
      <section className="py-20 bg-ivory">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-playfair text-4xl font-bold text-navy mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Founded in 2010, Crestwood International School emerged from a vision to create an educational 
                institution that would not just impart knowledge, but also nurture character, creativity, and 
                critical thinking. Located in the heart of Bangalore's technology corridor, we have grown from 
                a small community school to a renowned institution serving over 1,200 students from diverse backgrounds.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Our commitment to excellence extends beyond academics. We believe in developing well-rounded 
                individuals who are equipped with the knowledge, skills, and values necessary to thrive in 
                an ever-changing global landscape. Through innovative teaching methodologies, state-of-the-art 
                facilities, and a supportive community, we prepare our students to become leaders of tomorrow.
              </p>
              
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-playfair text-2xl font-semibold text-navy mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide a transformative educational experience that inspires students to achieve 
                  academic excellence, develop strong character, and become responsible global citizens 
                  who contribute positively to society.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg"
                alt="Crestwood Campus"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-royal-gold rounded-2xl flex items-center justify-center shadow-xl">
                <div className="text-center text-navy">
                  <div className="text-3xl font-bold">14+</div>
                  <div className="text-sm">Years</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The fundamental principles that guide everything we do at Crestwood International School.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="w-24 h-24 bg-royal-red/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-royal-red/20 transition-colors duration-300">
                  <value.icon size={40} className="text-royal-red" />
                </div>
                <h3 className="font-playfair text-2xl font-semibold text-navy mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal's Message Section */}
      <section className="py-20 bg-ivory">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg"
                alt="Dr. Priya Sharma - Principal"
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-playfair text-4xl font-bold text-navy mb-6">
                Principal's Message
              </h2>
              <blockquote className="text-lg text-gray-600 leading-relaxed mb-6 italic">
                "At Crestwood, we don't just educate students; we empower them to become thoughtful, 
                confident, and compassionate individuals. Our holistic approach to education ensures 
                that every child discovers their unique talents and develops the skills needed to make 
                a meaningful impact in the world. We are not just preparing students for exams; 
                we are preparing them for life."
              </blockquote>
              <div>
                <p className="font-semibold text-navy text-lg">Dr. Priya Sharma</p>
                <p className="text-royal-red">Principal, Crestwood International School</p>
                <p className="text-gray-600 text-sm">PhD in Educational Leadership, 20+ years experience</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Key milestones that have shaped Crestwood International School into the institution it is today.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-royal-gold/30 hidden lg:block" />

            <div className="space-y-16">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } flex-col lg:flex-row`}
                >
                  {/* Content */}
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                      <div className="text-royal-red font-bold text-2xl mb-2">{milestone.year}</div>
                      <h3 className="font-playfair text-xl font-semibold text-navy mb-3">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="w-6 h-6 bg-royal-gold rounded-full border-4 border-white shadow-lg z-10 my-4 lg:my-0" />

                  {/* Spacer */}
                  <div className="w-full lg:w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-20 bg-ivory">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy mb-4">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Dedicated educators and administrators who bring passion, expertise, and innovation to our learning community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facultyMembers.map((faculty, index) => (
              <FacultyCard
                key={faculty.name}
                name={faculty.name}
                position={faculty.position}
                department={faculty.department}
                bio={faculty.bio}
                image={faculty.image}
                achievements={faculty.achievements}
                email={faculty.email}
                delay={index * 0.2}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}