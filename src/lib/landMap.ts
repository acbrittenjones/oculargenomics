// Country outlines for the maps on the site (NetworkMap, RegistryMap), decoded
// at build time from src/data/map/land-110m.json (Natural Earth, public domain).
import topo from "../data/map/land-110m.json";

/** Latitude to map height: 10 units per degree of longitude (Miller projection). */
export const miller = (lat: number) => ((10 * 180) / Math.PI) * 1.25 * Math.log(Math.tan(Math.PI / 4 + (0.4 * lat * Math.PI) / 180));

// Decode the TopoJSON outlines into one SVG path.
const [sx, sy] = topo.transform.scale;
const [tx, ty] = topo.transform.translate;
const arcs = (topo.arcs as number[][][]).map((arc) => {
  let px = 0;
  let py = 0;
  return arc.map(([dx, dy]) => {
    px += dx;
    py += dy;
    return [px * sx + tx, py * sy + ty];
  });
});
// One closed outline. Longitudes run on past 180° where a country crosses the
// date line, instead of jumping back across the whole map.
const ring = (ids: number[]) => {
  const points = ids.flatMap((i) => (i >= 0 ? arcs[i] : [...arcs[~i]].reverse()));
  let shift = 0;
  const joined = points.map(([lon, lat], i) => {
    const step = i > 0 ? lon - points[i - 1][0] : 0;
    if (step > 180) shift -= 360;
    if (step < -180) shift += 360;
    return [lon + shift, lat];
  });
  // Keep every outline on the same copy of the map, so lakes line up with land.
  const middle = joined.reduce((sum, [lon]) => sum + lon, 0) / joined.length;
  const turn = Math.round(middle / 360) * 360;
  return joined.map(([lon, lat]) => [lon - turn, lat]);
};

/** Every land outline, as a list of [longitude, latitude] points. */
export const landRings = (topo.objects.land.geometries.flatMap((g) => g.arcs as number[][][])).flatMap((p) => p.map(ring));
