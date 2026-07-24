import { AtSign, CalendarDays, Crown, Edit, Film, Key, Mail, MoreVerticalIcon, Move3dIcon, Heart, List, Star, LogOut,PlayCircle,Clock3,Bookmark } 
from 'lucide-react'
import React from 'react'
import StatCard from '../components/StatCard';
import HorizontalMovies from '../components/HorizontalMovies';
import Footer from '../components/Footer';
import NavBar from '../components/NavBar';

// Sample user data
const userData = {
    name: 'Farid Khan',
    username: '@fdkhanz121',
    email: 'faridmakak754@gmail.com',
    phone: '+1 (555) 123-4567',
    country: 'India',
    joined: 'January 2026',
    dob: 'March 15, 1990',
    membership: 'Premium',
    bio: '🎬 Cinephile · Sci-fi & thriller lover',
    stats: {
        watched: 247,
        favorites: 43,
        watchlist: 89,
        reviews: 28
    }
};


const ProfilePage = () => {
    return (

        <>
            <NavBar />
            <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-900 px-4 text-white">
                {/* Background glow */}
                <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-pink-500/20 blur-3xl"></div>
                <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-rose-500/20 blur-3xl"></div>


                <div className='max-w-8xl mx-auto px md:px-6 lg-px-8 pt-8 py-12 max-sm:py-4'>
                    {/* Profile Header */}
                    <div className="bg-[#1a1a1a]/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 mb-8 border border-white/5 hover:border-[#E50914]/30 transition-all duration-300">

                        {/* Logout Button */}
                        <div className="flex justify-end mb-4">
                            <button className="flex items-center gap-2 rounded-lg border border-red-500 px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-600 hover:text-white transition-all duration-300">
                                <LogOut className="w-4 h-4" />
                                Logout
                            </button>
                        </div>

                        <div className="flex flex-col md:flex-row items-center md:items-start">

                            {/* Profile Image & Info */}
                            <div className="flex flex-col items-center md:items-start flex-shrink-0">
                                <div className="relative">
                                    <img
                                        className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-[#E50914] shadow-lg shadow-red-900/30"
                                        src="https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg"
                                        alt="Profile"
                                    />

                                    <span className="absolute bottom-1 right-1 bg-[#E50914] text-xs font-bold px-2.5 py-1 rounded-full border-2 border-[#0f0f0f] flex items-center gap-1">
                                        <Crown className="w-3 h-3" />
                                        PREMIUM
                                    </span>
                                </div>

                                <h1 className="text-xl sm:text-2xl font-bold mt-3">
                                    {userData.name}
                                </h1>

                                <p className="text-gray-400 text-sm flex items-center gap-1">
                                    <AtSign className="w-3 h-3 text-[#E50914]" />
                                    {userData.username}
                                </p>

                                <p className="text-gray-300 text-sm flex items-center gap-1">
                                    <Mail className="w-3 h-3 text-[#E50914]" />
                                    {userData.email}
                                </p>

                                <p className="text-gray-400 text-xs mt-1">
                                    Joined : {userData.joined}
                                </p>

                                <p className="text-sm text-gray-300 max-w-xs text-center md:text-left mt-2 italic">
                                    {userData.bio}
                                </p>

                                <div className="flex flex-wrap gap-3 mt-4 justify-center md:justify-start">
                                    <button className="bg-[#E50914] text-white text-sm font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 hover:bg-[#b20710] transition-all duration-300">
                                        <Edit className="w-4 h-4" />
                                        Edit Profile
                                    </button>

                                    <button className="border-2 border-[#E50914] text-white text-sm font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 hover:bg-[#E50914] transition-all duration-300">
                                        <Key className="w-4 h-4" />
                                        Change Password
                                    </button>
                                </div>
                            </div>

                            {/* Membership */}
                            <div className="flex-1 w-full mt-6 md:mt-0 md:ml-8">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-[#0f0f0f] p-4 rounded-xl flex items-center gap-3 border border-white/5">
                                        <Crown className="w-6 h-6 text-[#E50914]" />
                                        <div>
                                            <p className="text-xs text-gray-400">Membership</p>
                                            <p className="font-semibold text-[#E50914]">
                                                {userData.membership}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="bg-[#0f0f0f] p-4 rounded-xl flex items-center gap-3 border border-white/5">
                                        <CalendarDays className="w-6 h-6 text-[#E50914]" />
                                        <div>
                                            <p className="text-xs text-gray-400">Member Since</p>
                                            <p className="font-semibold text-[#E50914]">
                                                {userData.joined}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                    {/* Statistics */}

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 mb-10">
                        <StatCard icon={Film} value={userData.stats.watched} label="Movies Watched" />
                        <StatCard icon={Heart} value={userData.stats.favorites} label="Favorites" />
                        <StatCard icon={List} value={userData.stats.watchlist} label="Watchlist" />
                        <StatCard icon={Star} value={userData.stats.reviews} label="Reviews" />
                    </div>

                    {/*Rendering movie  */}
                    <HorizontalMovies title="Favorite Movies" icon={Heart} page={1} limit={10} />
                    <HorizontalMovies title="Continue Watching" icon={PlayCircle} page={2} limit={6} />
                    <HorizontalMovies title="Top Rated" icon={Star} page={3} limit={10} />
                    <HorizontalMovies title="Latest Movies" icon={Film} page={4} limit={10} />
                    <HorizontalMovies title="Watch Later" icon={Clock3} page={5} limit={10} />
                    <HorizontalMovies title="Saved" icon={Bookmark} page={6} limit={10} />

                </div>

            </main>
            <Footer />
        </>
    )
}

export default ProfilePage