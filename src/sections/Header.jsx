import { useState } from "react";
import { Link as LinkScroll } from "react-scroll";

import clsx from "clsx";

import headerLogo from "../assets/images/velora-logo.svg";
import magicIcon from "../assets/images/magic.svg";
import closeIcon from "../assets/images/close.svg";
import outline from "../assets/images/bg-outlines.svg";

const Navlink = ({ title }) => (
  <LinkScroll className="base-bold text-p4 uppercase transition-colors duration-500 cursor-pointer hover:text-p1 max-lg:my-4 max-lg:h5">
    {title}
  </LinkScroll>
);

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full py-10">
      <div className="container flex h-14 items-center max-lg:px-5">
        <a href="#" className="lg:hidden flex-1 cursor-pointer">
          <img src={headerLogo} width={200} height={70} alt="Logo" />
        </a>

        <div
          className={clsx(
            "w-full max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:w-full max-lg:bg-s2 max-lg:opacity-0 transition-opacity duration-200",
            isOpen ? "max-lg:opacity-100" : "max-lg:opacity-0",
          )}
        >
          <div className="max-lg:relative max-lg:flex max-lg:flex-col max-lg:min-h-screen max-lg:p-6 max-lg:overflow-hidden sidebar-before max-md:px-4 ">
            <nav className="max-lg:relative max-lg:z-2 max-lg:my-auto">
              <ul className="flex max-lg:block max-lg:px-12">
                <li className="nav-li">
                  <Navlink title="features" />
                  <div className="dot" />
                  <Navlink title="pricing" />
                </li>

                <li className="nav-logo">
                  <LinkScroll
                    to="hero"
                    offset={-100}
                    spy
                    smooth
                    className={clsx("max-lg:hidden transition-transform duration-500 cursor-pointer")}
                  >
                    <img src={headerLogo} width={205} height={75} alt="Logo" />
                  </LinkScroll>
                </li>

                <li className="nav-li">
                  <Navlink title="faq" />
                  <div className="dot" />
                  <Navlink title="download" />
                </li>
              </ul>
            </nav>

            <div className="lg:hidden block absolute top-1/2 left-0 w-960 h-95 translate-x-[-290px] -translate-y-1/2 rotate-90">
                <img src={outline} width={960} height={380} alt="Outline" className="relative z-2" />
            </div>
          </div>
        </div>

        <button
          className="lg:hidden z-2 size-10 border-2 border-s4/25 rounded-full flex justify-center items-center"
          onClick={() => setIsOpen((prevState) => !prevState)}
        >
          <img
            src={isOpen ? closeIcon : magicIcon}
            alt="Magic Icon"
            className="size-1/2 object-contain"
          />
        </button>
      </div>
    </header>
  );
};

export default Header;
