import * as THREE from "three";

export const axisHelperName = "AxesHelper";
export const gridHelperName = "GridHelper";
export const polarGridHelperName = "PolarGridHelper";

export const axesHelper = (scene) => {
  const helper = new THREE.AxesHelper(5);
  helper.name = axisHelperName;
  scene.add(helper);
};

export const gridHelper = (scene) => {
  const size = 10;
  const divisions = 10;
  const gridHelper = new THREE.GridHelper(size, divisions);
  gridHelper.name = gridHelperName;
  scene.add(gridHelper);
};

export const gridPolarHelper = (scene) => {};
