'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
    MessageSquare,
    ArrowRight,
    Clock,
    Plus,
    ShoppingBag,
    CheckCircle2,
    Inbox
} from 'lucide-react'
import { AnalyticsIcon } from '../logos/AnalyticsIcon'
import type { Enquiry } from '@/app/(dashboard)/dashboard/action'
import Link from 'next/link'
import { RequireVerification } from '../shared/RequireVerification'

interface EnquiriesCardProps {
    enquiries: Enquiry[]
}

export function EnquiriesCard({ enquiries }: EnquiriesCardProps) {
    // Treat 'converted' and 'dropped' as closed/handled
    const activeEnquiries = enquiries.filter(e => e.status !== 'converted' && e.status !== 'dropped')
    const hasAnyEnquiries = enquiries.length > 0
    const hasActiveEnquiries = activeEnquiries.length > 0

    // Scenario 1: Empty State (New User / No data)
    if (!hasAnyEnquiries) {
        return (
            <Card className="slateduo-card relative overflow-hidden">
                <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-5 py-7 px-6 relative z-10">
                    <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
                        <div className="w-12 h-12 rounded-2xl bg-black/[0.04] dark:bg-[#DFC191]/10 border border-black/[0.06] dark:border-[#DFC191]/20 flex items-center justify-center text-foreground dark:text-[#DFC191] shrink-0">
                            <Inbox size={22} />
                        </div>
                        <div>
                            <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-foreground">No enquiries yet</h3>
                            <p className="text-xs text-muted-foreground max-w-md mt-0.5">
                                Track WhatsApp and storefront customer leads in one clean pipeline.
                            </p>
                        </div>
                    </div>
                    <RequireVerification>
                        <Button className="rounded-full h-9 px-5 text-xs font-semibold bg-[#09090B] hover:bg-zinc-800 text-white dark:bg-white/[0.08] dark:hover:bg-white/[0.14] dark:text-white border dark:border-white/[0.12] shrink-0" asChild>
                            <Link href="/enquiries/new">
                                <Plus className="mr-1.5 h-3.5 w-3.5" />
                                Add Enquiry
                            </Link>
                        </Button>
                    </RequireVerification>
                </CardContent>
            </Card>
        )
    }

    // Scenario 2: Active Enquiries
    if (hasActiveEnquiries) {
        const visibleEnquiries = activeEnquiries.slice(0, 3)
        const awaitingCount = activeEnquiries.length
        const lastEnquiry = activeEnquiries[0]

        return (
            <Card className="slateduo-card overflow-hidden">
                <div className="flex flex-col md:flex-row min-h-[300px]">
                    {/* Content Side (70%) */}
                    <div className="flex-[0.7] p-6 lg:p-8 flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-xl font-semibold text-foreground">Enquiries</h3>
                                <p className="text-sm text-muted-foreground">
                                    {awaitingCount} {awaitingCount === 1 ? 'enquiry' : 'enquiries'} needing your attention
                                </p>
                            </div>
                            <Button variant="ghost" size="sm" className="text-foreground hover:bg-muted" asChild>
                                <Link href="/enquiries">
                                    View All
                                    <ArrowRight className="ml-1 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>

                        <div className="space-y-3 flex-1">
                            {visibleEnquiries.map((enquiry) => (
                                <EnquiryListItem key={enquiry.id} enquiry={enquiry} />
                            ))}
                        </div>

                        <Button variant="outline" className="w-full mt-6 border-border text-foreground hover:bg-muted rounded-xl" asChild>
                            <Link href="/enquiries">
                                Manage All Enquiries
                            </Link>
                        </Button>
                    </div>

                    {/* Passive Awareness Panel (30%) */}
                    <div className="flex-[0.3] bg-muted/40 flex flex-col items-center justify-center p-8 border-l border-border relative">
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 bg-card border border-border rounded-2xl shadow-sm flex items-center justify-center mx-auto text-foreground">
                                <Clock size={28} />
                            </div>

                            <div className="space-y-1">
                                <p className="text-sm font-semibold text-foreground">
                                    {awaitingCount} {awaitingCount === 1 ? 'enquiry' : 'enquiries'} awaiting reply
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Last received: {lastEnquiry.date}
                                </p>
                            </div>

                            <div className="pt-4 border-t border-border w-full text-left">
                                <div className="flex gap-2">
                                    <AnalyticsIcon size={14} className="text-muted-foreground shrink-0 mt-0.5" />
                                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                                        Tip: After replying on WhatsApp, mark as contacted to keep your dashboard accurate.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
        )
    }

    // Scenario 3: All Converted/Dropped (Success State)
    return (
        <Card className="group relative overflow-hidden border-border bg-card">
            <CardContent className="flex flex-col md:flex-row items-center py-10 px-8 gap-8 relative z-10">
                <div className="flex-1 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 bg-muted px-3 py-1 rounded-full text-foreground text-sm font-medium mb-4">
                        <CheckCircle2 size={16} />
                        <span>All caught up!</span>
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground mb-2">You&apos;re on top of everything!</h3>
                    <p className="text-muted-foreground mb-6 max-w-md">
                        Congratulations! You&apos;ve handled all your enquiries. Ready to focus on your next big sale?
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full" asChild>
                            <Link href="/orders">
                                <ShoppingBag className="mr-2 h-4 w-4" />
                                Check Orders
                            </Link>
                        </Button>
                        <RequireVerification>
                            <Button variant="outline" className="rounded-xl" asChild>
                                <Link href="/enquiries/new">
                                    <Plus className="mr-2 h-4 w-4" />
                                    Add New Enquiry
                                </Link>
                            </Button>
                        </RequireVerification>
                    </div>
                </div>
                <div className="hidden md:flex flex-1 justify-center">
                    <div className="relative">
                        {/* Dynamic Background Glows */}
                        <div className="absolute inset-0 bg-green-500/20 rounded-full blur-3xl animate-pulse scale-150" />
                        <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-2xl animate-pulse delay-700 -translate-x-4 translate-y-4" />

                        {/* Icon Container */}
                        <div className="relative">
                            {/* Orbiting Rings */}
                            <div className="absolute -inset-8 border-2 border-dashed border-green-500/20 rounded-full animate-[spin_20s_linear_infinite]" />
                            <div className="absolute -inset-4 border-2 border-dotted border-blue-500/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />

                            {/* Main Floating Platform */}
                            <div className="relative w-40 h-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(34,197,94,0.2)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] flex items-center justify-center border border-green-100 dark:border-green-800/50 transform rotate-6 group-hover:rotate-0 transition-transform duration-700 ease-out">
                                <div className="transform -rotate-6 group-hover:rotate-0 transition-transform duration-700 ease-out flex items-center justify-center">
                                    <AnalyticsIcon
                                        size={96}
                                        className="text-green-600 dark:text-green-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                                    />
                                </div>

                                {/* Status Badge Floating Around */}
                                <div className="absolute -top-3 -right-3 bg-green-500 text-white p-2 rounded-2xl shadow-lg border-4 border-white dark:border-slate-800 animate-bounce delay-500">
                                    <CheckCircle2 size={24} strokeWidth={3} />
                                </div>

                                {/* Floating Micro-interactions */}
                                <div className="absolute bottom-6 -left-2 w-2.5 h-2.5 bg-foreground/40 rounded-full animate-ping" />
                                <div className="absolute top-10 -left-6 w-2 h-2 bg-foreground/30 rounded-full animate-bounce" />
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

function EnquiryListItem({ enquiry }: { enquiry: Enquiry }) {
    const isNew = enquiry.status === 'new'

    return (
        <Link
            href={`/enquiries/${enquiry.id}`}
            className="flex items-center gap-4 p-3 rounded-xl border border-transparent hover:border-border hover:bg-muted/50 transition-all group"
        >
            <div className="relative">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isNew ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                    <MessageSquare size={18} />
                </div>
                {isNew && (
                    <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-background" />
                )}
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                    <span className={`text-sm font-semibold truncate ${isNew ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {enquiry.customerName}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-medium flex items-center shrink-0">
                        <Clock className="w-3 h-3 mr-1" />
                        {enquiry.date}
                    </span>
                </div>
                <p className="text-xs text-muted-foreground truncate leading-relaxed">
                    {enquiry.message}
                </p>
            </div>

            <ArrowRight size={14} className="text-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
        </Link>
    )
}
