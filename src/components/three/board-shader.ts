// Analytic reflections and cast shade avoid transmission and shadow-map passes.
// Colors are authored in display space, including the canvas artwork.
export const vertexShader = `
varying vec3 local;
varying vec3 viewNormal;
varying vec3 viewPosition;
void main(){
  local = position;
  viewNormal = normalize(normalMatrix * normal);
  vec4 p = modelViewMatrix * vec4(position, 1.);
  viewPosition = p.xyz;
  gl_Position = projectionMatrix * p;
}`;

export const fragmentShader = `
varying vec3 local;
varying vec3 viewNormal;
varying vec3 viewPosition;
uniform sampler2D artwork;
uniform float layer;

float stripe(float x, float w) {
  return exp(-abs(x)/w);
}
float square(vec2 p, float size, float radius) {
  vec2 q = abs(p) - size + radius;
  return max(q.x,q.y) < 0. ? max(q.x,q.y)-radius : length(max(q,0.))-radius;
}
void main(){
  vec2 p = local.xy / 1.72;
  float z = local.z / .101;
  float d = -square(p, 1., .125);
  vec3 n = normalize(viewNormal);
  vec3 r = reflect(vec3(0.,0.,-1.), n);
  float x = viewPosition.x * .429;
  float f = pow(1.-abs(n.z), 3.);
  float side = max(abs(p.x),abs(p.y)) == abs(p.x) ? p.y : p.x;
  float shift = x + r.x * .27;
  vec3 blue = vec3(.04,.34,1.);
  vec3 cyan = vec3(.14,.82,1.);
  vec3 ice = vec3(.7,.98,1.);
  float reflection = stripe(shift+.74,.145) + .64*stripe(shift-.72,.19);
  float streak = stripe(shift+.625,.023) + stripe(shift-.78,.055) + .3*stripe(shift-.88,.017);
  float glint = pow(max(0.,dot(r,normalize(vec3(.38,.8,.3)))),30.) +
                pow(max(0.,dot(r,normalize(vec3(-.7,.55,-.6)))),20.);
  vec3 color;
  if (z > .986) {
    vec4 print = texture2D(artwork, p*.5+.5);
    float distanceToChip = length(p);
    float grid = min(abs(fract(p.x*12.+.5)-.5),abs(fract(p.y*12.+.5)-.5));
    if (layer == 0.) {
      color = vec3(.035,.098,.207) + blue*(.22*reflection + .08*streak);
      color += vec3(.01,.13,.26) * smoothstep(-.2,.93,p.y-p.x*.2);
      color += blue * .32*stripe(d,.18) + cyan*.28*stripe(d,.038);
      color += vec3(.02,.15,.21) * stripe(grid,.012);
      color += cyan*.18*stripe(distanceToChip,.5);
      color += vec3(.06,.105,.15) * (1.-smoothstep(.0,.01,p.x+.44*p.y+.37));
    } else {
      color = vec3(.012,.04,.095) + blue*(.026 + .095*reflection);
      color += .17*cyan*stripe(d,.08);
      color += (layer == 1. ? cyan : blue)*.8*stripe(distanceToChip,.57);
      color += blue * .19*stripe(d-.22,.17);
    }
    color = mix(color, print.rgb, print.a*(layer == 0. ? 1. : .85));
    color += cyan*.42*stripe(d-.092,.003);
    color += ice*.76*stripe(d-.046,.004);
    color += cyan*.44*stripe(d-.026,.009);
  } else {
    float edge = stripe(abs(z)-.78,.10);
    float corner = smoothstep(.80,.99,abs(side));
    color = vec3(.023,.055,.12) + blue*(.085 + .27*reflection + .23*corner);
    color += cyan*(.05 + .23*streak + .15*stripe(z+.4,.4));
    color *= n.x < 0. ? 1. : .69;
    color += (.24*blue+.12*cyan)*stripe(z-.47,.07);
    color += cyan*edge*.86 + ice*stripe(abs(z)-.78,.044);
    color += blue*.55*stripe(z+.97,.14);
    color *= .67+reflection*.78+.3*corner+.48*streak;
    color += cyan*(.10+reflection)*stripe(z-.94,.18);
    color += ice*(.25*corner + .24*streak + .88*glint + f*.75);
    if (layer == 1.) {
      color *= vec3(.84,.84,.91);
      color += cyan*.58*stripe(z,.32) + ice*stripe(z,.08);
    }
    if(abs(z)<.28 && abs(side)<.37 && layer != 1.) {
      color *= .27;
      color += vec3(.21,.43,.71)*step(.6, fract(side*45.));
    }
    if(abs(z)<.23 && abs(side-.65)<.12) {
      color = mix(vec3(.02,.1,.18),ice,step(.47,fract(side*18.)));
    }
    if(abs(side+.66)<.12) color += ice*.95*stripe(z,.12);
  }
  gl_FragColor = vec4(color, 1.);
}`;
