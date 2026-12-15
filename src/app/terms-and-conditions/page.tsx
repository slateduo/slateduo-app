import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'

export default function TermsAndConditionsPage() {
    return (
        <div className="min-h-screen bg-white text-[#09090B]">
            <Navbar />

            <main className="relative pt-28 pb-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <div className="mb-10 text-center space-y-2.5">
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#09090B] leading-[1.15]" style={{ fontFamily: "'Switzer', sans-serif" }}>
                            Terms &amp; Conditions
                        </h1>
                        <p className="text-xs text-[#71717A] max-w-lg mx-auto font-medium">
                            Last updated: {new Date().toLocaleDateString()}
                        </p>
                    </div>

                    <div className="space-y-6 text-sm sm:text-[14.5px] text-[#52525B] leading-relaxed">
                        <section>
                            <p>
                                These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your access to and use
                                of <strong>Slateduo</strong> (slateduo.com and its subdomains). By creating an account or using
                                the platform, you agree to be bound by these Terms.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                1. Service Description
                            </h2>
                            <p>
                                Slateduo is an autonomous business operations SaaS platform that helps online sellers, D2C brands, boutiques, and growing businesses
                                manage storefronts, products, customers, orders, couriers, analytics, and automated workflows through a subscription-based model.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                2. Account Registration
                            </h2>
                            <ul className="list-disc pl-5 space-y-1.5">
                                <li>You must create an account to use Slateduo</li>
                                <li>You are responsible for maintaining account security</li>
                                <li>
                                    You agree to provide accurate and up-to-date information
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                3. Subscription &amp; Billing
                            </h2>
                            <ul className="list-disc pl-5 space-y-1.5">
                                <li>
                                    Slateduo offers Starter (Free), Booster, Growth Pro, and Autopilot AI plans
                                </li>
                                <li>Paid plans are billed on a monthly basis</li>
                                <li>
                                    Subscription prices are displayed clearly on the pricing page
                                </li>
                                <li>
                                    Payments are processed securely via <strong>Razorpay</strong>
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                4. Cancellation &amp; Refunds
                            </h2>
                            <p>
                                You may cancel your subscription at any time. Your access will
                                continue until the end of the current billing cycle.
                            </p>
                            <p className="mt-1.5">
                                Refunds, if applicable, are handled in accordance with Razorpay
                                policies and the plan terms. Promotional or discounted plans may
                                not be eligible for refunds.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                5. Fair Usage Policy
                            </h2>
                            <p>You agree not to:</p>
                            <ul className="list-disc pl-5 space-y-1.5 mt-1.5">
                                <li>Use the platform for illegal or unauthorized purposes</li>
                                <li>Attempt to disrupt, reverse engineer, or misuse services</li>
                                <li>Abuse system limits or features unfairly</li>
                            </ul>
                            <p className="mt-1.5">
                                We reserve the right to suspend or terminate accounts that
                                violate these Terms.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                6. Data Ownership
                            </h2>
                            <p>
                                You retain full ownership of your business data. Slateduo
                                does not claim ownership over your content. We process your data
                                solely to provide and improve the service.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                7. Service Availability
                            </h2>
                            <p>
                                Slateduo is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis.
                                While we aim for high availability, uninterrupted service is
                                not guaranteed.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                8. Changes to Terms
                            </h2>
                            <p>
                                We may update these Terms from time to time. Continued use of
                                Slateduo after changes indicates acceptance of the updated
                                Terms.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                9. Contact Information
                            </h2>
                            <p>
                                If you have any questions about these Terms &amp; Conditions, you
                                can contact us at:
                            </p>
                            <p className="mt-1.5">
                                📧 <strong>info.slateduo@gmail.com</strong>
                                <br />
                                📞 <strong>+91 77367 67759</strong>
                            </p>
                        </section>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
