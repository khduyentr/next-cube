import { PerspectiveCamera } from "three";

const CAMERA_CONFIG = {
  FOV: 35,
  ASPECT: 1, // dummy value
  NEAR: 0.1,
  FAR: 100,
};

function createCamera() {
  const camera = new PerspectiveCamera(
    CAMERA_CONFIG.FOV,
    CAMERA_CONFIG.ASPECT,
    CAMERA_CONFIG.NEAR,
    CAMERA_CONFIG.FAR
  );
  camera.position.set(0, 0, 10);

  return camera;
}

export { createCamera };
