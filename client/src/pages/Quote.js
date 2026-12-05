import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import axios from 'axios';

const Quote = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [currentStep, setCurrentStep] = useState(1);
    const { register, handleSubmit, formState: { errors }, reset, watch } = useForm();

    const watchedValues = watch();

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            await axios.post('/api/quotes', data);
            toast.success('Quote request submitted successfully! We\'ll send you a detailed quote within 24-48 hours.');
            reset();
            setCurrentStep(1);
        } catch (error) {
            toast.error(error.response?.data?.details || 'Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const nextStep = () => {
        if (currentStep < 3) setCurrentStep(currentStep + 1);
    };

    const prevStep = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    const projectTypes = [
        { value: 'kitchen', label: 'Kitchen', icon: '🍳' },
        { value: 'bedroom', label: 'Bedroom', icon: '🛏️' },
        { value: 'living-room', label: 'Living Room', icon: '🛋️' },
        { value: 'office', label: 'Office', icon: '💼' },
        { value: 'full-home', label: 'Full Home', icon: '🏠' },
        { value: 'renovation', label: 'Renovation', icon: '🔨' }
    ];

    const budgetRanges = [
        { value: 'under-50k', label: 'Under ₹50,000' },
        { value: '50k-100k', label: '₹50,000 - ₹1,00,000' },
        { value: '100k-200k', label: '₹1,00,000 - ₹2,00,000' },
        { value: '200k-500k', label: '₹2,00,000 - ₹5,00,000' },
        { value: 'above-500k', label: 'Above ₹5,00,000' }
    ];

    const timelines = [
        { value: 'immediate', label: 'Immediate (Within 1 month)' },
        { value: '1-month', label: '1-2 months' },
        { value: '2-3-months', label: '2-3 months' },
        { value: '3-6-months', label: '3-6 months' },
        { value: 'flexible', label: 'Flexible timeline' }
    ];

    return (
        <div className="pt-12">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-primary-900 to-teal-600 text-white py-16">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                            Get Your Free Quote
                        </h1>
                        <p className="text-xl text-white/90 max-w-2xl mx-auto">
                            Transform your space with our expert interior design services.
                            Get a detailed, personalized quote in just 3 simple steps.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Progress Bar */}
            <section className="bg-white py-8 border-b">
                <div className="container-custom">
                    <div className="flex items-center justify-center space-x-8">
                        {[1, 2, 3].map((step) => (
                            <div key={step} className="flex items-center">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${currentStep >= step
                                    ? 'bg-primary-600 text-white'
                                    : 'bg-gray-200 text-gray-600'
                                    }`}>
                                    {step}
                                </div>
                                <span className={`ml-2 font-medium ${currentStep >= step ? 'text-primary-600' : 'text-gray-500'
                                    }`}>
                                    {step === 1 && 'Project Details'}
                                    {step === 2 && 'Requirements'}
                                    {step === 3 && 'Contact Info'}
                                </span>
                                {step < 3 && (
                                    <div className={`w-16 h-1 mx-4 ${currentStep > step ? 'bg-primary-600' : 'bg-gray-200'
                                        }`} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quote Form */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-lg p-6">

                            {/* Step 1: Project Details */}
                            {currentStep === 1 && (
                                <motion.div
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <h2 className="text-2xl font-semibold text-gray-900 mb-8">
                                        Tell us about your project
                                    </h2>

                                    {/* Project Type */}
                                    <div className="mb-8">
                                        <label className="block text-lg font-medium text-gray-700 mb-4">
                                            What type of project is this? *
                                        </label>
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                            {projectTypes.map((type) => (
                                                <label key={type.value} className="cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        value={type.value}
                                                        {...register('projectType', { required: 'Project type is required' })}
                                                        className="sr-only"
                                                    />
                                                    <div className={`p-4 border-2 rounded-lg text-center transition-all ${watchedValues.projectType === type.value
                                                        ? 'border-primary-600 bg-primary-50'
                                                        : 'border-gray-200 hover:border-primary-300'
                                                        }`}>
                                                        <div className="text-2xl mb-2">{type.icon}</div>
                                                        <div className="font-medium">{type.label}</div>
                                                    </div>
                                                </label>
                                            ))}
                                        </div>
                                        {errors.projectType && <p className="form-error mt-2">{errors.projectType.message}</p>}
                                    </div>

                                    {/* Area */}
                                    <div className="mb-8">
                                        <label className="block text-lg font-medium text-gray-700 mb-2">
                                            Area (Square Feet) *
                                        </label>
                                        <input
                                            type="number"
                                            {...register('area', {
                                                required: 'Area is required',
                                                min: { value: 100, message: 'Area must be at least 100 sq ft' },
                                                max: { value: 10000, message: 'Area cannot exceed 10,000 sq ft' }
                                            })}
                                            className="input-field"
                                            placeholder="e.g., 1200"
                                        />
                                        {errors.area && <p className="form-error">{errors.area.message}</p>}
                                    </div>

                                    {/* Budget */}
                                    <div className="mb-8">
                                        <label className="block text-lg font-medium text-gray-700 mb-4">
                                            What's your budget range? *
                                        </label>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            {budgetRanges.map((budget) => (
                                                <label key={budget.value} className="cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        value={budget.value}
                                                        {...register('budget', { required: 'Budget range is required' })}
                                                        className="sr-only"
                                                    />
                                                    <div className={`p-3 border-2 rounded-lg text-center transition-all ${watchedValues.budget === budget.value
                                                        ? 'border-primary-600 bg-primary-50'
                                                        : 'border-gray-200 hover:border-primary-300'
                                                        }`}>
                                                        {budget.label}
                                                    </div>
                                                </label>
                                            ))}
                                        </div>
                                        {errors.budget && <p className="form-error mt-2">{errors.budget.message}</p>}
                                    </div>
                                </motion.div>
                            )}

                            {/* Step 2: Requirements */}
                            {currentStep === 2 && (
                                <motion.div
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <h2 className="text-2xl font-semibold text-gray-900 mb-8">
                                        Project requirements & timeline
                                    </h2>

                                    {/* Timeline */}
                                    <div className="mb-8">
                                        <label className="block text-lg font-medium text-gray-700 mb-4">
                                            When do you want to start? *
                                        </label>
                                        <div className="space-y-3">
                                            {timelines.map((timeline) => (
                                                <label key={timeline.value} className="cursor-pointer flex items-center">
                                                    <input
                                                        type="radio"
                                                        value={timeline.value}
                                                        {...register('timeline', { required: 'Timeline is required' })}
                                                        className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                                                    />
                                                    <span className="ml-3 text-gray-700">{timeline.label}</span>
                                                </label>
                                            ))}
                                        </div>
                                        {errors.timeline && <p className="form-error mt-2">{errors.timeline.message}</p>}
                                    </div>

                                    {/* Description */}
                                    <div className="mb-8">
                                        <label className="block text-lg font-medium text-gray-700 mb-2">
                                            Describe your vision
                                        </label>
                                        <textarea
                                            {...register('description')}
                                            rows={4}
                                            className="input-field resize-none"
                                            placeholder="Tell us about your style preferences, specific requirements, or any ideas you have in mind..."
                                        />
                                    </div>
                                </motion.div>
                            )}

                            {/* Step 3: Contact Info */}
                            {currentStep === 3 && (
                                <motion.div
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <h2 className="text-2xl font-semibold text-gray-900 mb-8">
                                        Contact information
                                    </h2>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Name */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                {...register('name', {
                                                    required: 'Name is required',
                                                    minLength: { value: 2, message: 'Name must be at least 2 characters' }
                                                })}
                                                className="input-field"
                                                placeholder="Enter your full name"
                                            />
                                            {errors.name && <p className="form-error">{errors.name.message}</p>}
                                        </div>

                                        {/* Phone */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Phone Number *
                                            </label>
                                            <input
                                                type="tel"
                                                {...register('phone', {
                                                    required: 'Phone number is required',
                                                    pattern: { value: /^[0-9]{10}$/, message: 'Please enter a valid 10-digit phone number' }
                                                })}
                                                className="input-field"
                                                placeholder="Enter your phone number"
                                            />
                                            {errors.phone && <p className="form-error">{errors.phone.message}</p>}
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                {...register('email', {
                                                    required: 'Email is required',
                                                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                                                })}
                                                className="input-field"
                                                placeholder="Enter your email"
                                            />
                                            {errors.email && <p className="form-error">{errors.email.message}</p>}
                                        </div>

                                        {/* Location */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Location *
                                            </label>
                                            <input
                                                type="text"
                                                {...register('location', {
                                                    required: 'Location is required',
                                                    minLength: { value: 2, message: 'Location must be at least 2 characters' }
                                                })}
                                                className="input-field"
                                                placeholder="City, State"
                                            />
                                            {errors.location && <p className="form-error">{errors.location.message}</p>}
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {/* Navigation Buttons */}
                            <div className="flex justify-between mt-8 pt-6 border-t">
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className={`px-6 py-3 rounded-lg font-medium transition-colors ${currentStep === 1
                                        ? 'invisible'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        }`}
                                >
                                    Previous
                                </button>

                                {currentStep < 3 ? (
                                    <button
                                        type="button"
                                        onClick={nextStep}
                                        className="btn-primary px-8"
                                    >
                                        Next Step
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="btn-primary px-8 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? 'Submitting...' : 'Get My Quote'}
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
                            Why Choose LIVINTINFRA?
                        </h2>
                        <p className="text-lg text-gray-600">
                            Get the best value for your interior design investment
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Transparent Pricing</h3>
                            <p className="text-gray-600">No hidden costs. Get detailed breakdown of all expenses upfront.</p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Quick Turnaround</h3>
                            <p className="text-gray-600">Receive your detailed quote within 24-48 hours.</p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium Quality</h3>
                            <p className="text-gray-600">High-quality materials and expert craftsmanship guaranteed.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Quote;