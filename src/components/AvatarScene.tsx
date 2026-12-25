import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

interface RetargetedTrack {
  name: string;
  times: number[];
  values: number[];
}

interface RetargetedClip {
  name: string;
  tracks: RetargetedTrack[];
}

interface AnimationData {
  clips: RetargetedClip[];
}

interface Props {
  active: boolean;
  onStatus: (status: "ready" | "error") => void;
}

const AvatarScene = ({ active, onStatus }: Props) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameRef = useRef<(() => void) | null>(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let avatar: THREE.Group | null = null;
    let mixer: THREE.AnimationMixer | null = null;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: window.devicePixelRatio < 2,
        powerPreference: "high-performance",
      });
    } catch (error) {
      console.error("WebGL is unavailable for the 3D portrait", error);
      onStatus("error");
      return;
    }

    rendererRef.current = renderer;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    scene.add(new THREE.HemisphereLight(0xece7ff, 0x393348, 2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(-3, 5, 6);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xb9a0ff, 1.1);
    fillLight.position.set(4, 2, -3);
    scene.add(fillLight);

    const pointer = { x: 0, y: 0 };
    const clock = new THREE.Clock();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      if (avatar) {
        const bounds = new THREE.Box3().setFromObject(avatar);
        const size = bounds.getSize(new THREE.Vector3());
        const verticalFit = size.y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
        const horizontalFov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
        const horizontalFit = size.x / (2 * Math.tan(horizontalFov / 2));
        camera.position.set(0, 0, Math.max(verticalFit, horizontalFit) * 1.12);
        camera.lookAt(0, 0, 0);
      }
    };

    const pointerMove = (event: PointerEvent) => {
      const bounds = mount.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
    };

    const loadAvatar = async () => {
      try {
        const loader = new GLTFLoader();
        const [gltf, animationResponse] = await Promise.all([
          loader.loadAsync("/models/model.glb"),
          fetch("/animations/avatar-actions.json"),
        ]);
        if (!animationResponse.ok) {
          throw new Error(`Animation data request failed: ${animationResponse.status}`);
        }
        const animationData = await animationResponse.json() as AnimationData;
        if (disposed) return;

        avatar = gltf.scene;
        avatar.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = false;
            object.receiveShadow = false;
          }
        });

        const initialBounds = new THREE.Box3().setFromObject(avatar);
        const initialSize = initialBounds.getSize(new THREE.Vector3());
        const center = initialBounds.getCenter(new THREE.Vector3());
        const scale = 2.8 / initialSize.y;
        avatar.scale.setScalar(scale);
        avatar.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
        scene.add(avatar);
        resize();

        mixer = new THREE.AnimationMixer(avatar);
        const clips = new Map(
          animationData.clips.map((clip) => {
            const tracks = clip.tracks.map((track) => {
              const boneName = track.name.split(".")[0];
              if (!avatar?.getObjectByName(boneName)) {
                throw new Error(`Retargeted animation bone is missing: ${boneName}`);
              }
              return new THREE.QuaternionKeyframeTrack(track.name, track.times, track.values);
            });
            return [clip.name, new THREE.AnimationClip(clip.name, -1, tracks)];
          })
        );
        const intro = clips.get("introAnimation");
        const typing = clips.get("typing");
        if (!intro || !typing) throw new Error("Required avatar animation clips are missing");

        if (!reducedMotion) {
          const introAction = mixer.clipAction(intro);
          const typingAction = mixer.clipAction(typing);
          introAction.setLoop(THREE.LoopOnce, 1);
          introAction.clampWhenFinished = true;
          typingAction.setLoop(THREE.LoopRepeat, Infinity);
          mixer.addEventListener("finished", (event) => {
            if (event.action === introAction) typingAction.reset().play();
          });
          introAction.play();
        }

        const head = avatar.getObjectByName("Head");
        frameRef.current = () => {
          const delta = Math.min(clock.getDelta(), 0.05);
          mixer?.update(delta);
          if (head && !reducedMotion) {
            head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, pointer.x * 0.24, 0.035);
            head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, -pointer.y * 0.12, 0.035);
          }
          if (avatar && !reducedMotion) {
            const scrollAmount = Math.min(window.scrollY / window.innerHeight, 1);
            avatar.rotation.y = THREE.MathUtils.lerp(
              avatar.rotation.y,
              pointer.x * 0.06 + scrollAmount * 0.18,
              0.025
            );
          }
          renderer.render(scene, camera);
        };
        resize();
        frameRef.current();
        if (activeRef.current && !reducedMotion) renderer.setAnimationLoop(frameRef.current);
        onStatus("ready");
      } catch (error) {
        if (disposed) return;
        console.error("Unable to load or animate the 3D portrait", error);
        onStatus("error");
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    mount.addEventListener("pointermove", pointerMove);
    void loadAvatar();

    return () => {
      disposed = true;
      resizeObserver.disconnect();
      mount.removeEventListener("pointermove", pointerMove);
      renderer.setAnimationLoop(null);
      if (avatar) {
        avatar.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.geometry.dispose();
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            materials.forEach((material) => {
              Object.values(material).forEach((value) => {
                if (value instanceof THREE.Texture) value.dispose();
              });
              material.dispose();
            });
          }
        });
      }
      renderer.dispose();
      renderer.domElement.remove();
      rendererRef.current = null;
      frameRef.current = null;
    };
  }, [onStatus]);

  useEffect(() => {
    const renderer = rendererRef.current;
    if (!renderer) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setAnimationLoop(active && !reducedMotion ? frameRef.current : null);
    if (active && reducedMotion) frameRef.current?.();
  }, [active]);

  return <div className="avatar-canvas" ref={mountRef} aria-hidden="true" />;
};

export default AvatarScene;
