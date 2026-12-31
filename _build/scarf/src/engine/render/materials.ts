import * as T from "three";

// Generate seamless thread and grain textures locally, including their relief.
export function textile(kind: "wool" | "linen" | "wood") {
  const size = 512,
    data = new Uint8Array(size * size * 4);
  let seed = 91;
  function rand() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const tau = Math.PI * 2;
  const fibres = Array.from({ length: size }, () => rand() - 0.5);
  for (let i = 0; i < size; i++)
    for (let j = 0; j < size; j++) {
      const u = (j / size) * tau,
        v = (i / size) * tau;
      const stitch = Math.sin(u * 24 + 1.7 * Math.cos(v * 28));
      const yarn =
        Math.sin(48 * u + 0.8 * Math.sin(v * 28)) * 0.5 +
        Math.cos(28 * v + Math.sin(u * 24) * 2) * 0.5;
      let value =
        kind === "wool"
          ? 205 + 34 * yarn + 20 * stitch + 14 * fibres[j] + (rand() - 0.5) * 60
          : 218 +
            9 * Math.sin(u * 96) * Math.sin(v * 96) +
            13 * fibres[i] +
            11 * fibres[j] +
            (rand() - 0.5) * 38;
      if (kind === "wood")
        value =
          195 +
          18 * Math.sin(14 * v + 2 * Math.sin(u * 3 + v) + 0.3 * Math.sin(u * 9)) +
          18 * fibres[i] +
          (rand() - 0.5) * 20;
      const k = (i * size + j) * 4;
      data[k] = data[k + 1] = data[k + 2] = Math.min(255, value);
      data[k + 3] = 255;
    }
  const tex = new T.DataTexture(data, size, size);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.anisotropy = 4;
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

// A thin rolled hem follows the two exposed edges of a diagonal fold.
export function silk(color: string, skinny = false) {
  const map = textile("linen");
  const mat = new T.MeshStandardMaterial({
    color,
    map,
    roughness: 0.56,
    vertexColors: true,
    side: T.DoubleSide,
  });
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      `
      float edge = ${skinny ? "min(vMapUv.x,1.0-vMapUv.x)" : "vMapUv.x"};
      ${
        skinny
          ? `
        // The lighter half and contrasting hems keep the two ends legible.
        float endDist = min(vMapUv.y,14.0-vMapUv.y);
        float light = 1.0 - smoothstep(6.9,7.1,vMapUv.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.97,.72,.54), .22*light);
        diffuseColor.rgb *= 1.1;
        float band = 1.0-smoothstep(.028,.04,abs(endDist-.12));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.83,.5),.76*band);
      `
          : ""
      }
      float aa = max(fwidth(edge), 0.001);
      float piping = 1.0 - smoothstep(0.015-aa, 0.015+aa, abs(edge - 0.085));
      float line = 1.0 - smoothstep(0.007-aa, 0.007+aa, abs(edge - 0.135));
      diffuseColor.rgb *= mix(0.46, 1.13, smoothstep(0.05, 0.065, edge));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0,0.92,0.76), 0.76 * max(piping, line));
      diffuseColor.rgb *= texture2D(map, vMapUv).rgb;
      `,
    );
  };
  return mat;
}

export function wool(color: string) {
  const map = textile("wool");
  const mat = new T.MeshStandardMaterial({
    color,
    map,
    bumpMap: map,
    bumpScale: 0.016,
    roughness: 0.93,
    vertexColors: true,
    side: T.DoubleSide,
  });
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      `
      float endDist = min(vMapUv.y, 14.0-vMapUv.y);
      float sideDist = min(vMapUv.x,1.0-vMapUv.x);
      float aa = max(fwidth(endDist)*0.6,0.002);
      float stripe = 1.0-smoothstep(0.026-aa,0.026+aa,abs(endDist-0.235));
      stripe += 1.0-smoothstep(0.008-aa,0.008+aa,abs(endDist-0.315));
      stripe += 1.0-smoothstep(0.008-aa,0.008+aa,abs(endDist-0.157));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.99,.83,.59),.87*clamp(stripe,0.,1.));
      diffuseColor.rgb*=.88+.12*smoothstep(.005,.028,sideDist);
      diffuseColor.rgb*=texture2D(map,vMapUv).rgb;
    `,
    );
  };
  return mat;
}
