import { useEffect, useState } from "react";
import { useLoading } from "../context/LoadingProvider";

import Marquee from "react-fast-marquee";
import Logo from "./Logo";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    if (percent < 100) return;
    const loadedTimer = window.setTimeout(() => setLoaded(true), 250);
    const completeTimer = window.setTimeout(() => setIsLoaded(true), 850);
    return () => {
      window.clearTimeout(loadedTimer);
      window.clearTimeout(completeTimer);
    };
  }, [percent]);

  useEffect(() => {
    if (!isLoaded) return;
    let active = true;
    setClicked(true);
    let timer = 0;
    import("./utils/initialFX").then((module) => {
      if (!active) return;
      timer = window.setTimeout(() => {
        module.initialFX?.();
        setIsLoading(false);
      }, 400);
    });
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header w-(--cWidth) max-w-(--cMaxWidth) fixed z-9999999999 flex justify-between box-border py-5 px-0 left-[50%] transform-[translateX(-50%)] top-0 text-(--backgroundColor) min-[500px]:py-5 min-[1200px]:py-8.75">
        <a
          href="/#"
          className="loader-title font-bold text-[14px] tracking-[0.2px] inline-flex items-center gap-2.5 whitespace-nowrap min-[500px]:text-[16px] min-[1200px]:text-[18px] [@media(max-width:640px)]:text-[12.5px] [@media(max-width:640px)]:gap-1.75 [@media(max-width:640px)]:[&>svg]:w-6.5 [@media(max-width:640px)]:[&>svg]:h-6.5"
          data-cursor="disable"
          aria-label="Mohammad Ammar — home"
        >
          <Logo size={42} />
          <span>Mohammad Ammar</span>
        </a>
        <div className={`loaderGame ${clicked && "loader-out"}`}>
          <div
            className={`loaderGame-container w-50 [transition:0.3s] h-25 overflow-hidden relative transform-[scale(0.4)] origin-[top_right] ${clicked ? "opacity-0" : ""}`}
          >
            <div className="loaderGame-in w-300 absolute overflow-hidden left-0 animate-[loaderGame_7s_linear_infinite]">
              {[...Array(27)].map((_, index) => (
                <div
                  className="loaderGame-line float-left mx-5 mt-0 mb-10 relative w-2.5 h-15 bg-black block even:mt-10 even:mb-0"
                  key={index}
                ></div>
              ))}
            </div>
            <div className="loaderGame-ball absolute left-[20%] top-0 w-3.75 h-3.75 rounded-[50%] bg-[#a87cff] animate-[ball25_7s_cubic-bezier(0.3,1.18,0.63,1.28)_infinite] transform-[translateY(10px)]"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen fixed w-screen h-(--vh) bg-[#eae5ec] z-999999999 flex place-items-center justify-center">
        <div className="loading-marquee absolute top-[50%] left-0 w-full transform-[translateY(-50%)] text-(--backgroundColor) text-[60px] font-semibold uppercase min-[1400px]:text-[100px]">
          <Marquee>
            <span className="px-12.5 py-0 relative before:content-[''] before:w-5 before:h-5 before:bg-(--backgroundColor) before:absolute before:top-[50%] before:rounded-[50px] before:left-0 before:transform-[translate(-50%,-50%)]">
              {" "}
              A Creative Developer
            </span>{" "}
            <span className="px-12.5 py-0 relative before:content-[''] before:w-5 before:h-5 before:bg-(--backgroundColor) before:absolute before:top-[50%] before:rounded-[50px] before:left-0 before:transform-[translate(-50%,-50%)]">
              AI Powerd Full Stack Developer
            </span>
            <span className="px-12.5 py-0 relative before:content-[''] before:w-5 before:h-5 before:bg-(--backgroundColor) before:absolute before:top-[50%] before:rounded-[50px] before:left-0 before:transform-[translate(-50%,-50%)]">
              {" "}
              A Creative Developer
            </span>{" "}
            <span className="px-12.5 py-0 relative before:content-[''] before:w-5 before:h-5 before:bg-(--backgroundColor) before:absolute before:top-[50%] before:rounded-[50px] before:left-0 before:transform-[translate(-50%,-50%)]">
              AI Powerd Full Stack Developer
            </span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap [--Lsize:145px] p-1.5 relative bg-black overflow-hidden flex justify-center items-center min-[1400px]:[--Lsize:210px] ${clicked ? "loading-clicked [transition:0.8s_cubic-bezier(0.33,0.11,1,0.72)_0ms] transform-[scale(1)] min-w-[calc(100vw+5000px)] rounded-[5000px] min-h-[calc(100vh+500px)] [box-shadow:none]" : "rounded-[100px] [transition:0.8s_ease-in-out_0.2s] min-w-0 min-h-0 [box-shadow:0px_15px_15px_0px_rgba(0,0,0,0.2)]"}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div
            className={`loading-hover bg-[#a87cff] w-62.5 h-30 absolute top-(--mouse-y) left-(--mouse-x) rounded-[50%] transform-[translate(-50%,-50%)] blur-[30px] [transition:opacity_500ms] ${clicked ? "opacity-0" : "opacity-100"}`}
          ></div>
          <div
            className={`loading-button py-5 px-12.5 rounded-[100px] bg-black text-[18px] font-medium relative z-9 before:content-[''] before:bg-white before:top-(--mouse-y) before:left-(--mouse-x) before:rounded-[50%] before:w-15 before:h-15 before:absolute before:z-99 before:blur-[60px] before:opacity-0 before:transform-[translate(-50%,-50%)] [&:hover]:before:opacity-100 min-[1400px]:py-7.5 min-[1400px]:px-17.5 min-[1400px]:text-[25px] ${loaded ? "loading-complete" : ""} ${clicked ? "overflow-visible before:opacity-0!" : "overflow-hidden"}`}
          >
            <div
              className={`loading-container absolute w-full top-[50%] [transition:1s] left-12.5 z-9 transform-[translateY(-50%)] min-[1400px]:left-17.5 ${loaded ? "max-w-0" : "max-w-(--Lsize)"}`}
            >
              <div className="loading-content relative bg-black w-full overflow-hidden [transition:0.6s] uppercase">
                <div className="loading-content-in relative w-(--Lsize) overflow-hidden">
                  Loading{" "}
                  <span className="font-light absolute top-[50%] right-0 transform-[translateY(-50%)] opacity-[0.7]">
                    {percent}%
                  </span>
                </div>
              </div>
              <div
                className={`loading-box absolute right-0 top-[50%] transform-[translate(100%,-50%)] w-3.75 h-6.25 bg-white ${loaded ? "animate-[blinkDone_0.3s_1s_forwards] opacity-100" : "animate-[blink_1s_linear_infinite]"}`}
              ></div>
            </div>
            <div
              className={`loading-content2 relative tracking-[2px] uppercase w-(--Lsize) flex justify-center items-center gap-x-2.5 text-center max-w-(--Lsize) ${clicked ? "opacity-0 [transition:0.5s] overflow-visible" : "[transition:1s] overflow-hidden"}`}
            >
              <span
                className={
                  clicked
                    ? "[transition:1s] transform-[translateY(100px)] opacity-0"
                    : undefined
                }
              >
                Welcome
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;
