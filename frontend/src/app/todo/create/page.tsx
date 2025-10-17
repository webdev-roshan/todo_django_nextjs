"use client"

import React, { ChangeEvent, useState } from 'react'
import { usePostTodos } from '@/hooks/useTodo'
import { Priority, TodoCreateData, Status } from '@/types/todo'
import { useRouter } from 'next/navigation'
import { Plus, FileText, Calendar, Flag, CheckCircle, ArrowLeft, Sparkles, ChevronDown } from 'lucide-react'

const page = () => {
    const createTodoMutation = usePostTodos()
    const router = useRouter()

    const [formData, setFormData] = useState<TodoCreateData>({
        title: "",
        description: "",
        status: "pending",
        priority: 'medium',
        due_date: ''
    })

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        setFormData(prev => {
            if (name === 'status') {
                return { ...prev, status: value as Status };
            } else if (name === 'priority') {
                return { ...prev, priority: value as Priority };
            } else {
                return { ...prev, [name]: value };
            }
        });
    }


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        createTodoMutation.mutate(formData, {
            onSuccess: () => router.push("/"),
            onError: () => alert("Error while creating todo")
        })
    }

    const getPriorityColor = (priority: Priority) => {
        switch (priority) {
            case 'high': return 'from-red-50 to-pink-50 border-red-100'
            case 'medium': return 'from-yellow-50 to-orange-50 border-yellow-100'
            case 'low': return 'from-green-50 to-emerald-50 border-green-100'
            default: return 'from-gray-50 to-slate-50 border-gray-100'
        }
    }

    const getStatusColor = (status: Status) => {
        switch (status) {
            case 'completed': return 'from-green-50 to-emerald-50 border-green-100'
            case 'in_progress': return 'from-blue-50 to-cyan-50 border-blue-100'
            case 'on_hold': return 'from-yellow-50 to-orange-50 border-yellow-100'
            case 'cancelled': return 'from-red-50 to-pink-50 border-red-100'
            default: return 'from-gray-50 to-slate-50 border-gray-100'
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl">
                {/* Animated background decoration */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

                {/* Main card */}
                <div className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20 transition-all duration-300 hover:shadow-3xl">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <button
                            onClick={() => router.push('/')}
                            className="flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Back to Todos
                        </button>
                        <div className="text-center flex-1">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl mb-4 transform transition-transform hover:scale-110 duration-300">
                                <Sparkles className="w-8 h-8 text-white" />
                            </div>
                            <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                                Create New Todo
                            </h1>
                            <p className="text-gray-600 mt-2">Add a new task to your list</p>
                        </div>
                        <div className="w-20"></div> {/* Spacer for centering */}
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Title Input */}
                        <div className="group">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Todo Title
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <FileText className="h-5 w-5 text-gray-400 group-focus-within:text-teal-500 transition-colors" />
                                </div>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="Enter todo title..."
                                    required
                                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 outline-none bg-white/50"
                                />
                            </div>
                        </div>

                        {/* Description Input */}
                        <div className="group">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Description
                            </label>
                            <div className="relative">
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Enter todo description..."
                                    rows={4}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 outline-none bg-white/50 resize-none"
                                />
                            </div>
                        </div>

                        {/* Status and Priority Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Status Select */}
                            <div className="group">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Status
                                </label>
                                <div className={`relative bg-gradient-to-r ${getStatusColor(formData.status ?? 'pending')} rounded-xl p-4 border-2 transition-all duration-300`}>
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <CheckCircle className="h-5 w-5 text-gray-400 group-focus-within:text-teal-500 transition-colors" />
                                    </div>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-2 bg-transparent border-none focus:ring-0 focus:outline-none appearance-none cursor-pointer font-medium"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="in_progress">In Progress</option>
                                        <option value="completed">Completed</option>
                                        <option value="on_hold">On Hold</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                        <ChevronDown className="h-5 w-5 text-gray-400" />
                                    </div>
                                </div>
                            </div>

                            {/* Priority Select */}
                            <div className="group">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Priority
                                </label>
                                <div className={`relative bg-gradient-to-r ${getPriorityColor(formData.priority ?? 'medium')} rounded-xl p-4 border-2 transition-all duration-300`}>
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Flag className="h-5 w-5 text-gray-400 group-focus-within:text-teal-500 transition-colors" />
                                    </div>
                                    <select
                                        name="priority"
                                        value={formData.priority}
                                        onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-2 bg-transparent border-none focus:ring-0 focus:outline-none appearance-none cursor-pointer font-medium"
                                    >
                                        <option value="low">Low Priority</option>
                                        <option value="medium">Medium Priority</option>
                                        <option value="high">High Priority</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                        <ChevronDown className="h-5 w-5 text-gray-400" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Due Date Input */}
                        <div className="group">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Due Date
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Calendar className="h-5 w-5 text-gray-400 group-focus-within:text-teal-500 transition-colors" />
                                </div>
                                <input
                                    type="date"
                                    name="due_date"
                                    value={formData.due_date}
                                    onChange={handleChange}
                                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 outline-none bg-white/50"
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={createTodoMutation.isPending}
                            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 mt-8"
                        >
                            {createTodoMutation.isPending ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    Creating Todo...
                                </>
                            ) : (
                                <>
                                    <Plus className="w-5 h-5" />
                                    Create Todo
                                </>
                            )}
                        </button>
                    </form>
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
