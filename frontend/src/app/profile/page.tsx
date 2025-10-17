"use client"
import React from 'react'
import { useProfile } from '@/hooks/useUser'
import axiosInstance from '@/lib/axios'
import { useRouter } from 'next/navigation'
import { User, Mail, Calendar, Users, LogOut, Loader2, AlertCircle, Sparkles } from 'lucide-react'

const page = () => {
    const router = useRouter()
    const { data: user, isLoading, isError } = useProfile()

    const handleLogout = async () => {
        await axiosInstance.post("/auth/logout/")
        router.push("/login")
    }

    const formatGender = (gender: string) => {
        switch (gender) {
            case 'M': return 'Male';
            case 'F': return 'Female';
            case 'O': return 'Other';
            default: return gender;
        }
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'Not provided';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 text-teal-500 animate-spin mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">Loading your profile...</p>
                </div>
            </div>
        )
    }

    if (isError) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
                <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 max-w-md text-center">
                    <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Error Loading Profile</h2>
                    <p className="text-gray-600 mb-6">We couldn't load your profile. Please try again.</p>
                    <button
                        onClick={() => router.push('/login')}
                        className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                    >
                        Go to Login
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
            <div className="w-full max-w-3xl">
                {/* Animated background decoration */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

                {/* Main card */}
                <div className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-white/20 transition-all duration-300 hover:shadow-3xl">
                    {/* Header Section */}
                    <div className="bg-gradient-to-r from-teal-500 to-cyan-500 px-8 py-12 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                        <div className="relative z-10">
                            <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full shadow-xl mb-4 transform transition-transform hover:scale-110 duration-300">
                                <User className="w-12 h-12 text-teal-500" />
                            </div>
                            <h1 className="text-3xl font-bold text-white mb-2">{user?.fullname}</h1>
                            <p className="text-teal-100">Welcome to your profile</p>
                        </div>
                    </div>

                    {/* Profile Information */}
                    <div className="p-8 space-y-4">
                        {/* Email Card */}
                        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-6 border-2 border-teal-100 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                            <div className="flex items-center gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md">
                                    <Mail className="w-6 h-6 text-teal-500" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-600">Email Address</p>
                                    <p className="text-lg font-semibold text-gray-800">{user?.email}</p>
                                </div>
                            </div>
                        </div>

                        {/* Gender Card */}
                        <div className="bg-gradient-to-r from-cyan-50 to-emerald-50 rounded-2xl p-6 border-2 border-cyan-100 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                            <div className="flex items-center gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md">
                                    <Users className="w-6 h-6 text-cyan-500" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-600">Gender</p>
                                    <p className="text-lg font-semibold text-gray-800">{formatGender(user?.gender || '')}</p>
                                </div>
                            </div>
                        </div>

                        {/* Date of Birth Card */}
                        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-100 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                            <div className="flex items-center gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md">
                                    <Calendar className="w-6 h-6 text-emerald-500" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-600">Date of Birth</p>
                                    <p className="text-lg font-semibold text-gray-800">{formatDate(user?.date_of_birth)}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Logout Button */}
                    <div className="px-8 pb-8">
                        <button
                            onClick={handleLogout}
                            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
                        >
                            <LogOut className="w-5 h-5" />
                            Sign Out
                        </button>
                    </div>

                    {/* Footer Badge */}
                    <div className="px-8 pb-8 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-100 to-cyan-100 rounded-full">
                            <Sparkles className="w-4 h-4 text-teal-500" />
                            <span className="text-sm font-medium text-gray-700">Profile Complete</span>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes blob {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    25% { transform: translate(20px, -50px) scale(1.1); }
                    50% { transform: translate(-20px, 20px) scale(0.9); }
                    75% { transform: translate(50px, 50px) scale(1.05); }
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
            `}</style>
        </div>
    )
}

export default page