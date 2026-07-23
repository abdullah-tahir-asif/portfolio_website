import { PropsWithChildren, useEffect, useState } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import TechStackNew from "./TechStackNew";

import setSplitText from "./utils/splitText";
import { initMobileScrollAnimations } from "./utils/mobileAnimations";

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );
  const [isMobile, setIsMobile] = useState<boolean>(window.innerWidth <= 768);

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
      setIsMobile(window.innerWidth <= 768);
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);

    let mobileAnimCtx: ReturnType<typeof initMobileScrollAnimations> | undefined;
    if (window.innerWidth <= 1024) {
      setTimeout(() => {
        mobileAnimCtx = initMobileScrollAnimations();
      }, 200);
    }

    return () => {
      window.removeEventListener("resize", resizeHandler);
      mobileAnimCtx?.revert();
    };
  }, [isDesktopView, isMobile]);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && !isMobile && children}
      <div className="container-main">
        <Landing />
        <About />
        <WhatIDo />
        <Career />
        <Work />
        <TechStackNew />
        <Contact />
      </div>
    </div>
  );
};

export default MainContainer;
