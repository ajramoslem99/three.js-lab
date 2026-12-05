import {
  axesHelper,
  gridHelper,
  axisHelperName,
  gridHelperName,
} from "../helpers/heplers";

const propertiesObject = (scene) => {
  return {
    axesHelper: {
      toggle: () => {
        const currentHelper = scene.getObjectByName(axisHelperName);
        if (currentHelper) {
          scene.remove(currentHelper);
        } else {
          axesHelper(scene);
        }
      },
    },

    gridHelper: {
      toggle: () => removeOrAddToScene(gridHelperName, scene, gridHelper),
    },
  };
};

export const initHelpersControls = (scene, gui) => {
  const heplersFolder = gui.addFolder("helpers");
  const props = propertiesObject(scene);

  heplersFolder.add(props.axesHelper, "toggle").name("toggleAxeshelper");
  heplersFolder.add(props.gridHelper, "toggle").name("GridAxeshelper");
};

const removeOrAddToScene = (name, scene, addFn) => {
  const currentHelper = scene.getObjectByName(name);
  if (currentHelper) {
    scene.remove(currentHelper);
  } else {
    addFn(scene);
  }
};
