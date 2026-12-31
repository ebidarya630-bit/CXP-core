import test from "node:test";
import assert from "node:assert/strict";
import { compileXOXE, parseXOXE3D, createXOXE3D, XOXE3DMaterialPresets } from "../src/index.js";

const source = (mesh, section = "cxp") => "<xoxe>\n  section = " + section + "\n  " + mesh + "\n</xoxe>";

test("XOXE compilation exposes validated 3D mesh descriptors", () => {
  const compiled = compileXOXE(source('<mesh id="hero" text="AXT" font="axt-display" size="1.4" depth="0.3" material="metal" color="#08FFC8" />'));
  assert.equal(compiled.meshes.length, 1);
  assert.equal(compiled.meshes[0].id, "hero");
  assert.equal(compiled.meshes[0].text, "AXT");
  assert.equal(compiled.meshes[0].material, "metal");
  assert.equal(compiled.meshes[0].depth, 0.3);
});

test("3D declarations are section-owned and ignore other XOXE sections", () => {
  const all = source('<mesh text="CXP" font="axt" />') + source('<mesh text="STUDIO" font="axt" />', "studio");
  assert.equal(parseXOXE3D(all).length, 1);
  assert.equal(parseXOXE3D(all, { section: "studio" })[0].text, "STUDIO");
});

test("3D mesh validation rejects missing fonts, unsafe colors and unsupported materials", () => {
  assert.throws(() => parseXOXE3D(source('<mesh text="AXT" />')), { code: "XOXE_3D_MISSING_FONT_OR_TEXT" });
  assert.throws(() => parseXOXE3D(source('<mesh text="AXT" font="axt" material="hologram" />')), { code: "XOXE_3D_UNSUPPORTED_MATERIAL" });
  assert.throws(() => parseXOXE3D(source('<mesh text="AXT" font="axt" color="red;position:fixed" />')), { code: "XOXE_3D_INVALID_COLOR" });
  assert.throws(() => parseXOXE3D(source('<mesh text="AXT" font="axt" depth="0" />')), { code: "XOXE_3D_INVALID_CONFIG" });
  assert.throws(() => parseXOXE3D(source('<mesh id="same" text="A" font="a" /><mesh id="same" text="B" font="a" />')), { code: "XOXE_3D_DUPLICATE_ID" });
});

test("PBR presets provide physically based settings for every supported material", () => {
  for (const name of ["standard", "metal", "glass", "stone", "wood", "ceramic", "fabric", "liquid"]) {
    assert.ok(Number.isFinite(XOXE3DMaterialPresets[name].roughness), name);
    assert.ok(Number.isFinite(XOXE3DMaterialPresets[name].metalness), name);
  }
  assert.ok(XOXE3DMaterialPresets.glass.transmission > 0.9);
  assert.ok(XOXE3DMaterialPresets.metal.metalness > 0.8);
});

test("createXOXE3D builds centered extruded geometry and MeshPhysicalMaterial", () => {
  class Group {
    constructor() {
      this.children = [];
      this.position = { set: (...v) => { this.position.values = v; } };
      this.rotation = { set: (...v) => { this.rotation.values = v; } };
      this.scale = { set: (...v) => { this.scale.values = v; } };
      this.userData = {};
    }
    add(child) { this.children.push(child); }
  }
  class Geometry {
    constructor(shapes, options) {
      this.shapes = shapes;
      this.options = options;
      this.boundingBox = { min: { x: 0, y: 0, z: 0 }, max: { x: 4, y: 2, z: 1 } };
    }
    computeVertexNormals() { this.normalsComputed = true; }
    computeBoundingBox() { this.boundsComputed = true; }
    translate(...values) { this.translation = values; }
  }
  class Material { constructor(options) { this.options = options; } }
  class Mesh {
    constructor(geometry, material) { this.geometry = geometry; this.material = material; }
  }
  const THREE = { Group, ExtrudeGeometry: Geometry, MeshPhysicalMaterial: Material, Mesh, DoubleSide: 2 };
  const font = { generateShapes: (text, size) => [{ text, size }] };
  const descriptor = parseXOXE3D(source('<mesh id="logo" text="AXT" font="axt" material="metal" rotation="0,15,0" />'))[0];
  const group = createXOXE3D(THREE, font, descriptor);
  const mesh = group.children[0];
  assert.equal(mesh.geometry.options.depth, descriptor.depth);
  assert.equal(mesh.geometry.options.bevelEnabled, true);
  assert.deepEqual(mesh.geometry.translation, [-2, -1, -0.5]);
  assert.equal(mesh.material.options.metalness, descriptor.metalness);
  assert.equal(mesh.material.options.roughness, descriptor.roughness);
  assert.equal(group.rotation.values[1], Math.PI / 12);
  assert.equal(group.userData.materialModel, "physically-based-rendering");
});

test("createXOXE3D rejects missing Three.js or font runtime", () => {
  const descriptor = parseXOXE3D(source('<mesh text="AXT" font="axt" />'))[0];
  assert.throws(() => createXOXE3D({}, {}, descriptor), { code: "XOXE_3D_THREE_REQUIRED" });
  assert.throws(() => createXOXE3D({ Group() {} }, {}, descriptor), { code: "XOXE_3D_THREE_REQUIRED" });
});
