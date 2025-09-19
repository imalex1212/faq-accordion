import backgroundDesktop from "./assets/images/background-pattern-desktop.svg";
import backgroundMobile from "./assets/images/background-pattern-mobile.svg";
import star from "./assets/images/icon-star.svg";
import plus from "./assets/images/icon-plus.svg";
import minus from "./assets/images/icon-minus.svg";

import { useState } from "react";

function Faq() {
  const [isOpen, setIsOpen] = useState(null);
  const showAnswer = (index) => {
    setIsOpen(isOpen === index ? null : index);
  };
  return (
    <section className="min-h-screen relative flex items-center justify-center">
      {/* background */}
      <div className="absolute inset-0">
        {/* desktop */}
        <img
          src={backgroundDesktop}
          className="hidden md:block w-full object-cover"
        />
        {/* Mobile */}
        <img src={backgroundMobile} className="md:hidden w-full object-cover" />
        <div className="w-full h-full bg-[#F8EEFF]"></div>
      </div>

      {/* ---------------------------------------- */}
      <div className="relative z-10 w-full max-w-[327px] md:max-w-[600px] bg-white rounded-lg px-6 oy-6 md:px-10 md:py-10  ">
        {/* Header */}
        <div className="flex gap-6 items-center mb-6 w-full">
          <img src={star} alt="star" />
          <h1 className="text-preset-1-bold text-[#301534]">FAQs</h1>
        </div>

        {/* FAQ List */}
        <div className="space-y-12">
          <div className="">
            <button
              onClick={() => showAnswer(0)}
              className="cursor-pointer w-full text-left  flex justify-between items-center group"
            >
              <span className=" text-preset-3 font-semibold text-[#301534] group-hover:text-[#AD28EB]">
                What is Frontend Mentor, and how will it help me?
              </span>
              {isOpen === 0 ? (
                <img src={minus} alt="Icon Minus" />
              ) : (
                <img src={plus} alt="Icon Plus" />
              )}
            </button>
            {isOpen === 0 && (
              <div className="text-preset-4 text-[#8B6990] mt-6">
                Frontend Mentor offers realistic coding challenges to help
                developers improve their frontend coding skills with projects in
                HTML, CSS, and JavaScript. It’s suitable for all levels and
                ideal for portfolio building.
              </div>
            )}
          </div>
          <div>
            <button
              onClick={() => showAnswer(1)}
              className="cursor-pointer w-full text-left flex justify-between items-center group"
            >
              <span className=" text-preset-3 font-semibold text-[#301534] group-hover:text-[#AD28EB]">
                Is Frontend Mentor free?
              </span>
              {isOpen === 1 ? (
                <img src={minus} alt="Icon Minus" />
              ) : (
                <img src={plus} alt="Icon Plus" />
              )}
            </button>
            {isOpen === 1 && (
              <div className="text-preset-4 text-[#8B6990] mt-6">
                Yes, Frontend Mentor offers both free and premium coding
                challenges, with the free option providing access to a range of
                projects suitable for all skill levels.
              </div>
            )}
          </div>
          <div>
            <button
              onClick={() => showAnswer(2)}
              className="cursor-pointer w-full text-left  flex justify-between items-center group"
            >
              <span className=" text-preset-3 font-semibold text-[#301534] group-hover:text-[#AD28EB]">
                Can I use Frontend Mentor projects in my portfolio?
              </span>
              {isOpen === 2 ? (
                <img src={minus} alt="Icon Minus" />
              ) : (
                <img src={plus} alt="Icon Plus" />
              )}
            </button>
            {isOpen === 2 && (
              <div className="text-preset-4 text-[#8B6990] mt-6">
                Yes, you can use projects completed on Frontend Mentor in your
                portfolio. It's an excellent way to showcase your skills to
                potential employers!
              </div>
            )}
          </div>
          <div>
            <button
              onClick={() => showAnswer(3)}
              className="cursor-pointer w-full text-left flex justify-between  items-center group"
            >
              <span className=" text-preset-3 font-semibold text-[#301534] group-hover:text-[#AD28EB]">
                How can I get help if I'm stuck on a challenge?
              </span>
              {isOpen === 3 ? (
                <img src={minus} alt="Icon Minus" />
              ) : (
                <img src={plus} alt="Icon Plus" />
              )}
            </button>
            {isOpen === 3 && (
              <div className="text-preset-4 text-[#8B6990] mt-6">
                The best place to get help is inside Frontend Mentor's Discord
                community. There's a help channel where you can ask questions
                and seek support from other community members.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Faq;
