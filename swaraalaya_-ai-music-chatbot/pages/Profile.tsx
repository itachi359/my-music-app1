import React from 'react';
// FIX: Import `Variants` type from framer-motion.
import { motion, Variants } from 'framer-motion';
import { User, Mail, Award, History, Mic, Music, ClipboardList } from 'lucide-react';

// Mock data
const userProfile = {
  name: 'Rhythm Master',
  email: 'user@swaraalaya.ai',
  avatar: `https://picsum.photos/seed/userprofile/200`,
  joinDate: 'Joined on May 2024',
};

const userStats = {
  lessonsCompleted: 12,
  totalLessons: 20,
  vocalSessions: 28,
  instrumentJams: 15,
};

const learningHistory = [
  {
    id: 1,
    icon: ClipboardList,
    description: "Completed diction practice for 'Peter Piper'",
    timestamp: '2 hours ago',
    category: 'Vocals',
  },
  {
    id: 2,
    icon: Music,
    description: 'Instrumental jam session with Piano',
    timestamp: '1 day ago',
    category: 'Instruments',
  },
  {
    id: 3,
    icon: Mic,
    description: 'Vocal lesson on Raaga Yaman',
    timestamp: '3 days ago',
    category: 'Vocals',
  },
  {
    id: 4,
    icon: Music,
    description: 'Transformed Guitar sound into an ambient soundscape',
    timestamp: '5 days ago',
    category: 'Instruments',
  },
  {
    id: 5,
    icon: Mic,
    description: 'Freestyle singing session',
    timestamp: '1 week ago',
    category: 'Vocals',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// FIX: Explicitly typing variants with the 'Variants' type from framer-motion resolves type inference issues with the transition property.
const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100 },
  },
};


const Profile: React.FC = () => {
    const lessonProgress = (userStats.lessonsCompleted / userStats.totalLessons) * 100;

    return (
        <div className="min-h-[calc(100vh-4rem)] p-4 sm:p-8">
            <motion.div 
                className="max-w-5xl mx-auto"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.h1 
                    className="text-4xl md:text-5xl font-bold text-white mb-8 text-center"
                    variants={itemVariants}
                >
                    User Profile
                </motion.h1>

                {/* Profile Details Card */}
                <motion.div 
                    className="bg-gray-800/50 backdrop-blur-md rounded-2xl border border-gray-700 p-8 mb-8 flex flex-col md:flex-row items-center gap-8"
                    variants={itemVariants}
                >
                    <motion.img
                        src={userProfile.avatar}
                        alt="User Avatar"
                        className="w-32 h-32 rounded-full border-4 border-purple-500 shadow-lg"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                    />
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-bold text-white">{userProfile.name}</h2>
                        <p className="text-purple-300 flex items-center justify-center md:justify-start gap-2 mt-2">
                            <Mail size={18} /> {userProfile.email}
                        </p>
                        <p className="text-gray-400 mt-1">{userProfile.joinDate}</p>
                    </div>
                    <button className="ml-auto mt-4 md:mt-0 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all shadow-md">
                        Edit Profile
                    </button>
                </motion.div>

                {/* Stats & Progress */}
                <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" variants={containerVariants}>
                    <motion.div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700" variants={itemVariants}>
                        <div className="flex items-center gap-4">
                            <Award size={32} className="text-yellow-400" />
                            <div>
                                <h3 className="text-gray-300">Lessons Completed</h3>
                                <p className="text-2xl font-bold text-white">{userStats.lessonsCompleted} / {userStats.totalLessons}</p>
                            </div>
                        </div>
                         <div className="w-full bg-gray-700 rounded-full h-2.5 mt-4">
                            <motion.div 
                                className="bg-yellow-400 h-2.5 rounded-full" 
                                style={{ width: `${lessonProgress}%` }}
                                initial={{ width: 0 }}
                                animate={{ width: `${lessonProgress}%` }}
                                transition={{ duration: 1, ease: "easeInOut" }}
                            />
                        </div>
                    </motion.div>
                    <motion.div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700" variants={itemVariants}>
                         <div className="flex items-center gap-4">
                            <Mic size={32} className="text-pink-400" />
                            <div>
                                <h3 className="text-gray-300">Vocal Sessions</h3>
                                <p className="text-2xl font-bold text-white">{userStats.vocalSessions}</p>
                            </div>
                        </div>
                    </motion.div>
                     <motion.div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700" variants={itemVariants}>
                         <div className="flex items-center gap-4">
                            <Music size={32} className="text-sky-400" />
                            <div>
                                <h3 className="text-gray-300">Instrument Jams</h3>
                                <p className="text-2xl font-bold text-white">{userStats.instrumentJams}</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
                
                {/* Learning History */}
                <motion.div className="bg-gray-800/50 backdrop-blur-md rounded-2xl border border-gray-700 p-8" variants={itemVariants}>
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <History /> Learning History
                    </h3>
                    <div className="space-y-4">
                        {learningHistory.map((item, index) => (
                            <motion.div 
                                key={item.id}
                                className="flex items-center justify-between p-4 bg-gray-900/70 rounded-lg border-l-4 border-purple-500"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                            >
                                <div className="flex items-center gap-4">
                                    <item.icon className={`w-6 h-6 ${item.category === 'Vocals' ? 'text-pink-400' : 'text-sky-400'}`} />
                                    <p className="text-gray-200">{item.description}</p>
                                </div>
                                <p className="text-sm text-gray-400 whitespace-nowrap">{item.timestamp}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

            </motion.div>
        </div>
    );
};

export default Profile;
