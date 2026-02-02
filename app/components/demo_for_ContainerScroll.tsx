"use client";
import React from "react";
import { ContainerScroll } from "../../21st_dev/animation/components/container_scroll";
import Image from "next/image";

export function ContainerScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden pb-[100px] pt-[100px]">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-black dark:text-white">
              Unleash the power of <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                Scroll Animations
              </span>
            </h1>
          </>
        }
      >
        <div className="h-full w-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center rounded-2xl border-2 border-dashed border-zinc-400 dark:border-zinc-600">
          <div className="text-center p-8">
            <p className="text-2xl font-bold text-zinc-500 dark:text-zinc-400">Dashboard Preview</p>
            <p className="text-sm text-zinc-400 dark:text-zinc-500 mt-2">Scroll down to see the animation effect</p>
          </div>
        </div>
        {/* 
        <Image
          src={`https://ui.aceternity.com/_next/image?url=%2Flinear.webp&w=3840&q=75`}
          alt="hero"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
        /> 
        */}
      </ContainerScroll>
    </div>
  );
}
