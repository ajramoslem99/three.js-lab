import * as THREE from "three";
import { initScene } from "../../bootstrap/bootstrap";
import { floatingPlane, foreverPlane } from "../../bootstrap/floor";
import { axesHelper } from "../../helpers/heplers";
import { initHelpersControls } from "../../controls/helpersControls";
import GUI from "lil-gui";

const gui = new GUI();

const props = {
  backgroundColor: 0xffffff,
  fogColor: 0xffffff,
};

function meshProps(mesh) {
  return {
    translateX: 0,
    translateY: 0,
    translateZ: 0,

    visible: true,
    castShadow: true,
    castShadow: true,

    translate() {
      mesh.translateX(this.translateX);
      mesh.translateY(this.translateY);
      mesh.translateZ(this.translateZ);
    },

    resetPosition() {
      mesh.translateX(-this.translateX);
      mesh.translateY(-this.translateY);
      mesh.translateZ(-this.translateZ);
    },
  };
}
const addMeshProperties = (mesh) => {
  const meshFolder = gui.addFolder("Mesh Properties");

  meshFolder.add(mesh.scale, "x").min(0).max(1).name("ScaleX").step(0.01);
  meshFolder.add(mesh.scale, "y").min(0).max(1).name("ScaleY").step(0.01);
  meshFolder.add(mesh.scale, "z").min(0).max(1).name("ScaleZ").step(0.01);

  meshFolder
    .add(mesh.rotation, "x")
    .min(-Math.PI)
    .max(Math.PI)
    .name("ratationX")
    .step(0.1);
  meshFolder
    .add(mesh.rotation, "y")
    .min(-Math.PI)
    .max(Math.PI)
    .name("rotationY")
    .step(0.1);
  meshFolder
    .add(mesh.rotation, "z")
    .min(-Math.PI)
    .max(Math.PI)
    .name("rotationZ")
    .step(0.1);

  meshFolder.add(mesh.position, "x").min(-3).max(3).name("positionX").step(0.1);
  meshFolder.add(mesh.position, "y").min(-3).max(3).name("positionY").step(0.1);
  meshFolder.add(mesh.position, "z").min(-3).max(3).name("positionZ").step(0.1);

  const props = meshProps(mesh);

  meshFolder
    .add(props, "translateX")
    .name("translateX")
    .min(-3)
    .max(3)
    .step(0.1);
  meshFolder
    .add(props, "translateY")
    .name("translateY")
    .min(-3)
    .max(3)
    .step(0.1);
  meshFolder
    .add(props, "translateZ")
    .name("translateZ")
    .min(-3)
    .max(3)
    .step(0.1);
  meshFolder.add(props, "translate").name("translate");
  meshFolder.add(props, "resetPosition").name("resetPosition");

  meshFolder
    .add(props, "visible")
    .name("visible")
    .onChange((v) => {
      mesh.visible = v;
    });
  meshFolder
    .add(props, "castShadow")
    .name("shadow")
    .onChange((v) => {
      mesh.castShadow = v;
    });
};

initScene(props)(({ scene, camera, renderer, oribitControls }) => {
  camera.position.set(-7, 2, 5);
  const floor = floatingPlane(scene);

  const cubeGeo = new THREE.BoxGeometry(1, 2, 3);
  const cubeMat = new THREE.MeshStandardMaterial({
    color: 0xff0000,
    roughness: 0.1,
  });

  const cube = new THREE.Mesh(cubeGeo, cubeMat);
  cube.castShadow = true;

  scene.add(cube);

  function animate(temp) {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
    oribitControls.update();
  }

  animate();
  addMeshProperties(cube);
  initHelpersControls(scene, gui);
});
