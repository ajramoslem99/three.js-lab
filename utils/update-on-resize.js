export const onResize = (camera, renderer) => {
  window.addEventListener("resize", () => {
    const { innerWidth: width, innerHeight: height } = window;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
};
