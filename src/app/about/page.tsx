import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import {
    Users,
    Rocket,
    Target,
    Heart,
    Quote,
    TrendingUp,
    Smartphone,
    ShieldCheck,
    Zap,
    Store,
    XCircle,
} from 'lucide-react'

export const metadata = {
    title: 'About Us | Slateduo — Autonomous Business Operations Platform',
    description: 'Our story, mission, and vision. Why we built Slateduo so online sellers, D2C brands, boutiques, and growing businesses can bring the customers while Slateduo runs the business.',
}

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white text-[#09090B]">
            <Navbar />

            <main className="pt-16">

                {/* Hero Section — Pure Obsidian Luxury */}
                <section className="relative py-16 md:py-20 overflow-hidden bg-[#050708] text-white border-b border-white/10">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-2xl md:text-3xl lg:text-5xl font-semibold tracking-tight text-[#8E9599] leading-[1.15] mb-4" style={{ fontFamily: "'Switzer', sans-serif" }}>
                            You bring the customers.{' '}
                            <span className="text-white">
                                Slateduo runs the business.
                            </span>
                        </h1>
                        <p className="text-sm text-[#8E9599] max-w-2xl mx-auto leading-relaxed">
                            We&apos;re on a mission to give online sellers, D2C brands, boutiques, and growing businesses autonomous operations that scale like enterprise commerce engines.
                        </p>
                    </div>
                </section>

                {/* The Problem Section */}
                <section className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-10 items-center">
                        <div className="space-y-5">
                            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#09090B]">Why Scaling Solo Breaks Down</h2>
                            <div className="space-y-3 text-sm text-[#52525B] leading-relaxed">
                                <p>
                                    You know the feeling. Your WhatsApp and Instagram DMs are exploding with inquiries, but orders are getting lost in chat histories. You&apos;re manually copying addresses into notes, juggling courier apps, and guessing your true monthly net profit.
                                </p>
                                <p>
                                    The constant shuffle between social chats, storefront tools, shipping portals, and spreadsheets isn&apos;t just exhausting — it caps how fast your brand can grow.
                                </p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                                {[
                                    'Orders lost in DMs',
                                    'Manual bookkeeping chaos',
                                    'Disconnected courier workflows',
                                    'Scattered customer history'
                                ].map((pain, i) => (
                                    <div
                                        key={i}
                                        className="group relative flex items-center gap-3 p-3.5 rounded-2xl bg-[#F7F7F8] border border-[#E4E4E7] hover:border-[#09090B]/30 transition-all duration-200"
                                    >
                                        <div className="flex items-center justify-center w-7 h-7 rounded-xl bg-white border border-[#E4E4E7] text-[#09090B] group-hover:bg-[#09090B] group-hover:text-white transition-all duration-200 flex-shrink-0">
                                            <XCircle className="w-4 h-4" />
                                        </div>
                                        <span className="text-xs md:text-sm font-medium text-[#09090B]">
                                            {pain}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
                                alt="Modern commerce operations"
                                className="rounded-2xl border border-[#E4E4E7] grayscale hover:grayscale-0 transition-all duration-700 w-full"
                            />
                        </div>
                    </div>
                </section>

                {/* The Origin Story */}
                <section className="py-14 bg-[#F7F7F8] border-y border-[#E4E4E7]">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-2xl mx-auto text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-semibold text-[#09090B] mb-3">Why We Built Slateduo</h2>
                            <p className="text-sm text-[#52525B] leading-relaxed">
                                Slateduo means setting up your business once and running as a Duo — two partners acting as one. You focus on products and customers; Slateduo handles operations 24/7.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-5">
                            {[
                                { icon: Smartphone, label: 'Watching the Chaos', text: 'We saw ambitious founders spending 12 hours a day doing repetitive data entry instead of growing their brand. We knew there had to be a smarter way.' },
                                { icon: Users, label: 'Listening to Founders', text: 'We worked closely with hundreds of online sellers, D2C brands, and boutiques to build the exact operational workflows they actually need every day.' },
                                { icon: Rocket, label: 'Building Autopilot', text: 'We focused on clarity and speed: storefronts, CRM, invoicing, couriers, and WhatsApp automation that anyone can launch in under 2 minutes.' },
                            ].map((item, i) => (
                                <div key={i} className="p-6 bg-white rounded-2xl border border-[#E4E4E7]">
                                    <div className="w-10 h-10 rounded-xl bg-[#09090B] text-white flex items-center justify-center mb-4">
                                        <item.icon className="w-5 h-5" />
                                    </div>
                                    <h4 className="text-sm font-semibold text-[#09090B] mb-2">{item.label}</h4>
                                    <p className="text-xs text-[#52525B] leading-relaxed">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Mission & Vision */}
                <section className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-5">
                        <div className="p-8 bg-[#050708] text-white rounded-2xl overflow-hidden relative border border-white/10">
                            <Target className="w-8 h-8 text-white mb-5" />
                            <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
                            <p className="text-sm text-[#8E9599] leading-relaxed">
                                Less operating. More growing. We give modern digital entrepreneurs the operational horsepower of an enterprise commerce brand without complexity or commissions.
                            </p>
                        </div>
                        <div className="p-8 bg-[#111315] text-white rounded-2xl overflow-hidden relative border border-white/10">
                            <TrendingUp className="w-8 h-8 text-white mb-5" />
                            <h3 className="text-xl font-semibold mb-3">Our Vision</h3>
                            <p className="text-sm text-[#8E9599] leading-relaxed">
                                To become the autonomous business operations backbone for online commerce — empowering every independent seller, boutique, and D2C brand to scale globally with Slateduo.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Differentiators */}
                <section className="py-14 bg-[#F7F7F8] border-y border-[#E4E4E7]">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-xl mx-auto text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-semibold text-[#09090B]">What Makes Slateduo Different</h2>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {[
                                { icon: Store, label: 'Instant Branded Storefront', text: 'Launch your own online store on slateduo.com or connect your custom domain in minutes.' },
                                { icon: Heart, label: 'Built for Modern Commerce', text: 'Designed natively for UPI, Razorpay, WhatsApp checkout, and Shiprocket dispatch.' },
                                { icon: ShieldCheck, label: 'Privacy First', text: 'You own 100% of your brand and customer data. Always encrypted, never shared.' },
                                { icon: Zap, label: 'Speed Obsessed', text: 'Process orders, dispatch couriers, and generate invoices in seconds.' }
                            ].map((item, i) => (
                                <div key={i} className="p-5 bg-white rounded-2xl border border-[#E4E4E7] text-center group hover:border-[#09090B]/30 transition-all">
                                    <div className="w-10 h-10 rounded-xl bg-[#F7F7F8] border border-[#E4E4E7] flex items-center justify-center mx-auto mb-3 group-hover:bg-[#09090B] group-hover:border-[#09090B] group-hover:text-white transition-all text-[#09090B]">
                                        <item.icon className="w-5 h-5" />
                                    </div>
                                    <h4 className="text-sm font-semibold text-[#09090B] mb-1">{item.label}</h4>
                                    <p className="text-xs text-[#52525B]">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Founder Note */}
                <section className="py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-[#050708] rounded-2xl p-8 md:p-10 text-white relative overflow-hidden border border-white/10">
                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                            <div className="w-32 h-32 rounded-xl overflow-hidden bg-[#111315] flex-shrink-0 border border-white/15">
                                <img src="https://i.pravatar.cc/300?img=68" alt="Slateduo Team" className="w-full h-full object-cover grayscale" />
                            </div>
                            <div className="space-y-3">
                                <Quote className="w-7 h-7 text-[#8E9599]" />
                                <h3 className="text-lg md:text-xl font-medium italic leading-snug text-white">
                                    &ldquo;We believe ambitious founders deserve autonomous tools. You bring the customers — Slateduo runs the business.&rdquo;
                                </h3>
                                <div>
                                    <p className="text-sm font-semibold text-white">The Slateduo Team</p>
                                    <p className="text-xs text-[#8E9599]">Built for growing businesses everywhere</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    )
}
