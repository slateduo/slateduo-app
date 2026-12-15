'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Plus, ArrowRight, ShoppingBag, Package, MessageSquare, UserPlus } from 'lucide-react'
import Link from 'next/link'
import { RequireVerification } from '../shared/RequireVerification'
import { usePlanLimits } from '@/hooks/usePlanLimits'
import { useRouter } from 'next/navigation'
import { useToast } from "@/hooks/use-toast";
import { SlateduoBanner } from './SlateduoBanner'

export function QuickActions() {
    const router = useRouter()
    const { toast } = useToast()
    const {
        canCreateOrder,
        canCreateEnquiry,
        canCreateProduct,
        canCreateCustomer,
        subscription,
        isLoading
    } = usePlanLimits()

    const planName = subscription?.plan?.display_name || 'Free Plan'

    const handleAction = (path: string, allowed: boolean, featureName: string) => {
        if (allowed) {
            router.push(path)
        } else {
            toast({
                title: "Limit Reached 🔒",
                description: `You've reached your ${featureName} limit on the ${planName}. Upgrade to unlock more!`,
                variant: "default",
                action: <Link href="/settings/subscription" className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-8 px-3">Upgrade</Link>
            })
        }
    }

    const isFreePlan = (subscription?.plan?.name || 'free').toLowerCase() === 'free'

    const actions = [
        { label: 'New Order', hint: 'Record sale', path: '/orders/new', allowed: canCreateOrder, key: 'order', icon: ShoppingBag },
        { label: 'Add Product', hint: 'Catalog item', path: '/products/new', allowed: canCreateProduct, key: 'product', icon: Package },
        { label: 'New Enquiry', hint: 'Lead follow-up', path: '/enquiries/new', allowed: canCreateEnquiry, key: 'enquiry', icon: MessageSquare },
        { label: 'New Customer', hint: 'Save contact', path: '/customers/new', allowed: canCreateCustomer, key: 'customer', icon: UserPlus },
    ]

    return (
        <>
            <Card className="slateduo-card flex flex-col h-[440px]">
                <CardHeader className="pb-3">
                    <CardTitle className="text-[15px] font-semibold tracking-[-0.02em]">Quick Actions</CardTitle>
                    <CardDescription className="text-xs">Common workflows in one tap</CardDescription>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col overflow-hidden">
                    <div className="grid grid-cols-2 gap-2.5">
                        {actions.map((act) => (
                            <RequireVerification key={act.key}>
                                <button
                                    type="button"
                                    onClick={() => handleAction(act.path, act.allowed, act.key)}
                                    disabled={isLoading}
                                    className="group w-full text-left rounded-xl p-3.5 border border-black/[0.07] dark:border-white/[0.08] bg-black/[0.015] dark:bg-white/[0.025] hover:bg-[#09090B] hover:text-white dark:hover:bg-white/[0.07] hover:border-transparent dark:hover:border-[#DFC191]/30 transition-all duration-200 disabled:opacity-50"
                                >
                                    <div className="w-8 h-8 rounded-lg bg-black/[0.05] dark:bg-[#DFC191]/10 flex items-center justify-center mb-2.5 text-foreground dark:text-[#DFC191] group-hover:bg-white/15 group-hover:text-[#DFC191] transition-colors">
                                        <act.icon className="h-4 w-4" />
                                    </div>
                                    <p className="text-[13px] font-semibold tracking-[-0.01em] leading-tight">{act.label}</p>
                                    <p className="text-[11px] text-muted-foreground group-hover:text-white/70 dark:group-hover:text-zinc-400 mt-0.5">{act.hint}</p>
                                </button>
                            </RequireVerification>
                        ))}
                    </div>

                    {isFreePlan && (
                        <SlateduoBanner
                            className="mt-auto"
                            title="Unlock Unlimited Scale"
                            description="Unlimited orders, custom domain, Razorpay & 1-click Shiprocket."
                        />
                    )}

                    <div className={isFreePlan ? "mt-3 pt-3 border-t border-black/[0.06] dark:border-white/[0.07]" : "mt-auto pt-3 border-t border-black/[0.06] dark:border-white/[0.07]"}>
                        <Button variant="ghost" size="sm" className="w-full justify-between text-xs font-medium text-muted-foreground hover:text-foreground rounded-lg px-2" asChild>
                            <Link href="/analytics">
                                <span>Open Full Analytics</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </>
    )
}

