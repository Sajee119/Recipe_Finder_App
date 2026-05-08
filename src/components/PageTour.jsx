/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { FaTimes, FaArrowLeft, FaArrowRight, FaCheck, FaLightbulb } from 'react-icons/fa';

const TOOLTIP_WIDTH = 380;
const TOOLTIP_HEIGHT = 260;
const GAP = 16;
const VIEWPORT_PADDING = 20;

const PageTour = ({ steps, storageKey }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [hasCompletedTour, setHasCompletedTour] = useState(() => {
    return localStorage.getItem(storageKey) === 'true';
  });
  const targetRef = useRef(null);
  const [targetRect, setTargetRect] = useState(null);

  const completeTour = useCallback(() => {
    setIsVisible(false);
    localStorage.setItem(storageKey, 'true');
    setHasCompletedTour(true);
  }, [storageKey]);

  const restartTour = useCallback(() => {
    localStorage.removeItem(storageKey);
    setHasCompletedTour(false);
    setCurrentStep(0);
    setTimeout(() => setIsVisible(true), 300);
  }, [storageKey]);

  useEffect(() => {
    if (!hasCompletedTour) {
      const timer = setTimeout(() => setIsVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, [hasCompletedTour]);

  useEffect(() => {
    if (!isVisible || currentStep >= steps.length) return;

    const step = steps[currentStep];
    if (step.target) {
      const element = document.querySelector(step.target);
      if (element) {
        targetRef.current = element;
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });

        const handleRect = () => {
          if (targetRef.current) {
            const rect = targetRef.current.getBoundingClientRect();
            setTargetRect(rect);
          }
        };

        const timeout = setTimeout(handleRect, 400);
        window.addEventListener('scroll', handleRect);
        window.addEventListener('resize', handleRect);

        return () => {
          clearTimeout(timeout);
          window.removeEventListener('scroll', handleRect);
          window.removeEventListener('resize', handleRect);
        };
      }
    } else {
      setTargetRect(null);
    }
  }, [currentStep, isVisible, steps]);

  const handleNext = useCallback(() => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      completeTour();
    }
  }, [currentStep, steps.length, completeTour]);

  const handlePrevious = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  }, [currentStep]);

  const handleSkip = useCallback(() => {
    completeTour();
  }, [completeTour]);

  const step = useMemo(() => steps[currentStep], [steps, currentStep]);
  const progress = useMemo(() => ((currentStep + 1) / steps.length) * 100, [currentStep, steps.length]);

  const getTooltipStyle = useCallback(() => {
    if (!targetRect) {
      return {
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      };
    }

    let top, left, transform;
    let bestPosition = step.position || 'bottom';

    const fitsBottom = targetRect.bottom + GAP + TOOLTIP_HEIGHT <= window.innerHeight - VIEWPORT_PADDING;
    const fitsTop = targetRect.top - GAP - TOOLTIP_HEIGHT >= VIEWPORT_PADDING;
    const fitsLeft = targetRect.left - GAP - TOOLTIP_WIDTH >= VIEWPORT_PADDING;
    const fitsRight = targetRect.right + GAP + TOOLTIP_WIDTH <= window.innerWidth - VIEWPORT_PADDING;

    if (!fitsBottom && bestPosition === 'bottom') {
      bestPosition = fitsTop ? 'top' : fitsRight ? 'right' : fitsLeft ? 'left' : 'bottom';
    }
    if (!fitsTop && bestPosition === 'top') {
      bestPosition = fitsBottom ? 'bottom' : fitsRight ? 'right' : fitsLeft ? 'left' : 'top';
    }
    if (!fitsLeft && bestPosition === 'left') {
      bestPosition = fitsRight ? 'right' : fitsTop ? 'top' : fitsBottom ? 'bottom' : 'left';
    }
    if (!fitsRight && bestPosition === 'right') {
      bestPosition = fitsLeft ? 'left' : fitsTop ? 'top' : fitsBottom ? 'bottom' : 'right';
    }

    switch (bestPosition) {
      case 'bottom':
        top = targetRect.bottom + GAP;
        left = targetRect.left + targetRect.width / 2;
        transform = 'translateX(-50%)';
        break;
      case 'top':
        top = targetRect.top - GAP - TOOLTIP_HEIGHT;
        left = targetRect.left + targetRect.width / 2;
        transform = 'translateX(-50%)';
        break;
      case 'left':
        top = targetRect.top + targetRect.height / 2;
        left = targetRect.left - GAP - TOOLTIP_WIDTH;
        transform = 'translateY(-50%)';
        break;
      case 'right':
        top = targetRect.top + targetRect.height / 2;
        left = targetRect.right + GAP;
        transform = 'translateY(-50%)';
        break;
      default:
        top = window.innerHeight / 2;
        left = window.innerWidth / 2;
        transform = 'translate(-50%, -50%)';
    }

    if (top < VIEWPORT_PADDING) top = VIEWPORT_PADDING;
    if (top + TOOLTIP_HEIGHT > window.innerHeight - VIEWPORT_PADDING) {
      top = window.innerHeight - VIEWPORT_PADDING - TOOLTIP_HEIGHT;
    }
    if (left - TOOLTIP_WIDTH / 2 < VIEWPORT_PADDING) left = VIEWPORT_PADDING + TOOLTIP_WIDTH / 2;
    if (left + TOOLTIP_WIDTH / 2 > window.innerWidth - VIEWPORT_PADDING) {
      left = window.innerWidth - VIEWPORT_PADDING - TOOLTIP_WIDTH / 2;
    }

    return { top, left, transform };
  }, [targetRect, step]);

  if (!isVisible) {
    return !hasCompletedTour ? null : (
      <button
        onClick={restartTour}
        className="fixed bottom-24 right-6 z-40 flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 text-orange-600 dark:text-orange-400 font-medium rounded-full shadow-lg hover:shadow-xl border border-orange-200 dark:border-slate-700 transition-all text-sm"
      >
        <FaLightbulb className="w-4 h-4" />
        Take a Tour
      </button>
    );
  }

  const tooltipStyle = getTooltipStyle();

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
        onClick={handleSkip}
      />

      {targetRect && (
        <div
          className="fixed z-30 border-2 border-orange-500 rounded-lg shadow-lg transition-all duration-300 pointer-events-none"
          style={{
            top: targetRect.top - 4,
            left: targetRect.left - 4,
            width: targetRect.width + 8,
            height: targetRect.height + 8,
          }}
        />
      )}

      <div
        role="dialog"
        aria-label={`Tour step ${currentStep + 1}: ${step.title}`}
        className="fixed z-50 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 max-w-sm w-full animate-fadeIn"
        style={{
          ...tooltipStyle,
          top: typeof tooltipStyle.top === 'number' ? `${tooltipStyle.top}px` : tooltipStyle.top,
          left: typeof tooltipStyle.left === 'number' ? `${tooltipStyle.left}px` : tooltipStyle.left,
        }}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full">
              {step.icon ? <step.icon className="w-4 h-4" /> : <span className="text-xs font-bold">{currentStep + 1}</span>}
            </span>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              {step.title}
            </h3>
          </div>
          <button
            onClick={handleSkip}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            aria-label="Close tour"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        <p className="text-gray-600 dark:text-gray-300 mb-5 leading-relaxed text-sm">
          {step.description}
        </p>

        <div className="mb-5">
          <div className="h-1.5 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-orange-500 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 text-center">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            onClick={handleSkip}
            className="px-4 py-2.5 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
          >
            Skip
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="p-2.5 rounded-xl bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous step"
            >
              <FaArrowLeft className="w-4 h-4" />
            </button>

            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-xl transition-colors"
            >
              {currentStep === steps.length - 1 ? (
                <>
                  <FaCheck className="w-4 h-4" />
                  <span>Got It</span>
                </>
              ) : (
                <>
                  <span>Next</span>
                  <FaArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PageTour;
