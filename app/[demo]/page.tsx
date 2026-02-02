"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { GlowingEffectDemo } from "../components/demo_for_GlowingEffect";
import { DisplayCardsDemo } from "../components/demo_for_DisplayCards";
import { ExpandableTabsDemo } from "../components/demo_for_ExpandableTabs";
import { SparklesDemo } from "../components/demo_for_sparkles";
import { FlowFieldDemo } from "../components/demo_for_FlowFieldBg";
import { ContainerScrollDemo } from "../components/demo_for_ContainerScroll";
import { BackButton, NextButton } from "../components/navigation-buttons";

type PageId = "glowing" | "cards" | "tabs" | "sparkles" | "flowfield" | "scroll";
const PAGES: PageId[] = ["glowing", "cards", "tabs", "sparkles", "flowfield", "scroll"];

export default function DemoPage({ params }: { params: Promise<{ demo: string }> }) {
  const router = useRouter();
  const { demo } = use(params);
  
  const currentPage = demo as PageId;
  const currentIndex = PAGES.indexOf(currentPage);

  // Handle invalid routes
  if (currentIndex === -1) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Demo not found</p>
      </div>
    );
  }

  const isFirstPage = currentIndex === 0;
  const isLastPage = currentIndex === PAGES.length - 1;

  const goToNext = () => {
    if (!isLastPage) router.push(`/${PAGES[currentIndex + 1]}`);
  };

  const goToPrev = () => {
    if (!isFirstPage) router.push(`/${PAGES[currentIndex - 1]}`);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4 md:p-8">
      <div className="w-full max-w-7xl flex-1 flex flex-col items-center justify-center">
        <div className="w-full space-y-12 flex flex-col items-center">
          {/* Demo Content */}
          <div className="w-full flex flex-col items-center justify-center min-h-[400px]">
            {currentPage === "glowing" && <GlowingEffectDemo />}
            {currentPage === "cards" && <DisplayCardsDemo />}
            {currentPage === "tabs" && <ExpandableTabsDemo />}
            {currentPage === "sparkles" && <SparklesDemo />}
            {currentPage === "flowfield" && <FlowFieldDemo />}
            {currentPage === "scroll" && <ContainerScrollDemo />}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-4">
            {!isFirstPage && <BackButton onClick={goToPrev} label="Back" />}
            {!isLastPage && <NextButton onClick={goToNext} label="Next" />}
          </div>
        </div>
      </div>
    </div>
  );
}
