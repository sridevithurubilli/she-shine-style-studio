import { useState } from "react";
import "./Faq.css";
type FAQItem = {
  question: string;
  answer: string;
};
const faqData: FAQItem[] = [
  {
    question: "What is your shipping policy?",
    answer: "We deliver within 3–7 business days across India.",
  },
  {
    question: "What is your return policy?",
    answer: "Returns are accepted within 7 days of delivery.",
  },
  {
    question: "Which payment methods are accepted?",
    answer: "We accept UPI, Debit/Credit cards, and COD.",
  },
  {
    question: "How can I track my order?",
    answer: "You will receive a tracking link via SMS/email.",
  },
];

export default function FAQ ()
 {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
  <div className="faq-wrapper">
    <div className="faq-container">
      <h1><b>FAQs</b></h1>

      {faqData.map((item, index) => (
        <div key={index} className="faq-item">
          <div
            className="faq-question"
            onClick={() => toggleFAQ(index)}
          >
            {item.question}
            <span>{activeIndex === index ? "-" : "+"}</span>
          </div>

          {activeIndex === index && (
            <div className="faq-answer">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);
}