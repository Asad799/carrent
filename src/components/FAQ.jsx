import { useState } from "react";
import { Plus } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";

export default function FAQ({ items, title = "Frequently Asked Questions" }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div>
      <SectionHeading eyebrow="FAQ-06" title={title} />
      <div className="faq">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div className="faq-item" data-open={isOpen} key={item.q}>
              <button
                className="faq-item__question"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
              >
                {item.q}
                <Plus size={18} className="faq-item__icon" />
              </button>
              <div className="faq-item__answer">
                <p>{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
