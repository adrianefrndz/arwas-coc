import { useState } from "react";

const faqs = [
  {
    question: "What time is the Sunday service?",
    answer: "Every Sunday at 8:00 AM – 10:30 AM.",
  },
  {
    question: "How can I join the church?",
    answer:
      "You may attend our services or contact us for membership guidance.",
  },
  {
    question: "Where is the church located?",
    answer: "We are located at Brgy. Arwas, Bani, Pangasinan.",
  },
  {
    question: "Is there a dress code for attending services?",
    answer: "There is no strict dress code. Please come as you are.",
  },
  {
    question: "How can I request prayers?",
    answer: "You may contact us through email, Facebook, or after the service.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-gray-50 py-5 md:py-20 px-10 text-center">
      <h2 className="text-2xl md:text-4xl font-bold text-primary mb-4 md:mb-8">
        FAQs
      </h2>

      <div className="max-w-3xl mx-auto space-y-2 md:space-y-2">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="text-[8px] md:text-[10px] max-w-md mx-auto border rounded-lg overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex justify-between items-center p-2 md:p-3 font-medium">
              {faq.question}
              <span>{openIndex === index ? "−" : "+"}</span>
            </button>

            {openIndex === index && (
              <div
                className={`px-4 text-gray-600 transition-all duration-300 overflow-hidden ${
                  openIndex === index ? "max-h-40 pb-4" : "max-h-0"
                }`}>
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
