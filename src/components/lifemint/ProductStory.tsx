'use client';

import { useEffect, useState, useRef } from 'react';
import PhoneScreenshot from './DeviceFrame';
import { screenshots } from './assets';
import type { Dictionary } from './dictionaries/en';

interface StoryStep {
  screenshots: (keyof typeof screenshots.iphone)[];
  title: string;
  description: string;
}

export default function ProductStory({ dict }: { dict: Dictionary['story'] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelsRefs = useRef<(HTMLElement | null)[]>([]);
  const tabListRef = useRef<HTMLDivElement>(null);

  const steps = dict.steps as unknown as StoryStep[];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const stepStr = entry.target.getAttribute('data-story-step');
          if (stepStr !== null) {
            setActiveIndex(parseInt(stepStr, 10));
          }
        });
      },
      {
        root: null,
        rootMargin: '-40% 0px -40% 0px',
        threshold: 0,
      }
    );

    panelsRefs.current.forEach((panel) => {
      if (panel) observer.observe(panel);
    });

    return () => observer.disconnect();
  }, [steps.length]);

  const jumpToStep = (index: number) => {
    panelsRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setActiveIndex(index);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent) => {
    const stepCount = steps.length;
    let newIdx = activeIndex;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      newIdx = (activeIndex + 1) % stepCount;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      newIdx = (activeIndex - 1 + stepCount) % stepCount;
    } else if (e.key === 'Home') {
      e.preventDefault();
      newIdx = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      newIdx = stepCount - 1;
    }
    if (newIdx !== activeIndex) {
      jumpToStep(newIdx);
      const btn = tabListRef.current?.querySelectorAll('[role="tab"]')[newIdx] as HTMLButtonElement;
      btn?.focus();
    }
  };

  return (
    <section id="product-story" className="lm-section scroll-mt-20 px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        {/* Mobile: static card layout */}
        <div className="space-y-16 lg:hidden">
          {steps.map((step, i) => (
            <div key={i}>
              <div className="mx-auto mb-8 max-w-[280px]">
                <PhoneScreenshot src={step.screenshots[0]} alt={step.title} />
              </div>
              <div className="mx-auto max-w-md">
                <span className="lm-row-index mb-2 block">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="mb-3 text-[24px] font-semibold leading-[1.1] text-(--lm-text-primary) sm:text-[28px]">{step.title}</h2>
                <p className="text-sm leading-relaxed text-(--lm-text-secondary) sm:text-base">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: sticky scroll */}
        <div className="relative hidden items-start lg:grid lg:grid-cols-2 lg:gap-16">
          <div className="space-y-[8vh]">
            {steps.map((step, i) => (
              <article
                key={i}
                id={`story-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`story-tab-${i}`}
                data-story-step={i}
                ref={(el) => {
                  panelsRefs.current[i] = el;
                }}
                className="min-h-[48vh] flex flex-col justify-center transition-opacity duration-300"
                style={{
                  opacity: activeIndex === i ? 1 : 0.35,
                }}
              >
                <span className="lm-row-index mb-3 block">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h2 className="text-[32px] lg:text-[40px] font-semibold leading-[1.05] text-(--lm-text-primary) mb-4">
                  {step.title}
                </h2>
                <p className="text-base lg:text-lg text-(--lm-text-secondary) leading-relaxed max-w-sm">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          <div className="sticky top-24 h-[70vh] flex flex-col items-center justify-center gap-6">
            <div className="relative w-full max-w-[450px] aspect-4/5 flex items-center justify-center">
              {steps.map((step, stepIdx) => {
                const isActive = activeIndex === stepIdx;
                const hasSecond = step.screenshots.length > 1;
                return (
                  <div
                    key={stepIdx}
                    className="absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.97)',
                      pointerEvents: isActive ? 'auto' : 'none',
                      zIndex: isActive ? 10 : 1,
                    }}
                  >
                    <div className="relative flex items-center justify-center w-full h-full">
                      <div
                        className="w-[310px] z-10 transition-transform duration-300"
                        style={{
                          transform: hasSecond && isActive ? 'translateX(-30px)' : 'translateX(0px)',
                        }}
                      >
                        <PhoneScreenshot src={step.screenshots[0]} alt={step.title} priority={stepIdx === 0} />
                      </div>

                      {hasSecond && (
                        <div
                          className="absolute w-[230px] z-0 transition-all duration-300"
                          style={{
                            transform: 'translateX(45px) translateY(40px)',
                            opacity: isActive ? 0.95 : 0,
                          }}
                        >
                          <PhoneScreenshot src={step.screenshots[1]} alt="" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className="flex items-center"
              role="tablist"
              aria-label="Product story steps"
              ref={tabListRef}
              onKeyDown={handleTabKeyDown}
            >
              {steps.map((_, i) => {
                const selected = activeIndex === i;
                return (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    id={`story-tab-${i}`}
                    aria-selected={selected}
                    aria-controls={`story-panel-${i}`}
                    aria-label={`Step ${i + 1}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => jumpToStep(i)}
                    className={`group flex items-center justify-center p-2 transition-all duration-300 ${
                      selected ? 'w-11' : 'w-6'
                    }`}
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        selected ? 'w-7 bg-(--lm-brand)' : 'w-2 bg-(--lm-tint-15) group-hover:bg-(--lm-tint-25)'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
