import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-background px-6">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16 space-y-3">
          <span className="text-primary font-bold text-sm uppercase tracking-widest bg-primary/5 px-4 py-1.5 rounded-full inline-block">
            GIẢI ĐÁP THẮC MẮC
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight font-headline">
            Câu Hỏi Thường Gặp
          </h2>
          <div className="w-16 h-1 bg-secondary-container mx-auto rounded-full"></div>
        </div>

        {/* Accordion list */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                id={`faq-item-${index}`}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-primary/20 bg-white shadow-lg'
                    : 'border-gray-100 bg-white hover:border-gray-200'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-5 md:p-6 flex justify-between items-center gap-4 focus:outline-none"
                >
                  <div className="flex items-start gap-3">
                    <HelpCircle className={`w-5.5 h-5.5 mt-0.5 shrink-0 ${isOpen ? 'text-primary' : 'text-on-surface-variant'}`} />
                    <span className={`font-bold text-base md:text-lg tracking-tight ${isOpen ? 'text-primary' : 'text-on-surface'}`}>
                      {faq.question}
                    </span>
                  </div>
                  <span className={`p-1 rounded-full ${isOpen ? 'bg-primary/5 text-primary' : 'text-on-surface-variant'}`}>
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 md:px-6 pb-6 pt-1 border-t border-gray-50 text-sm md:text-base font-medium text-on-surface-variant leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
