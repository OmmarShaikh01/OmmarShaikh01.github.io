#version 300 es
/* A figure stands in front of a tear of light. Both are data: rows of dashes that slip out of place.
   Lengths are in canvas pixels. The origin is at the top left. */
precision highp float;
precision highp int;

uniform sampler2D figure; /* distance to the outline: 0.5 on it, more inside, 0.5 for one height */
uniform vec2 size;
uniform vec4 box;     /* of the figure: x, y, width, height */
uniform vec2 rule;    /* the line in the tear: top, height */
uniform float base;   /* the text starts here: the light ends above it */
uniform float end;    /* the menu starts here: the light ends before it */
uniform vec3 aim;     /* menu item with the pointer: top, bottom, length of its tear */
uniform vec4 hand;    /* pointer on the picture: x, y, strength, number of the touch */
uniform float time;   /* s */
uniform float cut;    /* number of the current set of slices */
uniform float burst;  /* 1 while the slices are large */
out vec4 color;

const float LINE = 3.0; /* two pixels of light, one of dark */
const vec2 AWAY = vec2(0.86, -0.5); /* the squares fly to the top right */

uint scramble(uint n) {
  n ^= n >> 16u;
  n *= 0x7feb352du;
  n ^= n >> 15u;
  n *= 0x846ca68bu;
  return n ^ (n >> 16u);
}

/* The same number for the same input, from 0 to 1. */
float random(float a, float b, float c) {
  uvec3 n = uvec3(ivec3(floor(vec3(a, b, c))));
  return float(scramble(n.x + scramble(n.y + scramble(n.z + 77u)))) / 4294967295.0;
}

/* Distance to the outline in heights of the figure: positive inside. */
float depth(vec2 p) {
  vec2 uv = (p - box.xy) / box.zw;
  vec2 near = clamp(uv, 0.002, 0.998);
  uv.y = min(uv.y, near.y); /* the figure goes on below its picture */
  return (texture(figure, near).r - 0.5) * 0.5 - length((uv - near) * box.zw) / box.w;
}

void main() {
  vec2 p = floor(vec2(gl_FragCoord.x, size.y - gl_FragCoord.y));
  float tall = box.w;
  vec2 core = vec2(box.x + box.z * 0.5, rule.x + rule.y * 0.5);
  vec2 head = core - vec2(0.0, 0.055 * tall);
  float row = floor(p.y / LINE);
  float dots = mod(p.x, 3.0) < 2.0 ? 1.0 : 0.0;

  /* ---- Slices: bands of rows jump sideways ---- */
  float loose = mix(0.3, 1.0, smoothstep(-0.03, 0.13, (p.x - core.x) / tall));
  float jump = 0.0;
  for (int i = 0; i < 3; i++) {
    vec4 band = i == 0 ? vec4(19.0, 0.0, 0.80, 0.16)  /* rows, chance at rest, in a burst, reach */
              : i == 1 ? vec4(8.0, 0.20, 0.60, 0.14)
                       : vec4(2.0, 0.12, 0.35, 0.26);
    float n = floor(row / band.x + random(cut, float(i), 5.0));
    if (random(n, cut, float(i)) < mix(band.y, band.z, burst))
      jump += (random(n, cut, float(i) + 20.0) - 0.45) * band.w * tall * (i == 0 ? 1.0 : loose);
  }
  /* The pointer tears the rows that it touches. */
  float touch = hand.z * exp(-abs(p.y - hand.y) / (0.05 * tall)) * exp(-abs(p.x - hand.x) / (0.35 * tall));
  jump += touch * (random(floor(row / 3.0), hand.w, 13.0) - 0.5) * 0.6 * tall;
  vec2 s = vec2(p.x - floor(jump), p.y);

  /* ---- Tear: high behind the head, a line far away from it ---- */
  float grow = clamp(floor(time * 10.0) / 8.0, 0.0, 1.0);
  float beat = floor(time * 1.6 + random(row, 9.0, 9.0) * 8.0);
  float block = floor(row / 6.0);
  vec2 q = (s - core) / tall;
  float rough = 0.62 + 0.5 * random(row, beat, 4.0) + 0.4 * random(block, 5.0, 5.0)
              + 0.3 * random(floor(row / 17.0), 6.0, 6.0);
  float open = 0.36 * grow * exp(-q.x * (q.x > 0.0 ? 2.3 : -3.0)) + 0.004;
  float light = 1.0 - abs(q.y) * rough / open;
  /* The full outline of the head stands against light. */
  float halo = length((s - head) / tall / vec2(0.46, 0.38)) * (0.6 + 0.35 * rough);
  light = max(light, 1.2 - halo / (grow + 0.001));

  /* ---- The light is dashes that stream away from the figure ---- */
  float dash = mix(4.0, 120.0, pow(random(row, 6.0, 6.0), 3.0));
  float speed = (6.0 + dash * mix(0.3, 2.2, random(row, 7.0, 7.0))) * sign(q.x);
  float stream = s.x - floor(speed * time) + random(row, 8.0, 8.0) * 900.0;
  float cell = floor(stream / dash);
  float tile = random(floor(s.x / (24.0 + 110.0 * random(block, 8.0, 8.0))), block, floor(time * 1.2));
  float far = smoothstep(end - 0.42 * tall, end - 0.02 * tall, p.x);
  float dense = mix(light + (tile - 0.6) * 0.6, -0.4, far);
  float on = step(random(cell, row, 1.0), smoothstep(-0.2, 0.62, dense))
           * step(random(floor(p.x / 3.0), row, beat), 0.3 + 1.1 * dense);
  float glow = clamp(0.25 + light + 0.5 * (tile - 0.5) + 0.3 * (random(cell, row, 3.0) - 0.5), 0.25, 1.0);
  float v = on * glow * (light < 0.5 ? dots : 1.0);

  /* ---- The figure: whole at the left, squares of all sizes at the top right ---- */
  vec2 drift = floor(AWAY * 9.0 * time);
  float side = 32.0;
  for (int i = 0; i < 3; i++) {
    vec2 c = floor((s - drift) / side);
    if (random(c.x, c.y, side) < 0.42) break;
    side *= 0.5;
  }
  vec2 c = floor((s - drift) / side);
  vec2 middle = (c + 0.5) * side + drift;
  float apart = smoothstep(-0.05, 0.75, dot(normalize(middle - core + vec2(0.0, 0.1 * tall)), AWAY));
  float whole = smoothstep(-(0.12 + 1.6 / side) * apart, 0.08 * apart, depth(middle));
  float d = depth(s);
  bool solid = apart > 0.02 ? random(c.x, c.y, side + 1.0) < whole * sqrt(whole) : d > 0.0;

  /* ---- Single rows smear from the figure to the right ---- */
  float smear = max(0.0, random(row, beat, 2.0) - 0.8) * 5.0;
  float tail = 0.0;
  for (float k = 1.0; k < 6.0 && d < 0.0 && s.x > core.x; k++) {
    if (depth(s - vec2(smear * smear * 0.09 * k * tall, 0.0)) > 0.0) {
      tail = 1.0 - k / 6.0;
      break;
    }
  }

  /* ---- The light from behind catches the shoulders ---- */
  float rim = exp(-max(0.0, depth(s - vec2(0.0, 0.022 * tall))) * 55.0);
  float edge = step(random(floor(p.x / 3.0), row, 2.0), rim * 1.1 - 0.05) * dots * (0.4 + 0.6 * rim)
             * (1.0 - smoothstep(0.0, 0.35, light));
  float skin = step(random(floor(stream / (dash * 0.4 + 3.0)), row, 21.0), 0.1) * 0.26;

  if (solid) v = max(edge, skin) * grow;
  else if (tail > 0.0) v = light > 0.3 ? v * step(tail, random(cell, row, 31.0)) : max(v, tail * 0.9 * grow);

  float scan = mod(p.y, LINE) < 2.0 ? 1.0 : 0.0;
  v *= scan * (1.0 - far) * (1.0 - smoothstep(base - 0.16 * tall, base - 0.02 * tall, p.y));
  if (!solid && p.x < end && p.y >= rule.x && p.y < rule.x + rule.y) v = 1.0;

  /* ---- The menu item with the pointer is light too, and it tears to the left ---- */
  if (p.x < end && p.y >= aim.x && p.y < aim.y) {
    float reach = aim.z * (0.12 + 0.88 * pow(random(row, beat, 12.0), 2.0));
    float left = 1.0 - (end - p.x) / reach;
    v = max(v, step(random(cell, row, 11.0), left * 3.0) * clamp(left * 2.0, 0.35, 1.0) * scan);
  }
  color = vec4(vec3(v), 1.0);
}
