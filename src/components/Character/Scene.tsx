import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../utils/loadingProgress";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(new THREE.Scene());
  const { setLoading } = useLoading();
  const [modelError, setModelError] = useState(false);

  useEffect(() => {
    if (canvasDiv.current) {
      const canvasElement = canvasDiv.current;
      const rect = canvasElement.getBoundingClientRect();
      const container = { width: rect.width, height: rect.height };
      const aspect = container.width / container.height;
      const scene = sceneRef.current;
      let disposed = false;

      // Progress and its failsafe start before anything that can throw:
      // if WebGL context creation fails (old GPU, blocked webview), the
      // loading screen must still complete instead of sitting at 0%.
      const progress = setProgress((value) => setLoading(value));
      const loadingTimeout = window.setTimeout(() => progress.clear(), 12000);

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
        });
      } catch (error) {
        console.error(
          "WebGL is unavailable; showing the page without the 3D character.",
          error,
        );
        window.clearTimeout(loadingTimeout);
        progress.clear();
        setModelError(true);
        return () => progress.stop();
      }
      renderer.setSize(container.width, container.height);
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, window.innerWidth <= 1024 ? 1.5 : 2),
      );
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1;
      canvasElement.appendChild(renderer.domElement);

      const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
      camera.position.z = 10;
      camera.position.set(0, 13.1, 24.7);
      camera.zoom = 1.1;
      camera.updateProjectionMatrix();

      let headBone: THREE.Object3D | null = null;
      let screenLight: THREE.Object3D | null = null;
      let mixer: THREE.AnimationMixer;
      let animationFrame = 0;
      let characterObject: THREE.Object3D | null = null;
      let resizeHandler: (() => void) | undefined;
      let touchMoveHandler: ((event: TouchEvent) => void) | undefined;

      const clock = new THREE.Clock();

      const light = setLighting(scene);
      const characterLoader = setCharacter(renderer, scene, camera);
      const { loadCharacter } = characterLoader;
      // Never trap the visitor on the loading screen: if the model is slow
      // or fails, the failsafe above reveals the page (the model still
      // appears when it arrives).

      loadCharacter()
        .then((gltf) => {
          if (gltf && !disposed) {
            const animations = setAnimations(gltf);
            if (hoverDivRef.current)
              animations.hover(gltf, hoverDivRef.current);
            mixer = animations.mixer;
            const character = gltf.scene;
            characterObject = character;
            scene.add(character);
            headBone = character.getObjectByName("spine006") || null;
            screenLight = character.getObjectByName("screenlight") || null;
            window.clearTimeout(loadingTimeout);
            progress.loaded().then(() => {
              setTimeout(() => {
                light.turnOnLights();
                animations.startIntro();
              }, 2500);
            });
            resizeHandler = () =>
              handleResize(renderer, camera, canvasDiv, character);
            window.addEventListener("resize", resizeHandler);
          }
        })
        .catch((error: unknown) => {
          console.error("Unable to load the 3D character.", error);
          window.clearTimeout(loadingTimeout);
          // progress.clear() also stops the fake-progress interval, which
          // otherwise keeps overwriting 100 and the loader never completes.
          if (!disposed) {
            setModelError(true);
            progress.clear();
          }
        });

      let mouse = { x: 0, y: 0 },
        interpolation = { x: 0.1, y: 0.2 };

      const onMouseMove = (event: MouseEvent) => {
        handleMouseMove(event, (x, y) => (mouse = { x, y }));
      };
      let debounce: number | undefined;
      const onTouchStart = () => {
        debounce = window.setTimeout(() => {
          touchMoveHandler = (event: TouchEvent) =>
            handleTouchMove(event, (x, y) => (mouse = { x, y }));
          landingDiv?.addEventListener("touchmove", touchMoveHandler, {
            passive: true,
          });
        }, 200);
      };

      const onTouchEnd = () => {
        handleTouchEnd((x, y, interpolationX, interpolationY) => {
          mouse = { x, y };
          interpolation = { x: interpolationX, y: interpolationY };
        });
      };

      document.addEventListener("mousemove", onMouseMove);
      const landingDiv = document.getElementById("landingDiv");
      if (landingDiv) {
        landingDiv.addEventListener("touchstart", onTouchStart);
        landingDiv.addEventListener("touchend", onTouchEnd);
      }
      let isVisible = true;
      const visibilityObserver = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
        },
        { threshold: 0 },
      );
      visibilityObserver.observe(canvasElement);
      const animate = () => {
        animationFrame = requestAnimationFrame(animate);
        if (!isVisible || document.hidden) return;
        if (headBone) {
          handleHeadRotation(
            headBone,
            mouse.x,
            mouse.y,
            interpolation.x,
            interpolation.y,
            THREE.MathUtils.lerp,
          );
          light.setPointLight(screenLight);
        }
        const delta = clock.getDelta();
        if (mixer) {
          mixer.update(delta);
        }
        renderer.render(scene, camera);
      };
      animate();
      return () => {
        disposed = true;
        window.clearTimeout(loadingTimeout);
        visibilityObserver.disconnect();
        cancelAnimationFrame(animationFrame);
        clearTimeout(debounce);
        progress.stop();
        characterLoader.dispose();
        scene.clear();
        if (characterObject) {
          characterObject.traverse((object) => {
            if (object instanceof THREE.Mesh) {
              object.geometry.dispose();
              const materials = Array.isArray(object.material)
                ? object.material
                : [object.material];
              materials.forEach((material) => material.dispose());
            }
          });
        }
        renderer.dispose();
        if (resizeHandler) window.removeEventListener("resize", resizeHandler);
        if (canvasElement.contains(renderer.domElement))
          canvasElement.removeChild(renderer.domElement);
        if (landingDiv) {
          document.removeEventListener("mousemove", onMouseMove);
          landingDiv.removeEventListener("touchstart", onTouchStart);
          landingDiv.removeEventListener("touchend", onTouchEnd);
          if (touchMoveHandler)
            landingDiv.removeEventListener("touchmove", touchMoveHandler);
        }
      };
    }
  }, [setLoading]);

  return (
    <>
      <div className="character-container">
        <div
          className="character-model h-[80vh] absolute max-w-[1920px] max-h-270 transform-[translateX(-50%)] w-full left-[50%] z-0 bottom-12.5 [pointer-events:inherit] min-[1025px]:h-screen min-[1025px]:bottom-0 min-[1025px]:z-11 min-[1025px]:fixed before:content-[''] before:w-screen before:h-175 before:bg-(--backgroundColor) before:top-full before:left-[50%] before:transform-[translateX(-50%)] before:z-9 before:absolute min-[1025px]:before:hidden after:content-[''] after:w-screen after:h-62.5 after:bg-[linear-gradient(to_bottom,transparent,var(--backgroundColor)_70%)] after:-bottom-12.5 after:left-[50%] after:transform-[translateX(-50%)] after:z-9 after:absolute min-[1025px]:after:hidden [&_canvas]:relative [&_canvas]:pointer-events-none [&_canvas]:z-2"
          ref={canvasDiv}
        >
          <div className="character-rim absolute w-100 h-100 z-1 bg-[#f59bf8] [box-shadow:inset_66px_35px_85px_0px_rgba(85,0,255,0.65)] filter-[blur(50px)] rounded-[50%] top-[50%] left-[50%] transform-[translate(-50%,100%)_scale(1.4)] opacity-0"></div>
          <div
            className="character-hover absolute w-70 h-70 top-[50%] left-[50%] z-3 transform-[translate(-50%,-50%)] rounded-[50%]"
            ref={hoverDivRef}
          ></div>
          {modelError && (
            <p
              role="status"
              className="absolute left-[50%] bottom-[12%] transform-[translateX(-50%)] w-max max-w-[calc(100vw-40px)] text-center text-[#adacac] z-4"
            >
              3D character preview is temporarily unavailable.
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default Scene;
