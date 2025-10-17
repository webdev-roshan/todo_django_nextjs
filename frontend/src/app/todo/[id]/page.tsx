"use client"

import React, { useState, useEffect } from 'react'
import { useTodo, useUpdateTodos, useDeleteTodos } from '@/hooks/useTodo'
import { TodoUpdateData, Status, Priority } from '@/types/todo'
import { useRouter, useParams } from 'next/navigation'
import {
    ArrowLeft,
    Edit3,
    Save,
    X,
    Trash2,
    Calendar,
    Flag,
    CheckCircle,
    Clock,
    Pause,
    AlertCircle,
    Loader2,
    Sparkles,
    FileText,
    ChevronDown
} from 'lucide-react'

const TodoDetailPage = () => {
    const router = useRouter()
    const params = useParams()
    const todoId = parseInt(params.id as string)

    const { data: todoData, isLoading, isError } = useTodo(todoId)
    const updateTodoMutation = useUpdateTodos()
    const deleteTodoMutation = useDeleteTodos()

    const [isEditing, setIsEditing] = useState(false)
    const [formData, setFormData] = useState<TodoUpdateData>({
        id: todoId,
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
        due_date: ''
    })

    useEffect(() => {
        if (todoData?.todo) {
            setFormData({
                id: todoData.todo.id,
                title: todoData.todo.title,
                description: todoData.todo.description || '',
                status: todoData.todo.status,
                priority: todoData.todo.priority,
                due_date: todoData.todo.due_date || ''
            })
        }
    }, [todoData])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSave = () => {
        updateTodoMutation.mutate(formData, {
            onSuccess: () => {
                setIsEditing(false)
            },
            onError: () => {
                alert("Error updating todo")
            }
        })
    }

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this todo?')) {
            deleteTodoMutation.mutate(todoId, {
                onSuccess: () => {
                    router.push('/')
                },
                onError: () => {
                    alert("Error deleting todo")
                }
            })
        }
    }

    const handleCancel = () => {
        if (todoData?.todo) {
            setFormData({
                id: todoData.todo.id,
                title: todoData.todo.title,
                description: todoData.todo.description || '',
                status: todoData.todo.status,
                priority: todoData.todo.priority,
                due_date: todoData.todo.due_date || ''
            })
        }
        setIsEditing(false)
    }

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high': return 'from-red-50 to-pink-50 border-red-100 text-red-800'
            case 'medium': return 'from-yellow-50 to-orange-50 border-yellow-100 text-yellow-800'
            case 'low': return 'from-green-50 to-emerald-50 border-green-100 text-green-800'
            default: return 'from-gray-50 to-slate-50 border-gray-100 text-gray-800'
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'from-green-50 to-emerald-50 border-green-100 text-green-800'
            case 'in_progress': return 'from-blue-50 to-cyan-50 border-blue-100 text-blue-800'
            case 'on_hold': return 'from-yellow-50 to-orange-50 border-yellow-100 text-yellow-800'
            case 'cancelled': return 'from-red-50 to-pink-50 border-red-100 text-red-800'
            default: return 'from-gray-50 to-slate-50 border-gray-100 text-gray-800'
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'completed': return <CheckCircle className="w-5 h-5" />
            case 'in_progress': return <Clock className="w-5 h-5" />
            case 'on_hold': return <Pause className="w-5 h-5" />
            case 'cancelled': return <X className="w-5 h-5" />
            default: return <AlertCircle className="w-5 h-5" />
        }
    }

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'No due date'
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    const formatStatus = (status: string) => {
        switch (status) {
            case 'in_progress': return 'In Progress'
            case 'on_hold': return 'On Hold'
            default: return status.charAt(0).toUpperCase() + status.slice(1)
        }
    }

    const formatPriority = (priority: string) => {
        return priority.charAt(0).toUpperCase() + priority.slice(1)
    }

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 text-teal-500 animate-spin mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">Loading todo...</p>
                </div>
            </div>
        )
    }

    if (isError || !todoData?.todo) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
                <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 max-w-md text-center">
                    <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Todo Not Found</h2>
                    <p className="text-gray-600 mb-6">The todo you're looking for doesn't exist or has been deleted.</p>
                    <button
                        onClick={() => router.push('/')}
                        className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                    >
                        Back to Todos
                    </button>
                </div>
            </div>
        )
    }

    const todo = todoData.todo

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4">
            <div className="max-w-4xl mx-auto">
                {/* Animated background decoration */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

                {/* Header */}
                <div className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 mb-8 border border-white/20">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => router.push('/')}
                            className="flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Back to Todos
                        </button>

                        <div className="flex items-center gap-3">
                            {!isEditing ? (
                                <>
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-blue-200 text-blue-700 rounded-xl font-medium shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                                    >
                                        <Edit3 className="w-4 h-4" />
                                        Edit
                                    </button>
                                    <button
                                        onClick={handleDelete}
                                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-100 to-red-200 text-red-700 rounded-xl font-medium shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                        Delete
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        onClick={handleSave}
                                        disabled={updateTodoMutation.isPending}
                                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-100 to-green-200 text-green-700 rounded-xl font-medium shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50"
                                    >
                                        <Save className="w-4 h-4" />
                                        {updateTodoMutation.isPending ? 'Saving...' : 'Save'}
                                    </button>
                                    <button
                                        onClick={handleCancel}
                                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-xl font-medium shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                                    >
                                        <X className="w-4 h-4" />
                                        Cancel
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
                    {!isEditing ? (
                        // View Mode
                        <div className="space-y-8">
                            {/* Title and Icon */}
                            <div className="text-center">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl mb-4 transform transition-transform hover:scale-110 duration-300">
                                    <Sparkles className="w-8 h-8 text-white" />
                                </div>
                                <h1 className="text-4xl font-bold text-gray-800 mb-2">{todo.title}</h1>
                                <p className="text-gray-600">Todo Details</p>
                            </div>

                            {/* Status and Priority Badges */}
                            <div className="flex items-center justify-center gap-4">
                                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium border-2 bg-gradient-to-r ${getStatusColor(todo.status)}`}>
                                    {getStatusIcon(todo.status)}
                                    {formatStatus(todo.status)}
                                </div>
                                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium border-2 bg-gradient-to-r ${getPriorityColor(todo.priority)}`}>
                                    <Flag className="w-5 h-5" />
                                    {formatPriority(todo.priority)} Priority
                                </div>
                            </div>

                            {/* Description */}
                            <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-2xl p-6 border-2 border-gray-100">
                                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-teal-500" />
                                    Description
                                </h3>
                                <p className="text-gray-700 leading-relaxed">
                                    {todo.description || 'No description provided'}
                                </p>
                            </div>

                            {/* Due Date */}
                            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-100">
                                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-blue-500" />
                                    Due Date
                                </h3>
                                <p className="text-gray-700 text-lg">{formatDate(todo.due_date)}</p>
                            </div>

                            {/* Timestamps */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-100">
                                    <h4 className="font-semibold text-gray-800 mb-2">Created</h4>
                                    <p className="text-gray-600">{new Date(todo.created_at).toLocaleString()}</p>
                                </div>
                                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-100">
                                    <h4 className="font-semibold text-gray-800 mb-2">Last Updated</h4>
                                    <p className="text-gray-600">{new Date(todo.updated_at).toLocaleString()}</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        // Edit Mode
                        <div className="space-y-6">
                            <div className="text-center mb-8">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
                                    <Edit3 className="w-8 h-8 text-white" />
                                </div>
                                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                    Edit Todo
                                </h1>
                                <p className="text-gray-600 mt-2">Update your task details</p>
                            </div>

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
                                        className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 outline-none bg-white/50"
                                    />
                                </div>
                            </div>

                            {/* Description Input */}
                            <div className="group">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 outline-none bg-white/50 resize-none"
                                />
                            </div>

                            {/* Status and Priority Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Status Select */}
                                <div className="group">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Status
                                    </label>
                                    <div className={`relative bg-gradient-to-r ${getStatusColor(formData.status || 'pending')} rounded-xl p-4 border-2 transition-all duration-300`}>
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            {getStatusIcon(formData.status || 'pending')}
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
                                    <div className={`relative bg-gradient-to-r ${getPriorityColor(formData.priority || 'medium')} rounded-xl p-4 border-2 transition-all duration-300`}>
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
                        </div>
                    )}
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

export default TodoDetailPage