// "use client"

// import * as React from "react";
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
// const faqData = [
//   {
//     question: "What is your return policy?",
//     answer: "You can return any item within 30 days of purchase.",
//   },
//   {
//     question: "Do you offer international shipping?",
//     answer: "Yes, we ship worldwide with some exceptions.",
//   },
//   {
//     question: "How can I track my order?",
//     answer: "You will receive a tracking link via email once your order ships.",
//   },
// ]
// export default function Faq() {
//   return (

//     <div className="hstack justify-center mt-20 mb-16">
//       <div className="stack gap-4 max-w-[800px] w-full">
//         <div className="hstack justify-between items-center">
//           <h5 aria-hidden="true" className="font-waldenburg-ht font-medium line-clamp-1 text-xl md:text-2xl text-gray-alpha-950">
//             Frequently Asked Questions
//           </h5>

//           <div className="hidden md:block">
//             <div className="hstack items-center gap-3">
//               <p className="text-sm font-medium text-gray-alpha-950">Have a question?</p>
//               <button className="inline-flex justify-center items-center gap-1.5 px-3 ps-2.5 h-10 text-sm font-medium bg-background border border-gray-alpha-200 hover:bg-gray-alpha-50 active:bg-gray-alpha-50 text-foreground rounded-[10px] shadow-none">
//                 <div className="hstack">
//                   <div className="rounded-full w-5 h-5 min-w-5 min-h-5 overflow-hidden bg-gray-solid-100 shrink-0">
//                     <img src="/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Fel-orb.13ecf279.png&amp;w=48&amp;q=75" alt="Ask El" width="20" height="20" loading="lazy" style={{ color: `transparent` }} />
//                   </div>
//                   <div className="rounded-full w-5 h-5 min-w-5 min-h-5 overflow-hidden bg-gray-100 -ml-2 border-2 border-background shrink-0">
//                     <img src="/app_assets/image_assets/_next/image?url=https%3A%2F%2Flh3.googleusercontent.com%2Fa%2FACg8ocL5afOpaAgabO7NlW0PUARI_rTH64Pf-jn2DXaknCnsc3pK%3Ds96-c&amp;w=48&amp;q=75" alt="Gurmeet Singh" width="20" height="20" loading="lazy" style={{ color: `transparent` }} />
//                   </div>
//                 </div>
//                 <div className="mr-1">Talk to El</div>
//               </button>
//             </div>
//           </div>
//         </div>


//         <Accordion type="single" collapsible className="w-full">
//           {faqData.map((item, index) => (
//             <AccordionItem key={index} value={`item-${index}`}>
//               <AccordionTrigger>{item.question}</AccordionTrigger>
//               <AccordionContent>{item.answer}</AccordionContent>
//             </AccordionItem>
//           ))}
//         </Accordion>
//       </div>
//     </div>



//   );
// }

"use client";

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

const faqData = [
  {
    question: "What is your return policy?",
    answer: "You can return any item within 30 days of purchase.",
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship worldwide with some exceptions.",
  },
  {
    question: "How can I track my order?",
    answer: "You will receive a tracking link via email once your order ships.",
  },
];

export default function Faq() {
  return (
    <div className="flex justify-center px-4 mt-12 mb-16">
      <div className="flex flex-col gap-4 max-w-[800px] w-full">
        {/* Header with optional button */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h5
            aria-hidden="true"
            className="font-waldenburg-ht font-medium text-xl md:text-2xl text-gray-alpha-950"
          >
            Frequently Asked Questions
          </h5>

          {/* Desktop-only "Talk to El" button */}
          <div className="hidden md:flex items-center gap-3">
            <p className="text-sm font-medium text-gray-alpha-950">
              Have a question?
            </p>
            <button className="inline-flex justify-center items-center gap-1.5 px-3 ps-2.5 h-10 text-sm font-medium bg-background border border-gray-alpha-200 hover:bg-gray-alpha-50 active:bg-gray-alpha-50 text-foreground rounded-[10px] shadow-none">
              <div className="flex items-center -space-x-2 mr-2">
                <img
                  src="/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Fel-orb.13ecf279.png&w=48&q=75"
                  alt="Ask El"
                  className="w-5 h-5 rounded-full bg-gray-100"
                />
                <img
                  src="https://via.placeholder.com/20"
                  alt="Gurmeet Singh"
                  className="w-5 h-5 rounded-full border-2 border-background"
                />
              </div>
              <span>Talk to El</span>
            </button>
          </div>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="w-full">
          {faqData.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Mobile "Talk to El" button */}
        <div className="flex md:hidden justify-center mt-6">
          <button className="inline-flex justify-center items-center gap-1.5 px-4 h-10 text-sm font-medium bg-background border border-gray-alpha-200 hover:bg-gray-alpha-50 active:bg-gray-alpha-50 text-foreground rounded-[10px] shadow-none">
            <div className="flex items-center -space-x-2 mr-2">
              <img
                src="/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Fel-orb.13ecf279.png&w=48&q=75"
                alt="Ask El"
                className="w-5 h-5 rounded-full bg-gray-100"
              />
              <img
                src="https://via.placeholder.com/20"
                alt="Gurmeet Singh"
                className="w-5 h-5 rounded-full border-2 border-background"
              />
            </div>
            <span>Talk to El</span>
          </button>
        </div>
      </div>
    </div>
  );
}
