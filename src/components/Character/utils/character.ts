import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera) => {
  let disposeAnimations = () => {};
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async (): Promise<GLTF | null> => {
    let blobUrl: string | undefined;
    try {
      const encryptedBlob = await decryptFile("/models/character.enc", "Character3D#@");
      blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));
      return await new Promise<GLTF>((resolve, reject) => {
        loader.load(blobUrl!, async (gltf) => {
          try {
            const character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child) => {
              if (child instanceof THREE.Mesh) {
                child.castShadow = true;
                child.receiveShadow = true;
                child.frustumCulled = true;
              }
            });
            // Requested personalization, applied at runtime so the original
            // model/rig/animation files stay untouched: dark navy T-shirt
            // and charcoal pants. (A runtime moustache was tried and removed
            // at Mohammad's request on 2026-12-25 — face stays original.)
            const recolor = (match: string, color: string) => {
              character.traverse((child) => {
                if (!(child instanceof THREE.Mesh)) return;
                const normalized = child.name.toLowerCase().replace(/[^a-z]/g, "");
                if (!normalized.includes(match)) return;
                const wasArray = Array.isArray(child.material);
                const materials = wasArray ? child.material : [child.material];
                const recolored = materials.map((material: THREE.Material) => {
                  const cloned = material.clone();
                  if (cloned instanceof THREE.MeshStandardMaterial) {
                    cloned.map = null;
                    cloned.color.set(color);
                    cloned.needsUpdate = true;
                  }
                  return cloned;
                });
                child.material = wasArray ? recolored : recolored[0];
              });
            };
            recolor("shirt", "#16294d");
            recolor("pant", "#262b33");
            const rightFoot = character.getObjectByName("footR");
            const leftFoot = character.getObjectByName("footL");
            if (rightFoot) rightFoot.position.y = 3.36;
            if (leftFoot) leftFoot.position.y = 3.36;
            const disposeCharacterTimeline = setCharTimeline(character, camera);
            const careerTimeline = setAllTimeline();
            disposeAnimations = () => { disposeCharacterTimeline(); careerTimeline.kill(); };
            resolve(gltf);
          } catch (error) { reject(error); }
        }, undefined, reject);
      });
    } finally {
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      dracoLoader.dispose();
    }
  };
  return { loadCharacter, dispose: () => disposeAnimations() };
};
export default setCharacter;
