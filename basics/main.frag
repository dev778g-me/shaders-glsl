// main.frag
#ifdef GL_ES
precision mediump float;
#endif

uniform float u_time;
uniform vec2 ;
varying vec2 v_texcoord;

void main() {
    
    vec2 uv = v_texcoord;

     

     float y = uv.x;    

     vec3 color = vec3(pow(uv.x,1.9));

    gl_FragColor = vec4(color,1.0);
}
