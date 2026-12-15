"use client"

import { useState } from 'react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import {
    Mail,
    MessageSquare,
    ShieldCheck,
    Clock,
    HelpCircle,
    MapPin,
    Send,
    CheckCircle2,
    Sparkles
} from 'lucide-react'
import Link from 'next/link'

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        whatsapp: '',
        email: '',
        message: '',
        subject: 'General Inquiry'
    })
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('submitting')

        try {
            const res = await fetch('/api/enquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            if (!res.ok) throw new Error('Failed to submit')

            setStatus('success')
        } catch (error) {
            console.error(error)
            setStatus('error')
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: name === 'whatsapp' ? value.replace(/\D/g, '') : value
        }))
    }

    return (
        <div className="min-h-screen bg-white text-[#09090B]">
            <Navbar />

            <main className="pt-16">
                {/* Hero — Obsidian Luxury */}
                <section className="relative py-14 md:py-16 overflow-hidden bg-[#050708] text-white border-b border-white/10">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#8E9599] leading-[1.15] mb-4" style={{ fontFamily: "'Switzer', sans-serif" }}>
                            We&apos;re Here to <span className="text-white">Help You Grow.</span>
                        </h1>
                        <p className="text-sm text-[#8E9599] max-w-2xl mx-auto leading-relaxed">
                            Have questions about pricing, custom storefronts, shipping automation, or onboarding? Our team is ready to help you launch with Slateduo.
                        </p>
                    </div>
                </section>

                <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                    <div className="grid lg:grid-cols-12 gap-10">
                        {/* Info Column */}
                        <div className="lg:col-span-5 space-y-8">
                            <div>
                                <h2 className="text-2xl font-semibold text-[#09090B] mb-6">Get in Touch</h2>
                                <div className="space-y-4">
                                    <a href="mailto:info.slateduo@gmail.com" className="flex gap-4 p-5 bg-[#F7F7F8] rounded-2xl border border-[#E4E4E7] group hover:border-[#09090B]/40 transition-all">
                                        <div className="w-10 h-10 rounded-xl bg-white border border-[#E4E4E7] flex items-center justify-center text-[#09090B] group-hover:bg-[#09090B] group-hover:text-white transition-all flex-shrink-0">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-sm text-[#09090B] mb-0.5">Email Support</h4>
                                            <p className="text-[#09090B] font-medium text-xs">info.slateduo@gmail.com</p>
                                            <p className="text-[11px] text-[#52525B] mt-0.5">For technical, onboarding, and account help</p>
                                        </div>
                                    </a>
                                    <div className="flex gap-4 p-5 bg-[#F7F7F8] rounded-2xl border border-[#E4E4E7] group hover:border-[#09090B]/40 transition-all">
                                        <div className="w-10 h-10 rounded-xl bg-white border border-[#E4E4E7] flex items-center justify-center text-[#09090B] group-hover:bg-[#09090B] group-hover:text-white transition-all flex-shrink-0">
                                            <MessageSquare className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-sm text-[#09090B] mb-0.5">WhatsApp Support</h4>
                                            <p className="text-[#09090B] font-medium text-xs">Chat with us on WhatsApp</p>
                                            <p className="text-[11px] text-[#52525B] mt-0.5">Fastest response for sales &amp; setup questions</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 p-6 bg-[#050708] text-white rounded-2xl relative overflow-hidden border border-white/10">
                                <div className="flex items-center gap-3">
                                    <Clock className="w-5 h-5 text-white" />
                                    <h4 className="font-semibold text-base">Response Time</h4>
                                </div>
                                <p className="text-xs text-[#8E9599] leading-relaxed">
                                    We typically respond within <span className="text-white font-semibold">24 hours</span> on business days. Our team is dedicated to your growth.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h4 className="text-base font-semibold text-[#09090B] flex items-center gap-2">
                                    <HelpCircle className="w-5 h-5 text-[#09090B]" />
                                    Quick Links
                                </h4>
                                <div className="grid grid-cols-2 gap-3">
                                    <Link href="/pricing" className="p-3 bg-[#F7F7F8] rounded-xl border border-[#E4E4E7] hover:border-[#09090B] transition-all text-xs font-semibold text-[#09090B]">
                                        Pricing Plans
                                    </Link>
                                    <Link href="/features" className="p-3 bg-[#F7F7F8] rounded-xl border border-[#E4E4E7] hover:border-[#09090B] transition-all text-xs font-semibold text-[#09090B]">
                                        Feature List
                                    </Link>
                                    <Link href="/about" className="p-3 bg-[#F7F7F8] rounded-xl border border-[#E4E4E7] hover:border-[#09090B] transition-all text-xs font-semibold text-[#09090B]">
                                        Our Story
                                    </Link>
                                    <Link href="/signup" className="p-3 bg-[#09090B] rounded-xl border border-[#09090B] hover:bg-[#27272A] transition-all text-xs font-semibold text-white">
                                        Start for Free
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Form Column */}
                        <div className="lg:col-span-7">
                            <div className="bg-white p-6 md:p-8 rounded-2xl border border-[#E4E4E7] relative">
                                {status === 'success' ? (
                                    <div className="text-center py-16 space-y-4">
                                        <div className="w-16 h-16 bg-[#F7F7F8] border border-[#E4E4E7] text-[#09090B] rounded-full flex items-center justify-center mx-auto mb-4">
                                            <CheckCircle2 className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-2xl font-semibold text-[#09090B]">Message Received</h3>
                                        <p className="text-sm text-[#52525B] leading-relaxed max-w-md mx-auto">
                                            Thank you for reaching out. A Slateduo specialist will contact you shortly on your provided WhatsApp number.
                                        </p>
                                        <button
                                            onClick={() => setStatus('idle')}
                                            className="text-[#09090B] font-semibold text-xs hover:underline"
                                        >
                                            Send another message
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-semibold text-[#52525B] uppercase tracking-wider">Your Name *</label>
                                                <input
                                                    name="name"
                                                    required
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    placeholder="Rahul Krishnan"
                                                    className="w-full px-4 py-3 bg-[#F7F7F8] border border-[#E4E4E7] rounded-xl text-sm focus:ring-2 focus:ring-[#09090B] focus:border-transparent focus:bg-white transition-all outline-none"
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-semibold text-[#52525B] uppercase tracking-wider">WhatsApp Number *</label>
                                                <input
                                                    name="whatsapp"
                                                    required
                                                    type="tel"
                                                    value={formData.whatsapp}
                                                    onChange={handleChange}
                                                    placeholder="+91 XXXXX XXXXX"
                                                    className="w-full px-4 py-3 bg-[#F7F7F8] border border-[#E4E4E7] rounded-xl text-sm focus:ring-2 focus:ring-[#09090B] focus:border-transparent focus:bg-white transition-all outline-none"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-semibold text-[#52525B] uppercase tracking-wider">Email Address *</label>
                                            <input
                                                name="email"
                                                required
                                                type="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="rahul@example.com"
                                                className="w-full px-4 py-3 bg-[#F7F7F8] border border-[#E4E4E7] rounded-xl text-sm focus:ring-2 focus:ring-[#09090B] focus:border-transparent focus:bg-white transition-all outline-none"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-semibold text-[#52525B] uppercase tracking-wider">Inquiry Type</label>
                                            <select
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-[#F7F7F8] border border-[#E4E4E7] rounded-xl text-sm focus:ring-2 focus:ring-[#09090B] focus:border-transparent focus:bg-white transition-all outline-none appearance-none"
                                            >
                                                <option>Sales Inquiry</option>
                                                <option>Technical Support</option>
                                                <option>Partnership</option>
                                                <option>General Question</option>
                                            </select>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-semibold text-[#52525B] uppercase tracking-wider">Your Message</label>
                                            <textarea
                                                name="message"
                                                rows={4}
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder="How can Slateduo help your business grow?"
                                                className="w-full px-4 py-3 bg-[#F7F7F8] border border-[#E4E4E7] rounded-xl text-sm focus:ring-2 focus:ring-[#09090B] focus:border-transparent focus:bg-white transition-all outline-none resize-none"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={status === 'submitting'}
                                            className="w-full py-3.5 bg-[#09090B] hover:bg-[#27272A] text-white rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                                        >
                                            {status === 'submitting' ? 'Sending...' : 'Send Message'}
                                            <Send className="w-4 h-4" />
                                        </button>
                                        {status === 'error' && (
                                            <p className="text-center text-red-600 font-semibold text-xs">Something went wrong. Please try again or reach out at info.slateduo@gmail.com.</p>
                                        )}
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Trust Section */}
                <section className="py-12 bg-[#F7F7F8] border-t border-[#E4E4E7]">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="flex items-center gap-3 text-center md:text-left flex-col md:flex-row">
                                <div className="w-10 h-10 rounded-xl bg-white border border-[#E4E4E7] flex items-center justify-center text-[#09090B] flex-shrink-0">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-xs text-[#09090B]">Data Privacy Commitment</h4>
                                    <p className="text-[11px] text-[#52525B]">Your business data is protected with industry-standard encryption.</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-center md:text-left flex-col md:flex-row border-y md:border-y-0 md:border-x border-[#E4E4E7] py-6 md:py-0 md:px-6">
                                <div className="w-10 h-10 rounded-xl bg-white border border-[#E4E4E7] flex items-center justify-center text-[#09090B] flex-shrink-0">
                                    <Sparkles className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-xs text-[#09090B]">Built for Growing Brands</h4>
                                    <p className="text-[11px] text-[#52525B]">Tailored for online sellers, D2C brands, and boutiques.</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-center md:text-left flex-col md:flex-row">
                                <div className="w-10 h-10 rounded-xl bg-white border border-[#E4E4E7] flex items-center justify-center text-[#09090B] flex-shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-xs text-[#09090B]">Dedicated Operations Support</h4>
                                    <p className="text-[11px] text-[#52525B]">Serving online businesses nationwide with fast onboarding help.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SEO Content */}
                <section className="py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-xl font-semibold mb-4 text-center text-[#09090B] uppercase tracking-tight">Need Operations &amp; Storefront Support?</h2>
                    <div className="space-y-3 text-xs text-[#52525B] text-center leading-relaxed">
                        <p>
                            We understand that choosing the right <strong>business operations platform</strong> is a major step for your growing brand. Whether you need help setting up your storefront, automating orders, or connecting custom domains and couriers, our team is ready to assist.
                        </p>
                        <p>
                            Slateduo is committed to delivering responsive, reliable customer support via email (<strong>info.slateduo@gmail.com</strong>) and WhatsApp so your business runs smoothly around the clock.
                        </p>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    )
}
