'use client';

import { motion } from 'framer-motion';
import EventCard from '@/components/EventCard';

const upcomingEvents = [
  {
    title: 'Annual Science Exhibition',
    description: 'Students from all grades will showcase their innovative science projects and experiments. Join us for an inspiring display of young scientific minds at work.',
    date: 'March 15, 2024',
    time: '9:00 AM - 4:00 PM',
    location: 'Main Auditorium',
    category: 'academic' as const
  },
  {
    title: 'Inter-House Sports Day',
    description: 'Our annual sports championship featuring athletics, team sports, and individual competitions. Come cheer for your favorite house!',
    date: 'March 22, 2024',
    time: '8:00 AM - 5:00 PM',
    location: 'Sports Complex',
    category: 'sports' as const
  },
  {
    title: 'Spring Cultural Festival',
    description: 'Celebrate diversity and creativity with performances, art exhibitions, and cultural displays from our international student community.',
    date: 'April 5, 2024',
    time: '6:00 PM - 9:00 PM',
    location: 'Campus Grounds',
    category: 'cultural' as const
  }
];

const announcements = [
  {
    title: 'Academic Year 2024-25 Admissions Open',
    description: 'Applications are now being accepted for all grades. Early bird discount available until March 31st. Schedule a campus tour today!',
    date: 'February 28, 2024',
    time: 'All Day',
    location: 'Admissions Office',
    category: 'announcement' as const
  },
  {
    title: 'Parent-Teacher Conference Schedule',
    description: 'Individual meetings with teachers to discuss student progress. Please book your slots through the parent portal by March 10th.',
    date: 'March 18-20, 2024',
    time: '2:00 PM - 6:00 PM',
    location: 'Respective Classrooms',
    category: 'announcement' as const
  },
  {
    title: 'Summer Camp Programs Available',
    description: 'Exciting summer programs including coding, arts, sports, and leadership camps. Registration starts March 1st with limited seats available.',
    date: 'June 1 - July 15, 2024',
    time: '9:00 AM - 4:00 PM',
    location: 'Various Locations',
    category: 'announcement' as const
  }
];

const calendarEvents = [
  { date: 15, month: 'Mar', event: 'Science Exhibition' },
  { date: 18, month: 'Mar', event: 'Parent-Teacher Meet' },
  { date: 22, month: 'Mar', event: 'Sports Day' },
  { date: 5, month: 'Apr', event: 'Cultural Festival' },
  { date: 12, month: 'Apr', event: 'Math Olympiad' },
  { date: 20, month: 'Apr', event: 'Art Competition' }
];

export default function News() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-r from-royal-red to-navy text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container-custom relative z-10 text-center"
        >
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">
            News & Events
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
            Stay updated with the latest happenings, events, and announcements from our school community
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-ivory">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Events and Announcements */}
            <div className="lg:col-span-2 space-y-16">
              {/* Upcoming Events */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="mb-12"
                >
                  <h2 className="font-playfair text-4xl font-bold text-navy mb-4">
                    Upcoming Events
                  </h2>
                  <p className="text-xl text-gray-600">
                    Don't miss these exciting upcoming events and activities.
                  </p>
                </motion.div>

                <div className="space-y-6">
                  {upcomingEvents.map((event, index) => (
                    <EventCard
                      key={event.title}
                      title={event.title}
                      description={event.description}
                      date={event.date}
                      time={event.time}
                      location={event.location}
                      category={event.category}
                      delay={index * 0.2}
                    />
                  ))}
                </div>
              </div>

              {/* Announcements */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="mb-12"
                >
                  <h2 className="font-playfair text-4xl font-bold text-navy mb-4">
                    Important Announcements
                  </h2>
                  <p className="text-xl text-gray-600">
                    Stay informed about important school updates and notices.
                  </p>
                </motion.div>

                <div className="space-y-6">
                  {announcements.map((announcement, index) => (
                    <EventCard
                      key={announcement.title}
                      title={announcement.title}
                      description={announcement.description}
                      date={announcement.date}
                      time={announcement.time}
                      location={announcement.location}
                      category={announcement.category}
                      delay={index * 0.2}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Calendar */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="sticky top-8"
              >
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h3 className="font-playfair text-2xl font-bold text-navy mb-6 text-center">
                    Event Calendar
                  </h3>
                  
                  {/* Calendar Header */}
                  <div className="text-center mb-6">
                    <h4 className="text-xl font-semibold text-royal-red mb-2">March 2024</h4>
                    <div className="grid grid-cols-7 gap-1 text-xs font-semibold text-gray-500 mb-2">
                      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="p-2 text-center">{day}</div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Events List */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-navy mb-4">Upcoming Events</h4>
                    {calendarEvents.map((event, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-3 p-3 bg-ivory rounded-lg hover:bg-royal-red/5 transition-colors duration-300"
                      >
                        <div className="text-center min-w-[60px]">
                          <div className="text-royal-red font-bold text-lg">{event.date}</div>
                          <div className="text-gray-500 text-sm">{event.month}</div>
                        </div>
                        <div className="flex-1">
                          <p className="text-navy font-medium text-sm">{event.event}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Contact Info */}
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <h4 className="font-semibold text-navy mb-4">Event Inquiries</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>📧 events@crestwood.edu.in</p>
                      <p>📞 +91-80-1234-5678</p>
                      <p>📍 Events Coordinator Office</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}