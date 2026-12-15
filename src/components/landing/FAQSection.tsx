'use client';

import { useState } from 'react';
import { Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { LuxurySilkBackdrop } from './LuxurySilkBackdrop';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div
      className={`border rounded-xl bg-white transition-all duration-200 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.03)] ${
        isOpen ? 'border-[#C49E66]/60 shadow-[0_6px_22px_-12px_rgba(0,0,0,0.12)]' : 'border-[#E6E3DC] hover:border-[#C9B38C]/70'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between px-5 py-4 text-left focus:outline-none group cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="text-xs sm:text-[14px] font-medium text-[#141416] pr-4 leading-snug">
          {question}
        </span>
        <div
          className={`w-7 h-7 flex items-center justify-center flex-shrink-0 rounded-full transition-all duration-300 ease-in-out ${
            isOpen
              ? 'bg-[#111113] text-[#F8EAD0] rotate-45'
              : 'bg-[#F5F4F0] text-[#52504A] group-hover:bg-[#111113] group-hover:text-[#F8EAD0]'
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
        </div>
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-4 pt-0 text-xs sm:text-[13px] text-[#57544E] leading-relaxed border-t border-[#F0EEE8] pt-3">
            {answer}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const faqs = [
    {
      question: "How does the Smart Paste feature work?",
      answer: "Simply copy a customer's message from WhatsApp or Instagram (containing their name, phone, and address), then paste it into Slateduo. Our intelligent parser automatically extracts and organizes all the information into the right fields. No manual typing needed!"
    },
    {
      question: "Can I use Slateduo with Instagram, WhatsApp, and my own storefront?",
      answer: "Yes! Slateduo gives you an instant branded online storefront (yourshop.slateduo.com or your own custom domain) while letting you manage WhatsApp and Instagram DM enquiries, orders, shipping, and invoices all in one autonomous workspace."
    },
    {
      question: "What happens when I reach the monthly order limit on the Starter plan?",
      answer: "You'll receive a notification as you approach your monthly limit of 25 orders. You can upgrade to Slateduo Booster or Slateduo Growth Pro anytime for higher or unlimited order capacity, and your existing data stays safe and accessible."
    },
    {
      question: "Is my business and customer data secure and private?",
      answer: "Absolutely. All your data is encrypted and protected with strict access controls. We never share or sell your customer information with anyone. Your brand data belongs 100% to you."
    },
    {
      question: "Do I need any technical knowledge to get started?",
      answer: "Not at all! Slateduo is designed around a simple philosophy: start with a clean slate, run as a Duo. If you can use WhatsApp, you can run your business on Slateduo. Setup takes less than 5 minutes with zero coding required."
    },
    {
      question: "Can I send dispatch updates and messages to customers directly from the app?",
      answer: "Yes! With one click, you can book Shiprocket couriers, generate shipping labels, and send pre-formatted order confirmations and live tracking updates via WhatsApp."
    },
    {
      question: "How do branded invoices work?",
      answer: "You can upload your brand logo and set your business details in settings. Every generated invoice automatically includes your branding and tax details, ready to download or share immediately."
    },
    {
      question: "Can I cancel or downgrade my plan anytime?",
      answer: "Yes, you have complete flexibility. Downgrade to the free plan or cancel anytime with no questions asked. Your data remains accessible even if you downgrade, and you can upgrade again whenever you're ready."
    },
    {
      question: "What kind of support do you provide?",
      answer: "Starter plan users get responsive email support within 24–48 hours. Growth Pro and Autopilot AI users get priority support with faster response times. We're committed to helping you scale smoothly with Slateduo."
    },
    {
      question: "Will there be more automation features in the future?",
      answer: "Definitely! We're continuously expanding Slateduo Autopilot with 24/7 WhatsApp AI sales automation, deeper courier workflows, headless commerce APIs, and advanced profit analytics."
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#F5F4F0] text-[#111113] relative border-t border-[#E6E3DC]">
      {/* Architectural 2-Column Split Layout */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16">

          {/* Left Column: Sticky Editorial Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-3.5 text-left">
            <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8A7657]">
              FAQ
            </p>

            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#111113] tracking-[-0.02em] leading-[1.1]">
              Frequently Asked <span className="italic font-normal text-[#3D3A34]">Questions</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#5F5C55] max-w-sm leading-relaxed">
              Everything you need to know about Slateduo. Less operating. More growing.
            </p>
          </div>

          {/* Right Column: Clean Stacked Accordion Rows */}
          <div className="lg:col-span-7 space-y-2.5">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={index >= 4 && !showAllMobile ? 'hidden md:block' : 'block'}
              >
                <FAQItem
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === index}
                  onToggle={() => handleToggle(index)}
                />
              </div>
            ))}

            {/* Mobile View More / Show Less Button */}
            <div className="md:hidden text-center pt-3">
              <button
                type="button"
                onClick={() => setShowAllMobile(!showAllMobile)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#111113]/20 bg-white text-[#111113] text-xs font-semibold hover:bg-[#111113] hover:text-white transition-colors cursor-pointer"
              >
                <span>{showAllMobile ? 'Show Less' : 'View More Questions'}</span>
                {showAllMobile ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Support CTA Box — Obsidian & Champagne Silk */}
      <div className="max-w-6xl mx-auto">
        <div className="relative bg-[#08080A] border border-[#DFC191]/25 rounded-[24px] p-7 sm:p-10 md:p-12 text-white w-full overflow-hidden shadow-[0_24px_65px_-20px_rgba(0,0,0,0.45)]">
          <LuxurySilkBackdrop variant="banner" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 md:gap-12 max-w-3xl mx-auto">
            {/* Left 3D Support Graphic */}
            <div className="flex-shrink-0 flex items-center justify-center">
              <img
                src="/images/support_headset_3d.png"
                alt="Slateduo Customer Support"
                className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Right Content Column */}
            <div className="text-center md:text-left space-y-3">
              <h3 className="font-editorial text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#F5F2EB]">
                Still have questions?
              </h3>
              <p className="text-xs sm:text-sm text-[#A3A09A] max-w-md leading-relaxed">
                We&apos;re here to help! Reach out to the Slateduo team and we&apos;ll get back to you within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 pt-2">
                <a
                  href="mailto:info.slateduo@gmail.com"
                  className="w-full sm:w-auto px-6 py-2.5 luxury-gold-btn rounded-full font-semibold text-xs sm:text-sm text-center"
                >
                  Email Us
                </a>
                <a
                  href="tel:+917736767759"
                  className="w-full sm:w-auto px-6 py-2.5 luxury-glass-btn rounded-full font-medium text-xs sm:text-sm text-center"
                >
                  Call +91 7736767759
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
