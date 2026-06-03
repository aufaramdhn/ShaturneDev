type Rgb = readonly [number, number, number];

const shadow: Rgb = [20, 27, 48];
const midtone: Rgb = [92, 94, 111];
const warmBand: Rgb = [166, 136, 106];
const iceBand: Rgb = [116, 157, 174];

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

function mix(from: Rgb, to: Rgb, amount: number): Rgb {
  return [
    Math.round(from[0] + (to[0] - from[0]) * amount),
    Math.round(from[1] + (to[1] - from[1]) * amount),
    Math.round(from[2] + (to[2] - from[2]) * amount),
  ];
}

function hash(x: number, y: number) {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;

  return value - Math.floor(value);
}

export function createSaturnSurfaceData(width: number, height: number) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1) {
    throw new RangeError("Texture dimensions must be positive integers.");
  }

  const data = new Uint8Array(width * height * 4);

  for (let y = 0; y < height; y += 1) {
    const latitude = height === 1 ? 0.5 : y / (height - 1);
    const latitudeShade = 1 - Math.abs(latitude - 0.5) * 0.9;

    for (let x = 0; x < width; x += 1) {
      const longitude = width === 1 ? 0.5 : x / (width - 1);
      const grain = hash(x, y);
      const flow =
        Math.sin(latitude * Math.PI * 44 + Math.sin(longitude * Math.PI * 8) * 0.7) *
        0.5 +
        0.5;
      const broadBand =
        Math.sin(latitude * Math.PI * 13 + Math.sin(longitude * Math.PI * 2) * 0.32) *
          0.5 +
        0.5;
      const warmMix = clamp(flow * 0.62 + broadBand * 0.34 + (grain - 0.5) * 0.12);
      const litBase = mix(shadow, midtone, latitudeShade);
      const bandColor = mix(litBase, warmBand, warmMix);
      const coolHighlight = clamp((1 - flow) * broadBand * 0.42);
      const finalColor = mix(bandColor, iceBand, coolHighlight);
      const offset = (y * width + x) * 4;

      data[offset] = finalColor[0];
      data[offset + 1] = finalColor[1];
      data[offset + 2] = finalColor[2];
      data[offset + 3] = 255;
    }
  }

  return data;
}
