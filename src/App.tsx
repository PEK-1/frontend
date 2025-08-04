import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus, Sun, Moon } from 'lucide-react';

// Define a type for the FAQ data
interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

// Main App Component
const App = () => {
  // State for managing the theme (light or dark)
  const [theme, setTheme] = useState('dark');

  // Toggle function for switching between themes
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  // Set the theme class on the document body
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Data for the FAQ accordion items with explicit type
  const faqData: FAQItem[] = [
    {
      id: 1,
      question: 'Q1. Lorem ipsum dolor sit amet consectetur?',
      answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent scelerisque odio id dictum gravida faucibus. Vestibulum ut nunc non urna facilisis posuere. Proin mollis est sed nisl dictum gravida faucibus. Vestibulum ut nunc non urna facilisis posuere. Integer auctor lacus venenatis.'
    },
    {
      id: 2,
      question: 'Q2. Lorem ipsum dolor sit amet consectetur?',
      answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vitae accumsan erat, porta quis nunc venenatis. Nunc est erat, habitant enim a.'
    },
    {
      id: 3,
      question: 'Q3. Lorem ipsum dolor sit amet consectetur?',
      answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vitae accumsan erat, porta quis nunc venenatis. Nunc est erat, habitant enim a.'
    },
    {
      id: 4,
      question: 'Q4. Lorem ipsum dolor sit amet consectetur?',
      answer: 'Lorem ipsum dolor sit amet consectetur. Erim ut praesent vitae tortor at purus. Penitentur lacus eu sit vel quis enim. Elit velius euget diam egeton repretus fatum magna. Ut suspendisse scelerisque pulvinar proin. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
    },
    {
      id: 5,
      question: 'Q5. Lorem ipsum dolor sit amet consectetur?',
      answer: 'Lorem ipsum dolor sit amet consectetur. Erim ut praesent vitae tortor at purus. Penitentur lacus eu sit vel quis enim. Elit velius euget diam egeton repretus fatum magna. Ut suspendisse scelerisque pulvinar proin. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
    },
  ];

  return (
    <>
      <style>
        {`
          :root {
            --bg-color: #f3f4f6;
            --card-bg-color: #ffffff;
            --text-color-primary: #1f2937;
            --text-color-secondary: #4b5563;
            --border-color: #e5e7eb;
            --title-color: #2563eb;
            --icon-color-default: #9ca3af;
          }
          
          :root.dark {
            --bg-color: #18181b;
            --card-bg-color: #27272a;
            --text-color-primary: #e5e7eb;
            --text-color-secondary: #a1a1aa;
            --border-color: #3f3f46;
            --title-color: #60a5fa;
            --icon-color-default: #71717a;
          }

          body {
            font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif;
          }

          .app-container {
            min-height: 100vh;
            background-color: var(--bg-color);
            transition: background-color 0.3s;
            padding: 1rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
          }

          .theme-toggle-container {
            position: fixed;
            top: 1rem;
            right: 1rem;
            z-index: 50;
          }

          .theme-toggle-button {
            padding: 0.5rem;
            border-radius: 9999px;
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
            background-color: var(--card-bg-color);
            color: var(--text-color-primary);
            transition: transform 0.2s, background-color 0.3s, color 0.3s;
          }
          
          .theme-toggle-button:hover {
            transform: scale(1.05);
          }

          .main-content {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 1rem;
          }

          .accordion-card {
            width: 100%;
            padding: 1rem;
            border-radius: 0.75rem;
            box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
            background-color: var(--card-bg-color);
            transition: background-color 0.3s;
          }

          .accordion-title {
            font-size: 1.5rem;
            font-weight: 700;
            margin-bottom: 1.5rem;
            text-align: center;
            color: var(--title-color);
          }

          .accordion-list {
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }
          
          .mobile-preview {
            display: none;
          }

          @media (min-width: 768px) {
            .main-content {
              flex-direction: row;
              align-items: flex-start;
              padding: 1rem;
            }

            .accordion-card {
              width: 60%;
            }

            .mobile-preview {
              display: block;
              width: 16rem;
              height: 75vh;
              padding: 1rem;
              margin-left: 2rem;
              border-radius: 0.75rem;
              box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
              background-color: var(--card-bg-color);
              transition: background-color 0.3s;
              overflow: hidden;
            }

            .mobile-preview-content {
              display: flex;
              flex-direction: column;
              height: 100%;
            }

            .mobile-preview-title {
              font-size: 1.25rem;
              font-weight: 700;
              margin-bottom: 1rem;
              color: var(--title-color);
            }

            .mobile-preview-list {
              flex-grow: 1;
              overflow-y: auto;
              padding-right: 0.5rem;
            }
          }

          /* Custom Scrollbar for mobile preview */
          .mobile-preview-list::-webkit-scrollbar {
            width: 6px;
          }
          .mobile-preview-list::-webkit-scrollbar-track {
            background: var(--bg-color);
            border-radius: 10px;
          }
          .mobile-preview-list::-webkit-scrollbar-thumb {
            background: #a1a1aa;
            border-radius: 10px;
          }
          .mobile-preview-list::-webkit-scrollbar-thumb:hover {
            background: #71717a;
          }

          .accordion-item {
            border-bottom: 1px solid var(--border-color);
            padding: 0.75rem 0;
          }

          @media (min-width: 768px) {
            .accordion-item {
              padding: 0.75rem 1rem;
            }
          }

          .accordion-item-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: pointer;
            user-select: none;
          }
          
          .accordion-item .question-text {
            flex: 1;
            font-size: 1rem;
            font-weight: 500;
            color: var(--text-color-primary);
          }

          .accordion-item .question-text.open {
            color: var(--title-color);
          }

          .accordion-item .icon-wrapper {
            padding: 0.25rem;
            border-radius: 9999px;
            color: var(--icon-color-default);
          }

          .accordion-item .icon-wrapper.open {
            color: var(--title-color);
          }

          .accordion-item-content {
            overflow: hidden;
          }

          .accordion-item .answer-text {
            margin-top: 0.5rem;
            padding-bottom: 0.5rem;
            font-size: 0.875rem;
            color: var(--text-color-secondary);
          }
        `}
      </style>
      <div className="app-container">
        {/* Theme Toggle Button */}
        <div className="theme-toggle-container">
          <button
            onClick={toggleTheme}
            className="theme-toggle-button"
            aria-label="Toggle dark mode"
          >
            {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
          </button>
        </div>

        <div className="main-content">
          {/* Main accordion content for larger screens */}
          <div className="accordion-card">
            <h2 className="accordion-title">
              Frequently asked questions
            </h2>
            <div className="accordion-list">
              {faqData.map((item) => (
                <AccordionItem key={item.id} question={item.question} answer={item.answer} />
              ))}
            </div>
          </div>

          {/* This is the mobile preview on the right for desktop views */}
          <div className="mobile-preview">
            <div className="mobile-preview-content">
              <div className="flex-shrink-0">
                <h3 className="mobile-preview-title">
                  Frequently asked questions
                </h3>
              </div>
              <div className="mobile-preview-list">
                <div className="space-y-2">
                  {faqData.map((item) => (
                    <AccordionItem key={item.id} question={item.question} answer={item.answer} isMobilePreview={true} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// Define a type for the AccordionItem props
interface AccordionItemProps {
  question: string;
  answer: string;
  isMobilePreview?: boolean;
}

// Accordion Item Component
const AccordionItem = ({ question, answer, isMobilePreview = false }: AccordionItemProps) => {
  // State to manage if the accordion item is open or closed
  const [isOpen, setIsOpen] = useState(false);

  // Animation variants for the content
  const variants = {
    open: { opacity: 1, height: 'auto' },
    closed: { opacity: 0, height: 0 }
  };

  return (
    <div className={`accordion-item ${isMobilePreview ? 'mobile-preview-item' : ''}`}>
      <div
        className="accordion-item-header"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h4 className={`question-text ${isOpen ? 'open' : ''}`}>
          {question}
        </h4>
        <div className={`icon-wrapper ${isOpen ? 'open' : ''}`}>
          {isOpen ? <Minus size={isMobilePreview ? 16 : 24} /> : <Plus size={isMobilePreview ? 16 : 24} />}
        </div>
      </div>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial="closed"
            animate="open"
            exit="closed"
            variants={variants}
            transition={{ duration: 0.3 }}
            className="accordion-item-content"
          >
            <p className="answer-text">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
