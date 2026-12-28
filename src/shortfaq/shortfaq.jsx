
import { useState } from "react";
import { HiChevronDown } from "react-icons/hi";

const shortfaq = [
  {
    question: "Who is Navya Shree?",
    answer:
      "Navya Shree is an author, poet and consultant who shares her thoughts, creativity and experiences through meaningful stories and poetry."
  },
  {
    question: "What types of books does Navya Shree write?",
    answer:
      "Navya Shree explores different literary themes through her writing, including stories, poetry, emotions, life experiences and inspiring ideas."
  },
  {
    question: "Where can I explore Navya Shree's books?",
    answer:
      "You can explore Navya Shree's books through the Books Collection section of this website. Each book includes information to help you discover its content."
  },
  {
    question: "How can I purchase books by Navya Shree?",
    answer:
      "You can select your preferred book from the website, visit its book details page and follow the available ordering instructions to place your order."
  },
  {
    question: "What payment methods are available?",
    answer:
      "Customers can use available payment options, including UPI and Cash on Delivery (COD), subject to availability during the ordering process."
  },
  {
    question: "Can I read short stories by Navya Shree online?",
    answer:
      "Yes, you can explore the available short stories on the website and enjoy reading selected literary content online."
  },
  {
    question: "How can I contact Navya Shree?",
    answer:
      "You can contact Navya Shree through the Contact page for general inquiries, professional opportunities and collaborations."
  },
  {
    question: "Can I share feedback about Navya Shree's books?",
    answer:
      "Yes, readers can share their opinions, experiences and feedback through the available comments or feedback options."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full space-y-4">
      {shortfaq.map((faq, index) => (
        <div
          key={index}
          className="border border-[#bf353e]/20 rounded-xl overflow-hidden"
        >
          <button
            type="button"
            onClick={() => toggleAccordion(index)}
            aria-expanded={activeIndex === index}
            className="flex items-center justify-between w-full p-5 text-left font-medium text-gray-900 gap-4 hover:bg-[#bf353e]/5 transition-all duration-300 cursor-pointer"
          >
            <span>{faq.question}</span>

            <HiChevronDown
              className={`w-6 h-6 shrink-0 text-[#bf353e] transition-transform duration-300 ${
                activeIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`grid transition-all duration-300 ease-in-out ${
              activeIndex === index
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <p className="px-5 pb-5 text-gray-600 leading-7">
                {faq.answer}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQ;
