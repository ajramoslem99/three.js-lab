import * as THREE from "three";

export const foreverPlane = (scene) => {
  const planeGeo = new THREE.PlaneGeometry(10000, 10000);
  const planeMat = new THREE.MeshLambertMaterial({
    color: 0xffffff,
  });

  const plane = new THREE.Mesh(planeGeo, planeMat);

  plane.position.set(0, -2, 0);
  plane.name = "forever-floor";
  plane.receiveShadow = true;
  plane.rotation.x = -Math.PI / 2;
  scene.add(plane);
  return plane;
};

export const floatingPlane = (scene, size) => {
  const width = size || 6;

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.25, width, 10, 10, 10),
    new THREE.MeshStandardMaterial({
      color: 0xdddddd,
    }),
  );
  floor.position.set(0, -2, 0);
  floor.name = "floating-floor";
  floor.receiveShadow = true;
  scene.add(floor);
  return floor;
};
