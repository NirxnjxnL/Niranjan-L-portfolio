"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

export interface FaqItem {
  question: string
  answer: string
}

/** Lightweight client island for accessible FAQ expand/collapse interactions. */
export default function FreelanceFaq({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0)

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx
        const buttonId = `faq-button-${idx}`
        const panelId = `faq-panel-${idx}`

        return (
          <div key={faq.question} className="py-5">
            <button
              id={buttonId}
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full flex items-center justify-between gap-4 text-left py-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
            >
              <span className="text-base md:text-lg font-semibold text-foreground group-hover:text-electric dark:group-hover:text-paper transition-colors">
                {faq.question}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-electric dark:text-paper" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="pt-3 pr-8 text-sm md:text-base text-muted-foreground leading-relaxed"
              >
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
