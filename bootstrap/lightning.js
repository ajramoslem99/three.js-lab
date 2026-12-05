import * as THREE from "three";

export const initLightning = (scene, { disableShadows }) => {
  scene.add(new THREE.AmbientLight(0x666666,1));

  const light = new THREE.DirectionalLight(0xaaaaaa);
  light.position.set(5, 12, 8);
  light.castShadow = !disableShadows;
  light.intensity = 1;
  light.shadow.camera.near = 0.1;
  light.shadow.camera.far = 200;
  light.shadow.camera.left = -10;
  light.shadow.camera.right = 10;
  light.shadow.camera.top = 10;
  light.shadow.camera.bottom = -10;
  light.shadow.mapSize.set(2048, 2048);
  light.shadow.radius = 4;
  light.shadow.bias = -0.00005;
  scene.add(light);
};
