import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-white text-[#09090B]">
            <Navbar />

            <main className="relative pt-28 pb-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <div className="mb-10 text-center space-y-2.5">
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#09090B] leading-[1.15]" style={{ fontFamily: "'Switzer', sans-serif" }}>
                            Privacy Policy
                        </h1>
                        <p className="text-xs text-[#71717A] max-w-lg mx-auto font-medium">
                            Last updated: {new Date().toLocaleDateString()}
                        </p>
                    </div>

                    <div className="space-y-6 text-sm sm:text-[14.5px] text-[#52525B] leading-relaxed">
                        <section>
                            <p>
                                Slateduo (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) operates an autonomous business operations
                                SaaS platform designed to help online sellers, D2C brands, boutiques, and growing businesses manage storefronts, products,
                                customers, orders, shipping, and workflows. We respect your
                                privacy and are committed to protecting your personal
                                information.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                1. Information We Collect
                            </h2>
                            <ul className="list-disc pl-5 space-y-1.5">
                                <li>Account information such as name, email, and phone number</li>
                                <li>
                                    Business data including products, customers, orders, and
                                    invoices
                                </li>
                                <li>
                                    Subscription and payment status (we do not store card or UPI
                                    details)
                                </li>
                                <li>
                                    Usage data to improve performance, security, and user
                                    experience
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                2. How We Use Your Information
                            </h2>
                            <ul className="list-disc pl-5 space-y-1.5">
                                <li>To create and manage your account</li>
                                <li>To provide subscription-based services</li>
                                <li>To process payments and renewals</li>
                                <li>To communicate important updates and support messages</li>
                                <li>To improve and secure the platform</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                3. Payments
                            </h2>
                            <p>
                                All payments on Slateduo are processed securely through
                                <strong> Razorpay</strong>. We do not store your card, UPI, or
                                banking details on our servers. Razorpay&rsquo;s privacy policy
                                governs payment transactions.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                4. Data Security
                            </h2>
                            <p>
                                We use industry-standard security practices, including
                                encryption and access controls, to protect your data. While no
                                system is completely secure, we continuously work to safeguard
                                your information.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                5. Data Sharing
                            </h2>
                            <p>
                                We do not sell or rent your personal data. Information may only
                                be shared with trusted third parties such as payment processors
                                (Razorpay) or shipping partners when authorized, or when required by law.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                6. Your Rights
                            </h2>
                            <ul className="list-disc pl-5 space-y-1.5">
                                <li>Access or update your account information</li>
                                <li>Request deletion of your account</li>
                                <li>Contact us regarding privacy-related concerns</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-base sm:text-lg font-semibold text-[#09090B] mb-2">
                                7. Contact Us
                            </h2>
                            <p>
                                If you have any questions about this Privacy Policy, you can
                                contact us at:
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
