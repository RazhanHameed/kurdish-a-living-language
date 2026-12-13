import {
  AmbientLight, BufferGeometry, CatmullRomCurve3, ConeGeometry, DirectionalLight,
  ExtrudeGeometry, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, OrthographicCamera, Scene, Shape, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';

export type Sound = 'v' | 'w';
export type View = { turn: number; tilt: number; zoom: number };
export const homeView: Readonly<View> = { turn: -.33, tilt: .21, zoom: 1 };
export function limitView({ turn, tilt, zoom }: View): View {
  return {
    turn: Math.max(-1.04, Math.min(.60, turn)),
    tilt: Math.max(-.37, Math.min(.68, tilt)),
    zoom: Math.max(.85, Math.min(1.7, zoom)),
  };
}

// X runs from lips to throat, Y up. The cut is at Z=0; only the far half is modeled.
type Section = [x: number, top: number, base: number, depth: number];
type Point = [x: number, y: number, z: number];
const palette = {
  bone: 0xd9bf9f, hard: 0xe7cdac, soft: 0xcd8a67,
  lip: 0xa9453d, tongue: 0xb96351, tooth: 0xffefcc, air: 0x126e58,
};

function surface(vertices: number[], indices: number[]) {
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

// Dorsal and ventral curves define a succession of half-ellipses. A separate
// planar cap keeps the midsagittal face crisp instead of smoothing its normals.
function halfVolume(sections: Section[]) {
  const top = new CatmullRomCurve3(sections.map(([x, y, , z]) => new Vector3(x, y, z)));
  const base = new CatmullRomCurve3(sections.map(([x, , y]) => new Vector3(x, y, 0)));
  const rows = 36, sides = 16, stride = sides + 1;
  const skin: number[] = [], cut: number[] = [], indices: number[] = [], cutIndices: number[] = [];
  const a = new Vector3(), b = new Vector3();
  for (let i = 0; i <= rows; i++) {
    top.getPoint(i / rows, a);
    base.getPoint(i / rows, b);
    const cy = (a.y + b.y) / 2, ry = (a.y - b.y) / 2;
    cut.push(a.x, a.y, 0, a.x, b.y, 0);
    for (let j = 0; j <= sides; j++) {
      const angle = j / sides * Math.PI;
      skin.push(a.x, cy + ry * Math.cos(angle), -a.z * Math.sin(angle));
      if (i < rows && j < sides) {
        const k = i * stride + j;
        indices.push(k, k + stride, k + 1, k + 1, k + stride, k + stride + 1);
      }
    }
    if (i < rows) {
      const k = i * 2;
      cutIndices.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
    }
  }
  return [surface(skin, indices), surface(cut, cutIndices)] as const;
}

// Each lip follows half of the mouth opening, from cut plane to commissure.
// A tapered elliptical cross-section gives the rounded aperture real depth.
function lipVolume(sound: Sound, upper: boolean) {
  const rows = 24, sides = 16, stride = sides + 1;
  const vertices: number[] = [], indices: number[] = [], cap: number[] = [];
  const sign = upper ? 1 : -1;
  for (let i = 0; i <= rows; i++) {
    const t = i / rows, angle = t * Math.PI / 2;
    const w = sound === 'w';
    const x = w ? -2.74 + .30 * (1 - Math.cos(angle)) : (upper ? -2.37 : -2.26) + .42 * t * t;
    const y = w ? -.015 + sign * .37 * Math.cos(angle) : .035 + (upper ? .31 : -.23) * (1 - t * t);
    const z = w ? -.64 * Math.sin(angle) : -1.05 * t;
    const width = (w ? .29 : .20) * (1 - .58 * t ** 3);
    const height = (upper ? .15 : .155) * (1 - .58 * t ** 3);
    for (let j = 0; j <= sides; j++) {
      const ring = j / sides * Math.PI * 2;
      const point: Point = [x + width * Math.cos(ring), y + height * Math.sin(ring), z];
      vertices.push(...point);
      if (i === 0 && j < sides) cap.push(...point);
      if (i < rows && j < sides) {
        const k = i * stride + j;
        indices.push(k, k + stride, k + 1, k + 1, k + stride, k + stride + 1);
      }
    }
  }
  const capIndices: number[] = [];
  for (let j = 1; j < sides - 1; j++) capIndices.push(0, j, j + 1);
  return [surface(vertices, indices), surface(cap, capIndices)] as const;
}

function cheek(upper: boolean, depth: number) {
  const s = new Shape();
  if (upper) {
    s.moveTo(-2.41, .35);
    s.bezierCurveTo(-2.32, .62, -2.00, .65, -2.09, .90);
    s.bezierCurveTo(-2.32, 1.01, -2.53, 1.01, -2.39, 1.23);
    s.bezierCurveTo(-2.03, 1.84, -.32, 1.94, 1.42, 1.65);
    s.bezierCurveTo(2.40, 1.48, 2.82, 1.02, 2.78, .35);
    s.lineTo(2.73, -1.37);
    s.lineTo(2.40, -1.40);
    s.bezierCurveTo(2.40, -.65, 2.35, .50, 1.96, .88);
    s.bezierCurveTo(1.42, 1.25, .48, 1.25, -.59, 1.04);
    s.bezierCurveTo(-1.31, .95, -1.72, .68, -1.83, .39);
    s.closePath();
  } else {
    s.moveTo(-2.43, -.31);
    s.bezierCurveTo(-2.12, -.23, -1.94, -.45, -1.59, -.59);
    s.bezierCurveTo(-.71, -.85, .42, -.63, 1.23, -.76);
    s.bezierCurveTo(1.63, -.81, 1.91, -1.11, 2.17, -1.37);
    s.bezierCurveTo(1.22, -1.79, -.83, -1.65, -1.77, -1.30);
    s.bezierCurveTo(-2.27, -1.11, -2.22, -.71, -2.43, -.48);
    s.closePath();
  }
  const geometry = new ExtrudeGeometry(s, { depth, bevelSize: .065, bevelThickness: .065, bevelSegments: 3, steps: 1, curveSegments: 20 });
  geometry.translate(0, 0, -depth - .055);
  return geometry;
}

function crown(width: number, height: number, thickness: number) {
  const s = new Shape();
  s.moveTo(-thickness * .52, 0);
  s.quadraticCurveTo(-thickness * .58, -height * .55, -thickness * .49, -height);
  s.quadraticCurveTo(0, -height * 1.05, thickness * .34, -height * .94);
  s.quadraticCurveTo(thickness * .66, -height * .37, thickness * .44, 0);
  s.closePath();
  const geometry = new ExtrudeGeometry(s, { depth: width, bevelSize: .028, bevelThickness: .032, bevelSegments: 3, steps: 1, curveSegments: 6 });
  geometry.translate(0, 0, -width / 2);
  return geometry;
}

export function createTract(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 30);
  const key = new DirectionalLight(0xffeed9, 2.05);
  key.position.set(-4, 6, 5);
  const fill = new DirectionalLight(0xebf7ee, 1.15);
  fill.position.set(1, 2, -4);
  scene.add(key, fill, new AmbientLight(0xffffff, 1.15));

  const bone = new MeshStandardMaterial({ color: palette.bone, roughness: .88 });
  const hard = new MeshStandardMaterial({ color: palette.hard, roughness: .83 });
  const soft = new MeshStandardMaterial({ color: palette.soft, roughness: .83 });
  const tongue = new MeshStandardMaterial({ color: palette.tongue, roughness: .76 });
  const lip = new MeshStandardMaterial({ color: palette.lip, roughness: .78 });
  const enamel = new MeshStandardMaterial({ color: palette.tooth, roughness: .53 });
  const tissueCut = new MeshStandardMaterial({ color: 0xe19b7d, roughness: .93 });
  const lipCut = new MeshStandardMaterial({ color: 0xc9745c, roughness: .92 });
  const air = new MeshBasicMaterial({ color: palette.air });
  const geometries = new Set<BufferGeometry>();
  const up = new Vector3(0, 1, 0);

  function add(parent: Group | Scene, geometry: BufferGeometry, material: MeshStandardMaterial | MeshBasicMaterial) {
    geometries.add(geometry);
    const mesh = new Mesh(geometry, material);
    parent.add(mesh);
    return mesh;
  }

  function volume(parent: Group | Scene, pair: readonly [BufferGeometry, BufferGeometry], outer: MeshStandardMaterial, cut: MeshStandardMaterial) {
    add(parent, pair[0], outer);
    add(parent, pair[1], cut);
  }

  add(scene, cheek(true, 1.18), bone);
  volume(scene, halfVolume([
    [-2.16, .43, .43, 0], [-1.95, .75, .40, .80], [-1.52, .97, .68, 1.03],
    [-.78, 1.11, .83, 1.18], [.18, 1.19, .93, 1.23], [.94, 1.16, .90, 1.17], [1.12, 1.03, 1.03, 0],
  ]), hard, hard);
  volume(scene, halfVolume([
    [.62, 1.06, 1.06, 0], [.98, 1.16, .86, 1.16], [1.31, 1.10, .77, 1.07],
    [1.62, .99, .66, .90], [1.88, .81, .53, .59], [2.11, .68, .47, .24], [2.21, .53, .53, 0],
  ]), soft, soft);

  const incisor = crown(.242, .43, .218), canine = crown(.242, .37, .246), molar = crown(.285, .23, .36);
  const arcade = [
    [-2.17, -.157, 0, incisor], [-2.12, -.457, -.23, incisor], [-1.98, -.73, -.53, canine],
    [-1.74, -.92, -.85, molar], [-1.41, -1.058, -1.20, molar], [-1.05, -1.105, -1.44, molar],
    [-.68, -1.124, -1.56, molar],
  ] as const;
  for (const [x, z, angle, geometry] of arcade) {
    const tooth = add(scene, geometry, enamel);
    tooth.position.set(x, .405 + Math.max(0, x + 1.9) * .17, z);
    tooth.rotation.y = angle;
  }

  const jawGeometry = cheek(false, 1.14);
  const arrow = new ConeGeometry(.080, .23, 16);
  function stream(parent: Group, points: Point[], dashes: number, head: boolean) {
    const curve = new CatmullRomCurve3(points.map(([x, y, z]) => new Vector3(x, y, z)));
    for (let i = 0; i < dashes; i++) {
      const path = new CatmullRomCurve3([0, .34, .68].map(t => curve.getPointAt((i + t) / dashes)));
      add(parent, new TubeGeometry(path, 6, .026, 8, false), air);
    }
    if (head) {
      const tip = add(parent, arrow, air);
      tip.position.copy(curve.getPointAt(1));
      tip.quaternion.setFromUnitVectors(up, curve.getTangentAt(1));
    }
  }

  const poses = { v: new Group(), w: new Group() };
  for (const sound of ['v', 'w'] as const) {
    const pose = poses[sound], rounded = sound === 'w';
    scene.add(pose);
    const jaw = add(pose, jawGeometry, bone);
    jaw.position.y = rounded ? -.13 : 0;
    for (const [x, z, angle, geometry] of arcade) {
      const tooth = add(pose, geometry, enamel);
      tooth.position.set(x + .065, -.69 + jaw.position.y + Math.max(0, x + 1.9) * .10, z * .91);
      tooth.rotation.set(Math.PI, -angle, 0);
      tooth.scale.set(.87, .70, .83);
    }
    volume(pose, lipVolume(sound, true), lip, lipCut);
    volume(pose, lipVolume(sound, false), lip, lipCut);
    volume(pose, halfVolume([
      [-1.83, -.57, -.57, 0], [-1.66, -.43, -.69, .60], [-1.22, rounded ? -.38 : -.32, -.81, .88],
      [-.67, rounded ? -.23 : -.36, -.91, 1.01], [.04, rounded ? .17 : -.28, -.98, 1.07],
      [.74, rounded ? .47 : -.25, -1.04, 1.05], [1.20, rounded ? .52 : -.33, -1.12, .98],
      [1.64, rounded ? .31 : -.46, -1.25, .82], [2.01, -.34, -1.41, .59], [2.24, -1.39, -1.39, 0],
    ]), tongue, tissueCut);
    if (rounded) {
      stream(pose, [[2.28, -1.18, -.12], [2.22, -.45, -.12], [1.92, .32, -.13], [1.25, .65, -.19],
        [.43, .58, -.20], [-.46, .22, -.19], [-1.37, -.16, -.18], [-2.16, -.19, -.18],
        [-2.66, -.025, -.17], [-3.48, -.015, -.17]], 19, true);
    } else {
      // Leave the contact unpainted; exterior traces indicate escape, not a CFD result.
      stream(pose, [[2.28, -1.18, -.12], [2.22, -.45, -.12], [1.92, .30, -.15], [1.21, .45, -.19],
        [.33, .36, -.22], [-.57, .25, -.22], [-1.42, .16, -.20], [-1.96, .025, -.20]], 14, false);
      stream(pose, [[-2.46, -.027, -.16], [-2.91, -.055, -.16], [-3.50, -.005, -.16]], 5, true);
      stream(pose, [[-2.53, -.018, -.38], [-2.94, .08, -.49], [-3.22, .095, -.47]], 3, false);
      stream(pose, [[-2.46, -.085, -.30], [-2.81, -.19, -.32], [-3.13, -.245, -.25]], 3, false);
    }
  }
  poses.w.visible = false;

  const target = new Vector3(-.32, .12, -.46);
  let view: View = homeView, frame = 0, lastWidth = 0, lastHeight = 0;
  function draw() {
    frame = 0;
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return;
    const aspect = width / height;
    const halfHeight = Math.max(2.18, 3.48 / aspect) / view.zoom;
    camera.left = -halfHeight * aspect;
    camera.right = -camera.left;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    camera.position.set(
      target.x + 10 * Math.sin(view.turn) * Math.cos(view.tilt),
      target.y + 10 * Math.sin(view.tilt),
      target.z + 10 * Math.cos(view.turn) * Math.cos(view.tilt),
    );
    camera.lookAt(target);
    if (width !== lastWidth || height !== lastHeight) {
      renderer.setSize(width, height, false);
      lastWidth = width;
      lastHeight = height;
    }
    renderer.render(scene, camera);
  }
  function invalidate() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  const observer = new ResizeObserver(invalidate);
  observer.observe(canvas);
  invalidate();

  return {
    setSound(sound: Sound) {
      poses.v.visible = sound === 'v';
      poses.w.visible = sound === 'w';
      invalidate();
    },
    setView(next: View) {
      view = next;
      invalidate();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      for (const geometry of geometries) geometry.dispose();
      for (const material of [bone, hard, soft, tongue, lip, enamel, tissueCut, lipCut, air]) material.dispose();
      renderer.dispose();
    },
  };
}
