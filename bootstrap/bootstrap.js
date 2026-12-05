import * as THREE from "three";
import { initControls } from "../controller/oribit-controller";
import { onResize } from "../utils/update-on-resize";
import { initLightning } from "./lightning";

export const initScene = ({
  backgroundColor,
  fogColor,
  disableShadows,
  disableLights,
  disableDefaultControls,
}) => {
  return (runLesson) => {
    const scene = new THREE.Scene();
    if (fogColor) {
      scene.fog = new THREE.Fog(fogColor, 1, 20);
    }

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,

      0.1,
      1000,
    );

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.VSMShadowMap;
    renderer.setClearColor(backgroundColor);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    document.body.append(renderer.domElement);
    onResize(camera, renderer);

    const oribitControls = disableDefaultControls
      ? undefined
      : initControls(camera, renderer);

    if (!disableShadows) {
      initLightning(scene, { disableShadows });
    }

    runLesson({
      scene,
      camera,
      renderer,
      oribitControls,
    });
  };
};
