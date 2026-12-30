/*! After the Third Tunnel (c) 2026 Slazyverse. All rights reserved. Copying, re-hosting or selling this game is not allowed. The real game: https://slazyverse.github.io/after-the-third-tunnel/ Free libraries inside keep their own licences, see licences.txt. */
import{$ as oe,A as hn,At as iu,B,C as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,G as d,H as f,I as p,J as m,K as h,L as g,M as _,Mt as v,N as ee,Nt as y,O as te,Ot as ne,P,Pt as x,Q as S,R as re,S as C,St as ie,T as ae,Tt as e,U as se,V as ce,W as le,X as ue,Y as de,Z as fe,_ as pe,_t as me,a as he,at as ge,b as _e,bt as w,c as et,ct as tt,d as nt,dt as rt,et as it,f as at,ft as ot,g as fn,gt,h as _t,ht,i as dt,it as ft,j as sn,jt as T,k as tn,kt as t,l as ct,lt,m as en,mt,n as nn,nt as E,o as rn,ot as an,p as on,pt,q as cn,r as ln,rt as un,s as dn,st,t as pn,tt as D,u as mn,ut,v as O,vt as gn,w as k,wt as _n,x as er,xt as tr,y as nr,yt as rr,z as ir}from"./play-CcJ0HLfi.js";import{o as A,s as ar}from"./access-B8D-P6Rq.js";import{t as or}from"./voice-id-rTS4wZDW.js";var sr=class{static concentric(e,t){let n=[];n.push(0,0);let r=2*Math.PI/e/t;for(let t=1;t<=e;t++){let i=t/e,a=2*Math.PI*i,o=Math.max(1,Math.floor(a/r)),s=2*Math.PI/o;for(let e=0;e<o;e++){let t=e*s,r=i*Math.cos(t),a=i*Math.sin(t);n.push(r,a)}}return n}},cr=`none`,lr=`lighting`,ur=`scene`,dr=[ur,`hdr`,`ldr`,`output`],fr=`depth`,pr=`sceneColorHalf`,mr=`sceneTarget`,hr=`
	uniform sampler2D bloomTexture;
	uniform float bloomIntensity;
	vec3 dBloom;
	vec3 applyBloom(vec3 color, vec2 uv) {
		dBloom = texture2DLod(bloomTexture, uv, 0.0).rgb;
		return color + dBloom * bloomIntensity;
	}
	vec3 debugBloom() {
		return dBloom * bloomIntensity;
	}
`,gr=`
	var bloomTexture: texture_2d<f32>;
	var bloomTextureSampler: sampler;
	uniform bloomIntensity: f32;
	var<private> dBloom: vec3f;
	fn applyBloom(color: vec3f, uv: vec2f) -> vec3f {
		dBloom = textureSampleLevel(bloomTexture, bloomTextureSampler, uv, 0.0).rgb;
		return color + dBloom * uniform.bloomIntensity;
	}
	fn debugBloom() -> vec3f {
		return dBloom * uniform.bloomIntensity;
	}
`,_r=e=>e.charAt(0).toUpperCase()+e.slice(1),ei=0,ti=class e{device;enabled=!0;cameraFrame=null;_uid=ei++;_id;_slot;_glsl;_wgsl;_debugViews;_chunkName;_entryPoint;_requires;_defines=new Map;_definesVersion=0;_uniforms=new Map;constructor(e,t,n={}){this.device=e,this._id=t,this._slot=n.slot??null,this._glsl=n.glsl??null,this._wgsl=n.wgsl??null,this._debugViews=n.debugViews??[],this._chunkName=n.chunkName??null,this._entryPoint=n.entryPoint??null,this._requires=n.requires??[]}get id(){return this._id}get slot(){return this._slot}get glsl(){return this._glsl}get wgsl(){return this._wgsl}get debugViews(){return this._debugViews}get chunkName(){return this._chunkName??`compose${_r(this.id)}PS`}get entryPoint(){return this._entryPoint??`apply${_r(this.id)}`}get defineName(){return this.id.replace(/([a-z0-9])([A-Z])/g,`$1_$2`).toUpperCase()}get requires(){return this._requires}get _ownsPasses(){return this.createPasses!==e.prototype.createPasses}get active(){return this.enabled}getChunk(e){return e===`wgsl`?this._wgsl:this._glsl}setDefine(e,t){let n=this._defines;t===!1||t==null?n.delete(e)&&this._definesVersion++:n.get(e)!==t&&(n.set(e,t),this._definesVersion++)}createPasses(e,t){}destroyPasses(){}buildKey(){return``}resolveScene(e){}get cameraJitter(){return 0}get rendersSky(){return!1}get cameraExposureScale(){return 1}setUniform(e,t){let n=this._uniforms.get(e);n||(n={scopeId:this.device.scope.resolve(e),value:null},this._uniforms.set(e,n)),n.value=t}_bindUniforms(){for(let e of this._uniforms.values())e.scopeId.setValue(e.value)}update(){}frameUpdate(e){}destroy(){this.cameraFrame?.removeEffect(this),this.destroyPasses(),this.device=null}_attach(e){this.cameraFrame=e}_detach(){this.cameraFrame=null}},ni=`
uniform sampler2D sourceTexture;
uniform vec2 sourceInvResolution;
varying vec2 uv0;
#ifdef PREMULTIPLY
	uniform sampler2D premultiplyTexture;
#endif
#ifdef PREFILTER
	uniform vec2 prefilterThresholdKnee;
#endif
void main()
{
	vec3 e = texture2D (sourceTexture, uv0).rgb;
	#ifdef BOXFILTER
		vec3 value = e;
		#ifdef PREMULTIPLY
			float premultiply = texture2D(premultiplyTexture, uv0).{PREMULTIPLY_SRC_CHANNEL};
			value *= vec3(premultiply);
		#endif
	#else
		float x = sourceInvResolution.x;
		float y = sourceInvResolution.y;
		vec3 a = texture2D(sourceTexture, vec2 (uv0.x - 2.0 * x, uv0.y + 2.0 * y)).rgb;
		vec3 b = texture2D(sourceTexture, vec2 (uv0.x,		   uv0.y + 2.0 * y)).rgb;
		vec3 c = texture2D(sourceTexture, vec2 (uv0.x + 2.0 * x, uv0.y + 2.0 * y)).rgb;
		vec3 d = texture2D(sourceTexture, vec2 (uv0.x - 2.0 * x, uv0.y)).rgb;
		vec3 f = texture2D(sourceTexture, vec2 (uv0.x + 2.0 * x, uv0.y)).rgb;
		vec3 g = texture2D(sourceTexture, vec2 (uv0.x - 2.0 * x, uv0.y - 2.0 * y)).rgb;
		vec3 h = texture2D(sourceTexture, vec2 (uv0.x,		   uv0.y - 2.0 * y)).rgb;
		vec3 i = texture2D(sourceTexture, vec2 (uv0.x + 2.0 * x, uv0.y - 2.0 * y)).rgb;
		vec3 j = texture2D(sourceTexture, vec2 (uv0.x - x, uv0.y + y)).rgb;
		vec3 k = texture2D(sourceTexture, vec2 (uv0.x + x, uv0.y + y)).rgb;
		vec3 l = texture2D(sourceTexture, vec2 (uv0.x - x, uv0.y - y)).rgb;
		vec3 m = texture2D(sourceTexture, vec2 (uv0.x + x, uv0.y - y)).rgb;
		vec3 value = e * 0.125;
		value += (a + c + g + i) * 0.03125;
		value += (b + d + f + h) * 0.0625;
		value += (j + k + l + m) * 0.125;
	#endif
	#ifdef REMOVE_INVALID
		value = max(value, vec3(0.0));
	#endif
	#ifdef PREFILTER
		float luminance = max(value.r, max(value.g, value.b));
		float threshold = prefilterThresholdKnee.x;
		float knee = prefilterThresholdKnee.y;
		float soft = clamp(luminance - threshold + knee, 0.0, 2.0 * knee);
		soft = soft * soft / (4.0 * knee + 1e-4);
		value *= clamp(max(soft, luminance - threshold) / max(luminance, 1e-4), 0.0, 1.0);
	#endif
	gl_FragColor = vec4(value, 1.0);
}
`,ri=`
var sourceTexture: texture_2d<f32>;
var sourceTextureSampler: sampler;
uniform sourceInvResolution: vec2f;
varying uv0: vec2f;
#ifdef PREMULTIPLY
	var premultiplyTexture: texture_2d<f32>;
	var premultiplyTextureSampler: sampler;
#endif
#ifdef PREFILTER
	uniform prefilterThresholdKnee: vec2f;
#endif
@fragment
fn fragmentMain(input: FragmentInput) -> FragmentOutput {
	var output: FragmentOutput;
	let e: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, input.uv0).rgb);
	#ifdef BOXFILTER
		var value: half3 = e;
		#ifdef PREMULTIPLY
			let premultiply: half = half(textureSample(premultiplyTexture, premultiplyTextureSampler, input.uv0).{PREMULTIPLY_SRC_CHANNEL});
			value *= premultiply;
		#endif
	#else
		let x: f32 = uniform.sourceInvResolution.x;
		let y: f32 = uniform.sourceInvResolution.y;
		let a: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - 2.0 * x, input.uv0.y + 2.0 * y)).rgb);
		let b: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,		   input.uv0.y + 2.0 * y)).rgb);
		let c: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + 2.0 * x, input.uv0.y + 2.0 * y)).rgb);
		let d: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - 2.0 * x, input.uv0.y)).rgb);
		let f: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + 2.0 * x, input.uv0.y)).rgb);
		let g: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - 2.0 * x, input.uv0.y - 2.0 * y)).rgb);
		let h: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,		   input.uv0.y - 2.0 * y)).rgb);
		let i: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + 2.0 * x, input.uv0.y - 2.0 * y)).rgb);
		let j: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y + y)).rgb);
		let k: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y + y)).rgb);
		let l: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y - y)).rgb);
		let m: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y - y)).rgb);
		var value: half3 = e * half(0.125);
		value += (a + c + g + i) * half(0.03125);
		value += (b + d + f + h) * half(0.0625);
		value += (j + k + l + m) * half(0.125);
	#endif
	#ifdef REMOVE_INVALID
		value = max(value, half3(0.0));
	#endif
	#ifdef PREFILTER
		let luminance: half = max(value.r, max(value.g, value.b));
		let threshold: half = half(uniform.prefilterThresholdKnee.x);
		let knee: half = half(uniform.prefilterThresholdKnee.y);
		var soft: half = clamp(luminance - threshold + knee, half(0.0), half(2.0) * knee);
		soft = soft * soft / (half(4.0) * knee + half(1e-4));
		value *= clamp(max(soft, luminance - threshold) / max(luminance, half(1e-4)), half(0.0), half(1.0));
	#endif
	output.color = vec4f(vec3f(value), 1.0);
	return output;
}
`,ii=class extends it{constructor(e,t,n={}){super(e),this.sourceTexture=t,this.premultiplyTexture=n.premultiplyTexture,this.prefilter=n.prefilter??!1,this.prefilterThreshold=0,this.prefilterKnee=0,E.get(e,ie).set(`downsamplePS`,ni),E.get(e,a).set(`downsamplePS`,ri);let r=n.boxFilter??!1,i=`${r?`Box`:``}-${n.premultiplyTexture?`Premultiply`:``}-${n.premultiplySrcChannel??``}-${n.removeInvalid?`RemoveInvalid`:``}-${this.prefilter?`Prefilter`:``}`,o=new Map;r&&o.set(`BOXFILTER`,``),n.premultiplyTexture&&o.set(`PREMULTIPLY`,``),n.removeInvalid&&o.set(`REMOVE_INVALID`,``),this.prefilter&&o.set(`PREFILTER`,``),o.set(`{PREMULTIPLY_SRC_CHANNEL}`,n.premultiplySrcChannel??`x`),this.shader=D.createShader(e,{uniqueName:`DownSampleShader:${i}`,attributes:{aPosition:w},vertexChunk:`quadVS`,fragmentChunk:`downsamplePS`,fragmentDefines:o}),this.sourceTextureId=e.scope.resolve(`sourceTexture`),this.premultiplyTextureId=e.scope.resolve(`premultiplyTexture`),this.sourceInvResolutionId=e.scope.resolve(`sourceInvResolution`),this.sourceInvResolutionValue=new Float32Array(2),this.prefilterThresholdKneeId=e.scope.resolve(`prefilterThresholdKnee`),this.prefilterThresholdKneeValue=new Float32Array(2)}setSourceTexture(e){this.sourceTexture=e,this.resizeSource=e}execute(){this.sourceTextureId.setValue(this.sourceTexture),this.premultiplyTexture&&this.premultiplyTextureId.setValue(this.premultiplyTexture),this.sourceInvResolutionValue[0]=1/this.sourceTexture.width,this.sourceInvResolutionValue[1]=1/this.sourceTexture.height,this.sourceInvResolutionId.setValue(this.sourceInvResolutionValue),this.prefilter&&(this.prefilterThresholdKneeValue[0]=this.prefilterThreshold,this.prefilterThresholdKneeValue[1]=this.prefilterKnee,this.prefilterThresholdKneeId.setValue(this.prefilterThresholdKneeValue)),super.execute()}},ai=`
	uniform sampler2D sourceTexture;
	uniform vec2 sourceInvResolution;
	varying vec2 uv0;
	void main()
	{
		float x = sourceInvResolution.x;
		float y = sourceInvResolution.y;
		vec3 a = texture2D (sourceTexture, vec2 (uv0.x - x, uv0.y + y)).rgb;
		vec3 b = texture2D (sourceTexture, vec2 (uv0.x,	 uv0.y + y)).rgb;
		vec3 c = texture2D (sourceTexture, vec2 (uv0.x + x, uv0.y + y)).rgb;
		vec3 d = texture2D (sourceTexture, vec2 (uv0.x - x, uv0.y)).rgb;
		vec3 e = texture2D (sourceTexture, vec2 (uv0.x,	 uv0.y)).rgb;
		vec3 f = texture2D (sourceTexture, vec2 (uv0.x + x, uv0.y)).rgb;
		vec3 g = texture2D (sourceTexture, vec2 (uv0.x - x, uv0.y - y)).rgb;
		vec3 h = texture2D (sourceTexture, vec2 (uv0.x,	 uv0.y - y)).rgb;
		vec3 i = texture2D (sourceTexture, vec2 (uv0.x + x, uv0.y - y)).rgb;
		vec3 value = e * 0.25;
		value += (b + d + f + h) * 0.125;
		value += (a + c + g + i) * 0.0625;
		gl_FragColor = vec4(value, 1.0);
	}
`,oi=`
	var sourceTexture: texture_2d<f32>;
	var sourceTextureSampler: sampler;
	uniform sourceInvResolution: vec2f;
	varying uv0: vec2f;
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		let x: f32 = uniform.sourceInvResolution.x;
		let y: f32 = uniform.sourceInvResolution.y;
		let a: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y + y)).rgb);
		let b: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,	 input.uv0.y + y)).rgb);
		let c: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y + y)).rgb);
		let d: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y)).rgb);
		let e: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,	 input.uv0.y)).rgb);
		let f: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y)).rgb);
		let g: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y - y)).rgb);
		let h: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,	 input.uv0.y - y)).rgb);
		let i: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y - y)).rgb);
		var value: half3 = e * half(0.25);
		value += (b + d + f + h) * half(0.125);
		value += (a + c + g + i) * half(0.0625);
		output.color = vec4f(vec3f(value), 1.0);
		return output;
	}
`,si=class extends it{constructor(e,t){super(e),this.sourceTexture=t,E.get(e,ie).set(`upsamplePS`,ai),E.get(e,a).set(`upsamplePS`,oi),this.shader=D.createShader(e,{uniqueName:`UpSampleShader`,attributes:{aPosition:w},vertexChunk:`quadVS`,fragmentChunk:`upsamplePS`}),this.sourceTextureId=e.scope.resolve(`sourceTexture`),this.sourceInvResolutionId=e.scope.resolve(`sourceInvResolution`),this.sourceInvResolutionValue=new Float32Array(2)}execute(){this.sourceTextureId.setValue(this.sourceTexture),this.sourceInvResolutionValue[0]=1/this.sourceTexture.width,this.sourceInvResolutionValue[1]=1/this.sourceTexture.height,this.sourceInvResolutionId.setValue(this.sourceInvResolutionValue),super.execute()}},ci=class extends lt{bloomTexture;blurLevel=16;threshold=0;bloomRenderTarget;textureFormat;renderTargets=[];prefilterPass=null;_firstPass=null;_removeInvalid;_prefilterEnabled=!1;constructor(e,t,n,r={}){super(e),this._sourceTexture=t,this.textureFormat=n,this._removeInvalid=r.removeInvalid??!1,this.bloomRenderTarget=this.createRenderTarget(0),this.bloomTexture=this.bloomRenderTarget.colorBuffer}destroy(){this.destroyRenderPasses(),this.destroyRenderTargets(1),this.bloomRenderTarget?.destroyTextureBuffers(),this.bloomRenderTarget?.destroy(),this.bloomRenderTarget=null,this.bloomTexture=null,super.destroy()}destroyRenderTargets(e=0){for(let t=e;t<this.renderTargets.length;t++){let e=this.renderTargets[t];e.destroyTextureBuffers(),e.destroy()}this.renderTargets.length=0}destroyRenderPasses(){for(let e=0;e<this.beforePasses.length;e++)this.beforePasses[e].destroy();this.beforePasses.length=0,this.prefilterPass=null,this._firstPass=null}setSourceTexture(e){this._sourceTexture=e,this._firstPass?.setSourceTexture(e)}createRenderTarget(e){return new ut({depth:!1,colorBuffer:new mt(this.device,{name:`BloomTexture${e}`,width:1,height:1,format:this.textureFormat,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1})})}createRenderTargets(e){for(let t=0;t<e;t++){let e=t===0?this.bloomRenderTarget:this.createRenderTarget(t);this.renderTargets.push(e)}}calcMipLevels(e,t,n){return Math.floor(Math.log2(Math.min(e,t))-Math.log2(n))}createRenderPasses(e){let t=this.device,n=this.threshold>0;this._prefilterEnabled=n;let r=this._sourceTexture;for(let i=0;i<e;i++){let e=new ii(t,r,{prefilter:n&&i===0,removeInvalid:this._removeInvalid&&i===0});i===0&&(this._firstPass=e),e.prefilter&&(this.prefilterPass=e);let a=this.renderTargets[i];e.init(a,{resizeSource:r,scaleX:.5,scaleY:.5}),e.setClearColor(y.BLACK),this.beforePasses.push(e),r=a.colorBuffer}r=this.renderTargets[e-1].colorBuffer;for(let n=e-2;n>=0;n--){let e=new si(t,r),i=this.renderTargets[n];e.init(i),e.blendState=ht.ADDBLEND,this.beforePasses.push(e),r=i.colorBuffer}}onDisable(){this.renderTargets[0]?.resize(1,1),this.destroyRenderPasses(),this.destroyRenderTargets(1)}frameUpdate(){super.frameUpdate();let e=this.calcMipLevels(this._sourceTexture.width,this._sourceTexture.height,1),t=x.clamp(e,1,this.blurLevel);(this.renderTargets.length!==t||this._prefilterEnabled!==this.threshold>0)&&(this.destroyRenderPasses(),this.destroyRenderTargets(1),this.createRenderTargets(t),this.createRenderPasses(t)),this.prefilterPass&&(this.prefilterPass.prefilterThreshold=this.threshold,this.prefilterPass.prefilterKnee=this.threshold*.5)}},li=[pr],ui=[],di=class extends ti{intensity=0;blurLevel=16;threshold=0;highQuality=!1;_pass=null;_fullResolution=!1;constructor(e){super(e,`bloom`,{slot:`hdr`,glsl:hr,wgsl:gr,debugViews:[`bloom`]})}get active(){return this.enabled&&this.intensity>0&&this.cameraFrame?.hdrFormat!==7}get requires(){return this.highQuality?ui:li}createPasses(e,t){this._fullResolution=this.highQuality,this._pass=new ci(this.device,e.sceneColorHalf??null,this.cameraFrame.hdrFormat,{removeInvalid:this._fullResolution}),t.postResolve.push(this._pass)}destroyPasses(){this._pass?.destroy(),this._pass=null,this._fullResolution=!1}update(){let e=this._pass;e.blurLevel=this._fullResolution?this.blurLevel+1:this.blurLevel,e.threshold=this.threshold,this.setUniform(`bloomTexture`,e.bloomTexture),this.setUniform(`bloomIntensity`,this.intensity)}frameUpdate(e){this._fullResolution&&this._pass.setSourceTexture(e.sceneTexture)}},fi=`
	uniform float sharpness;
	#ifdef CAS_HDR
		#include "reversibleTonemapPS"
		vec3 toSDR(vec3 c) { return reversibleTonemap(c); }
		vec3 toHDR(vec3 c) { return reversibleTonemapInverse(c); }
	#else
		vec3 toSDR(vec3 c) { return c; }
		vec3 toHDR(vec3 c) { return c; }
	#endif
	vec4 applyCas(vec4 scene, vec2 uv) {
		float x = sceneTextureSize.z;
		float y = sceneTextureSize.w;
		vec3 a = toSDR(texture2DLod(sceneTexture, uv + vec2(0.0, -y), 0.0).rgb);
		vec3 b = toSDR(texture2DLod(sceneTexture, uv + vec2(-x, 0.0), 0.0).rgb);
		vec3 c = toSDR(scene.rgb);
		vec3 d = toSDR(texture2DLod(sceneTexture, uv + vec2(x, 0.0), 0.0).rgb);
		vec3 e = toSDR(texture2DLod(sceneTexture, uv + vec2(0.0, y), 0.0).rgb);
		float min_g = min(a.g, min(b.g, min(c.g, min(d.g, e.g))));
		float max_g = max(a.g, max(b.g, max(c.g, max(d.g, e.g))));
		float sharpening_amount = sqrt(min(1.0 - max_g, min_g) / max(max_g, 1e-4));
		float w = sharpening_amount * sharpness;
		vec3 res = (w * (a + b + d + e) + c) / (4.0 * w + 1.0);
		res = max(res, 0.0);
		return vec4(toHDR(res), scene.a);
	}
`,pi=`
	uniform sharpness: f32;
	#ifdef CAS_HDR
		#include "reversibleTonemapPS"
		fn toSDR(c: vec3f) -> vec3f { return reversibleTonemap(c); }
		fn toHDR(c: vec3f) -> vec3f { return reversibleTonemapInverse(c); }
	#else
		fn toSDR(c: vec3f) -> vec3f { return c; }
		fn toHDR(c: vec3f) -> vec3f { return c; }
	#endif
	fn applyCas(scene: vec4f, uv: vec2f) -> vec4f {
		let x = uniform.sceneTextureSize.z;
		let y = uniform.sceneTextureSize.w;
		let a: half3 = half3(toSDR(textureSampleLevel(sceneTexture, sceneTextureSampler, uv + vec2f(0.0, -y), 0.0).rgb));
		let b: half3 = half3(toSDR(textureSampleLevel(sceneTexture, sceneTextureSampler, uv + vec2f(-x, 0.0), 0.0).rgb));
		let c: half3 = half3(toSDR(scene.rgb));
		let d: half3 = half3(toSDR(textureSampleLevel(sceneTexture, sceneTextureSampler, uv + vec2f(x, 0.0), 0.0).rgb));
		let e: half3 = half3(toSDR(textureSampleLevel(sceneTexture, sceneTextureSampler, uv + vec2f(0.0, y), 0.0).rgb));
		let min_g = min(a.g, min(b.g, min(c.g, min(d.g, e.g))));
		let max_g = max(a.g, max(b.g, max(c.g, max(d.g, e.g))));
		let sharpening_amount = sqrt(min(half(1.0) - max_g, min_g) / max(max_g, half(1e-4)));
		let w = sharpening_amount * half(uniform.sharpness);
		var res = (w * (a + b + d + e) + c) / (half(4.0) * w + half(1.0));
		res = max(res, half3(0.0));
		return vec4f(toHDR(vec3f(res)), scene.a);
	}
`,mi=class extends ti{sharpness=0;constructor(e){super(e,`cas`,{slot:ur,glsl:fi,wgsl:pi}),this.setDefine(`CAS_HDR`,!0)}get active(){return this.enabled&&this.sharpness>0}update(){let e=this.cameraFrame?.hdrFormat;e!==void 0&&this.setDefine(`CAS_HDR`,e!==7),this.setUniform(`sharpness`,x.lerp(-.125,-.2,this.sharpness))}},hi=`
	uniform vec4 colorEnhanceParams;
	uniform float colorEnhanceMidtones;
	vec3 applyColorEnhance(vec3 color, vec2 uv) {
		float maxChannel = max(color.r, max(color.g, color.b));
		float lum = dot(color, vec3(0.2126, 0.7152, 0.0722));
		if (colorEnhanceParams.x != 0.0 || colorEnhanceParams.y != 0.0) {
			float logLum = log2(max(lum, 0.001)) / 10.0 + 0.5;
			logLum = clamp(logLum, 0.0, 1.0);
			float shadowWeight = pow(1.0 - logLum, 2.0);
			float highlightWeight = pow(logLum, 2.0);
			color *= pow(2.0, colorEnhanceParams.x * shadowWeight);
			color *= pow(2.0, colorEnhanceParams.y * highlightWeight);
		}
		if (colorEnhanceMidtones != 0.0) {
			const float pivot = 0.18;
			const float widthStops = 1.25;
			const float maxStops = 2.0;
			float y = max(dot(color, vec3(0.2126, 0.7152, 0.0722)), 1e-6);
			float d = log2(y / pivot);
			float w = exp(-(d * d) / (2.0 * widthStops * widthStops));
			float stops = colorEnhanceMidtones * maxStops * w;
			color *= exp2(stops);
		}
		if (colorEnhanceParams.z != 0.0) {
			float minChannel = min(color.r, min(color.g, color.b));
			maxChannel = max(color.r, max(color.g, color.b));
			float sat = (maxChannel - minChannel) / max(maxChannel, 0.001);
			lum = dot(color, vec3(0.2126, 0.7152, 0.0722));
			float normalizedLum = lum / max(1.0, maxChannel);
			vec3 gray = vec3(normalizedLum) * maxChannel;
			float satBoost = colorEnhanceParams.z * (1.0 - sat);
			color = mix(gray, color, 1.0 + satBoost);
		}
		if (colorEnhanceParams.w != 0.0) {
			maxChannel = max(color.r, max(color.g, color.b));
			float scale = max(1.0, maxChannel);
			vec3 normalized = color / scale;
			float darkChannel = min(normalized.r, min(normalized.g, normalized.b));
			float atmosphericLight = 0.95;
			float t = 1.0 - colorEnhanceParams.w * darkChannel / atmosphericLight;
			t = max(t, 0.1);
			vec3 dehazed = (normalized - atmosphericLight) / t + atmosphericLight;
			color = dehazed * scale;
		}
		return max(vec3(0.0), color);
	}
`,gi=`
	uniform colorEnhanceParams: vec4f;
	uniform colorEnhanceMidtones: f32;
	fn applyColorEnhance(color: vec3f, uv: vec2f) -> vec3f {
		var colorOut = color;
		var maxChannel = max(colorOut.r, max(colorOut.g, colorOut.b));
		var lum = dot(colorOut, vec3f(0.2126, 0.7152, 0.0722));
		if (uniform.colorEnhanceParams.x != 0.0 || uniform.colorEnhanceParams.y != 0.0) {
			var logLum = log2(max(lum, 0.001)) / 10.0 + 0.5;
			logLum = clamp(logLum, 0.0, 1.0);
			let shadowWeight = pow(1.0 - logLum, 2.0);
			let highlightWeight = pow(logLum, 2.0);
			colorOut *= pow(2.0, uniform.colorEnhanceParams.x * shadowWeight);
			colorOut *= pow(2.0, uniform.colorEnhanceParams.y * highlightWeight);
		}
		if (uniform.colorEnhanceMidtones != 0.0) {
			let pivot = 0.18;
			let widthStops = 1.25;
			let maxStops = 2.0;
			let y = max(dot(colorOut, vec3f(0.2126, 0.7152, 0.0722)), 1e-6);
			let d = log2(y / pivot);
			let w = exp(-(d * d) / (2.0 * widthStops * widthStops));
			let stops = uniform.colorEnhanceMidtones * maxStops * w;
			colorOut *= exp2(stops);
		}
		if (uniform.colorEnhanceParams.z != 0.0) {
			let minChannel = min(colorOut.r, min(colorOut.g, colorOut.b));
			maxChannel = max(colorOut.r, max(colorOut.g, colorOut.b));
			let sat = (maxChannel - minChannel) / max(maxChannel, 0.001);
			lum = dot(colorOut, vec3f(0.2126, 0.7152, 0.0722));
			let normalizedLum = lum / max(1.0, maxChannel);
			let gray = vec3f(normalizedLum) * maxChannel;
			let satBoost = uniform.colorEnhanceParams.z * (1.0 - sat);
			colorOut = mix(gray, colorOut, 1.0 + satBoost);
		}
		if (uniform.colorEnhanceParams.w != 0.0) {
			maxChannel = max(colorOut.r, max(colorOut.g, colorOut.b));
			let scale = max(1.0, maxChannel);
			let normalized = colorOut / scale;
			let darkChannel = min(normalized.r, min(normalized.g, normalized.b));
			let atmosphericLight = 0.95;
			var t = 1.0 - uniform.colorEnhanceParams.w * darkChannel / atmosphericLight;
			t = max(t, 0.1);
			let dehazed = (normalized - atmosphericLight) / t + atmosphericLight;
			colorOut = dehazed * scale;
		}
		return max(vec3f(0.0), colorOut);
	}
`,_i=class extends ti{enabled=!1;shadows=0;highlights=0;vibrance=0;midtones=0;dehaze=0;_params=new Float32Array(4);constructor(e){super(e,`colorEnhance`,{slot:`hdr`,glsl:hi,wgsl:gi})}update(){let e=this._params;e[0]=this.shadows,e[1]=this.highlights,e[2]=this.vibrance,e[3]=this.dehaze,this.setUniform(`colorEnhanceParams`,e),this.setUniform(`colorEnhanceMidtones`,this.midtones)}},ea=`
	const float COLOR_LUT_N = 16.0;
	const float COLOR_LUT_W = 256.0;
	const float COLOR_LUT_MAX = COLOR_LUT_N - 1.0;
	const float COLOR_LUT_HALF_PX_X = 0.5 / COLOR_LUT_W;
	const float COLOR_LUT_HALF_PX_Y = 0.5 / COLOR_LUT_N;
	const float COLOR_LUT_R_SCALE = COLOR_LUT_MAX / COLOR_LUT_W;
	const float COLOR_LUT_G_SCALE = COLOR_LUT_MAX / COLOR_LUT_N;
	const float COLOR_LUT_SLICE = 1.0 / COLOR_LUT_N;
	uniform vec3 colorLUTParams;
	uniform sampler2D colorLUT;
	#ifdef COLOR_LUT2
		uniform sampler2D colorLUT2;
	#endif
	vec3 sampleColorLUT(sampler2D lut, vec2 uv_l, vec2 uv_h, float t) {
		vec3 color_l = texture2DLod(lut, uv_l, 0.0).rgb;
		vec3 color_h = texture2DLod(lut, uv_h, 0.0).rgb;
		return mix(color_l, color_h, t);
	}
	vec3 applyColorLut(vec3 color, vec2 uv) {
		vec3 linearColor = max(color, vec3(0.0));
		vec3 srgbCoord = mix(1.055 * pow(linearColor, vec3(1.0 / 2.4)) - 0.055, linearColor * 12.92, lessThanEqual(linearColor, vec3(0.0031308)));
		vec3 c = clamp(srgbCoord, 0.0, 1.0);
		float cell = c.b * COLOR_LUT_MAX;
		float cell_l = floor(cell);
		float cell_h = ceil(cell);
		float t = fract(cell);
		float r_offset = COLOR_LUT_HALF_PX_X + c.r * COLOR_LUT_R_SCALE;
		float g_offset = COLOR_LUT_HALF_PX_Y + c.g * COLOR_LUT_G_SCALE;
		vec2 uv_l = vec2(cell_l * COLOR_LUT_SLICE + r_offset, g_offset);
		vec2 uv_h = vec2(cell_h * COLOR_LUT_SLICE + r_offset, g_offset);
		vec3 lut1 = sampleColorLUT(colorLUT, uv_l, uv_h, t);
		#ifdef COLOR_LUT2
			vec3 lut2 = sampleColorLUT(colorLUT2, uv_l, uv_h, t);
			float w1 = colorLUTParams.x * (1.0 - colorLUTParams.z);
			float w2 = colorLUTParams.y * colorLUTParams.z;
			return color + (lut1 - color) * w1 + (lut2 - color) * w2;
		#else
			return mix(color, lut1, colorLUTParams.x);
		#endif
	}
`,ta=`
	const COLOR_LUT_N: f32 = 16.0;
	const COLOR_LUT_W: f32 = 256.0;
	const COLOR_LUT_MAX: f32 = COLOR_LUT_N - 1.0;
	const COLOR_LUT_HALF_PX_X: f32 = 0.5 / COLOR_LUT_W;
	const COLOR_LUT_HALF_PX_Y: f32 = 0.5 / COLOR_LUT_N;
	const COLOR_LUT_R_SCALE: f32 = COLOR_LUT_MAX / COLOR_LUT_W;
	const COLOR_LUT_G_SCALE: f32 = COLOR_LUT_MAX / COLOR_LUT_N;
	const COLOR_LUT_SLICE: f32 = 1.0 / COLOR_LUT_N;
	uniform colorLUTParams: vec3f;
	var colorLUT: texture_2d<f32>;
	var colorLUTSampler: sampler;
	#ifdef COLOR_LUT2
		var colorLUT2: texture_2d<f32>;
		var colorLUT2Sampler: sampler;
	#endif
	fn sampleColorLUT(lut: texture_2d<f32>, lutSampler: sampler, uv_l: vec2f, uv_h: vec2f, t: f32) -> vec3f {
		let color_l: vec3f = textureSampleLevel(lut, lutSampler, uv_l, 0.0).rgb;
		let color_h: vec3f = textureSampleLevel(lut, lutSampler, uv_h, 0.0).rgb;
		return mix(color_l, color_h, vec3f(t));
	}
	fn applyColorLut(color: vec3f, uv: vec2f) -> vec3f {
		let linearColor: vec3f = max(color, vec3f(0.0));
		let srgbCoord: vec3f = select(1.055 * pow(linearColor, vec3f(1.0 / 2.4)) - vec3f(0.055), linearColor * 12.92, linearColor <= vec3f(0.0031308));
		let c: vec3f = clamp(srgbCoord, vec3f(0.0), vec3f(1.0));
		let cell: f32 = c.b * COLOR_LUT_MAX;
		let cell_l: f32 = floor(cell);
		let cell_h: f32 = ceil(cell);
		let t: f32 = fract(cell);
		let r_offset: f32 = COLOR_LUT_HALF_PX_X + c.r * COLOR_LUT_R_SCALE;
		let g_offset: f32 = COLOR_LUT_HALF_PX_Y + c.g * COLOR_LUT_G_SCALE;
		let uv_l: vec2f = vec2f(cell_l * COLOR_LUT_SLICE + r_offset, g_offset);
		let uv_h: vec2f = vec2f(cell_h * COLOR_LUT_SLICE + r_offset, g_offset);
		let lut1: vec3f = sampleColorLUT(colorLUT, colorLUTSampler, uv_l, uv_h, t);
		#ifdef COLOR_LUT2
			let lut2: vec3f = sampleColorLUT(colorLUT2, colorLUT2Sampler, uv_l, uv_h, t);
			let w1: f32 = uniform.colorLUTParams.x * (1.0 - uniform.colorLUTParams.z);
			let w2: f32 = uniform.colorLUTParams.y * uniform.colorLUTParams.z;
			return color + (lut1 - color) * w1 + (lut2 - color) * w2;
		#else
			return mix(color, lut1, vec3f(uniform.colorLUTParams.x));
		#endif
	}
`,na=class extends ti{texture=null;intensity=1;texture2=null;intensity2=1;blend=0;_params=new Float32Array(3);_validated=[null,null];constructor(e){super(e,`colorLut`,{slot:`ldr`,glsl:ea,wgsl:ta})}get active(){return this.enabled&&!!this.texture}update(){this.setDefine(`COLOR_LUT2`,!!this.texture2);let e=this._params;e[0]=this.intensity,e[1]=this.intensity2,e[2]=this.blend,this.setUniform(`colorLUTParams`,e),this.setUniform(`colorLUT`,this.texture),this.texture2&&this.setUniform(`colorLUT2`,this.texture2)}},ra=`
	uniform sampler2D cocTexture;
	uniform sampler2D blurTexture;
	
	vec2 dCoc;
	vec3 dBlur;
	vec3 getDofBlur(vec2 uv) {
		dCoc = texture2DLod(cocTexture, uv, 0.0).rg;
		#if DOF_UPSCALE
			vec2 blurTexelSize = 1.0 / vec2(textureSize(blurTexture, 0));
			vec3 bilinearBlur = vec3(0.0);
			float totalWeight = 0.0;
			for (int i = -1; i <= 1; i++) {
				for (int j = -1; j <= 1; j++) {
					vec2 offset = vec2(i, j) * blurTexelSize;
					vec2 cocSample = texture2DLod(cocTexture, uv + offset, 0.0).rg;
					vec3 blurSample = texture2DLod(blurTexture, uv + offset, 0.0).rgb;
					float cocWeight = clamp(cocSample.r + cocSample.g, 0.0, 1.0);
					bilinearBlur += blurSample * cocWeight;
					totalWeight += cocWeight;
				}
			}
			if (totalWeight > 0.0) {
				bilinearBlur /= totalWeight;
			}
			dBlur = bilinearBlur;
			return bilinearBlur;
		#else
			dBlur = texture2DLod(blurTexture, uv, 0.0).rgb;
			return dBlur;
		#endif
	}
	vec3 applyDof(vec3 color, vec2 uv) {
		vec3 blur = getDofBlur(uv);
		return mix(color, blur, dCoc.r + dCoc.g);
	}
	vec3 debugDofcoc() {
		return vec3(dCoc, 0.0);
	}
	vec3 debugDofblur() {
		return dBlur;
	}
`,ia=`
	var cocTexture: texture_2d<f32>;
	var cocTextureSampler: sampler;
	var blurTexture: texture_2d<f32>;
	var blurTextureSampler: sampler;
	
	var<private> dCoc: vec2f;
	var<private> dBlur: vec3f;
	fn getDofBlur(uv: vec2f) -> vec3f {
		dCoc = textureSampleLevel(cocTexture, cocTextureSampler, uv, 0.0).rg;
		#if DOF_UPSCALE
			let blurTexelSize = 1.0 / vec2f(textureDimensions(blurTexture, 0));
			var bilinearBlur = vec3f(0.0);
			var totalWeight = 0.0;
			for (var i = -1; i <= 1; i++) {
				for (var j = -1; j <= 1; j++) {
					let offset = vec2f(f32(i), f32(j)) * blurTexelSize;
					let cocSample = textureSampleLevel(cocTexture, cocTextureSampler, uv + offset, 0.0).rg;
					let blurSample = textureSampleLevel(blurTexture, blurTextureSampler, uv + offset, 0.0).rgb;
					let cocWeight = clamp(cocSample.r + cocSample.g, 0.0, 1.0);
					bilinearBlur += blurSample * cocWeight;
					totalWeight += cocWeight;
				}
			}
			if (totalWeight > 0.0) {
				bilinearBlur /= totalWeight;
			}
			dBlur = bilinearBlur;
			return bilinearBlur;
		#else
			dBlur = textureSampleLevel(blurTexture, blurTextureSampler, uv, 0.0).rgb;
			return dBlur;
		#endif
	}
	fn applyDof(color: vec3f, uv: vec2f) -> vec3f {
		let blur = getDofBlur(uv);
		return mix(color, blur, dCoc.r + dCoc.g);
	}
	fn debugDofcoc() -> vec3f {
		return vec3f(dCoc, 0.0);
	}
	fn debugDofblur() -> vec3f {
		return dBlur;
	}
`,aa=`
	#include "screenDepthPS"
	varying vec2 uv0;
	uniform vec3 params;
	void main()
	{
		float depth = getLinearScreenDepth(uv0);
		float focusDistance = params.x;
		float focusRange = params.y;
		float invRange = params.z;
		float farRange = focusDistance + focusRange * 0.5;
		
		float cocFar = min((depth - farRange) * invRange, 1.0);
		#ifdef NEAR_BLUR
			float nearRange = focusDistance - focusRange * 0.5;
			float cocNear = min((nearRange - depth) * invRange, 1.0);
		#else
			float cocNear = 0.0;
		#endif
		gl_FragColor = vec4(cocFar, cocNear, 0.0, 0.0);
	}
`,oa=`
#include "screenDepthPS"
varying uv0: vec2f;
uniform params: vec3f;
@fragment
fn fragmentMain(input: FragmentInput) -> FragmentOutput {
	var output: FragmentOutput;
	let depth: f32 = getLinearScreenDepth(uv0);
	let focusDistance: f32 = uniform.params.x;
	let focusRange: f32 = uniform.params.y;
	let invRange: f32 = uniform.params.z;
	let farRange: f32 = focusDistance + focusRange * 0.5;
	let cocFar: f32 = min((depth - farRange) * invRange, 1.0);
	#ifdef NEAR_BLUR
		let nearRange: f32 = focusDistance - focusRange * 0.5;
		var cocNear: f32 = min((nearRange - depth) * invRange, 1.0);
	#else
		var cocNear: f32 = 0.0;
	#endif
	output.color = vec4f(cocFar, cocNear, 0.0, 0.0);
	return output;
}
`,sa=class extends it{focusDistance;focusRange;constructor(e,t,n){super(e),this.cameraComponent=t,E.get(e,ie).set(`cocPS`,aa),E.get(e,a).set(`cocPS`,oa);let r=new Map;n&&r.set(`NEAR_BLUR`,``);let i=D.addScreenDepthChunkDefines(t.shaderParams,r);this.shader=D.createShader(e,{uniqueName:`CocShader-${n}${i}`,attributes:{aPosition:w},vertexChunk:`quadVS`,fragmentChunk:`cocPS`,fragmentDefines:r}),this.paramsId=e.scope.resolve(`params`),this.paramsValue=new Float32Array(3),this.cameraParams=new Float32Array(4),this.cameraParamsId=e.scope.resolve(`camera_params`)}execute(){let{paramsValue:e,focusRange:t}=this;e[0]=this.focusDistance+.001,e[1]=t,e[2]=1/t,this.paramsId.setValue(e);let n=this.cameraComponent.camera;this.cameraParamsId.setValue(n.fillShaderParams(this.cameraParams)),super.execute()}},ca=`
	#if defined(NEAR_BLUR)
		uniform sampler2D nearTexture;
	#endif
	uniform sampler2D farTexture;
	uniform sampler2D cocTexture;
	uniform vec2 kernel[{KERNEL_COUNT}];
	uniform float blurRadiusNear;
	uniform float blurRadiusFar;
	varying vec2 uv0;
	void main()
	{
		vec2 coc = texture2D(cocTexture, uv0).rg;
		float cocFar = coc.r;
		vec3 sum = vec3(0.0, 0.0, 0.0);
		#if defined(NEAR_BLUR)
			float cocNear = coc.g;
			if (cocNear > 0.0001) {
				vec2 nearTextureSize = vec2(textureSize(nearTexture, 0));
				vec2 step = cocNear * blurRadiusNear * vec2(nearTextureSize.y / nearTextureSize.x, 1.0);
				for (int i = 0; i < {KERNEL_COUNT}; i++) {
					vec2 uv = uv0 + step * kernel[i];
					vec3 tap = texture2DLod(nearTexture, uv, 0.0).rgb;
					sum += tap.rgb;
				}
				sum *= float({INV_KERNEL_COUNT});
			} else
		#endif
			
			if (cocFar > 0.0001) {
			vec2 farTextureSize = vec2(textureSize(farTexture, 0));
			vec2 step = cocFar * blurRadiusFar * vec2(farTextureSize.y / farTextureSize.x, 1.0);
			float sumCoC = 0.0; 
			for (int i = 0; i < {KERNEL_COUNT}; i++) {
				vec2 uv = uv0 + step * kernel[i];
				vec3 tap = texture2DLod(farTexture, uv, 0.0).rgb;
				float cocThis = texture2DLod(cocTexture, uv, 0.0).r;
				tap *= cocThis;
				sumCoC += cocThis;
				sum += tap;
			}
			if (sumCoC > 0.0)
				sum /= sumCoC;
			sum /= cocFar;
		}
		pcFragColor0 = vec4(sum, 1.0);
	}
`,la=`
#if defined(NEAR_BLUR)
	var nearTexture: texture_2d<f32>;
	var nearTextureSampler: sampler;
#endif
var farTexture: texture_2d<f32>;
var farTextureSampler: sampler;
var cocTexture: texture_2d<f32>;
var cocTextureSampler: sampler;
uniform kernel: array<vec2f, {KERNEL_COUNT}>;
uniform blurRadiusNear: f32;
uniform blurRadiusFar: f32;
varying uv0: vec2f;
@fragment
fn fragmentMain(input: FragmentInput) -> FragmentOutput {
	var output: FragmentOutput;
	let coc: vec2f = textureSample(cocTexture, cocTextureSampler, input.uv0).rg;
	let cocFar: f32 = coc.r;
	var sum: vec3f = vec3f(0.0, 0.0, 0.0);
	#if defined(NEAR_BLUR)
		let cocNear: f32 = coc.g;
		if (cocNear > 0.0001) {
			let nearTextureSize: vec2f = vec2f(textureDimensions(nearTexture, 0));
			let step: vec2f = cocNear * uniform.blurRadiusNear * vec2f(nearTextureSize.y / nearTextureSize.x, 1.0);
			for (var i: i32 = 0; i < {KERNEL_COUNT}; i = i + 1) {
				let uv: vec2f = uv0 + step * uniform.kernel[i].element;
				let tap: vec3f = textureSampleLevel(nearTexture, nearTextureSampler, uv, 0.0).rgb;
				sum = sum + tap;
			}
			sum = sum * f32({INV_KERNEL_COUNT});
		} else
	#endif
		if (cocFar > 0.0001) {
			let farTextureSize: vec2f = vec2f(textureDimensions(farTexture, 0));
			let step: vec2f = cocFar * uniform.blurRadiusFar * vec2f(farTextureSize.y / farTextureSize.x, 1.0);
			var sumCoC: f32 = 0.0;
			for (var i: i32 = 0; i < {KERNEL_COUNT}; i = i + 1) {
				let uv: vec2f = uv0 + step * uniform.kernel[i].element;
				var tap: vec3f = textureSampleLevel(farTexture, farTextureSampler, uv, 0.0).rgb;
				let cocThis: f32 = textureSampleLevel(cocTexture, cocTextureSampler, uv, 0.0).r;
				tap = tap * cocThis;
				sumCoC = sumCoC + cocThis;
				sum = sum + tap;
			}
			if (sumCoC > 0.0) {
				sum = sum / sumCoC;
			}
			sum = sum / cocFar;
		}
	output.color = vec4f(sum, 1.0);
	return output;
}
`,ua=class extends it{blurRadiusNear=1;blurRadiusFar=1;_blurRings=3;_blurRingPoints=3;referenceHeight=540;constructor(e,t,n,r){super(e),this.nearTexture=t,this.farTexture=n,this.cocTexture=r,E.get(e,ie).set(`dofBlurPS`,ca),E.get(e,a).set(`dofBlurPS`,la);let{scope:i}=e;this.kernelId=i.resolve(`kernel[0]`),this.kernelCountId=i.resolve(`kernelCount`),this.blurRadiusNearId=i.resolve(`blurRadiusNear`),this.blurRadiusFarId=i.resolve(`blurRadiusFar`),this.nearTextureId=i.resolve(`nearTexture`),this.farTextureId=i.resolve(`farTexture`),this.cocTextureId=i.resolve(`cocTexture`)}set blurRings(e){this._blurRings!==e&&(this._blurRings=e,this.shader=null)}get blurRings(){return this._blurRings}set blurRingPoints(e){this._blurRingPoints!==e&&(this._blurRingPoints=e,this.shader=null)}get blurRingPoints(){return this._blurRingPoints}createShader(){this.kernel=new Float32Array(sr.concentric(this.blurRings,this.blurRingPoints));let e=this.kernel.length>>1,t=this.nearTexture!==null,n=new Map;n.set(`{KERNEL_COUNT}`,e),n.set(`{INV_KERNEL_COUNT}`,1/e),t&&n.set(`NEAR_BLUR`,``),this.shader=D.createShader(this.device,{uniqueName:`DofBlurShader-${e}-${t?`nearBlur`:`noNearBlur`}`,attributes:{aPosition:w},vertexChunk:`quadVS`,fragmentChunk:`dofBlurPS`,fragmentDefines:n})}execute(){this.shader||this.createShader(),this.nearTextureId.setValue(this.nearTexture),this.farTextureId.setValue(this.farTexture),this.cocTextureId.setValue(this.cocTexture),this.kernelId.setValue(this.kernel),this.kernelCountId.setValue(this.kernel.length>>1);let e=1/(this.referenceHeight>0?this.referenceHeight:540);this.blurRadiusNearId.setValue(this.blurRadiusNear*e),this.blurRadiusFarId.setValue(this.blurRadiusFar*e),super.execute()}},da=class extends lt{focusDistance=100;focusRange=50;blurRadius=1;blurRings=3;blurRingPoints=3;highQuality=!0;cocTexture=null;blurTexture=null;cocPass=null;farPass=null;blurPass=null;constructor(e,t,n,r,i,a){super(e),this.highQuality=i,this.cocPass=this.setupCocPass(e,t,n,a),this.beforePasses.push(this.cocPass);let o=i?null:r;this.farPass=this.setupFarPass(e,o,r.format,.5),this.beforePasses.push(this.farPass),this.blurPass=this.setupBlurPass(e,r,a,i?2:.5),this.beforePasses.push(this.blurPass)}destroy(){this.destroyRenderPasses(),this.cocPass=null,this.farPass=null,this.blurPass=null,this.destroyRT(this.cocRT),this.destroyRT(this.farRt),this.destroyRT(this.blurRt),this.cocRT=null,this.farRt=null,this.blurRt=null,super.destroy()}destroyRenderPasses(){for(let e=0;e<this.beforePasses.length;e++)this.beforePasses[e].destroy();this.beforePasses.length=0}destroyRT(e){e&&(e.destroyTextureBuffers(),e.destroy())}setupCocPass(e,t,n,r){let i=r?53:52;this.cocRT=this.createRenderTarget(`CoCTexture`,i),this.cocTexture=this.cocRT.colorBuffer;let a=new sa(e,t,r);return a.init(this.cocRT,{resizeSource:n}),a.setClearColor(y.BLACK),a}setupFarPass(e,t,n,r){this.farRt=this.createRenderTarget(`FarDofTexture`,n);let i=new ii(e,t,{boxFilter:!0,premultiplyTexture:this.cocTexture,premultiplySrcChannel:`r`});return i.init(this.farRt,{resizeSource:t,scaleX:r,scaleY:r}),i.setClearColor(y.BLACK),i}setupBlurPass(e,t,n,r){let i=this.farRt?.colorBuffer;this.blurRt=this.createRenderTarget(`DofBlurTexture`,t.format),this.blurTexture=this.blurRt.colorBuffer;let a=new ua(e,n?t:null,i,this.cocTexture);return a.init(this.blurRt,{resizeSource:t,scaleX:r,scaleY:r}),a.setClearColor(y.BLACK),a}createTexture(e,t){return new mt(this.device,{name:e,width:1,height:1,format:t,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1})}createRenderTarget(e,t){return new ut({colorBuffer:this.createTexture(e,t),depth:!1,stencil:!1})}setSceneTexture(e){this.highQuality&&this.farPass.setSourceTexture(e)}frameUpdate(){super.frameUpdate(),this.cocPass.focusDistance=this.focusDistance,this.cocPass.focusRange=this.focusRange,this.blurPass.blurRadiusNear=this.blurRadius,this.blurPass.blurRadiusFar=this.blurRadius,this.blurPass.blurRings=this.blurRings,this.blurPass.blurRingPoints=this.blurRingPoints}},fa=class extends ti{enabled=!1;nearBlur=!1;focusDistance=100;focusRange=10;blurRadius=3;blurRings=4;blurRingPoints=5;highQuality=!0;_pass=null;_highQuality=!1;constructor(e){super(e,`dof`,{slot:`hdr`,glsl:ra,wgsl:ia,debugViews:[`dofcoc`,`dofblur`],requires:[fr,pr]})}buildKey(){return`${this.nearBlur}-${this.highQuality}`}createPasses(e,t){this._highQuality=this.highQuality,this._pass=new da(this.device,this.cameraFrame.cameraComponent,e.depth.texture,e.sceneColorHalf,this.highQuality,this.nearBlur),t.postResolve.push(this._pass)}destroyPasses(){this._pass?.destroy(),this._pass=null,this._highQuality=!1}update(){let e=this._pass;e.focusDistance=this.focusDistance,e.focusRange=this.focusRange,e.blurRadius=this.blurRadius,e.blurRings=this.blurRings,e.blurRingPoints=this.blurRingPoints,this.setUniform(`cocTexture`,e.cocTexture),this.setUniform(`blurTexture`,e.blurTexture),this.setDefine(`DOF_UPSCALE`,!this._highQuality)}frameUpdate(e){this._highQuality&&this._pass.setSceneTexture(e.sceneTexture)}},pa=`
	uniform float fringingIntensity;
	vec4 applyFringing(vec4 scene, vec2 uv) {
		vec2 centerDistance = uv - 0.5;
		vec2 offset = fringingIntensity * centerDistance * centerDistance;
		scene.r = texture2D(sceneTexture, uv - offset).r;
		scene.b = texture2D(sceneTexture, uv + offset).b;
		return scene;
	}
`,ma=`
	uniform fringingIntensity: f32;
	fn applyFringing(scene: vec4f, uv: vec2f) -> vec4f {
		let centerDistance = uv - 0.5;
		let offset = uniform.fringingIntensity * centerDistance * centerDistance;
		var sceneOut = scene;
		sceneOut.r = textureSample(sceneTexture, sceneTextureSampler, uv - offset).r;
		sceneOut.b = textureSample(sceneTexture, sceneTextureSampler, uv + offset).b;
		return sceneOut;
	}
`,ha=class extends ti{intensity=0;constructor(e){super(e,`fringing`,{slot:ur,glsl:pa,wgsl:ma})}get active(){return this.enabled&&this.intensity>0}update(){this.setUniform(`fringingIntensity`,this.intensity/1024)}},ga=`
	uniform vec3 brightnessContrastSaturation;
	uniform vec3 gradingMixerRed;
	uniform vec3 gradingMixerGreen;
	uniform vec3 gradingMixerBlue;
	vec3 colorGradingHDR(vec3 color, float brt, float sat, float con) {
		color = vec3(dot(gradingMixerRed, color), dot(gradingMixerGreen, color), dot(gradingMixerBlue, color));
		color = color * brt;
		float gray = dot(color, vec3(0.3, 0.59, 0.11));
		gray = gray / max(1.0, max(color.r, max(color.g, color.b)));
		color = mix(vec3(gray), color, sat);
		return mix(vec3(0.5), color, con);
	}
	vec3 applyGrading(vec3 color, vec2 uv) {
		return colorGradingHDR(color, 
			brightnessContrastSaturation.x, 
			brightnessContrastSaturation.z, 
			brightnessContrastSaturation.y);
	}
`,_a=`
	uniform brightnessContrastSaturation: vec3f;
	uniform gradingMixerRed: vec3f;
	uniform gradingMixerGreen: vec3f;
	uniform gradingMixerBlue: vec3f;
	fn colorGradingHDR(color: vec3f, brt: f32, sat: f32, con: f32) -> vec3f {
		var colorOut = vec3f(
			dot(uniform.gradingMixerRed, color),
			dot(uniform.gradingMixerGreen, color),
			dot(uniform.gradingMixerBlue, color)
		);
		colorOut = colorOut * brt;
		let gray = dot(colorOut, vec3f(0.3, 0.59, 0.11));
		let normalizedGray = gray / max(1.0, max(colorOut.r, max(colorOut.g, colorOut.b)));
		colorOut = mix(vec3f(normalizedGray), colorOut, sat);
		return mix(vec3f(0.5), colorOut, con);
	}
	fn applyGrading(color: vec3f, uv: vec2f) -> vec3f {
		return colorGradingHDR(color, 
			uniform.brightnessContrastSaturation.x, 
			uniform.brightnessContrastSaturation.z, 
			uniform.brightnessContrastSaturation.y);
	}
`,eo=class extends ti{enabled=!1;brightness=1;contrast=1;saturation=1;tint=new y(1,1,1,1);mixerRed=new T(1,0,0);mixerGreen=new T(0,1,0);mixerBlue=new T(0,0,1);_bcs=new Float32Array(3);_mixerRed=new Float32Array(3);_mixerGreen=new Float32Array(3);_mixerBlue=new Float32Array(3);constructor(e){super(e,`grading`,{slot:`hdr`,glsl:ga,wgsl:_a})}update(){let e=this._bcs;e[0]=this.brightness,e[1]=this.contrast,e[2]=this.saturation,this.setUniform(`brightnessContrastSaturation`,e);let{tint:t}=this;this._setMixerRow(`gradingMixerRed`,this._mixerRed,this.mixerRed,t.r),this._setMixerRow(`gradingMixerGreen`,this._mixerGreen,this.mixerGreen,t.g),this._setMixerRow(`gradingMixerBlue`,this._mixerBlue,this.mixerBlue,t.b)}_setMixerRow(e,t,n,r){t[0]=n.x*r,t[1]=n.y*r,t[2]=n.z*r,this.setUniform(e,t)}},to=`
	uniform sampler2D ssaoTexture;
	float dSsao;
	vec3 applySsao(vec3 color, vec2 uv) {
		#ifdef SSAO_LIGHTING
			#if DEBUG_COMPOSE == ssao
				dSsao = texture2DLod(ssaoTexture, uv, 0.0).r;
			#endif
			return color;
		#else
			dSsao = texture2DLod(ssaoTexture, uv, 0.0).r;
			return color * dSsao;
		#endif
	}
	vec3 debugSsao() {
		return vec3(dSsao);
	}
`,no=`
	var ssaoTexture: texture_2d<f32>;
	var ssaoTextureSampler: sampler;
	var<private> dSsao: f32;
	fn applySsao(color: vec3f, uv: vec2f) -> vec3f {
		#ifdef SSAO_LIGHTING
			#if DEBUG_COMPOSE == ssao
				dSsao = textureSampleLevel(ssaoTexture, ssaoTextureSampler, uv, 0.0).r;
			#endif
			return color;
		#else
			dSsao = textureSampleLevel(ssaoTexture, ssaoTextureSampler, uv, 0.0).r;
			return color * dSsao;
		#endif
	}
	fn debugSsao() -> vec3f {
		return vec3f(dSsao);
	}
`,ro=`
	#include "screenDepthPS"
	varying vec2 uv0;
	uniform sampler2D sourceTexture;
	uniform vec2 sourceInvResolution;
	uniform int filterSize;
	float random(const highp vec2 w) {
		const vec3 m = vec3(0.06711056, 0.00583715, 52.9829189);
		return fract(m.z * fract(dot(w, m.xy)));
	}
	mediump float bilateralWeight(in mediump float depth, in mediump float sampleDepth) {
		mediump float diff = (sampleDepth - depth);
		return max(0.0, 1.0 - diff * diff);
	}
	void tap(inout float sum, inout float totalWeight, float weight, float depth, vec2 position) {
		mediump float color = texture2D(sourceTexture, position).r;
		mediump float textureDepth = -getLinearScreenDepth(position);
	
		mediump float bilateral = bilateralWeight(depth, textureDepth);
		bilateral *= weight;
		sum += color * bilateral;
		totalWeight += bilateral;
	}
	void main() {
		mediump float depth = -getLinearScreenDepth(uv0);
		mediump float totalWeight = 1.0;
		mediump float color = texture2D(sourceTexture, uv0 ).r;
		mediump float sum = color * totalWeight;
		for (mediump int i = -filterSize; i <= filterSize; i++) {
			mediump float weight = 1.0;
			#ifdef HORIZONTAL
				vec2 offset = vec2(i, 0) * sourceInvResolution;
			#else
				vec2 offset = vec2(0, i) * sourceInvResolution;
			#endif
			tap(sum, totalWeight, weight, depth, uv0 + offset);
		}
		mediump float ao = sum / totalWeight;
		gl_FragColor.r = ao;
	}
`,io=`
#include "screenDepthPS"
varying uv0: vec2f;
var sourceTexture: texture_2d<f32>;
var sourceTextureSampler: sampler;
uniform sourceInvResolution: vec2f;
uniform filterSize: i32;
fn random(w: vec2f) -> f32 {
	const m: vec3f = vec3f(0.06711056, 0.00583715, 52.9829189);
	return fract(m.z * fract(dot(w, m.xy)));
}
fn bilateralWeight(depth: f32, sampleDepth: f32) -> f32 {
	let diff: f32 = (sampleDepth - depth);
	return max(0.0, 1.0 - diff * diff);
}
fn tap(sum_ptr: ptr<function, f32>, totalWeight_ptr: ptr<function, f32>, weight: f32, depth: f32, position: vec2f) {
	let color: f32 = textureSample(sourceTexture, sourceTextureSampler, position).r;
	let textureDepth: f32 = -getLinearScreenDepth(position);
	let bilateral: f32 = bilateralWeight(depth, textureDepth) * weight;
	*sum_ptr = *sum_ptr + color * bilateral;
	*totalWeight_ptr = *totalWeight_ptr + bilateral;
}
@fragment
fn fragmentMain(input: FragmentInput) -> FragmentOutput {
	var output: FragmentOutput;
	let depth: f32 = -getLinearScreenDepth(input.uv0);
	var totalWeight: f32 = 1.0;
	let color: f32 = textureSample(sourceTexture, sourceTextureSampler, input.uv0 ).r;
	var sum: f32 = color * totalWeight;
	for (var i: i32 = -uniform.filterSize; i <= uniform.filterSize; i = i + 1) {
		let weight: f32 = 1.0;
		#ifdef HORIZONTAL
			var offset: vec2f = vec2f(f32(i), 0.0) * uniform.sourceInvResolution;
		#else
			var offset: vec2f = vec2f(0.0, f32(i)) * uniform.sourceInvResolution;
		#endif
		tap(&sum, &totalWeight, weight, depth, input.uv0 + offset);
	}
	let ao: f32 = sum / totalWeight;
	output.color = vec4f(ao, ao, ao, 1.0);
	return output;
}
`,ao=class extends it{constructor(e,t,n,r){super(e),this.sourceTexture=t,E.get(e,ie).set(`depthAwareBlurPS`,ro),E.get(e,a).set(`depthAwareBlurPS`,io);let i=new Map;r&&i.set(`HORIZONTAL`,``);let o=D.addScreenDepthChunkDefines(n.shaderParams,i);this.shader=D.createShader(e,{uniqueName:`DepthAware${r?`Horizontal`:`Vertical`}BlurShader${o}`,attributes:{aPosition:w},vertexChunk:`quadVS`,fragmentChunk:`depthAwareBlurPS`,fragmentDefines:i});let s=this.device.scope;this.sourceTextureId=s.resolve(`sourceTexture`),this.sourceInvResolutionId=s.resolve(`sourceInvResolution`),this.sourceInvResolutionValue=new Float32Array(2),this.filterSizeId=s.resolve(`filterSize`)}execute(){this.filterSizeId.setValue(4),this.sourceTextureId.setValue(this.sourceTexture);let{width:e,height:t}=this.sourceTexture;this.sourceInvResolutionValue[0]=1/e,this.sourceInvResolutionValue[1]=1/t,this.sourceInvResolutionId.setValue(this.sourceInvResolutionValue),super.execute()}},oo=`
	#include "screenDepthPS"
	
	varying vec2 uv0;
	uniform vec2 uInvResolution;
	uniform vec2 uPositionParams;
	uniform float uOrthographic;
	#define saturate(x) clamp(x,0.0,1.0)
	highp float getWFromProjectionMatrix(const mat4 p, const vec3 v) {
		return -v.z;
	}
	highp float getViewSpaceZFromW(const mat4 p, const float w) {
		return -w;
	}
	const float kLog2LodRate = 3.0;
	float random(const highp vec2 w) {
		const vec3 m = vec3(0.06711056, 0.00583715, 52.9829189);
		return fract(m.z * fract(dot(w, m.xy)));
	}
	highp vec2 getFragCoord() {
		return gl_FragCoord.xy;
	}
	highp vec3 computeViewSpacePositionFromDepth(highp vec2 uv, highp float linearDepth) {
		return vec3((0.5 - uv) * uPositionParams * mix(linearDepth, -1.0, uOrthographic), linearDepth);
	}
	highp vec2 snapToDepthTexelCenter(const highp vec2 uv) {
		vec2 size = vec2(textureSize(uSceneDepthMap, 0));
		return (floor(uv * size) + 0.5) / size;
	}
	highp vec3 faceNormal(highp vec3 dpdx, highp vec3 dpdy) {
		return normalize(cross(dpdx, dpdy));
	}
	highp vec3 computeViewSpaceNormal(const highp vec3 position) {
		return faceNormal(dFdx(position), dFdy(position));
	}
	highp vec3 computeViewSpaceNormal(const highp vec3 position, const highp vec2 uv) {
		highp vec2 uvdx = snapToDepthTexelCenter(uv + vec2(uInvResolution.x, 0.0));
		highp vec2 uvdy = snapToDepthTexelCenter(uv + vec2(0.0, uInvResolution.y));
		highp vec3 px = computeViewSpacePositionFromDepth(uvdx, -getLinearScreenDepth(uvdx));
		highp vec3 py = computeViewSpacePositionFromDepth(uvdy, -getLinearScreenDepth(uvdy));
		highp vec3 dpdx = px - position;
		highp vec3 dpdy = py - position;
		return faceNormal(dpdx, dpdy);
	}
	uniform vec2 uSampleCount;
	uniform float uSpiralTurns;
	#define PI (3.14159)
	mediump vec3 tapLocation(mediump float i, const mediump float noise) {
		mediump float offset = ((2.0 * PI) * 2.4) * noise;
		mediump float angle = ((i * uSampleCount.y) * uSpiralTurns) * (2.0 * PI) + offset;
		mediump float radius = (i + noise + 0.5) * uSampleCount.y;
		return vec3(cos(angle), sin(angle), radius * radius);
	}
	highp vec2 startPosition(const float noise) {
		float angle = ((2.0 * PI) * 2.4) * noise;
		return vec2(cos(angle), sin(angle));
	}
	uniform vec2 uAngleIncCosSin;
	highp mat2 tapAngleStep() {
		highp vec2 t = uAngleIncCosSin;
		return mat2(t.x, t.y, -t.y, t.x);
	}
	mediump vec3 tapLocationFast(mediump float i, mediump vec2 p, const mediump float noise) {
		mediump float radius = (i + noise + 0.5) * uSampleCount.y;
		return vec3(p, radius * radius);
	}
	uniform float uMaxLevel;
	uniform float uInvRadiusSquared;
	uniform float uMinHorizonAngleSineSquared;
	uniform float uBias;
	uniform float uPeak2;
	void computeAmbientOcclusionSAO(inout mediump float occlusion, mediump float i, mediump float ssDiskRadius,
			const highp vec2 uv, const highp vec3 origin, const mediump vec3 normal,
			const mediump vec2 tapPosition, const float noise) {
		mediump vec3 tap = tapLocationFast(i, tapPosition, noise);
		mediump float ssRadius = max(1.0, tap.z * ssDiskRadius);
		mediump vec2 uvSamplePos = snapToDepthTexelCenter(uv + vec2(ssRadius * tap.xy) * uInvResolution);
		mediump float level = clamp(floor(log2(ssRadius)) - kLog2LodRate, 0.0, float(uMaxLevel));
		highp float occlusionDepth = -getLinearScreenDepth(uvSamplePos);
		highp vec3 p = computeViewSpacePositionFromDepth(uvSamplePos, occlusionDepth);
		vec3 v = p - origin;
		float vv = dot(v, v);
		float vn = dot(v, normal);
		mediump float w = max(0.0, 1.0 - vv * uInvRadiusSquared);
		w = w * w;
		w *= step(vv * uMinHorizonAngleSineSquared, vn * vn);
		occlusion += w * max(0.0, vn + origin.z * uBias) / (vv + uPeak2);
	}
	uniform float uProjectionScaleRadius;
	uniform float uIntensity;
	uniform float uRandomize;
	float scalableAmbientObscurance(highp vec2 uv, highp vec3 origin, vec3 normal) {
		float noise = random(getFragCoord()) + uRandomize;
		highp vec2 tapPosition = startPosition(noise);
		highp mat2 angleStep = tapAngleStep();
		float ssDiskRadius = uProjectionScaleRadius / mix(-origin.z, 1.0, uOrthographic);
		float occlusion = 0.0;
		for (float i = 0.0; i < uSampleCount.x; i += 1.0) {
			computeAmbientOcclusionSAO(occlusion, i, ssDiskRadius, uv, origin, normal, tapPosition, noise);
			tapPosition = angleStep * tapPosition;
		}
		return occlusion;
	}
	uniform float uPower;
	void main() {
		highp vec2 uv = snapToDepthTexelCenter(uv0);
		highp float depth = -getLinearScreenDepth(uv);
		highp vec3 origin = computeViewSpacePositionFromDepth(uv, depth);
		vec3 normal = computeViewSpaceNormal(origin, uv);
		float occlusion = 0.0;
		if (uIntensity > 0.0) {
			occlusion = scalableAmbientObscurance(uv, origin, normal);
		}
		float ao = max(0.0, 1.0 - occlusion * uIntensity);
		ao = pow(ao, uPower);
		gl_FragColor = vec4(ao, ao, ao, 1.0);
	}
`,so=`
	#include "screenDepthPS"
	varying uv0: vec2f;
	uniform uInvResolution: vec2f;
	uniform uPositionParams: vec2f;
	uniform uOrthographic: f32;
	fn getWFromProjectionMatrix(p: mat4x4f, v: vec3f) -> f32 {
		return -v.z;
	}
	fn getViewSpaceZFromW(p: mat4x4f, w: f32) -> f32 {
		return -w;
	}
	const kLog2LodRate: f32 = 3.0;
	fn random(w: vec2f) -> f32 {
		const m: vec3f = vec3f(0.06711056, 0.00583715, 52.9829189);
		return fract(m.z * fract(dot(w, m.xy)));
	}
	fn getFragCoord() -> vec2f {
		return pcPosition.xy;
	}
	fn computeViewSpacePositionFromDepth(uv: vec2f, linearDepth: f32) -> vec3f {
		return vec3f((0.5 - uv) * uniform.uPositionParams * mix(linearDepth, -1.0, uniform.uOrthographic), linearDepth);
	}
	fn snapToDepthTexelCenter(uv: vec2f) -> vec2f {
		let size: vec2f = vec2f(textureDimensions(uSceneDepthMap, 0));
		return (floor(uv * size) + vec2f(0.5)) / size;
	}
	fn faceNormal(dpdx: vec3f, dpdy: vec3f) -> vec3f {
		return normalize(cross(dpdx, dpdy));
	}
	fn computeViewSpaceNormalDeriv(position: vec3f) -> vec3f {
		return faceNormal(dpdx(position), dpdy(position));
	}
	fn computeViewSpaceNormalDepth(position: vec3f, uv: vec2f) -> vec3f {
		let uvdx: vec2f = snapToDepthTexelCenter(uv + vec2f(uniform.uInvResolution.x, 0.0));
		let uvdy: vec2f = snapToDepthTexelCenter(uv + vec2f(0.0, uniform.uInvResolution.y));
		let px: vec3f = computeViewSpacePositionFromDepth(uvdx, -getLinearScreenDepth(uvdx));
		let py: vec3f = computeViewSpacePositionFromDepth(uvdy, -getLinearScreenDepth(uvdy));
		let dpdx: vec3f = px - position;
		let dpdy: vec3f = py - position;
		return faceNormal(dpdx, dpdy);
	}
	uniform uSampleCount: vec2f;
	uniform uSpiralTurns: f32;
	const PI: f32 = 3.14159;
	fn tapLocation(i: f32, noise: f32) -> vec3f {
		let offset: f32 = ((2.0 * PI) * 2.4) * noise;
		let angle: f32 = ((i * uniform.uSampleCount.y) * uniform.uSpiralTurns) * (2.0 * PI) + offset;
		let radius: f32 = (i + noise + 0.5) * uniform.uSampleCount.y;
		return vec3f(cos(angle), sin(angle), radius * radius);
	}
	fn startPosition(noise: f32) -> vec2f {
		let angle: f32 = ((2.0 * PI) * 2.4) * noise;
		return vec2f(cos(angle), sin(angle));
	}
	uniform uAngleIncCosSin: vec2f;
	fn tapAngleStep() -> mat2x2f {
		let t: vec2f = uniform.uAngleIncCosSin;
		return mat2x2f(vec2f(t.x, t.y), vec2f(-t.y, t.x));
	}
	fn tapLocationFast(i: f32, p: vec2f, noise_in: f32) -> vec3f {
		let radius: f32 = (i + noise_in + 0.5) * uniform.uSampleCount.y;
		return vec3f(p.x, p.y, radius * radius);
	}
	uniform uMaxLevel: f32;
	uniform uInvRadiusSquared: f32;
	uniform uMinHorizonAngleSineSquared: f32;
	uniform uBias: f32;
	uniform uPeak2: f32;
	fn computeAmbientOcclusionSAO(occlusion_ptr: ptr<function, f32>, i: f32, ssDiskRadius: f32,
			uv: vec2f, origin: vec3f, normal: vec3f,
			tapPosition: vec2f, noise: f32) {
		let tap: vec3f = tapLocationFast(i, tapPosition, noise);
		let ssRadius: f32 = max(1.0, tap.z * ssDiskRadius);
		let uvSamplePos: vec2f = snapToDepthTexelCenter(uv + (ssRadius * tap.xy) * uniform.uInvResolution);
		let level: f32 = clamp(floor(log2(ssRadius)) - kLog2LodRate, 0.0, uniform.uMaxLevel);
		let occlusionDepth: f32 = -getLinearScreenDepth(uvSamplePos);
		let p: vec3f = computeViewSpacePositionFromDepth(uvSamplePos, occlusionDepth);
		let v: vec3f = p - origin;
		let vv: f32 = dot(v, v);
		let vn: f32 = dot(v, normal);
		var w_val: f32 = max(0.0, 1.0 - vv * uniform.uInvRadiusSquared);
		w_val = w_val * w_val;
		w_val = w_val * step(vv * uniform.uMinHorizonAngleSineSquared, vn * vn);
		*occlusion_ptr = *occlusion_ptr + w_val * max(0.0, vn + origin.z * uniform.uBias) / (vv + uniform.uPeak2);
	}
	uniform uProjectionScaleRadius: f32;
	uniform uIntensity: f32;
	uniform uRandomize: f32;
	fn scalableAmbientObscurance(uv: vec2f, origin: vec3f, normal: vec3f) -> f32 {
		let noise: f32 = random(getFragCoord()) + uniform.uRandomize;
		var tapPosition: vec2f = startPosition(noise);
		let angleStep: mat2x2f = tapAngleStep();
		let ssDiskRadius: f32 = uniform.uProjectionScaleRadius / mix(-origin.z, 1.0, uniform.uOrthographic);
		var occlusion: f32 = 0.0;
		for (var i: i32 = 0; i < i32(uniform.uSampleCount.x); i = i + 1) {
			computeAmbientOcclusionSAO(&occlusion, f32(i), ssDiskRadius, uv, origin, normal, tapPosition, noise);
			tapPosition = angleStep * tapPosition;
		}
		return occlusion;
	}
	uniform uPower: f32;
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		let uv: vec2f = snapToDepthTexelCenter(input.uv0);
		let depth: f32 = -getLinearScreenDepth(uv);
		let origin: vec3f = computeViewSpacePositionFromDepth(uv, depth);
		let normal: vec3f = computeViewSpaceNormalDepth(origin, uv);
		var occlusion: f32 = 0.0;
		if (uniform.uIntensity > 0.0) {
			occlusion = scalableAmbientObscurance(uv, origin, normal);
		}
		var ao: f32 = max(0.0, 1.0 - occlusion * uniform.uIntensity);
		ao = pow(ao, uniform.uPower);
		output.color = vec4f(ao, ao, ao, 1.0);
		return output;
	}
`,co=class extends it{radius=5;intensity=1;power=1;sampleCount=10;minAngle=5;randomize=!1;ssaoTexture;_scale=1;_blueNoise=new de(19);_invResolution=new Float32Array(2);_positionParams=new Float32Array(2);_sampleCount=new Float32Array(2);_angleIncCosSin=new Float32Array(2);_ssaoTextureSizeInv=new Float32Array(2);constructor(e,t,n,r){super(e),this.sourceTexture=t,this.cameraComponent=n,E.get(e,ie).set(`ssaoPS`,oo),E.get(e,a).set(`ssaoPS`,so);let i=new Map,o=D.addScreenDepthChunkDefines(n.shaderParams,i);this.shader=D.createShader(e,{uniqueName:`SsaoShader${o}`,attributes:{aPosition:w},vertexChunk:`quadVS`,fragmentChunk:`ssaoPS`,fragmentDefines:i});let s=this.createRenderTarget(`SsaoFinalTexture`);this.ssaoTexture=s.colorBuffer,this.init(s,{resizeSource:this.sourceTexture});let c=new y(0,0,0,0);if(this.setClearColor(c),r){let t=this.createRenderTarget(`SsaoTempTexture`),r=new ao(e,s.colorBuffer,n,!0);r.init(t,{resizeSource:s.colorBuffer}),r.setClearColor(c);let i=new ao(e,t.colorBuffer,n,!1);i.init(s,{resizeSource:s.colorBuffer}),i.setClearColor(c),this.afterPasses.push(r),this.afterPasses.push(i)}let l=e.scope;this.ssaoTextureId=l.resolve(`ssaoTexture`),this.ssaoTextureSizeInvId=l.resolve(`ssaoTextureSizeInv`),this.positionParamsId=l.resolve(`uPositionParams`),this.orthographicId=l.resolve(`uOrthographic`),this.invResolutionId=l.resolve(`uInvResolution`),this.sampleCountId=l.resolve(`uSampleCount`),this.minHorizonAngleSineSquaredId=l.resolve(`uMinHorizonAngleSineSquared`),this.spiralTurnsId=l.resolve(`uSpiralTurns`),this.angleIncCosSinId=l.resolve(`uAngleIncCosSin`),this.maxLevelId=l.resolve(`uMaxLevel`),this.invRadiusSquaredId=l.resolve(`uInvRadiusSquared`),this.biasId=l.resolve(`uBias`),this.peak2Id=l.resolve(`uPeak2`),this.intensityId=l.resolve(`uIntensity`),this.powerId=l.resolve(`uPower`),this.projectionScaleRadiusId=l.resolve(`uProjectionScaleRadius`),this.randomizeId=l.resolve(`uRandomize`)}destroy(){if(this.renderTarget?.destroyTextureBuffers(),this.renderTarget?.destroy(),this.renderTarget=null,this.afterPasses.length>0){let e=this.afterPasses[0].renderTarget;e?.destroyTextureBuffers(),e?.destroy()}this.afterPasses.forEach(e=>e.destroy()),this.afterPasses.length=0,super.destroy()}set scale(e){this._scale=e,this.scaleX=e,this.scaleY=e}get scale(){return this._scale}createRenderTarget(e){return new ut({depth:!1,colorBuffer:mt.createDataTexture2D(this.device,e,1,1,52)})}execute(){let{sampleCount:e,minAngle:t,cameraComponent:n}=this,{width:r,height:i}=this.renderTarget.colorBuffer,a=n.camera.projectionMatrix.data,o=this._positionParams;o[0]=2/a[0],o[1]=2/a[5],this.positionParamsId.setValue(o),this.orthographicId.setValue(+(n.projection===1));let s=this._invResolution;s[0]=1/r,s[1]=1/i,this.invResolutionId.setValue(s);let c=this._sampleCount;c[0]=e,c[1]=1/e,this.sampleCountId.setValue(c);let l=Math.sin(t*x.DEG_TO_RAD);this.minHorizonAngleSineSquaredId.setValue(l*l);let u=1/(e-.5)*10*2*3.141,d=this.radius,f=.1*d,p=2*(f*2*3.141)*this.intensity/e,m=.5*i*a[5];this.spiralTurnsId.setValue(10);let h=this._angleIncCosSin;h[0]=Math.cos(u),h[1]=Math.sin(u),this.angleIncCosSinId.setValue(h),this.maxLevelId.setValue(0),this.invRadiusSquaredId.setValue(1/(d*d)),this.biasId.setValue(.001),this.peak2Id.setValue(f*f),this.intensityId.setValue(p),this.powerId.setValue(this.power),this.projectionScaleRadiusId.setValue(m*d),this.randomizeId.setValue(this.randomize?this._blueNoise.value():0),super.execute()}after(){this.ssaoTextureId.setValue(this.ssaoTexture);let e=this.sourceTexture,t=this._ssaoTextureSizeInv;t[0]=1/e.width,t[1]=1/e.height,this.ssaoTextureSizeInvId.setValue(t)}},lo=[fr],uo=[`prepassDepth`],fo=class extends ti{type=cr;blurEnabled=!0;randomize=!1;intensity=.5;radius=30;samples=12;power=6;minAngle=10;scale=1;_pass=null;_lighting=!1;constructor(e){super(e,`ssao`,{slot:`hdr`,glsl:to,wgsl:no,debugViews:[`ssao`]})}get active(){return this.enabled&&this.type!==`none`}get requires(){return this.type===`lighting`?uo:lo}buildKey(){return this.blurEnabled?`blur`:``}createPasses(e,t){let n=this.type===lr;this._lighting=n;let{cameraComponent:r}=this.cameraFrame,i=n?e.prepassDepth:e.depth;this._pass=new co(this.device,i.texture,r,this.blurEnabled),n?(r.shaderParams.ssaoEnabled=!0,t.preScene.push(this._pass)):t.postScene.push(this._pass)}destroyPasses(){this._pass?.destroy(),this._pass=null,this._lighting=!1}update(){let e=this._pass;e.intensity=this.intensity,e.power=this.power,e.radius=this.radius,e.sampleCount=this.samples,e.minAngle=this.minAngle,e.scale=this.scale,e.randomize=this.randomize,this.setUniform(`ssaoTexture`,e.ssaoTexture),this.setDefine(`SSAO_LIGHTING`,this._lighting)}},po=`
vec4 SampleTextureCatmullRom(TEXTURE_ACCEPT(tex), vec2 uv, vec2 texSize) {
	vec2 samplePos = uv * texSize;
	vec2 texPos1 = floor(samplePos - 0.5) + 0.5;
	vec2 f = samplePos - texPos1;
	vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
	vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
	vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
	vec2 w3 = f * f * (-0.5 + 0.5 * f);
	vec2 w12 = w1 + w2;
	vec2 offset12 = w2 / (w1 + w2);
	vec2 texPos0 = (texPos1 - 1.0) / texSize;
	vec2 texPos3 = (texPos1 + 2.0) / texSize;
	vec2 texPos12 = (texPos1 + offset12) / texSize;
	vec4 result = vec4(0.0);
	result += texture2DLod(tex, vec2(texPos0.x, texPos0.y), 0.0) * w0.x * w0.y;
	result += texture2DLod(tex, vec2(texPos12.x, texPos0.y), 0.0) * w12.x * w0.y;
	result += texture2DLod(tex, vec2(texPos3.x, texPos0.y), 0.0) * w3.x * w0.y;
	result += texture2DLod(tex, vec2(texPos0.x, texPos12.y), 0.0) * w0.x * w12.y;
	result += texture2DLod(tex, vec2(texPos12.x, texPos12.y), 0.0) * w12.x * w12.y;
	result += texture2DLod(tex, vec2(texPos3.x, texPos12.y), 0.0) * w3.x * w12.y;
	result += texture2DLod(tex, vec2(texPos0.x, texPos3.y), 0.0) * w0.x * w3.y;
	result += texture2DLod(tex, vec2(texPos12.x, texPos3.y), 0.0) * w12.x * w3.y;
	result += texture2DLod(tex, vec2(texPos3.x, texPos3.y), 0.0) * w3.x * w3.y;
	return result;
}
`,mo=`
fn SampleTextureCatmullRom(tex: texture_2d<f32>, texSampler: sampler, uv: vec2f, texSize: vec2f) -> vec4f {
	let samplePos: vec2f = uv * texSize;
	let texPos1: vec2f = floor(samplePos - 0.5) + 0.5;
	let f: vec2f = samplePos - texPos1;
	let w0: vec2f = f * (-0.5 + f * (1.0 - 0.5 * f));
	let w1: vec2f = 1.0 + f * f * (-2.5 + 1.5 * f);
	let w2: vec2f = f * (0.5 + f * (2.0 - 1.5 * f));
	let w3: vec2f = f * f * (-0.5 + 0.5 * f);
	let w12: vec2f = w1 + w2;
	let offset12: vec2f = w2 / w12;
	let texPos0: vec2f = (texPos1 - 1.0) / texSize;
	let texPos3: vec2f = (texPos1 + 2.0) / texSize;
	let texPos12: vec2f = (texPos1 + offset12) / texSize;
	var result: vec4f = vec4f(0.0);
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos0.x, texPos0.y), 0.0) * w0.x * w0.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos12.x, texPos0.y), 0.0) * w12.x * w0.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos3.x, texPos0.y), 0.0) * w3.x * w0.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos0.x, texPos12.y), 0.0) * w0.x * w12.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos12.x, texPos12.y), 0.0) * w12.x * w12.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos3.x, texPos12.y), 0.0) * w3.x * w12.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos0.x, texPos3.y), 0.0) * w0.x * w3.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos12.x, texPos3.y), 0.0) * w12.x * w3.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos3.x, texPos3.y), 0.0) * w3.x * w3.y;
	return result;
}
`,ho=`
	#include  "sampleCatmullRomPS"
	#include  "reversibleTonemapPS"
	#include  "screenDepthPS"
	uniform sampler2D sourceTexture;
	uniform sampler2D historyTexture;
	uniform mat4 matrix_viewProjectionPrevious;
	uniform mat4 matrix_viewProjectionInverse;
	uniform float taaExposure;
	uniform vec4 jitters;
	uniform vec2 textureSize;
	uniform vec2 historySize;
	varying vec2 uv0;
	const float TAA_MOTION_BLEND = 0.5;
	const float TAA_MOTION_PIXELS = 32.0;
	vec2 reproject(vec2 uv, float depth) {
		depth = depth * 2.0 - 1.0;
		vec4 ndc = vec4(uv * 2.0 - 1.0, depth, 1.0);
		ndc.xy -= jitters.xy;
		vec4 worldPosition = matrix_viewProjectionInverse * ndc;
		worldPosition /= worldPosition.w;
		vec4 screenPrevious = matrix_viewProjectionPrevious * worldPosition;
		return (screenPrevious.xy / screenPrevious.w + jitters.zw) * 0.5 + 0.5;
	}
	vec3 colorClampPremul(vec2 uv, vec3 historyPremul) {
		vec3 minPremul = vec3(9999.0);
		vec3 maxPremul = vec3(-9999.0);
		for(float x = -1.0; x <= 1.0; ++x) {
			for(float y = -1.0; y <= 1.0; ++y) {
				vec4 s = texture2D(sourceTexture, uv + vec2(x, y) / textureSize);
				vec3 premul = s.rgb * s.a;
				minPremul = min(minPremul, premul);
				maxPremul = max(maxPremul, premul);
			}
		}
		return clamp(historyPremul, minPremul, maxPremul);
	}
	#ifdef TAA_UPSCALE
		vec4 upscaleCurrent(vec2 uv, out float weight, out vec3 minPremul, out vec3 maxPremul) {
			vec2 position = uv * textureSize;
			vec2 jitter = jitters.xy * 0.5 * textureSize;
			vec2 nearest = floor(position - jitter);
			float scale = historySize.x / textureSize.x;
			vec4 sum = vec4(0.0);
			float sumWeight = 0.0;
			vec4 nearestColor = vec4(0.0);
			weight = 0.0;
			minPremul = vec3(9999.0);
			maxPremul = vec3(-9999.0);
			for (float x = -1.0; x <= 1.0; ++x) {
				for (float y = -1.0; y <= 1.0; ++y) {
					vec2 texel = nearest + vec2(x, y);
					vec4 s = texture2DLod(sourceTexture, (texel + 0.5) / textureSize, 0.0);
					vec3 premul = s.rgb * s.a;
					minPremul = min(minPremul, premul);
					maxPremul = max(maxPremul, premul);
					if (x == 0.0 && y == 0.0) {
						nearestColor = s;
					}
					vec2 d = (texel + 0.5 + jitter - position) * scale;
					float w = exp(-2.29 * dot(d, d));
					sum += s * w;
					sumWeight += w;
					weight = max(weight, w);
				}
			}
			return sumWeight > 1e-4 ? sum / sumWeight : nearestColor;
		}
	#endif
	void main()
	{
		#ifdef TAA_UPSCALE
			float currentWeight;
			vec3 minPremul;
			vec3 maxPremul;
			vec4 srcColor = upscaleCurrent(uv0, currentWeight, minPremul, maxPremul);
		#else
			vec4 srcColor = texture2D(sourceTexture, uv0);
		#endif
		float linearDepth = getLinearScreenDepth(uv0);
		float depth = delinearizeDepth(linearDepth);
		vec2 historyUv = reproject(uv0, depth);
		#ifdef QUALITY_HIGH
			vec4 historySample = SampleTextureCatmullRom(TEXTURE_PASS(historyTexture), historyUv, historySize);
		#else
			vec4 historySample = texture2D(historyTexture, historyUv);
		#endif
		vec3 historyPremul = historySample.rgb * historySample.a;
		vec3 srcPremul = srcColor.rgb * srcColor.a;
		#ifdef TAA_UPSCALE
			vec3 historyPremulClamped = clamp(historyPremul, minPremul, maxPremul);
			float blend = 0.1 * currentWeight;
		#else
			vec3 historyPremulClamped = colorClampPremul(uv0, historyPremul);
			float blend = 0.05;
		#endif
		float motion = length((uv0 - historyUv) * historySize);
		blend = mix(blend, max(blend, TAA_MOTION_BLEND), clamp(motion / TAA_MOTION_PIXELS, 0.0, 1.0));
		float mixFactor = (historyUv.x < 0.0 || historyUv.x > 1.0 || historyUv.y < 0.0 || historyUv.y > 1.0) ?
			1.0 : blend;
		float e = max(taaExposure, 1e-6);
		vec3 mixedPremul = reversibleTonemapInverse(mix(reversibleTonemap(historyPremulClamped * e), reversibleTonemap(srcPremul * e), mixFactor)) / e;
		float a = srcColor.a;
		const float UNPREMUL_EPS = 1.0 / 255.0;
		vec3 rgbStraight = (a > UNPREMUL_EPS) ? (mixedPremul / a) : srcColor.rgb;
		gl_FragColor = vec4(rgbStraight, a);
	}
`,go=`
	#include "sampleCatmullRomPS"
	#include "reversibleTonemapPS"
	#include "screenDepthPS"
	var sourceTexture: texture_2d<f32>;
	var sourceTextureSampler: sampler;
	var historyTexture: texture_2d<f32>;
	var historyTextureSampler: sampler;
	uniform matrix_viewProjectionPrevious: mat4x4f;
	uniform matrix_viewProjectionInverse: mat4x4f;
	uniform taaExposure: f32;
	uniform jitters: vec4f;
	uniform textureSize: vec2f;
	uniform historySize: vec2f;
	varying uv0: vec2f;
	const TAA_MOTION_BLEND: f32 = 0.5;
	const TAA_MOTION_PIXELS: f32 = 32.0;
	fn reproject(uv_in: vec2f, depth: f32) -> vec2f {
		var uv = vec2f(uv_in.x, 1.0 - uv_in.y);
		var ndc = vec4f(uv * 2.0 - 1.0, depth, 1.0);
		ndc = vec4f(ndc.xy - uniform.jitters.xy, ndc.zw);
		var worldPosition = uniform.matrix_viewProjectionInverse * ndc;
		worldPosition = worldPosition / worldPosition.w;
		let screenPrevious = uniform.matrix_viewProjectionPrevious * worldPosition;
		var result = (screenPrevious.xy / screenPrevious.w + uniform.jitters.zw) * 0.5 + 0.5;
		result.y = 1.0 - result.y;
		return result;
	}
	fn colorClampPremul(uv: vec2f, historyPremul: vec3f) -> vec3f {
		var minPremul = vec3f(9999.0);
		var maxPremul = vec3f(-9999.0);
		for (var ix: i32 = -1; ix <= 1; ix = ix + 1) {
			for (var iy: i32 = -1; iy <= 1; iy = iy + 1) {
				let s = textureSample(sourceTexture, sourceTextureSampler, uv + vec2f(f32(ix), f32(iy)) / uniform.textureSize);
				let premul = s.rgb * s.a;
				minPremul = min(minPremul, premul);
				maxPremul = max(maxPremul, premul);
			}
		}
		return clamp(historyPremul, minPremul, maxPremul);
	}
	#ifdef TAA_UPSCALE
		struct UpscaleSample {
			color: vec4f,
			weight: f32,
			minPremul: vec3f,
			maxPremul: vec3f
		};
		fn upscaleCurrent(uv: vec2f) -> UpscaleSample {
			let position = uv * uniform.textureSize;
			let jitter = vec2f(uniform.jitters.x, -uniform.jitters.y) * 0.5 * uniform.textureSize;
			let nearest = floor(position - jitter);
			let scale = uniform.historySize.x / uniform.textureSize.x;
			var result: UpscaleSample;
			var sum = vec4f(0.0);
			var sumWeight: f32 = 0.0;
			var nearestColor = vec4f(0.0);
			result.weight = 0.0;
			result.minPremul = vec3f(9999.0);
			result.maxPremul = vec3f(-9999.0);
			for (var ix: i32 = -1; ix <= 1; ix = ix + 1) {
				for (var iy: i32 = -1; iy <= 1; iy = iy + 1) {
					let texel = nearest + vec2f(f32(ix), f32(iy));
					let s = textureSampleLevel(sourceTexture, sourceTextureSampler, (texel + 0.5) / uniform.textureSize, 0.0);
					let premul = s.rgb * s.a;
					result.minPremul = min(result.minPremul, premul);
					result.maxPremul = max(result.maxPremul, premul);
					if (ix == 0 && iy == 0) {
						nearestColor = s;
					}
					let d = (texel + 0.5 + jitter - position) * scale;
					let w = exp(-2.29 * dot(d, d));
					sum = sum + s * w;
					sumWeight = sumWeight + w;
					result.weight = max(result.weight, w);
				}
			}
			result.color = select(nearestColor, sum / max(sumWeight, 1e-6), sumWeight > 1e-4);
			return result;
		}
	#endif
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		#ifdef TAA_UPSCALE
			let upscaled = upscaleCurrent(uv0);
			let srcColor = upscaled.color;
		#else
			let srcColor = textureSample(sourceTexture, sourceTextureSampler, uv0);
		#endif
		let linearDepth = getLinearScreenDepth(uv0);
		let depth = delinearizeDepth(linearDepth);
		let historyUv = reproject(uv0, depth);
		#ifdef QUALITY_HIGH
			var historySample: vec4f = SampleTextureCatmullRom(historyTexture, historyTextureSampler, historyUv, uniform.historySize);
		#else
			var historySample: vec4f = textureSample(historyTexture, historyTextureSampler, historyUv);
		#endif
		let historyPremul = historySample.rgb * historySample.a;
		let srcPremul = srcColor.rgb * srcColor.a;
		#ifdef TAA_UPSCALE
			let historyPremulClamped = clamp(historyPremul, upscaled.minPremul, upscaled.maxPremul);
			let baseBlend = 0.1 * upscaled.weight;
		#else
			let historyPremulClamped = colorClampPremul(uv0, historyPremul);
			let baseBlend: f32 = 0.05;
		#endif
		let motion = length((uv0 - historyUv) * uniform.historySize);
		let blend = mix(baseBlend, max(baseBlend, TAA_MOTION_BLEND), clamp(motion / TAA_MOTION_PIXELS, 0.0, 1.0));
		let mixFactor_condition = historyUv.x < 0.0 || historyUv.x > 1.0 || historyUv.y < 0.0 || historyUv.y > 1.0;
		let mixFactor = select(blend, 1.0, mixFactor_condition);
		let e = max(uniform.taaExposure, 1e-6);
		let mixedPremul = reversibleTonemapInverse(mix(reversibleTonemap(historyPremulClamped * e), reversibleTonemap(srcPremul * e), mixFactor)) / e;
		let a = srcColor.a;
		let UNPREMUL_EPS = 1.0 / 255.0;
		let rgbStraight = select(srcColor.rgb, mixedPremul / a, a > UNPREMUL_EPS);
		output.color = vec4f(rgbStraight, a);
		return output;
	}
`,_o=class extends it{historyIndex=0;historyTexture=null;historyTextures=[];historyRenderTargets=[];sourceTexture=null;upscale=!1;toneMapping=0;constructor(e,t,n={}){super(e),this.cameraComponent=t,this.upscale=n.upscale??!1,E.get(e,ie).set(`sampleCatmullRomPS`,po),E.get(e,a).set(`sampleCatmullRomPS`,mo),E.get(e,ie).set(`taaResolvePS`,ho),E.get(e,a).set(`taaResolvePS`,go);let r=new Map;r.set(`QUALITY_HIGH`,!0),this.upscale&&r.set(`TAA_UPSCALE`,!0);let{depth:i}=n,o;i?(i.defines.forEach((e,t)=>r.set(t,e)),o=i.key):o=D.addScreenDepthChunkDefines(t.shaderParams,r),this.shader=D.createShader(e,{uniqueName:`TaaResolveShader${this.upscale?`Upscale`:``}${o}`,attributes:{aPosition:w},vertexChunk:`quadVS`,fragmentChunk:`taaResolvePS`,fragmentDefines:r});let{scope:s}=e;this.sourceTextureId=s.resolve(`sourceTexture`),this.textureSizeId=s.resolve(`textureSize`),this.textureSize=new Float32Array(2),this.historySizeId=s.resolve(`historySize`),this.historySize=new Float32Array(2),this.historyTextureId=s.resolve(`historyTexture`),this.viewProjPrevId=s.resolve(`matrix_viewProjectionPrevious`),this.viewProjInvId=s.resolve(`matrix_viewProjectionInverse`),this.jittersId=s.resolve(`jitters`),this.cameraParams=new Float32Array(4),this.cameraParamsId=s.resolve(`camera_params`),this.exposureId=s.resolve(`exposure`),this.taaExposureId=s.resolve(`taaExposure`),this.setup(n.format??7)}destroy(){this.historyRenderTargets.forEach(e=>{e.destroyTextureBuffers(),e.destroy()}),this.historyRenderTargets.length=0,this.historyTextures.length=0,this.historyTexture=null,this.renderTarget=null,this.sourceTexture=null,super.destroy()}setup(e){let t=this.device.getRenderableHdrFormat([12,14],!0)??e;for(let e=0;e<2;++e)this.historyTextures[e]=new mt(this.device,{name:`TAA-History-${e}`,width:4,height:4,format:t,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1}),this.historyRenderTargets[e]=new ut({colorBuffer:this.historyTextures[e],depth:!1});this.historyTexture=this.historyTextures[0],this.init(this.historyRenderTargets[0],{resizeSource:this.upscale?this.cameraComponent.renderTarget:null})}setSourceTexture(e){this.sourceTexture=e,this.upscale||(this.resizeSource=e)}before(){let e=this.historyTextures[1-this.historyIndex];this.sourceTextureId.setValue(this.sourceTexture),this.historyTextureId.setValue(e),this.textureSize[0]=this.sourceTexture.width,this.textureSize[1]=this.sourceTexture.height,this.textureSizeId.setValue(this.textureSize),this.historySize[0]=e.width,this.historySize[1]=e.height,this.historySizeId.setValue(this.historySize);let t=this.cameraComponent.camera;this.viewProjPrevId.setValue(t._viewProjPrevious.data),this.viewProjInvId.setValue(t._viewProjInverse.data),this.jittersId.setValue(t._jitters),this.cameraParamsId.setValue(t.fillShaderParams(this.cameraParams)),this.taaExposureId.setValue(this.toneMapping===6?1:this.exposureId.value??1)}update(){return this.historyIndex=1-this.historyIndex,this.historyTexture=this.historyTextures[this.historyIndex],this.renderTarget=this.historyRenderTargets[this.historyIndex],this.historyTexture}},es=class extends ti{enabled=!1;jitter=1;upscale=!1;_pass=null;_upscale=!1;constructor(e){super(e,`taa`,{requires:[fr]})}get cameraJitter(){return this.jitter}buildKey(){return`${this.upscale}`}createPasses(e,t){let{cameraFrame:n}=this;this._upscale=this.upscale,this._pass=new _o(this.device,n.cameraComponent,{upscale:this.upscale,format:n.hdrFormat,depth:e.depth}),t.resolve.push(this._pass)}destroyPasses(){this._pass?.destroy(),this._pass=null,this._upscale=!1}update(){this._pass.toneMapping=this.cameraFrame.rendering.toneMapping}resolveScene(e){let t=this._pass;if(t.setSourceTexture(e.texture),e.texture=t.update(),this._upscale){let n=t.cameraComponent.renderTarget??t.device.backBuffer;e.width=n.width,e.height=n.height}}},ts=`
	uniform vec4 vignetterParams;
	uniform vec3 vignetteColor;
	
	float dVignette;
	
	float calcVignette(vec2 uv) {
		float inner = vignetterParams.x;
		float outer = vignetterParams.y;
		float curvature = vignetterParams.z;
		float intensity = vignetterParams.w;
		vec2 curve = pow(abs(uv * 2.0 -1.0), vec2(1.0 / curvature));
		float edge = pow(length(curve), curvature);
		dVignette = 1.0 - intensity * smoothstep(inner, outer, edge);
		return dVignette;
	}
	vec3 applyVignette(vec3 color, vec2 uv) {
		return mix(vignetteColor, color, calcVignette(uv));
	}
	vec3 debugVignette() {
		return vec3(dVignette);
	}
`,ns=`
	uniform vignetterParams: vec4f;
	uniform vignetteColor: vec3f;
	
	var<private> dVignette: f32;
	
	fn calcVignette(uv: vec2f) -> f32 {
		let inner = uniform.vignetterParams.x;
		let outer = uniform.vignetterParams.y;
		let curvature = uniform.vignetterParams.z;
		let intensity = uniform.vignetterParams.w;
		let curve = pow(abs(uv * 2.0 - 1.0), vec2f(1.0 / curvature));
		let edge = pow(length(curve), curvature);
		dVignette = 1.0 - intensity * smoothstep(inner, outer, edge);
		return dVignette;
	}
	fn applyVignette(color: vec3f, uv: vec2f) -> vec3f {
		return mix(uniform.vignetteColor, color, calcVignette(uv));
	}
	fn debugVignette() -> vec3f {
		return vec3f(dVignette);
	}
`,rs=class extends ti{intensity=0;inner=.5;outer=1;curvature=.5;color=new y(0,0,0);_params=new Float32Array(4);_color=new Float32Array(3);constructor(e){super(e,`vignette`,{slot:`ldr`,glsl:ts,wgsl:ns,debugViews:[`vignette`]})}get active(){return this.enabled&&this.intensity>0}update(){let e=this._params;e[0]=this.inner,e[1]=this.outer,e[2]=this.curvature,e[3]=this.intensity,this.setUniform(`vignetterParams`,e);let{color:t,_color:n}=this;n[0]=t.r,n[1]=t.g,n[2]=t.b,this.setUniform(`vignetteColor`,n)}},is=`
	#include "screenDepthPS"
	varying vec2 uv0;
	uniform vec3 uFogCameraPos;
	uniform vec3 uFogCameraFwd;
	uniform mat4 uFogInvView;
	uniform vec2 uFogProjScale;
	uniform vec3 uFogTint;
	uniform vec3 uFogLightColor;
	uniform vec3 uFogLightDir;
	uniform vec3 uFogAmbient;
	uniform vec4 uFogParams;
	uniform vec4 uFogScatterParams;
	uniform float uFogExtinction;
	#ifdef FOG_SHADOWS
		uniform mat4 uFogShadowMatrixPalette[4];
		uniform vec4 uFogShadowCascadeDistances;
		uniform vec4 uFogShadowParams;
		#ifdef FOG_SHADOW_PCF
			uniform sampler2DShadow uFogShadowMap;
		#else
			uniform sampler2D uFogShadowMap;
		#endif
		#ifdef FOG_SHADOW_VSM
			float saturate(float x) {
				return clamp(x, 0.0, 1.0);
			}
			#include "shadowEVSMExponentPS"
			#include "shadowEVSMPS"
			#ifdef FOG_SHADOW_VSM_32F
				const float fogVsmExponent = VSM_EXPONENT_32F;
			#else
				const float fogVsmExponent = VSM_EXPONENT_16F;
			#endif
		#endif
		float sampleFogShadow(vec3 worldPos, float viewDepth) {
			if (viewDepth >= uFogShadowParams.w) return 1.0;
			vec4 comparisons = step(uFogShadowCascadeDistances, vec4(viewDepth));
			int cascadeIndex = int(min(dot(comparisons, vec4(1.0)), uFogShadowParams.x - 1.0));
			vec3 shadowCoord = (uFogShadowMatrixPalette[cascadeIndex] * vec4(worldPos, 1.0)).xyz;
			float z = min(shadowCoord.z - uFogShadowParams.y, 0.9999);
			#if defined(FOG_SHADOW_PCF)
				return textureShadow(uFogShadowMap, vec3(shadowCoord.xy, z));
			#elif defined(FOG_SHADOW_VSM)
				vec3 moments = texture2DLod(uFogShadowMap, shadowCoord.xy, 0.0).xyz;
				return calculateEVSM(moments, z, uFogShadowParams.z, fogVsmExponent);
			#else
				return step(z, texture2D(uFogShadowMap, shadowCoord.xy).r);
			#endif
		}
	#endif
	float fogNoise(vec2 fragCoord) {
		const vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
		return fract(magic.z * fract(dot(fragCoord, magic.xy)));
	}
	float fogPhase(float cosTheta, float g) {
		float g2 = g * g;
		float denom = 1.0 + g2 - 2.0 * g * cosTheta;
		return (1.0 - g2) / (12.56637 * denom * sqrt(denom));
	}
	void main() {
		vec2 ndcUV = uv0;
		#ifdef WEBGPU
			ndcUV.y = 1.0 - ndcUV.y;
		#endif
		vec2 ndc = ndcUV * 2.0 - 1.0;
		vec3 rayDir = normalize((uFogInvView * vec4(ndc * uFogProjScale, -1.0, 0.0)).xyz);
		float rayDot = max(dot(rayDir, uFogCameraFwd), 0.001);
		float rayLength = min(getLinearScreenDepth(uv0) / rayDot, uFogParams.w);
		float stepCount = uFogScatterParams.y;
		float dt = rayLength / stepCount;
		float noise = fract(fogNoise(gl_FragCoord.xy) + uFogScatterParams.z);
		vec3 sunLight = uFogLightColor * fogPhase(dot(rayDir, uFogLightDir), uFogScatterParams.x);
		vec3 inscatter = vec3(0.0);
		float transmittance = 1.0;
		for (float i = 0.0; i < stepCount; i += 1.0) {
			float t = (i + noise) * dt;
			vec3 pos = uFogCameraPos + rayDir * t;
			float density = uFogParams.x * exp(-uFogParams.z * max(pos.y - uFogParams.y, 0.0));
			float shadow = 1.0;
			#ifdef FOG_SHADOWS
				shadow = mix(1.0, sampleFogShadow(pos, t * rayDot), uFogScatterParams.w);
			#endif
			vec3 radiance = sunLight * shadow + uFogAmbient;
			inscatter += transmittance * uFogTint * radiance * (density * dt);
			transmittance *= exp(-uFogExtinction * density * dt);
			if (transmittance < 0.005) break;
		}
		gl_FragColor = vec4(inscatter, transmittance);
	}
`,as=`
	#include "screenDepthPS"
	varying uv0: vec2f;
	uniform uFogCameraPos: vec3f;
	uniform uFogCameraFwd: vec3f;
	uniform uFogInvView: mat4x4f;
	uniform uFogProjScale: vec2f;
	uniform uFogTint: vec3f;
	uniform uFogLightColor: vec3f;
	uniform uFogLightDir: vec3f;
	uniform uFogAmbient: vec3f;
	uniform uFogParams: vec4f;
	uniform uFogScatterParams: vec4f;
	uniform uFogExtinction: f32;
	#ifdef FOG_SHADOWS
		uniform uFogShadowMatrixPalette: array<mat4x4f, 4>;
		uniform uFogShadowCascadeDistances: vec4f;
		uniform uFogShadowParams: vec4f;
		#ifdef FOG_SHADOW_PCF
			var uFogShadowMap: texture_depth_2d;
			var uFogShadowMapSampler: sampler_comparison;
		#else
			var uFogShadowMap: texture_2d<f32>;
			var uFogShadowMapSampler: sampler;
		#endif
		#ifdef FOG_SHADOW_VSM
			#include "shadowEVSMExponentPS"
			#include "shadowEVSMPS"
			#ifdef FOG_SHADOW_VSM_32F
				const fogVsmExponent: f32 = VSM_EXPONENT_32F;
			#else
				const fogVsmExponent: f32 = VSM_EXPONENT_16F;
			#endif
		#endif
		fn sampleFogShadow(worldPos: vec3f, viewDepth: f32) -> f32 {
			if (viewDepth >= uniform.uFogShadowParams.w) {
				return 1.0;
			}
			let comparisons: vec4f = step(uniform.uFogShadowCascadeDistances, vec4f(viewDepth));
			let cascadeIndex: i32 = i32(min(dot(comparisons, vec4f(1.0)), uniform.uFogShadowParams.x - 1.0));
			let shadowCoord: vec3f = (uniform.uFogShadowMatrixPalette[cascadeIndex] * vec4f(worldPos, 1.0)).xyz;
			let z: f32 = min(shadowCoord.z - uniform.uFogShadowParams.y, 0.9999);
			#if defined(FOG_SHADOW_PCF)
				return textureSampleCompareLevel(uFogShadowMap, uFogShadowMapSampler, shadowCoord.xy, z);
			#elif defined(FOG_SHADOW_VSM)
				let moments: vec3f = textureSampleLevel(uFogShadowMap, uFogShadowMapSampler, shadowCoord.xy, 0.0).xyz;
				return calculateEVSM(moments, z, uniform.uFogShadowParams.z, fogVsmExponent);
			#else
				return step(z, textureSampleLevel(uFogShadowMap, uFogShadowMapSampler, shadowCoord.xy, 0.0).r);
			#endif
		}
	#endif
	fn fogNoise(fragCoord: vec2f) -> f32 {
		const magic: vec3f = vec3f(0.06711056, 0.00583715, 52.9829189);
		return fract(magic.z * fract(dot(fragCoord, magic.xy)));
	}
	fn fogPhase(cosTheta: f32, g: f32) -> f32 {
		let g2: f32 = g * g;
		let denom: f32 = 1.0 + g2 - 2.0 * g * cosTheta;
		return (1.0 - g2) / (12.56637 * denom * sqrt(denom));
	}
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		let ndcUV: vec2f = vec2f(input.uv0.x, 1.0 - input.uv0.y);
		let ndc: vec2f = ndcUV * 2.0 - 1.0;
		let rayDir: vec3f = normalize((uniform.uFogInvView * vec4f(ndc * uniform.uFogProjScale, -1.0, 0.0)).xyz);
		let rayDot: f32 = max(dot(rayDir, uniform.uFogCameraFwd), 0.001);
		let rayLength: f32 = min(getLinearScreenDepth(input.uv0) / rayDot, uniform.uFogParams.w);
		let stepCount: f32 = uniform.uFogScatterParams.y;
		let dt: f32 = rayLength / stepCount;
		let noise: f32 = fract(fogNoise(pcPosition.xy) + uniform.uFogScatterParams.z);
		let sunLight: vec3f = uniform.uFogLightColor * fogPhase(dot(rayDir, uniform.uFogLightDir), uniform.uFogScatterParams.x);
		var inscatter: vec3f = vec3f(0.0);
		var transmittance: f32 = 1.0;
		for (var i: f32 = 0.0; i < stepCount; i += 1.0) {
			let t: f32 = (i + noise) * dt;
			let pos: vec3f = uniform.uFogCameraPos + rayDir * t;
			let density: f32 = uniform.uFogParams.x * exp(-uniform.uFogParams.z * max(pos.y - uniform.uFogParams.y, 0.0));
			var shadow: f32 = 1.0;
			#ifdef FOG_SHADOWS
				shadow = mix(1.0, sampleFogShadow(pos, t * rayDot), uniform.uFogScatterParams.w);
			#endif
			let radiance: vec3f = sunLight * shadow + uniform.uFogAmbient;
			inscatter += transmittance * uniform.uFogTint * radiance * (density * dt);
			transmittance *= exp(-uniform.uFogExtinction * density * dt);
			if (transmittance < 0.005) {
				break;
			}
		}
		output.color = vec4f(inscatter, transmittance);
		return output;
	}
`,os=`
	#include "screenDepthPS"
	varying vec2 uv0;
	uniform sampler2D uFogTexture;
	uniform vec4 uFogTextureSize;
	void main() {
		float depth = getLinearScreenDepth(uv0);
		vec2 texel = uv0 * uFogTextureSize.xy - 0.5;
		vec2 base = (floor(texel) + 0.5) * uFogTextureSize.zw;
		vec2 f = fract(texel);
		vec2 uvs[4];
		uvs[0] = base;
		uvs[1] = base + vec2(uFogTextureSize.z, 0.0);
		uvs[2] = base + vec2(0.0, uFogTextureSize.w);
		uvs[3] = base + uFogTextureSize.zw;
		vec4 bilinear = vec4((1.0 - f.x) * (1.0 - f.y), f.x * (1.0 - f.y), (1.0 - f.x) * f.y, f.x * f.y);
		vec4 sum = vec4(0.0);
		float sumWeight = 0.0;
		for (int i = 0; i < 4; i++) {
			float sampleDepth = getLinearScreenDepth(uvs[i]);
			float w = bilinear[i] / (1.0 + 16.0 * abs(sampleDepth - depth) / max(depth, 0.001));
			sum += texture2D(uFogTexture, uvs[i]) * w;
			sumWeight += w;
		}
		gl_FragColor = sum / max(sumWeight, 0.0001);
	}
`,ss=`
	#include "screenDepthPS"
	varying uv0: vec2f;
	var uFogTexture: texture_2d<f32>;
	var uFogTextureSampler: sampler;
	uniform uFogTextureSize: vec4f;
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		let depth: f32 = getLinearScreenDepth(input.uv0);
		let texel: vec2f = input.uv0 * uniform.uFogTextureSize.xy - 0.5;
		let base: vec2f = (floor(texel) + 0.5) * uniform.uFogTextureSize.zw;
		let f: vec2f = fract(texel);
		var uvs: array<vec2f, 4>;
		uvs[0] = base;
		uvs[1] = base + vec2f(uniform.uFogTextureSize.z, 0.0);
		uvs[2] = base + vec2f(0.0, uniform.uFogTextureSize.w);
		uvs[3] = base + uniform.uFogTextureSize.zw;
		let bilinear: vec4f = vec4f((1.0 - f.x) * (1.0 - f.y), f.x * (1.0 - f.y), (1.0 - f.x) * f.y, f.x * f.y);
		var sum: vec4f = vec4f(0.0);
		var sumWeight: f32 = 0.0;
		for (var i: i32 = 0; i < 4; i += 1) {
			let sampleDepth: f32 = getLinearScreenDepth(uvs[i]);
			let w: f32 = bilinear[i] / (1.0 + 16.0 * abs(sampleDepth - depth) / max(depth, 0.001));
			sum += textureSampleLevel(uFogTexture, uFogTextureSampler, uvs[i], 0.0) * w;
			sumWeight += w;
		}
		output.color = sum / max(sumWeight, 0.0001);
		return output;
	}
`,cs=`
	#include "screenDepthPS"
	#include "clusteredLightUtilsPS"
	float square(float x) {
		return x * x;
	}
	float saturate(float x) {
		return clamp(x, 0.0, 1.0);
	}
	#include "falloffInvSquaredPS"
	#include "falloffLinearPS"
	#include "spotPS"
	#ifdef VOL_COOKIES
		#include "clusteredLightCookiesPS"
	#endif
	varying vec2 uv0;
	uniform vec3 uVolCameraPos;
	uniform vec3 uVolCameraFwd;
	uniform mat4 uVolInvView;
	uniform vec2 uVolProjScale;
	uniform vec3 uVolTint;
	uniform vec4 uVolFogParams;
	uniform vec4 uVolMarchParams;
	uniform vec4 uVolLightPosRange;
	uniform vec4 uVolLightSphere;
	uniform vec3 uVolLightColor;
	uniform vec4 uVolLightDir;
	uniform vec4 uVolLightSpot;
	uniform vec4 uVolLightAtten;
	#if defined(VOL_SHADOWS) || defined(VOL_COOKIES)
		uniform mat4 uVolLightProjMatrix;
		uniform vec4 uVolLightAtlas;
		uniform vec2 shadowAtlasParams;
	#endif
	#ifdef VOL_SHADOWS
		uniform sampler2DShadow shadowAtlasTexture;
		float volSampleShadow(vec3 pos, vec3 lightVec, float spiral) {
			vec2 tapOffset = vec2(cos(spiral), sin(spiral)) / shadowAtlasParams.x;
			if (uVolLightDir.w > 0.0) {
				vec4 projPos = uVolLightProjMatrix * vec4(pos, 1.0);
				vec3 shadowCoord = projPos.xyz / projPos.w;
				return textureShadow(shadowAtlasTexture, vec3(shadowCoord.xy + tapOffset, shadowCoord.z));
			}
			vec2 uv = getCubemapAtlasCoordinates(uVolLightAtlas.xyz, shadowAtlasParams.y, shadowAtlasParams.x, lightVec);
			float shadowZ = length(lightVec) / uVolLightPosRange.w + uVolLightAtlas.w;
			return textureShadow(shadowAtlasTexture, vec3(uv + tapOffset, shadowZ));
		}
	#endif
	#ifdef VOL_COOKIES
		uniform sampler2D cookieAtlasTexture;
		uniform vec4 uVolLightCookieChannel;
		vec3 volSampleCookie(vec3 pos, vec3 lightVec) {
			if (uVolLightDir.w > 0.0) {
				return getCookie2DClustered(TEXTURE_PASS(cookieAtlasTexture), uVolLightProjMatrix, pos,
					uVolLightSpot.w, uVolLightCookieChannel);
			}
			return getCookieCubeClustered(TEXTURE_PASS(cookieAtlasTexture), lightVec, uVolLightSpot.w,
				uVolLightCookieChannel, shadowAtlasParams.x, shadowAtlasParams.y, uVolLightAtlas.xyz);
		}
	#endif
	float fogNoise(vec2 fragCoord) {
		const vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
		return fract(magic.z * fract(dot(fragCoord, magic.xy)));
	}
	float fogPhase(float cosTheta, float g) {
		float g2 = g * g;
		float denom = 1.0 + g2 - 2.0 * g * cosTheta;
		return (1.0 - g2) / (12.56637 * denom * sqrt(denom));
	}
	float volFogSegmentDepth(float s0, float s1, float h0, float rayDirY) {
		if (s1 <= s0) return 0.0;
		float density = uVolFogParams.x;
		float falloff = uVolFogParams.z;
		float hMid = h0 + rayDirY * (s0 + s1) * 0.5;
		if (hMid <= 0.0) {
			return density * (s1 - s0);
		}
		float scale = falloff * rayDirY;
		if (abs(scale) < 1e-6) {
			return density * exp(-falloff * hMid) * (s1 - s0);
		}
		return density * (exp(-falloff * (h0 + rayDirY * s0)) - exp(-falloff * (h0 + rayDirY * s1))) / scale;
	}
	vec2 volClipCone(vec2 span, float root, float gradient, float axial) {
		if (axial < 0.0) return span;
		return gradient > 0.0 ? vec2(max(span.x, root), span.y) : vec2(span.x, min(span.y, root));
	}
	float volFogOpticalDepth(float t, float rayDirY) {
		float h0 = uVolCameraPos.y - uVolFogParams.y;
		float sCross = abs(rayDirY) > 1e-6 ? clamp(-h0 / rayDirY, 0.0, t) : 0.0;
		float depth = volFogSegmentDepth(0.0, sCross, h0, rayDirY) +
					  volFogSegmentDepth(sCross, t, h0, rayDirY);
		return depth * uVolMarchParams.w;
	}
	void main() {
		vec2 ndcUV = uv0;
		#ifdef WEBGPU
			ndcUV.y = 1.0 - ndcUV.y;
		#endif
		vec2 ndc = ndcUV * 2.0 - 1.0;
		vec3 rayDir = normalize((uVolInvView * vec4(ndc * uVolProjScale, -1.0, 0.0)).xyz);
		float rayDot = max(dot(rayDir, uVolCameraFwd), 0.001);
		float sceneT = min(getLinearScreenDepth(uv0) / rayDot, uVolFogParams.w);
		vec3 sphereToCam = uVolCameraPos - uVolLightSphere.xyz;
		float halfB = dot(sphereToCam, rayDir);
		float c = dot(sphereToCam, sphereToCam) - uVolLightSphere.w * uVolLightSphere.w;
		float discriminant = halfB * halfB - c;
		if (discriminant <= 0.0) discard;
		float rootOffset = sqrt(discriminant);
		float t0 = max(-halfB - rootOffset, 0.0);
		float t1 = min(-halfB + rootOffset, sceneT);
		if (uVolLightDir.w > 0.0) {
			vec3 apexToCam = uVolCameraPos - uVolLightPosRange.xyz;
			float axisStart = dot(apexToCam, uVolLightDir.xyz);
			float axisRate = dot(rayDir, uVolLightDir.xyz);
			if (abs(axisRate) > 1e-6) {
				float tApex = -axisStart / axisRate;
				float tRange = (uVolLightPosRange.w - axisStart) / axisRate;
				t0 = max(t0, min(tApex, tRange));
				t1 = min(t1, max(tApex, tRange));
			} else if (axisStart < 0.0 || axisStart > uVolLightPosRange.w) {
				discard;
			}
			float cosSqr = uVolLightSpot.y * uVolLightSpot.y;
			float qa = axisRate * axisRate - cosSqr;
			float qb = axisRate * axisStart - cosSqr * dot(rayDir, apexToCam);
			float qc = axisStart * axisStart - cosSqr * dot(apexToCam, apexToCam);
			vec2 span = vec2(t0, t1);
			if (abs(qa) > 1e-6) {
				float discriminantCone = qb * qb - qa * qc;
				if (discriminantCone > 0.0) {
					float rootOffsetCone = sqrt(discriminantCone);
					float rootA = (-qb - rootOffsetCone) / qa;
					float rootB = (-qb + rootOffsetCone) / qa;
					span = volClipCone(span, rootA, qa * rootA + qb, axisStart + rootA * axisRate);
					span = volClipCone(span, rootB, qa * rootB + qb, axisStart + rootB * axisRate);
				}
			} else if (abs(qb) > 1e-6) {
				float root = -0.5 * qc / qb;
				span = volClipCone(span, root, qb, axisStart + root * axisRate);
			}
			t0 = span.x;
			t1 = span.y;
		}
		if (t1 <= t0) discard;
		float stepCount = uVolMarchParams.y;
		float dt = (t1 - t0) / stepCount;
		float noise = fract(fogNoise(gl_FragCoord.xy) + uVolMarchParams.z);
		vec3 inscatter = vec3(0.0);
		for (float i = 0.0; i < stepCount; i += 1.0) {
			float t = t0 + (i + noise) * dt;
			vec3 pos = uVolCameraPos + rayDir * t;
			float density = uVolFogParams.x * exp(-uVolFogParams.z * max(pos.y - uVolFogParams.y, 0.0));
			vec3 lightVec = pos - uVolLightPosRange.xyz;
			vec3 lightDirNorm = normalize(lightVec);
			float atten = uVolLightAtten.x > 0.0 ?
				getFalloffLinear(uVolLightPosRange.w, lightVec) :
				getFalloffInvSquared(uVolLightPosRange.w, lightVec);
			if (uVolLightDir.w > 0.0) {
				atten *= getSpotEffect(uVolLightDir.xyz, uVolLightSpot.x, uVolLightSpot.y, lightDirNorm);
			}
			if (atten > 0.00001) {
				#ifdef VOL_SHADOWS
					if (uVolLightSpot.z > 0.0) {
						float spiral = (i + noise) * 2.39996;
						atten *= mix(1.0, volSampleShadow(pos, lightVec, spiral), uVolLightSpot.z);
					}
				#endif
				vec3 radiance = uVolLightColor;
				#ifdef VOL_COOKIES
					if (uVolLightSpot.w > 0.0) {
						radiance *= volSampleCookie(pos, lightVec);
					}
				#endif
				float transmittance = exp(-volFogOpticalDepth(t, rayDir.y));
				float phase = fogPhase(dot(rayDir, -lightDirNorm), uVolMarchParams.x);
				inscatter += transmittance * uVolTint * radiance * (atten * phase * density * dt);
			}
		}
		gl_FragColor = vec4(inscatter, 1.0);
	}
`,ls=`
	#include "screenDepthPS"
	#include "clusteredLightUtilsPS"
	fn square(x: f32) -> f32 {
		return x * x;
	}
	#include "falloffInvSquaredPS"
	#include "falloffLinearPS"
	#include "spotPS"
	#ifdef VOL_COOKIES
		#include "clusteredLightCookiesPS"
	#endif
	varying uv0: vec2f;
	uniform uVolCameraPos: vec3f;
	uniform uVolCameraFwd: vec3f;
	uniform uVolInvView: mat4x4f;
	uniform uVolProjScale: vec2f;
	uniform uVolTint: vec3f;
	uniform uVolFogParams: vec4f;
	uniform uVolMarchParams: vec4f;
	uniform uVolLightPosRange: vec4f;
	uniform uVolLightSphere: vec4f;
	uniform uVolLightColor: vec3f;
	uniform uVolLightDir: vec4f;
	uniform uVolLightSpot: vec4f;
	uniform uVolLightAtten: vec4f;
	#if defined(VOL_SHADOWS) || defined(VOL_COOKIES)
		uniform uVolLightProjMatrix: mat4x4f;
		uniform uVolLightAtlas: vec4f;
		uniform shadowAtlasParams: vec2f;
	#endif
	#ifdef VOL_SHADOWS
		var shadowAtlasTexture: texture_depth_2d;
		var shadowAtlasTextureSampler: sampler_comparison;
		fn volSampleShadow(pos: vec3f, lightVec: vec3f, spiral: f32) -> f32 {
			let tapOffset: vec2f = vec2f(cos(spiral), sin(spiral)) / uniform.shadowAtlasParams.x;
			if (uniform.uVolLightDir.w > 0.0) {
				let projPos: vec4f = uniform.uVolLightProjMatrix * vec4f(pos, 1.0);
				let shadowCoord: vec3f = projPos.xyz / projPos.w;
				return textureSampleCompareLevel(shadowAtlasTexture, shadowAtlasTextureSampler, shadowCoord.xy + tapOffset, shadowCoord.z);
			}
			let uv: vec2f = getCubemapAtlasCoordinates(uniform.uVolLightAtlas.xyz, uniform.shadowAtlasParams.y, uniform.shadowAtlasParams.x, lightVec);
			let shadowZ: f32 = length(lightVec) / uniform.uVolLightPosRange.w + uniform.uVolLightAtlas.w;
			return textureSampleCompareLevel(shadowAtlasTexture, shadowAtlasTextureSampler, uv + tapOffset, shadowZ);
		}
	#endif
	#ifdef VOL_COOKIES
		var cookieAtlasTexture: texture_2d<f32>;
		var cookieAtlasTextureSampler: sampler;
		uniform uVolLightCookieChannel: vec4f;
		fn volSampleCookie(pos: vec3f, lightVec: vec3f) -> vec3f {
			if (uniform.uVolLightDir.w > 0.0) {
				return getCookie2DClustered(cookieAtlasTexture, cookieAtlasTextureSampler, uniform.uVolLightProjMatrix,
					pos, uniform.uVolLightSpot.w, uniform.uVolLightCookieChannel);
			}
			return getCookieCubeClustered(cookieAtlasTexture, cookieAtlasTextureSampler, lightVec,
				uniform.uVolLightSpot.w, uniform.uVolLightCookieChannel, uniform.shadowAtlasParams.x,
				uniform.shadowAtlasParams.y, uniform.uVolLightAtlas.xyz);
		}
	#endif
	fn fogNoise(fragCoord: vec2f) -> f32 {
		const magic: vec3f = vec3f(0.06711056, 0.00583715, 52.9829189);
		return fract(magic.z * fract(dot(fragCoord, magic.xy)));
	}
	fn fogPhase(cosTheta: f32, g: f32) -> f32 {
		let g2: f32 = g * g;
		let denom: f32 = 1.0 + g2 - 2.0 * g * cosTheta;
		return (1.0 - g2) / (12.56637 * denom * sqrt(denom));
	}
	fn volFogSegmentDepth(s0: f32, s1: f32, h0: f32, rayDirY: f32) -> f32 {
		if (s1 <= s0) {
			return 0.0;
		}
		let density: f32 = uniform.uVolFogParams.x;
		let falloff: f32 = uniform.uVolFogParams.z;
		let hMid: f32 = h0 + rayDirY * (s0 + s1) * 0.5;
		if (hMid <= 0.0) {
			return density * (s1 - s0);
		}
		let scale: f32 = falloff * rayDirY;
		if (abs(scale) < 1e-6) {
			return density * exp(-falloff * hMid) * (s1 - s0);
		}
		return density * (exp(-falloff * (h0 + rayDirY * s0)) - exp(-falloff * (h0 + rayDirY * s1))) / scale;
	}
	fn volClipCone(span: vec2f, root: f32, gradient: f32, axial: f32) -> vec2f {
		if (axial < 0.0) {
			return span;
		}
		if (gradient > 0.0) {
			return vec2f(max(span.x, root), span.y);
		}
		return vec2f(span.x, min(span.y, root));
	}
	fn volFogOpticalDepth(t: f32, rayDirY: f32) -> f32 {
		let h0: f32 = uniform.uVolCameraPos.y - uniform.uVolFogParams.y;
		var sCross: f32 = 0.0;
		if (abs(rayDirY) > 1e-6) {
			sCross = clamp(-h0 / rayDirY, 0.0, t);
		}
		let depth: f32 = volFogSegmentDepth(0.0, sCross, h0, rayDirY) +
						volFogSegmentDepth(sCross, t, h0, rayDirY);
		return depth * uniform.uVolMarchParams.w;
	}
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		let ndcUV: vec2f = vec2f(input.uv0.x, 1.0 - input.uv0.y);
		let ndc: vec2f = ndcUV * 2.0 - 1.0;
		let rayDir: vec3f = normalize((uniform.uVolInvView * vec4f(ndc * uniform.uVolProjScale, -1.0, 0.0)).xyz);
		let rayDot: f32 = max(dot(rayDir, uniform.uVolCameraFwd), 0.001);
		let sceneT: f32 = min(getLinearScreenDepth(input.uv0) / rayDot, uniform.uVolFogParams.w);
		let sphereToCam: vec3f = uniform.uVolCameraPos - uniform.uVolLightSphere.xyz;
		let halfB: f32 = dot(sphereToCam, rayDir);
		let c: f32 = dot(sphereToCam, sphereToCam) - uniform.uVolLightSphere.w * uniform.uVolLightSphere.w;
		let discriminant: f32 = halfB * halfB - c;
		if (discriminant <= 0.0) {
			discard;
			return output;
		}
		let rootOffset: f32 = sqrt(discriminant);
		var t0: f32 = max(-halfB - rootOffset, 0.0);
		var t1: f32 = min(-halfB + rootOffset, sceneT);
		if (uniform.uVolLightDir.w > 0.0) {
			let apexToCam: vec3f = uniform.uVolCameraPos - uniform.uVolLightPosRange.xyz;
			let axisStart: f32 = dot(apexToCam, uniform.uVolLightDir.xyz);
			let axisRate: f32 = dot(rayDir, uniform.uVolLightDir.xyz);
			if (abs(axisRate) > 1e-6) {
				let tApex: f32 = -axisStart / axisRate;
				let tRange: f32 = (uniform.uVolLightPosRange.w - axisStart) / axisRate;
				t0 = max(t0, min(tApex, tRange));
				t1 = min(t1, max(tApex, tRange));
			} else if (axisStart < 0.0 || axisStart > uniform.uVolLightPosRange.w) {
				discard;
				return output;
			}
			let cosSqr: f32 = uniform.uVolLightSpot.y * uniform.uVolLightSpot.y;
			let qa: f32 = axisRate * axisRate - cosSqr;
			let qb: f32 = axisRate * axisStart - cosSqr * dot(rayDir, apexToCam);
			let qc: f32 = axisStart * axisStart - cosSqr * dot(apexToCam, apexToCam);
			var span: vec2f = vec2f(t0, t1);
			if (abs(qa) > 1e-6) {
				let discriminantCone: f32 = qb * qb - qa * qc;
				if (discriminantCone > 0.0) {
					let rootOffsetCone: f32 = sqrt(discriminantCone);
					let rootA: f32 = (-qb - rootOffsetCone) / qa;
					let rootB: f32 = (-qb + rootOffsetCone) / qa;
					span = volClipCone(span, rootA, qa * rootA + qb, axisStart + rootA * axisRate);
					span = volClipCone(span, rootB, qa * rootB + qb, axisStart + rootB * axisRate);
				}
			} else if (abs(qb) > 1e-6) {
				let root: f32 = -0.5 * qc / qb;
				span = volClipCone(span, root, qb, axisStart + root * axisRate);
			}
			t0 = span.x;
			t1 = span.y;
		}
		if (t1 <= t0) {
			discard;
			return output;
		}
		let stepCount: f32 = uniform.uVolMarchParams.y;
		let dt: f32 = (t1 - t0) / stepCount;
		let noise: f32 = fract(fogNoise(pcPosition.xy) + uniform.uVolMarchParams.z);
		var inscatter: vec3f = vec3f(0.0);
		for (var i: f32 = 0.0; i < stepCount; i += 1.0) {
			let t: f32 = t0 + (i + noise) * dt;
			let pos: vec3f = uniform.uVolCameraPos + rayDir * t;
			let density: f32 = uniform.uVolFogParams.x * exp(-uniform.uVolFogParams.z * max(pos.y - uniform.uVolFogParams.y, 0.0));
			let lightVec: vec3f = pos - uniform.uVolLightPosRange.xyz;
			let lightDirNorm: vec3f = normalize(lightVec);
			var atten: f32 = select(
				getFalloffInvSquared(uniform.uVolLightPosRange.w, lightVec),
				getFalloffLinear(uniform.uVolLightPosRange.w, lightVec),
				uniform.uVolLightAtten.x > 0.0);
			if (uniform.uVolLightDir.w > 0.0) {
				atten = atten * getSpotEffect(uniform.uVolLightDir.xyz, uniform.uVolLightSpot.x, uniform.uVolLightSpot.y, lightDirNorm);
			}
			if (atten > 0.00001) {
				#ifdef VOL_SHADOWS
					if (uniform.uVolLightSpot.z > 0.0) {
						let spiral: f32 = (i + noise) * 2.39996;
						atten = atten * mix(1.0, volSampleShadow(pos, lightVec, spiral), uniform.uVolLightSpot.z);
					}
				#endif
				var radiance: vec3f = uniform.uVolLightColor;
				#ifdef VOL_COOKIES
					if (uniform.uVolLightSpot.w > 0.0) {
						radiance = radiance * volSampleCookie(pos, lightVec);
					}
				#endif
				let transmittance: f32 = exp(-volFogOpticalDepth(t, rayDir.y));
				let phase: f32 = fogPhase(dot(rayDir, -lightDirNorm), uniform.uVolMarchParams.x);
				inscatter += transmittance * uniform.uVolTint * radiance * (atten * phase * density * dt);
			}
		}
		output.color = vec4f(inscatter, 1.0);
		return output;
	}
`,us=`
	attribute vec2 aPosition;
	uniform vec4 uVolLightRect;
	varying vec2 uv0;
	void main(void)
	{
		vec2 ndc = mix(uVolLightRect.xy, uVolLightRect.zw, aPosition * 0.5 + 0.5);
		gl_Position = vec4(ndc, 0.0, 1.0);
		uv0 = getImageEffectUV(ndc * 0.5 + 0.5);
	}
`,ds=`
	attribute aPosition: vec2f;
	uniform uVolLightRect: vec4f;
	varying uv0: vec2f;
	@vertex fn vertexMain(input: VertexInput) -> VertexOutput {
		var output: VertexOutput;
		let ndc: vec2f = mix(uniform.uVolLightRect.xy, uniform.uVolLightRect.zw, input.aPosition * 0.5 + 0.5);
		output.position = vec4f(ndc, 0.0, 1.0);
		output.uv0 = getImageEffectUV(ndc * 0.5 + 0.5);
		return output;
	}
`,fs=new T,ps=new Float32Array([1e30,1e30,1e30,1e30]),ms=class extends it{light=null;shadowsEnabled=!1;lightRenderData=null;tint=new y(1,1,1);density=.01;heightBase=0;heightFalloff=.05;extinction=1;anisotropy=.6;intensity=1;ambientColor=new y(1,1,1);ambientIntensity=.02;maxDistance=300;steps=24;noiseOffset=0;exposure=1;_variantKey=null;constructor(e,t){super(e),this.cameraComponent=t;let n=e.scope;this.cameraPosId=n.resolve(`uFogCameraPos`),this.cameraFwdId=n.resolve(`uFogCameraFwd`),this.invViewId=n.resolve(`uFogInvView`),this.projScaleId=n.resolve(`uFogProjScale`),this.tintId=n.resolve(`uFogTint`),this.lightColorId=n.resolve(`uFogLightColor`),this.lightDirId=n.resolve(`uFogLightDir`),this.ambientId=n.resolve(`uFogAmbient`),this.fogParamsId=n.resolve(`uFogParams`),this.scatterParamsId=n.resolve(`uFogScatterParams`),this.extinctionId=n.resolve(`uFogExtinction`),this.shadowMapId=n.resolve(`uFogShadowMap`),this.shadowMatrixPaletteId=n.resolve(`uFogShadowMatrixPalette[0]`),this.shadowCascadeDistancesId=n.resolve(`uFogShadowCascadeDistances`),this.shadowParamsId=n.resolve(`uFogShadowParams`),this._cameraPos=new Float32Array(3),this._cameraFwd=new Float32Array(3),this._projScale=new Float32Array(2),this._tint=new Float32Array(3),this._lightColor=new Float32Array(3),this._lightDir=new Float32Array(3),this._ambient=new Float32Array(3),this._fogParams=new Float32Array(4),this._scatterParams=new Float32Array(4),this._shadowParams=new Float32Array(4)}updateShaderVariant(e,t){let n=e?an.get(t):null,r=!!n?.pcf,i=!!n?.vsm,a=i&&t===3,o=`${e}-${r}-${i}-${a}${D.getScreenDepthChunkKey(this.cameraComponent.shaderParams)}`;if(this._variantKey!==o){this._variantKey=o;let t=new Map;D.addScreenDepthChunkDefines(this.cameraComponent.shaderParams,t),e&&t.set(`FOG_SHADOWS`,``),r&&t.set(`FOG_SHADOW_PCF`,``),i&&t.set(`FOG_SHADOW_VSM`,``),a&&t.set(`FOG_SHADOW_VSM_32F`,``),this.shader=D.createShader(this.device,{uniqueName:`VolumetricFogShader-${o}`,attributes:{aPosition:w},vertexChunk:`quadVS`,fragmentChunk:`volumetricFogPS`,fragmentDefines:t})}}execute(){let{light:e}=this,t=this.cameraComponent.camera,n=t._node;this.invViewId.setValue(n.getWorldTransform().data);let r=n.getPosition();this._cameraPos[0]=r.x,this._cameraPos[1]=r.y,this._cameraPos[2]=r.z,this.cameraPosId.setValue(this._cameraPos);let i=n.forward;this._cameraFwd[0]=i.x,this._cameraFwd[1]=i.y,this._cameraFwd[2]=i.z,this.cameraFwdId.setValue(this._cameraFwd);let a=t.projectionMatrix.data;this._projScale[0]=1/a[0],this._projScale[1]=1/a[5],this.projScaleId.setValue(this._projScale);let o=this.intensity*this.exposure;if(e){e._node.getWorldTransform().getY(fs).normalize(),this._lightDir[0]=fs.x,this._lightDir[1]=fs.y,this._lightDir[2]=fs.z;let t=e._colorLinear;this._lightColor[0]=t[0]*o,this._lightColor[1]=t[1]*o,this._lightColor[2]=t[2]*o}else this._lightDir[0]=0,this._lightDir[1]=1,this._lightDir[2]=0,this._lightColor[0]=0,this._lightColor[1]=0,this._lightColor[2]=0;if(this.lightDirId.setValue(this._lightDir),this.lightColorId.setValue(this._lightColor),this.shadowsEnabled&&e&&this.lightRenderData){let t=this.lightRenderData,n=e._getUniformBiasValues(t),r=e.shadowBounds;this.shadowMapId.setValue(t.shadowBuffer),this.shadowMatrixPaletteId.setValue(e._shadowMatrixPalette),this.shadowCascadeDistancesId.setValue(r?ps:e._shadowCascadeDistances),this._shadowParams[0]=e.shadowCascadeCount,this._shadowParams[1]=n.bias,this._shadowParams[2]=e._isVsm?n.normalBias:0,this._shadowParams[3]=r?1e30:e.shadowDistance,this.shadowParamsId.setValue(this._shadowParams)}let{tint:s,ambientColor:c,ambientIntensity:l}=this;this._tint[0]=s.r,this._tint[1]=s.g,this._tint[2]=s.b,this.tintId.setValue(this._tint);let u=l*this.exposure;this._ambient[0]=c.r*u,this._ambient[1]=c.g*u,this._ambient[2]=c.b*u,this.ambientId.setValue(this._ambient),this._fogParams[0]=this.density,this._fogParams[1]=this.heightBase,this._fogParams[2]=this.heightFalloff,this._fogParams[3]=this.maxDistance,this.fogParamsId.setValue(this._fogParams),this.extinctionId.setValue(this.extinction),this._scatterParams[0]=this.anisotropy,this._scatterParams[1]=this.steps,this._scatterParams[2]=this.noiseOffset,this._scatterParams[3]=e?e.shadowIntensity:1,this.scatterParamsId.setValue(this._scatterParams),super.execute()}},hs=class extends it{constructor(e,t,n){super(e),this.fogTexture=n;let r=new Map,i=D.addScreenDepthChunkDefines(t.shaderParams,r);this.shader=D.createShader(e,{uniqueName:`VolumetricFogCombineShader${i}`,attributes:{aPosition:w},vertexChunk:`quadVS`,fragmentChunk:`volumetricFogCombinePS`,fragmentDefines:r}),this.blendState=new ht(!0,0,1,6,0,0,1),this.fogTextureId=e.scope.resolve(`uFogTexture`),this.fogTextureSizeId=e.scope.resolve(`uFogTextureSize`),this._fogTextureSize=new Float32Array(4)}execute(){let{fogTexture:e}=this;this.fogTextureId.setValue(e),this._fogTextureSize[0]=e.width,this._fogTextureSize[1]=e.height,this._fogTextureSize[2]=1/e.width,this._fogTextureSize[3]=1/e.height,this.fogTextureSizeId.setValue(this._fogTextureSize),super.execute()}},gs=new T,_s=new T,ec=new e,tc=new t,nc=new t,rc=new t,ic={rrr:[1,0,0,0],ggg:[0,1,0,0],bbb:[0,0,1,0],aaa:[0,0,0,1],rgb:[1,1,1,0]},ac=[0,0,0,0],oc=[],sc=class extends it{scenePass=null;omniLights=!0;spotLights=!0;tint=new y(1,1,1);density=.01;heightBase=0;heightFalloff=.05;extinction=1;anisotropy=.6;intensity=1;maxDistance=300;steps=12;noiseOffset=0;exposure=1;_variantKey=null;_precompiling=!1;_lightProjMatrix=ne.IDENTITY.data;_lightCookieChannel=ac;constructor(e,t){super(e),this.cameraComponent=t,this.blendState=new ht(!0,0,1,1,0,0,1);let n=e.scope;this.cameraPosId=n.resolve(`uVolCameraPos`),this.cameraFwdId=n.resolve(`uVolCameraFwd`),this.invViewId=n.resolve(`uVolInvView`),this.projScaleId=n.resolve(`uVolProjScale`),this.tintId=n.resolve(`uVolTint`),this.fogParamsId=n.resolve(`uVolFogParams`),this.marchParamsId=n.resolve(`uVolMarchParams`),this.lightRectId=n.resolve(`uVolLightRect`),this.lightPosRangeId=n.resolve(`uVolLightPosRange`),this.lightSphereId=n.resolve(`uVolLightSphere`),this.lightColorId=n.resolve(`uVolLightColor`),this.lightDirId=n.resolve(`uVolLightDir`),this.lightSpotId=n.resolve(`uVolLightSpot`),this.lightAttenId=n.resolve(`uVolLightAtten`),this.lightProjMatrixId=n.resolve(`uVolLightProjMatrix`),this.lightAtlasId=n.resolve(`uVolLightAtlas`),this.lightCookieChannelId=n.resolve(`uVolLightCookieChannel`),this._cameraPos=new Float32Array(3),this._cameraFwd=new Float32Array(3),this._projScale=new Float32Array(2),this._tint=new Float32Array(3),this._fogParams=new Float32Array(4),this._marchParams=new Float32Array(4),this._lightRect=new Float32Array(4),this._lightPosRange=new Float32Array(4),this._lightSphere=new Float32Array(4),this._lightColor=new Float32Array(3),this._lightDir=new Float32Array(4),this._lightSpot=new Float32Array(4),this._lightAtten=new Float32Array(4),this._lightAtlas=new Float32Array(4)}updateShaderVariant(e,t){let n=`${e}-${t}${D.getScreenDepthChunkKey(this.cameraComponent.shaderParams)}`;if(this._variantKey!==n){this._variantKey=n;let r=new Map;D.addScreenDepthChunkDefines(this.cameraComponent.shaderParams,r),e&&r.set(`VOL_SHADOWS`,``),t&&r.set(`VOL_COOKIES`,``),this.shader=D.createShader(this.device,{uniqueName:`VolumetricFogLocalShader-${n}`,attributes:{aPosition:w},vertexChunk:`volumetricFogLocalVS`,fragmentChunk:`volumetricFogLocalPS`,fragmentDefines:r})}}_getLightClusters(){let e=this.scenePass?.layerRenderSteps;if(e)for(let t=0;t<e.length;t++){let n=e[t].lightClusters;if(n&&n.usedLights.length>1)return n}return null}_evalLightRect(e,t,n){e.getBoundingSphere(ec);let r=ec.radius;if(t.viewMatrix.transformPoint(ec.center,_s),-_s.z-r<=t.nearClip)return n.set(-1,-1,1,1),!0;let i=t.projectionMatrix,a=1/0,o=1/0,s=-1/0,c=-1/0;for(let e=0;e<8;e++){tc.set(_s.x+(e&1?r:-r),_s.y+(e&2?r:-r),_s.z+(e&4?r:-r),1),i.transformVec4(tc,nc);let t=nc.x/nc.w,n=nc.y/nc.w;a=Math.min(a,t),o=Math.min(o,n),s=Math.max(s,t),c=Math.max(c,n)}return n.set(Math.max(a,-1),Math.max(o,-1),Math.min(s,1),Math.min(c,1)),n.x<n.z&&n.y<n.w}_setupLight(e,t,n){let r=this.cameraComponent.camera,i=e._type===2;if(!this._evalLightRect(e,r,rc))return!1;this._lightRect[0]=rc.x,this._lightRect[1]=rc.y,this._lightRect[2]=rc.z,this._lightRect[3]=rc.w,this._lightSphere[0]=ec.center.x,this._lightSphere[1]=ec.center.y,this._lightSphere[2]=ec.center.z,this._lightSphere[3]=ec.radius;let a=e._node.getPosition();this._lightPosRange[0]=a.x,this._lightPosRange[1]=a.y,this._lightPosRange[2]=a.z,this._lightPosRange[3]=e.attenuationEnd;let o=this.intensity*this.exposure*e.volumetricScattering,s=e._colorLinear;this._lightColor[0]=s[0]*o,this._lightColor[1]=s[1]*o,this._lightColor[2]=s[2]*o,i&&e._node.getWorldTransform().getY(gs).mulScalar(-1).normalize(),this._lightDir[0]=i?gs.x:0,this._lightDir[1]=i?gs.y:0,this._lightDir[2]=i?gs.z:0,this._lightDir[3]=+!!i,this._lightAtten[0]=+(e._falloffMode===0);let c=e.atlasViewportAllocated,l=t&&c&&e.castShadows,u=l&&e.shadowIntensity>0,d=n&&c&&!!e._cookie&&e.cookieIntensity>0;if(this._lightSpot[0]=e._innerConeAngleCos,this._lightSpot[1]=e._outerConeAngleCos,this._lightSpot[2]=u?e.shadowIntensity:0,this._lightSpot[3]=d?e.cookieIntensity:0,t||n){let t=l?e.getRenderData(null,0):null;if(i){let n=t?.shadowMatrix??(d?ue.evalSpotCookieMatrix(e):ne.IDENTITY);this._lightProjMatrix=n.data}else this._lightProjMatrix=ne.IDENTITY.data;let n=e.atlasViewport;this._lightAtlas[0]=n.x,this._lightAtlas[1]=n.y,this._lightAtlas[2]=n.z/3,this._lightAtlas[3]=t?e._getUniformBiasValues(t).bias:0}return n&&(this._lightCookieChannel=d?ic[e._cookieChannel]??ic.rgb:ac),!0}_bindLightUniforms(e,t){this.lightRectId.setValue(this._lightRect),this.lightSphereId.setValue(this._lightSphere),this.lightPosRangeId.setValue(this._lightPosRange),this.lightColorId.setValue(this._lightColor),this.lightDirId.setValue(this._lightDir),this.lightAttenId.setValue(this._lightAtten),this.lightSpotId.setValue(this._lightSpot),(e||t)&&(this.lightProjMatrixId.setValue(this._lightProjMatrix),this.lightAtlasId.setValue(this._lightAtlas)),t&&this.lightCookieChannelId.setValue(this._lightCookieChannel)}precompile(){this._precompiling=!0,super.precompile(),this._precompiling=!1}execute(){let e=this._getLightClusters();if(!this.quadRender||!e&&!this._precompiling)return;let t=this.cameraComponent.camera,n=t._node,{lighting:r}=this.cameraComponent.system.app.scene;this.invViewId.setValue(n.getWorldTransform().data);let i=n.getPosition();this._cameraPos[0]=i.x,this._cameraPos[1]=i.y,this._cameraPos[2]=i.z,this.cameraPosId.setValue(this._cameraPos);let a=n.forward;this._cameraFwd[0]=a.x,this._cameraFwd[1]=a.y,this._cameraFwd[2]=a.z,this.cameraFwdId.setValue(this._cameraFwd);let o=t.projectionMatrix.data;this._projScale[0]=1/o[0],this._projScale[1]=1/o[5],this.projScaleId.setValue(this._projScale);let{tint:s}=this;this._tint[0]=s.r,this._tint[1]=s.g,this._tint[2]=s.b,this.tintId.setValue(this._tint),this._fogParams[0]=this.density,this._fogParams[1]=this.heightBase,this._fogParams[2]=this.heightFalloff,this._fogParams[3]=this.maxDistance,this.fogParamsId.setValue(this._fogParams),this._marchParams[0]=this.anisotropy,this._marchParams[1]=this.steps,this._marchParams[2]=this.noiseOffset,this._marchParams[3]=this.extinction,this.marchParamsId.setValue(this._marchParams);let{shadowsEnabled:c,cookiesEnabled:l}=r,{omniLights:u,spotLights:d}=this,f=e?.usedLights??oc,p=0;for(let e=1;e<f.length;e++){let t=f[e].light;t?.volumetricScattering>0&&(t._type===2?d:u)&&this._setupLight(t,c,l)&&(this._bindLightUniforms(c,l),super.execute(),p++)}this._precompiling&&p===0&&(this._bindLightUniforms(c,l),super.execute())}},cc=class extends lt{light=null;tint=new y(1,1,1);density=.01;heightBase=0;heightFalloff=.05;extinction=1;anisotropy=.6;intensity=1;ambientColor=new y(1,1,1);ambientIntensity=.02;maxDistance=300;steps=24;temporalDither=!1;localOmniLights=!1;localSpotLights=!1;localIntensity=1;localSteps=12;_scale=.5;_frameIndex=0;constructor(e,t,n,r,i=null){super(e),this.cameraComponent=t,E.get(e,ie).set(`volumetricFogPS`,is),E.get(e,a).set(`volumetricFogPS`,as),E.get(e,ie).set(`volumetricFogCombinePS`,os),E.get(e,a).set(`volumetricFogCombinePS`,ss),E.get(e,ie).set(`volumetricFogLocalPS`,cs),E.get(e,a).set(`volumetricFogLocalPS`,ls),E.get(e,ie).set(`volumetricFogLocalVS`,us),E.get(e,a).set(`volumetricFogLocalVS`,ds);let o=e.getRenderableHdrFormat([12,14],!0,1)??7;this.fogTexture=new mt(e,{name:`VolumetricFogTexture`,width:4,height:4,format:o,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1}),this.fogRenderTarget=new ut({name:`VolumetricFogRT`,colorBuffer:this.fogTexture,depth:!1}),this.fogPass=new ms(e,t),this.fogPass.init(this.fogRenderTarget,{resizeSource:n,scaleX:this._scale,scaleY:this._scale}),this.fogPass.setClearColor(new y(0,0,0,1)),this.beforePasses.push(this.fogPass),this.localPass=new sc(e,t),this.localPass.scenePass=i,this.localPass.init(this.fogRenderTarget),this.beforePasses.push(this.localPass),this.combinePass=new hs(e,t,this.fogTexture),this.combinePass.init(r),this.beforePasses.push(this.combinePass)}destroy(){this.beforePasses.forEach(e=>e.destroy()),this.beforePasses.length=0,this.fogPass=null,this.localPass=null,this.combinePass=null,this.fogRenderTarget&&(this.fogRenderTarget.destroyTextureBuffers(),this.fogRenderTarget.destroy(),this.fogRenderTarget=null,this.fogTexture=null),super.destroy()}set scale(e){this._scale=e,this.fogPass.scaleX=e,this.fogPass.scaleY=e}get scale(){return this._scale}frameUpdate(){super.frameUpdate();let{light:e,fogPass:t,localPass:n}=this,r=this.cameraComponent.camera,i=this.cameraComponent.system.app.scene,a=!1,o=null;e&&e.castShadows&&e.shadowIntensity>0&&(o=e.getRenderData(e.shadowBounds?null:r,0),a=!!o.shadowBuffer),t.updateShaderVariant(a,e?._shadowType),t.shadowsEnabled=a,t.lightRenderData=a?o:null,t.light=e,t.tint.copy(this.tint),t.density=this.density,t.heightBase=this.heightBase,t.heightFalloff=this.heightFalloff,t.extinction=this.extinction,t.anisotropy=this.anisotropy,t.intensity=this.intensity,t.ambientColor.copy(this.ambientColor),t.ambientIntensity=this.ambientIntensity,t.maxDistance=this.maxDistance,t.steps=Math.max(1,Math.floor(this.steps)),t.exposure=i.exposure,this._frameIndex=(this._frameIndex+1)%16,t.noiseOffset=this.temporalDither?this._frameIndex*.618034:0;let{localOmniLights:s,localSpotLights:c}=this;if(n.enabled=(s||c)&&i.clusteredLightingEnabled,n.enabled){let{shadowsEnabled:e,cookiesEnabled:r}=i.lighting;n.updateShaderVariant(e,r),n.omniLights=s,n.spotLights=c,n.tint.copy(this.tint),n.density=this.density,n.heightBase=this.heightBase,n.heightFalloff=this.heightFalloff,n.extinction=this.extinction,n.anisotropy=this.anisotropy,n.maxDistance=this.maxDistance,n.intensity=this.localIntensity,n.steps=Math.max(1,Math.floor(this.localSteps)),n.exposure=i.exposure,n.noiseOffset=t.noiseOffset}}},lc=class extends ti{enabled=!1;light=null;localOmniLights=!1;localSpotLights=!1;localIntensity=1;localSteps=12;tint=new y(1,1,1);density=.01;heightBase=0;heightFalloff=.05;extinction=1;anisotropy=.6;intensity=1;ambientColor=new y(1,1,1);ambientIntensity=.02;maxDistance=300;steps=24;scale=.5;_pass=null;_passesCameraFrame=null;constructor(e){super(e,`volumetricFog`,{requires:[fr,mr]})}get active(){let e=this.cameraFrame?.cameraComponent;if(!this.enabled||!e)return!1;let{light:t}=this;if(t&&t.type!==`directional`)return!1;let n=this.localOmniLights||this.localSpotLights;return n&&!e.system.app.scene.clusteredLightingEnabled&&(n=!1),!(!t&&!n||e.projection!==0)}createPasses(e,t){let{sceneTarget:n}=e;this._pass=new cc(this.device,this.cameraFrame.cameraComponent,n.colorBuffer,n),t.postScene.push(this._pass),this._passesCameraFrame=this.cameraFrame}destroyPasses(){this._pass?.destroy(),this._pass=null,this._passesCameraFrame=null}update(){let e=this._pass;e.light=this.light?.light??null,e.localOmniLights=this.localOmniLights,e.localSpotLights=this.localSpotLights,e.localIntensity=this.localIntensity,e.localSteps=x.clamp(this.localSteps,2,64),e.tint.copy(this.tint),e.density=this.density,e.heightBase=this.heightBase,e.heightFalloff=this.heightFalloff,e.extinction=Math.max(this.extinction,0),e.anisotropy=x.clamp(this.anisotropy,0,.95),e.intensity=this.intensity,e.ambientColor.copy(this.ambientColor),e.ambientIntensity=this.ambientIntensity,e.maxDistance=this.maxDistance,e.steps=x.clamp(this.steps,4,128),e.scale=x.clamp(this.scale,.25,1),e.temporalDither=this.cameraFrame.taa.enabled}frameUpdate(e){this._pass.localPass.scenePass=this._passesCameraFrame.renderPassCamera.scenePass}},uc={composePS:`
	#include "tonemappingPS"
	#include "gammaPS"
	varying vec2 uv0;
	uniform sampler2D sceneTexture;
	uniform vec4 sceneTextureSize;
	uniform float composeTargetFlipY;
	#ifdef COMPOSE_SCENE_DEPTH
		#include "screenDepthPS"
	#endif
	#include "composeEffectDeclarationsPS"
	#include "composeDeclarationsPS"
	void main() {
		#include "composeMainStartPS"
		vec2 uv = vec2(uv0.x, mix(uv0.y, 1.0 - uv0.y, composeTargetFlipY));
		vec4 scene = texture2DLod(sceneTexture, uv, 0.0);
		#include "composeSlotSceneCallPS, COMPOSE_SCENE_COUNT"
		vec3 result = scene.rgb;
		#include "composeSlotHdrCallPS, COMPOSE_HDR_COUNT"
		result = toneMap(max(vec3(0.0), result));
		#include "composeSlotLdrCallPS, COMPOSE_LDR_COUNT"
		#include "composeMainEndPS"
		#ifdef DEBUG_COMPOSE
			#if DEBUG_COMPOSE == scene
				result = texture2DLod(sceneTexture, uv, 0.0).rgb;
			#elif DEBUG_COMPOSE == depth
				float dDepth = getLinearScreenDepth(uv);
				result = vec3(clamp((dDepth - camera_params.z) / (camera_params.y - camera_params.z), 0.0, 1.0));
			#elif DEBUG_COMPOSE == depthmissing
				result = vec3(0.0);
			#endif
			#include "composeEffectDebugPS"
		#endif
		result = gammaCorrectOutput(result);
		#include "composeSlotOutputCallPS, COMPOSE_OUTPUT_COUNT"
		gl_FragColor = vec4(result, scene.a);
	}
`,composeDeclarationsPS:``,composeMainStartPS:``,composeMainEndPS:``,composeEffectDeclarationsPS:``,composeSlotSceneCallPS:`        scene = {COMPOSE_SCENE_FN{i}}(scene, uv);
`,composeSlotHdrCallPS:`        result = {COMPOSE_HDR_FN{i}}(result, uv);
`,composeSlotLdrCallPS:`        result = {COMPOSE_LDR_FN{i}}(result, uv);
`,composeSlotOutputCallPS:`        result = {COMPOSE_OUTPUT_FN{i}}(result, uv);
`,composeEffectDebugPS:`
				#ifdef COMPOSE_EFFECT_DEBUG
						result = {COMPOSE_DEBUG_FN}();
				#endif
		`},dc={composePS:`
	#include "tonemappingPS"
	#include "gammaPS"
	varying uv0: vec2f;
	var sceneTexture: texture_2d<f32>;
	var sceneTextureSampler: sampler;
	uniform sceneTextureSize: vec4f;
	uniform composeTargetFlipY: f32;
	#ifdef COMPOSE_SCENE_DEPTH
		#include "screenDepthPS"
	#endif
	#include "composeEffectDeclarationsPS"
	#include "composeDeclarationsPS"
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		#include "composeMainStartPS"
		var output: FragmentOutput;
		var uv = vec2f(uv0.x, mix(uv0.y, 1.0 - uv0.y, uniform.composeTargetFlipY));
		var scene = textureSampleLevel(sceneTexture, sceneTextureSampler, uv, 0.0);
		#include "composeSlotSceneCallPS, COMPOSE_SCENE_COUNT"
		var result = scene.rgb;
		#include "composeSlotHdrCallPS, COMPOSE_HDR_COUNT"
		result = toneMap(max(vec3f(0.0), result));
		#include "composeSlotLdrCallPS, COMPOSE_LDR_COUNT"
		#include "composeMainEndPS"
		#ifdef DEBUG_COMPOSE
			#if DEBUG_COMPOSE == scene
				result = textureSampleLevel(sceneTexture, sceneTextureSampler, uv, 0.0).rgb;
			#elif DEBUG_COMPOSE == depth
				let dDepth = getLinearScreenDepth(uv);
				result = vec3f(clamp((dDepth - uniform.camera_params.z) / (uniform.camera_params.y - uniform.camera_params.z), 0.0, 1.0));
			#elif DEBUG_COMPOSE == depthmissing
				result = vec3f(0.0);
			#endif
			#include "composeEffectDebugPS"
		#endif
		result = gammaCorrectOutput(result);
		#include "composeSlotOutputCallPS, COMPOSE_OUTPUT_COUNT"
		output.color = vec4f(result, scene.a);
		return output;
	}
`,composeDeclarationsPS:``,composeMainStartPS:``,composeMainEndPS:``,composeEffectDeclarationsPS:``,composeSlotSceneCallPS:`        scene = {COMPOSE_SCENE_FN{i}}(scene, uv);
`,composeSlotHdrCallPS:`        result = {COMPOSE_HDR_FN{i}}(result, uv);
`,composeSlotLdrCallPS:`        result = {COMPOSE_LDR_FN{i}}(result, uv);
`,composeSlotOutputCallPS:`        result = {COMPOSE_OUTPUT_FN{i}}(result, uv);
`,composeEffectDebugPS:`
				#ifdef COMPOSE_EFFECT_DEBUG
						result = {COMPOSE_DEBUG_FN}();
				#endif
		`},fc=[`composeDeclarationsPS`,`composeMainStartPS`,`composeMainEndPS`],pc=class extends it{sceneTexture=null;_toneMapping=0;_shaderDirty=!0;_gammaCorrection=1;_key=``;_debug=null;_sceneDepthAvailable=!1;_customComposeChunks=new Map(fc.map(e=>[e,``]));_effects=[];_effectVersions=[];_effectsRequireDepth=!1;constructor(e,t){super(e),this.cameraComponent=t,E.get(e,ie).add(uc,!1),E.get(e,a).add(dc,!1);let{scope:n}=e;this.sceneTextureId=n.resolve(`sceneTexture`),this.sceneTextureSizeId=n.resolve(`sceneTextureSize`),this.sceneTextureSizeValue=new Float32Array(4),this.composeTargetFlipYId=n.resolve(`composeTargetFlipY`),this.cameraParams=new Float32Array(4),this.cameraParamsId=n.resolve(`camera_params`)}set effects(e){let t=!1;for(let n=0;n<e.length;n++){let r=e[n];if(r.slot){let{requires:e}=r;t||=e.includes(`depth`)||e.includes(`prepassDepth`)}}let n=this._effects,r=this._effectVersions,i=n.length!==e.length||t!==this._effectsRequireDepth;for(let t=0;!i&&t<e.length;t++)i=n[t]!==e[t]||r[t]!==e[t]._definesVersion;if(i){this._effectsRequireDepth=t,n.length=0,r.length=0;for(let t=0;t<e.length;t++)n.push(e[t]),r.push(e[t]._definesVersion);this._trackEffectChunks(),this._shaderDirty=!0}}get effects(){return this._effects}_trackEffectChunks(){let e=this.device.shaderLanguage,t=E.get(this.device,e),n=this._customComposeChunks;for(let e of n.keys())fc.includes(e)||n.delete(e);for(let r of this._effects)if(r.getChunk(e)){let e=r.chunkName;n.set(e,t.get(e))}}_buildEffectChunks(e,t){let n=E.get(this.device,e),r=[],i=new Map,a=this._debugMode;for(let o of this._effects){t.set(o.defineName,!0),o._defines.forEach((e,n)=>t.set(n,e));let s=o.getChunk(e);s&&r.push(n.get(o.chunkName)??s);let{slot:c}=o;if(c&&s){let e=i.get(c)??0;t.set(`{COMPOSE_${c.toUpperCase()}_FN${e}}`,o.entryPoint),i.set(c,e+1)}a&&o.debugViews.includes(a)&&(t.set(`COMPOSE_EFFECT_DEBUG`,!0),t.set(`{COMPOSE_DEBUG_FN}`,`debug${a.charAt(0).toUpperCase()}${a.slice(1)}`))}for(let e of dr)t.set(`COMPOSE_${e.toUpperCase()}_COUNT`,String(i.get(e)??0));return new Map([[`composeEffectDeclarationsPS`,r.join(`
`)]])}set debug(e){this._debug!==e&&(this._debug=e,this._shaderDirty=!0)}get debug(){return this._debug}set sceneDepthAvailable(e){this._sceneDepthAvailable!==e&&(this._sceneDepthAvailable=e,this._shaderDirty=!0)}get sceneDepthAvailable(){return this._sceneDepthAvailable}get _debugMode(){return this._debug===`depth`&&!this._sceneDepthAvailable?`depthmissing`:this._debug}set toneMapping(e){this._toneMapping!==e&&(this._toneMapping=e,this._shaderDirty=!0)}get toneMapping(){return this._toneMapping}postInit(){this.setClearColor(y.BLACK),this.setClearDepth(1),this.setClearStencil(0)}frameUpdate(){super.frameUpdate();let e=+!(this.renderTarget??this.device.backBuffer).isColorBufferSrgb(0);this._gammaCorrection!==e&&(this._gammaCorrection=e,this._shaderDirty=!0);let t=this.device.shaderLanguage,n=E.get(this.device,t);for(let[e,t]of this._customComposeChunks.entries()){let r=n.get(e);r!==t&&(this._customComposeChunks.set(e,r),this._shaderDirty=!0)}if(this._shaderDirty){this._shaderDirty=!1;let{key:e,defines:n,includes:r}=this.getShaderVariant(t);this._key!==e&&(this._key=e,this.shader=D.createShader(this.device,{uniqueName:`ComposeShader-${e}`,attributes:{aPosition:w},vertexChunk:`quadVS`,fragmentChunk:`composePS`,fragmentDefines:n,fragmentIncludes:r}))}}getShaderVariant(e){let t=ge[this._gammaCorrection],n=this._customComposeChunks,r=ot(n.get(`composeDeclarationsPS`)??``),i=ot(n.get(`composeMainStartPS`)??``),a=ot(n.get(`composeMainEndPS`)??``),o=this._debugMode,s=o===`depth`||this._effectsRequireDepth,c=new Map,l=s?`-depth${D.addScreenDepthChunkDefines(this.cameraComponent.shaderParams,c)}`:``,u=`${this.toneMapping}-${t}-${o??``}${l}-decl${r}-start${i}-end${a}`,d=new Map;d.set(`TONEMAP`,st[this.toneMapping]),d.set(`GAMMA`,t),o&&d.set(`DEBUG_COMPOSE`,o),s&&d.set(`COMPOSE_SCENE_DEPTH`,!0),c.forEach((e,t)=>d.set(t,e));let f=new Map,p=this._buildEffectChunks(e,f),m=``,h=0;for(let e of this._effects)m+=`${m?`,`:``}${e.id}`;return f.forEach((e,t)=>{d.set(t,e),h=ot(`${h}-${t}=${e}`)}),p.forEach(e=>{h=ot(`${h}-${e}`)}),{key:`${u}-fx:${m}-${h}`,defines:d,includes:p}}execute(){(this._debugMode===`depth`||this._effectsRequireDepth)&&this.cameraParamsId.setValue(this.cameraComponent.camera.fillShaderParams(this.cameraParams));let e=this.sceneTexture;this.sceneTextureId.setValue(e);let t=this.sceneTextureSizeValue;t[0]=e.width,t[1]=e.height,t[2]=1/e.width,t[3]=1/e.height,this.sceneTextureSizeId.setValue(t),this.composeTargetFlipYId.setValue(+!!this.renderTarget?.flipY);let n=this._effects;for(let e=0;e<n.length;e++)n[e]._bindUniforms();super.execute()}},mc=[],hc=class extends tt{linearDepthTexture;linearDepthClearValue=new y(0,0,0,0);_qualifiedLayerIndices=[];constructor(e,t,n,r,i){super(e),this.scene=t,this.renderer=n,this.camera=r,this.setupRenderTarget(i)}destroy(){super.destroy(),this.camera.shaderParams.sceneDepthMapLinear=!1,this.camera.shaderParams.sceneDepthMapPacked=!1,this.camera.shaderParams.sceneDepthMapReciprocal=!1,this.renderTarget?.destroy(),this.renderTarget=null,this.linearDepthTexture?.destroy(),this.linearDepthTexture=null}setupRenderTarget(e){let{device:t}=this;this.linearDepthFormat=t.textureFloatRenderable?15:7,this.linearDepthTexture=mt.createDataTexture2D(t,`SceneLinearDepthTexture`,1,1,this.linearDepthFormat);let n=new ut({name:`PrepassRT`,colorBuffer:this.linearDepthTexture,depth:!0,samples:1}),{shaderParams:r}=this.camera;r.sceneDepthMapLinear=!0,r.sceneDepthMapPacked=this.linearDepthFormat===7,r.sceneDepthMapReciprocal=!1,this.init(n,e)}after(){this.camera.camera.publishSceneDepthMap(this.linearDepthTexture,this.device.renderVersion,!0,this.linearDepthFormat===7,!1,this.renderTarget.flipY)}execute(){let{renderer:e,scene:t,renderTarget:n}=this,r=this.camera.camera,i=t.layers.layerList,a=t.layers.subLayerList;for(let t of this._qualifiedLayerIndices){let o=i[t].getCulledInstances(r),s=a[t]?o.transparent:o.opaque;for(let e=0;e<s.length;e++){let t=s[e];t.material?.depthWrite&&mc.push(t)}e.renderForwardLayer(r,n,null,void 0,1,{meshInstances:mc}),mc.length=0}}precompile(){this.precompileExecute(),this.after()}frameUpdate(){super.frameUpdate();let{camera:e}=this,t;if(this.setClearDepth(e.clearDepthBuffer?1:void 0),e.clearDepthBuffer){let n=e.farClip-Number.MIN_VALUE;t=this.linearDepthClearValue,this.linearDepthFormat===15?t.r=n:v.float2RGBA8(n,t)}this.setClearColor(t);let{renderer:n,scene:r}=this,i=this.camera.camera,a=r.layers,o=a.layerList,s=this._qualifiedLayerIndices;s.length=0;for(let e=0;e<o.length&&o[e].id!==1;e++)a.isSubLayerRenderedByCamera(e,i)&&(s.push(e),n.culler.requestMeshInstanceCull(i,o[e]))}},gc=class{formats;stencil=!1;samples=1;sceneColorMap=!1;lastGrabLayerId=2;lastGrabLayerIsTransparent=!1;lastSceneLayerId=3;lastSceneLayerIsTransparent=!0;effectPasses=``;depthRequired=!1;prepassDepthRequired=!1;prepassEnabled=!1;sceneTextureDepth=!1},_c=[15,50],el=class e extends lt{app;prePass;scenePass;composePass;scenePassHalf;_effectContext={sceneTexture:null,sceneWidth:0,sceneHeight:0,renderWidth:0,renderHeight:0,dt:0};_resolvedScene={texture:null,width:0,height:0};_passEffects=[];_stagePasses={preScene:[],postOpaque:[],postScene:[],resolve:[],postResolve:[]};_renderTargetScale=1;layersDirty=!1;cameraFrame;rt=null;_sceneTextureNames=[];sceneDepthTexture=null;sceneDepthSlot=0;rtSceneColor=null;_sceneDepthClearValue=new y(0,0,0,1);constructor(e,t,n,r={}){super(e.graphicsDevice),this.app=e,this.cameraComponent=n,this.cameraFrame=t,this.options=this.sanitizeOptions(r),this.setupRenderPasses(this.options)}destroy(){this.reset(),super.destroy()}reset(){if(this.sceneTexture=null,this.sceneTextureHalf=null,this.sceneDepthTexture){this.sceneDepthTexture=null,this.sceneDepthSlot=0,this._sceneTextureNames.length=0;let{shaderParams:e}=this.cameraComponent;e.sceneDepthMapLinear=!1,e.sceneDepthMapPacked=!1,e.sceneDepthMapReciprocal=!1}this.rtSceneColor&&=(this.rtSceneColor.destroy(),null),this.rt&&=(this.rt.destroyTextureBuffers(),this.rt.destroy(),null),this.rtHalf&&=(this.rtHalf.destroyTextureBuffers(),this.rtHalf.destroy(),null);let e=new Set;for(let t of Object.values(this._stagePasses))t.forEach(t=>e.add(t)),t.length=0;this._passEffects.length=0;let{effects:t}=this.cameraFrame;for(let e=0;e<t.length;e++)t[e]._ownsPasses&&t[e].destroyPasses();this.beforePasses.forEach(t=>{e.has(t)||t.destroy()}),this.beforePasses.length=0,this.prePass=null,this.scenePass=null,this.scenePassTransparent=null,this.colorGrabPass=null,this.composePass=null,this.afterPass=null,this.scenePassHalf=null}sanitizeOptions(t){t=Object.assign(new gc,t);let n=t.depthRequired,r=this.needsInSceneDepth(t),i=this.app.scene.getGsplatParams()?.sceneDepthWrite??!1,a=e.isSceneTextureDepthSupported(this.device),o=this.sceneTexturesUnsupportedReason(t),s=r||this.sceneDepthFormat!==15;return t.sceneTextureDepth=n&&a&&!o&&(!s||i),t.prepassEnabled=r||n&&!t.sceneTextureDepth,t}rendersGSplats(){return!1}needsInSceneDepth(e){return e.prepassEnabled||e.prepassDepthRequired}sceneTexturesUnsupportedReason(e){return e.samples>1?`multi-sampling is enabled on the CameraFrame, which the scene depth cannot be rendered with`:this.cameraComponent.camera.fullSizeClearRect?this.needsInSceneDepth(e)?`the depth prepass this camera also needs stores the depth differently, and the two cannot be told apart by the shaders sampling them`:null:`this camera does not clear the whole render target, and the clear it uses instead would also clear the scene depth`}get sceneDepthFormat(){return e.getSceneDepthFormat(this.device)}static getSceneDepthFormat(e){return e.getRenderableHdrFormat(_c,!1,1,!0)}static isSceneTextureDepthSupported(t){return t.supportsIndependentBlending&&e.getSceneDepthFormat(t)!==void 0}set renderTargetScale(e){this._renderTargetScale=e,this.scenePass&&(this.scenePass.scaleX=e,this.scenePass.scaleY=e),this.prePass&&(this.prePass.scaleX=e,this.prePass.scaleY=e)}get renderTargetScale(){return this._renderTargetScale}needsReset(e){let t=this.options;return e.depthRequired!==t.depthRequired||e.prepassDepthRequired!==t.prepassDepthRequired||e.samples!==t.samples||e.stencil!==t.stencil||e.effectPasses!==t.effectPasses||e.prepassEnabled!==t.prepassEnabled||e.sceneTextureDepth!==t.sceneTextureDepth||e.sceneColorMap!==t.sceneColorMap||((e,t)=>e!==t&&(!(Array.isArray(e)&&Array.isArray(t))||e.length!==t.length||!e.every((e,n)=>e===t[n])))(e.formats,t.formats)}update(e){e=this.sanitizeOptions(e),(this.needsReset(e)||this.layersDirty)&&(this.layersDirty=!1,this.reset()),this.options=e,this.sceneTexture||this.setupRenderPasses(this.options)}createRenderTarget(e,t,n,r,i){let a=new mt(this.device,{name:e,width:4,height:4,format:this.hdrFormat,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1});return new ut({colorBuffers:i?.length?[a,...i]:[a],depth:t,stencil:n,samples:r})}setupRenderPasses(e){let{device:t}=this,n=this.cameraComponent,r=n.renderTarget;this.hdrFormat=this.cameraFrame.hdrFormat;let{effects:i}=this.cameraFrame;for(let e=0;e<i.length;e++){let t=i[e];t._ownsPasses&&t.active&&this._passEffects.push(t)}this._sceneHalfEnabled=this.effectsRequire(pr),n.shaderParams.ssaoEnabled=!1;let a=[],o=this._sceneTextureNames;if(o.length=0,e.sceneTextureDepth&&(this.sceneDepthTexture=mt.createDataTexture2D(t,`SceneTextureDepth`,4,4,this.sceneDepthFormat),a.push(this.sceneDepthTexture),o.push(ft),this.sceneDepthSlot=a.length),this.rt=this.createRenderTarget(`SceneColor`,!0,e.stencil,e.samples,a),this.sceneTexture=this.rt.colorBuffer,this.sceneDepthTexture){let{shaderParams:e}=n;e.sceneDepthMapLinear=!0,e.sceneDepthMapPacked=!1,e.sceneDepthMapReciprocal=!0,this.rtSceneColor=new ut({name:`SceneColorOnly`,colorBuffers:[this.sceneTexture],depth:!1,samples:1})}this._sceneHalfEnabled&&(this.rtHalf=this.createRenderTarget(`SceneColorHalf`,!1,!1,1),this.sceneTextureHalf=this.rtHalf.colorBuffer),this.sceneOptions={resizeSource:r,scaleX:this.renderTargetScale,scaleY:this.renderTargetScale},this.createPasses(e);let s=this.collectPasses();this.beforePasses=s.filter(e=>e!=null)}collectPasses(){let e=this._stagePasses;return[this.prePass,...e.preScene,this.scenePass,this.colorGrabPass,...e.postOpaque,this.scenePassTransparent,...e.postScene,...e.resolve,this.scenePassHalf,...e.postResolve,this.composePass,this.afterPass]}createPasses(e){this.setupScenePrepass(e),this.setupEffectPasses();let t=this.setupScenePass(e);this.setupSceneHalfPass(e,this.sceneTexture),this.setupComposePass(e),this.setupAfterPass(e,t)}setupScenePrepass(e){if(e.prepassEnabled){let{app:e,device:t,cameraComponent:n}=this,{scene:r,renderer:i}=e;this.prePass=new hc(t,r,i,n,this.sceneOptions)}}setupScenePassSettings(e){e.gammaCorrection=0,e.toneMapping=6,e.sceneTextures=this._sceneTextureNames}addCameraLayers(e,t,n,r,i=!0){let a=this.cameraComponent.camera,{layerList:o,subLayerList:s}=e.layerComposition,c=n,l=t;for(;l<o.length;){let t=o[l],n=s[l];if(a.layersSet.has(t.id)&&(e.addLayer(t,n,c),c=!1),l++,t.id===r&&n===i)break}return l}setupScenePass(e){let{app:t,device:n}=this,{scene:r}=t;this.scenePass=new cn(n,r,this.cameraComponent),this.setupScenePassSettings(this.scenePass),this.scenePass.init(this.rt,this.sceneOptions);let i=e.sceneColorMap||this._stagePasses.postOpaque.length>0,a=i?e.lastGrabLayerId:e.lastSceneLayerId,o=i?e.lastGrabLayerIsTransparent:e.lastSceneLayerIsTransparent,s={lastAddedIndex:0,clearRenderTarget:!0};s.lastAddedIndex=this.addCameraLayers(this.scenePass,s.lastAddedIndex,s.clearRenderTarget,a,o),s.clearRenderTarget=!1,i&&(e.sceneColorMap&&(this.colorGrabPass=new fe(n,this.cameraComponent.camera),this.colorGrabPass.source=this.rt,this.colorGrabPass.gammaCorrection=0),this.scenePassTransparent=new cn(n,r,this.cameraComponent),this.setupScenePassSettings(this.scenePassTransparent),this.scenePassTransparent.init(this.rt),s.lastAddedIndex=this.addCameraLayers(this.scenePassTransparent,s.lastAddedIndex,s.clearRenderTarget,e.lastSceneLayerId,e.lastSceneLayerIsTransparent),this.scenePassTransparent.rendersAnything||(this.scenePassTransparent.destroy(),this.scenePassTransparent=null),this.scenePassTransparent&&e.prepassEnabled&&this.scenePassTransparent.setStoreDepth(!0));let c=this.cameraComponent.camera;return(this.scenePassTransparent??this.scenePass).sceneTexturesCamera=c,this.scenePassTransparent&&this._stagePasses.postOpaque.length>0&&(this.scenePass.sceneTexturesCamera=c,this.scenePassTransparent.clearSceneTextures=!0),this.scenePass.clearSceneTextures=e.sceneTextureDepth&&!e.prepassEnabled,s}setupSceneHalfPass(e,t){this._sceneHalfEnabled&&(this.scenePassHalf=new ii(this.device,t,{boxFilter:!0,removeInvalid:!0}),this.scenePassHalf.name=`RenderPassSceneHalf`,this.scenePassHalf.init(this.rtHalf,{resizeSource:t,scaleX:.5,scaleY:.5}),this.scenePassHalf.setClearColor(y.BLACK))}effectsRequire(e){return this._passEffects.some(t=>t.requires.includes(e))}hasEffectPasses(e){return this._passEffects.includes(e)}createEffectDepth(){let e=this.sceneDepthTexture??this.prePass?.linearDepthTexture,t=new Map;return{texture:e,defines:t,key:D.addScreenDepthChunkDefines(this.cameraComponent.shaderParams,t)}}setupEffectPasses(){let e=null,t=this._stagePasses,n=this._passEffects;for(let r=0;r<n.length;r++){let i=n[r],a={};for(let t of i.requires)t===`depth`||t===`prepassDepth`?(e??=this.createEffectDepth(),a[t]=e):a[t]=t===`sceneTarget`?this.rtSceneColor??this.rt:t===`sceneColorGrab`?this.cameraComponent.sceneColorMapHandle:this.sceneTextureHalf;let o={preScene:[],postOpaque:[],postScene:[],resolve:[],postResolve:[]};i.createPasses(a,o),t.preScene.push(...o.preScene),t.postOpaque.push(...o.postOpaque),t.postScene.push(...o.postScene),t.resolve.push(...o.resolve),t.postResolve.push(...o.postResolve)}}setupComposePass(e){this.composePass=new pc(this.device,this.cameraComponent),this.composePass.effects=this.cameraFrame._activeEffects;let t=this.cameraComponent.renderTarget;this.composePass.init(t)}setupAfterPass(e,t){let{app:n,cameraComponent:r}=this,{scene:i}=n,a=r.renderTarget;this.afterPass=new cn(this.device,i,this.cameraComponent),this.afterPass.init(a),this.addCameraLayers(this.afterPass,t.lastAddedIndex,t.clearRenderTarget)}frameUpdate(){this.layersDirty&&this.cameraFrame.update(),super.frameUpdate();let{options:e,composePass:t}=this;t.sceneDepthAvailable=e.sceneTextureDepth||e.prepassEnabled;let{scenePass:n}=this,r=n.resizeSource??this.device.backBuffer,i=Math.floor(r.width*n.scaleX),a=Math.floor(r.height*n.scaleY);if(this.sceneDepthTexture){this.rtSceneColor.resize(i,a);let e=this._sceneDepthClearValue;e.r=1/this.cameraComponent.camera.farClip,this.scenePass.setClearColor(e,this.sceneDepthSlot)}let o=this._resolvedScene;o.texture=this.rt.colorBuffer,o.width=i,o.height=a;let s=this._passEffects;for(let e=0;e<s.length;e++)s[e].resolveScene(o);let c=o.texture;this.composePass.sceneTexture=c,this.scenePassHalf?.setSourceTexture(c);let l=this._effectContext;l.sceneTexture=c,l.sceneWidth=o.width,l.sceneHeight=o.height,l.renderWidth=i,l.renderHeight=a;let{cameraFrame:u}=this;l.dt=u._frameTime,u._frameTime=0;let d=u._activeEffects;for(let e=0;e<d.length;e++)d[e].frameUpdate(l);let f=1;for(let e=0;e<d.length;e++)f*=d[e].cameraExposureScale;this.cameraComponent.camera.exposureScale=f}},tl=class{_enabled=!0;rendering={renderFormats:[18,12,14],stencil:!1,renderTargetScale:1,samples:1,sceneColorMap:!1,sceneDepthMap:!1,toneMapping:0,sharpness:0};ssao;bloom;grading;colorLUT;vignette;effects=[];_builtInEffects=[];_hdrFormat=7;_activeEffects=[];_frameTime=0;_cas;taa;fringing;colorEnhance;dof;volumetricFog;debug=null;options=new gc;cameraComponent;renderPassCamera=null;constructor(e,t){this.app=e,this.cameraComponent=t;let n=e.graphicsDevice;this.taa=new es(n),this.fringing=new ha(n),this._cas=new mi(n),this.dof=new fa(n),this.ssao=new fo(n),this.volumetricFog=new lc(n),this.bloom=new di(n),this.colorEnhance=new _i(n),this.grading=new eo(n),this.colorLUT=new na(n),this.vignette=new rs(n),this._builtInEffects=[this.taa,this.fringing,this._cas,this.dof,this.ssao,this.volumetricFog,this.bloom,this.colorEnhance,this.grading,this.colorLUT,this.vignette],this._builtInEffects.forEach(e=>this.addEffect(e));let r=this._cas;Object.defineProperty(this.rendering,"sharpness",{get:()=>r.sharpness,set:e=>{r.sharpness=e},enumerable:!0}),this.enable(),this.cameraLayersChanged=t.on(`set:layers`,()=>{this.renderPassCamera&&(this.renderPassCamera.layersDirty=!0)}),this._appUpdate=e.on(`update`,e=>{this._frameTime+=e})}destroy(){this._builtInEffects.forEach(e=>e.destroy()),this.disable(),this.effects.forEach(e=>e._detach()),this.effects.length=0,this.cameraLayersChanged.off(),this._appUpdate.off()}get device(){return this.app.graphicsDevice}get hdrFormat(){return this._hdrFormat}addEffect(e){this.insertEffect(e,this.effects.length)}insertEffectBefore(e,t){let n=this.effects.findIndex(e=>e===t||e.id===t);this.insertEffect(e,n>=0?n:this.effects.length)}insertEffect(e,t){this.effects.splice(t,0,e),e._attach(this)}removeEffect(e){let t=this.effects.indexOf(e);t>=0&&(this.effects.splice(t,1),e._detach())}getEffect(e){return this.effects.find(t=>t.id===e)}_applyEffects(){let e=this._activeEffects;e.length=0;let{effects:t,renderPassCamera:n}=this,r=0,i=!1;for(let a=0;a<t.length;a++){let o=t[a];o.active&&(!o._ownsPasses||n?.hasEffectPasses(o))&&(e.push(o),o.update(),r=Math.max(r,o.cameraJitter),i||=o.rendersSky)}this.cameraComponent.jitter=r,this.cameraComponent.camera.skyVisible=!i;let a=this.renderPassCamera?.composePass;a&&(a.effects=e)}enable(){this.updateOptions(),this.renderPassCamera=this.createRenderPass();let e=this.cameraComponent;e.framePasses=[...e.framePasses,this.renderPassCamera],this._applyEffects()}disable(){let e=this.cameraComponent,t=this.renderPassCamera;e.framePasses=e.framePasses.filter(e=>e!==t),t?.destroy(),this.renderPassCamera=null,e.rendering=null,e.jitter=0,e.camera.exposureScale=1,e.camera.skyVisible=!0,e.shaderParams.ssaoEnabled=!1}createRenderPass(){return new el(this.app,this,this.cameraComponent,this.options)}set enabled(e){this._enabled!==e&&(e?this.enable():this.disable(),this._enabled=e)}get enabled(){return this._enabled}updateOptions(){let{options:e,rendering:t}=this;e.stencil=t.stencil,e.samples=t.samples,e.prepassEnabled=t.sceneDepthMap,e.formats=t.renderFormats.slice(),this._hdrFormat=this.device.getRenderableHdrFormat(e.formats,!0,e.samples)||7;let n=``,r=!1,i=!1,a=!1,{effects:o}=this;for(let e=0;e<o.length;e++){let t=o[e];if(t.active){let{requires:e}=t;r||=e.includes(`depth`),i||=e.includes(`prepassDepth`),a||=e.includes(`sceneColorGrab`),t._ownsPasses&&(n+=`${t._uid}:${e}:${t.buildKey()};`)}}e.effectPasses=n,e.depthRequired=r,e.prepassDepthRequired=i,e.sceneColorMap=t.sceneColorMap||a}static isSplatSceneDepthSupported(e){return el.isSceneTextureDepthSupported(e)}update(){if(!this._enabled)return;let{options:e,renderPassCamera:t,rendering:n}=this;this.updateOptions(),t.update(e);let{composePass:r}=t;t.renderTargetScale=x.clamp(n.renderTargetScale,.1,1),r.toneMapping=n.toneMapping,this._applyEffects(),r.debug=this.debug;let i=this.effects.find(e=>e.debugViews.includes(r.debug));i&&!this._activeEffects.includes(i)&&(r.debug=null)}},nl=A.dialogue,rl=[`E01`,`E04`],il=A.opening,al=A.route,ol=A.railGaps,sl=A.rockfall,cl=A.stops;function j(e){let t=(e^0x9e3779b9)>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var ll=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296};function M(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=ll(n,r),l=ll(n+1,r),u=ll(n,r+1),d=ll(n+1,r+1);return(c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s)*2-1}var ul=(e,t,n=4)=>{let r=0,i=.5,a=1;for(let o=0;o<n;o++)r+=M(e*a+o*17.3,t*a-o*9.1)*i,i*=.5,a*=2.03;return r},dl=[650,1e3,1450,1950,2450];function fl(e,t,n,r=1.6,i=3){let a=j(i+Math.round(t)+ +(n>.5)),o=120/t,s=Math.max(6,Math.round(r/o)),c=Math.round(s*o*e),l=new Float32Array(c),u=new Float32Array(c),d=Array.from({length:6},()=>.8+a()*.4),f=Array.from({length:6},()=>(a()-.5)*.012),p=n>.5?1:.42;for(let n=0;n<s;n++)for(let r=0;r<6;r++){let i=Math.round((n+r/6+f[r]+(a()-.5)*.005)*o*e),s=d[r]*(.88+a()*.24),m=e*(.0062-t/2500*.0014);for(let e=0;e<m*6;e++){let t=e/m,n=(i+e+c)%c,r=t*Math.exp(1-t*1.35);l[n]=l[n]+s*p*r}let h=(.5+.35*p)*(1.25-t/3600);for(let t=0;t<e*.006;t++){let n=(i+t+c)%c;u[n]=u[n]+s*h*(a()*2-1)*Math.exp(-t/(e*.0013))}}let m=(t,n,r)=>{let i=Math.max(2,Math.round(t/1e3*e)),a=new Float32Array(i),o=0,s=0;return e=>{let t=a[o];return s+=(t-s)*r,a[o]=e+s*n,o=(o+1)%i,t}},h=m(7.4,-.5,.32),g=m(3.1,.38,.4),_=m(.74,-.62,.7),v=new Float32Array(c),ee=0,y=0,te=0,ne=0;for(let e=0;e<2;e++)for(let t=0;t<c;t++){let n=a()*2-1;ee+=(l[t]-ee)*.0022;let r=l[t]-ee;y+=(n-y)*.22,te+=(y-te)*.05,ne+=(n-ne)*.5;let i=r*1.15+h(r)*.6+g(r)*.4+_(u[t]+r*.12)*.85+u[t]*.5+(y-te)*(.05+.16*p*l[t]);e&&(v[t]=Math.tanh(i*(1+p*.5)))}return N(v,.22)}function N(e,t){let n=0;for(let t of e)n+=t*t;let r=t/(Math.sqrt(n/e.length)||1);for(let t=0;t<e.length;t++)e[t]=Math.max(-1,Math.min(1,e[t]*r));return e}function pl(e,t,n,r=1){let i=j(r),a=Math.round(e*t),o=Math.round(e*.25),s=new Float32Array(a+o),c=0,l=0;for(let e=0;e<s.length;e++){let t=i()*2-1;c+=(t-c)*(1-n*.93),l+=(c-l)*(1-n*.8),s[e]=l}let u=s.slice(0,a);for(let e=0;e<o;e++){let t=e/o;u[e]=s[e]*Math.sqrt(t)+s[a+e]*Math.sqrt(1-t)}return N(u,.2)}function ml(e,t,n,r,i,a=5){let o=j(a),s=Math.round(e*t),c=new Float32Array(s);for(let a=0;a<t*n;a++){let t=Math.floor(o()*s),n=r*(.6+o()*.9),a=o()**2.2,l=Math.round(e*i*(.5+o()));for(let r=0;r<l;r++){let i=r/e,u=Math.exp(-6*r/l);c[(t+r)%s]=c[(t+r)%s]+a*u*(Math.sin(6.283*n*i)*.6+(o()*2-1)*.55*Math.exp(-22*r/l))}}return N(c,.16)}function hl(e,t=6){let n=j(12),r=Math.round(e*t),i=new Float32Array(r);for(let a=0;a<7;a++){let a=3900+n()*1500,o=.42+n()*.55,s=Math.round(t/o),c=.25+n()*.75,l=n()*o;for(let n=0;n<s;n++)for(let o=0;o<4;o++){let u=Math.round((t/s*n+l+o*.034)*e),d=Math.round(e*.021);for(let t=0;t<d;t++)i[(u+t)%r]=i[(u+t)%r]+c*Math.sin(6.283*a*t/e)*Math.sin(Math.PI*t/d)**2}}return N(i,.06)}function gl(e,t,n=1){let r=j(n*31),i=Math.round(e*7),a=new Float32Array(i),o=Array.from({length:9},(e,t)=>({t:t===0?0:r()*3.2,a:t===0?1:r()*.75})),s=0,c=0;for(let n=0;n<i;n++){let i=n/e,l=r()*2-1;s+=(l-s)*(.02+.3*t*Math.exp(-i*5)),c+=(s-c)*.18;let u=0;for(let e of o)i>=e.t&&(u+=e.a*Math.exp(-(i-e.t)*1.5)*Math.min(1,(i-e.t)*40));a[n]=c*u*Math.min(1,(7-i)/2)}return N(a,.15)}function _l(e,t,n,r,i=2){let a=j(i*77),o=Math.round(e*t),s=new Float32Array(o),c=[[730,1090,2440],[270,2290,3010],[570,840,2410],[530,1840,2480],[440,1020,2240]],l=0;for(;l<t-.1;){let t=.09+a()*.17,i=c[Math.floor(a()*c.length)],u=n*(.9+a()*.25),d=Math.round(t*e),f=Math.round(l*e),p=[0,0,0,0,0,0],m=0;for(let t=0;t<d&&f+t<o;t++){m+=u*(1-.12*t/d)/e;let n=r*(m%1*-2+1)*.5+(a()*2-1)*(1.05-r*.92),o=0;for(let t=0;t<3;t++){let r=6.283*i[t]/e,a=.982-t*.006,s=2*a*Math.cos(r)*p[t*2]-a*a*p[t*2+1]+n*(1-a);p[t*2+1]=p[t*2],p[t*2]=s,o+=s*(1-t*.25)}s[f+t]=s[f+t]+o*Math.sin(Math.PI*t/d)**.7}l+=t*(a()<.18?2.6:.95)}return N(s,.12)}function eu(e,t,n,r){let i=j(r),a=Math.round(e/t),o=Float32Array.from({length:a},()=>i()*2-1),s=Math.round(e*n),c=new Float32Array(s),l=0,u=0;for(let e=0;e<s;e++){let t=o[l];u+=(t-u)*.42,o[l]=u*.9965,c[e]=t*Math.min(1,e/60),l=(l+1)%a}return N(c,.12)}function tu(e,t,n){let r={tunnel:{len:3.4,body:.34,dark:.3,first:[[.012,.6],[.021,.5],[.034,.42],[.052,.36],[.083,.3],[.13,.22]]},cabin:{len:.28,body:.3,dark:.5,first:[[.004,.5],[.007,.42],[.011,.3]]},valley:{len:3,body:.03,dark:.12,first:[[.38,.22],[.71,.14],[1.24,.09]]}}[t],i=Math.round(e*r.len),a=new Float32Array(i),o=j(41+n*7),s=0;for(let e=0;e<i;e++){let t=e/i;s+=(o()*2-1-s)*r.dark*(1-.7*t)*2,a[e]=s*r.body*Math.exp(-5.4*t)}for(let[t,o]of r.first){let r=Math.round(t*(1+n*.09)*e);for(let e=0;e<14&&r+e<i;e++)a[r+e]=a[r+e]+o*Math.exp(-e*.4)*(e%2?-.5:1)}return a}function nu(e,t){let n=j(t.length*97+t.charCodeAt(0)),r=(t,r)=>{let i=new Float32Array(Math.round(e*t));for(let t=0;t<i.length;t++)i[t]=r(t/e,n()*2-1,t);return i},i=(e,t)=>Math.sin(6.283*e*t),a=0,o=0;switch(t){case`click`:return N(r(.05,(e,t)=>t*Math.exp(-e*700)+i(2100,e)*Math.exp(-e*300)*.5),.1);case`tick`:return N(r(.04,(e,t)=>t*Math.exp(-e*900)*.6+i(1250,e)*Math.exp(-e*260)),.08);case`key`:return N(r(.3,(e,t)=>(t*.5+i(3400,e))*(Math.exp(-e*90)+(e>.12?Math.exp(-(e-.12)*120):0))),.07);case`step`:return N(r(.24,(e,t)=>(a+=(t-a)*.12,o+=(t-o)*.5,a*Math.exp(-e*34)*3+o*Math.exp(-(((e-.06)/.035)**2))*.45)),.09);case`stepMetal`:return N(r(.4,(e,t)=>(a+=(t-a)*.14)*Math.exp(-e*30)*2.4+(i(212,e)+i(347,e)*.6+i(585,e)*.3)*Math.exp(-e*17)*.4),.1);case`door`:return N(r(1.25,(e,t)=>{a+=(t-a)*.75;let n=(a-o)*Math.exp(-e*2.6)*.55*Math.min(1,e*30);o+=(a-o)*.2;let r=e-.86;return n+(r>0?(i(74,r)*1.6+t*.5+i(310,r)*.4)*Math.exp(-r*24):0)}),.13);case`air`:return N(r(.7,(e,t)=>(a+=(t-a)*.8,o+=(a-o)*.25,(a-o)*Math.exp(-e*6)*Math.min(1,e*60))),.12);case`gear`:return N(r(.36,(e,t)=>(t*.35+i(180,e)+i(520,e)*.4)*(Math.exp(-e*55)+(e>.17?.9*Math.exp(-(e-.17)*70):0))),.1);case`wiper`:return N(r(.62,(e,t)=>(a+=(t-a)*.3,o+=(a-o)*.06,(a-o)*Math.sin(Math.PI*e/.62)**1.5+i(610+60*Math.sin(e*9),e)*.05*Math.sin(Math.PI*e/.62)**6)),.07);case`rattle`:return N(r(.42,(e,t)=>(t*.5+i(1450,e)*.5+i(2230,e)*.35)*[0,.045,.1,.17,.26].reduce((t,n)=>t+(e>n?Math.exp(-(e-n)*120):0),0)),.07);case`thump`:return N(r(.5,(e,t)=>(a+=(t-a)*.06,i(62-e*40,e)*Math.exp(-e*13)+a*Math.exp(-e*20)*2)),.16);case`knock`:return N(r(.9,(e,t)=>[0,.27,.51].reduce((n,r,a)=>n+(e>r?(i(148,e-r)+i(231,e-r)*.6+t*.3*Math.exp(-(e-r)*160))*Math.exp(-(e-r)*30)*(1-a*.1):0),0)),.14);case`drip`:return N(r(.45,e=>i(900+1500*Math.min(1,e*22),e)*Math.exp(-e*26)*Math.min(1,e*400)),.06);case`starter`:return N(r(1.5,(e,t)=>{a+=(t-a)*.4;let n=Math.sin(54.0338*e);return((e*(118+n*16)%1-.5)*.7+a*.5)*(.62+.38*n)*Math.min(1,e*20)*Math.min(1,(1.5-e)*12)}),.13);case`horn`:return N(r(1.4,e=>{let t=[311,370,466,370][Math.floor(e*5.7)%4],n=t=>Math.tanh(3*(i(t,e)+.5*i(t*2,e)+.35*i(t*3,e)));return(n(t)+n(t*1.26)*.7)*Math.min(1,e*60)*Math.min(1,(1.4-e)*16)}),.13);case`paper`:return N(r(.4,(e,t)=>(a+=(t-a)*.8,o+=(a-o)*.3,(a-o)*(.3+.7*Math.abs(Math.sin(e*31)*Math.sin(e*13)))*Math.sin(Math.PI*e/.4))),.05);case`dog`:return N(r(1.6,e=>[0,.34,.95].reduce((t,n)=>{let r=e-n;return r>0&&r<.2?t+Math.tanh(2*i(520-900*r,r)+i(1040-1500*r,r))*Math.sin(Math.PI*r/.2):t},0)),.06);case`owl`:return N(r(1.9,e=>[0,.55,.8].reduce((t,n,r)=>{let a=e-n,o=r===2?.7:.2;return a>0&&a<o?t+i(392-20*a,a)*Math.sin(Math.PI*a/o):t},0)),.05);case`sting`:return N(r(4.5,(e,t)=>(a+=(t-a)*.02,([55,58.3,82.4,87.3,164.8,174.6].reduce((t,n,r)=>t+i(n*(1+.003*Math.sin(e*(3+r))),e)/(1+r*.5),0)+a*5)*Math.min(1,e*1.6)*Math.exp(-e*.75))),.12);default:return N(r(3.2,(e,t)=>(a+=(t-a)*.5,([49,51.9,98,103.8,415,440,466,932].reduce((t,n,r)=>t+Math.tanh(1.6*i(n,e))/(1+r*.35),0)*.8+a*Math.exp(-e*9)*3)*Math.min(1,e*90)*Math.exp(-e*1.15))),.17)}}var ru=A.music.root,n=A.music.night,r=A.music.dark,au={none:{drone:0,high:0,beat:0,scale:n,every:[99,99],gain:0,bright:300},night:{drone:.1,high:0,beat:0,scale:n,every:[3.5,9],gain:.34,bright:420},tension:{drone:.2,high:.018,beat:0,scale:r,every:[6,15],gain:.2,bright:330},final:{drone:.34,high:.032,beat:.42,scale:r,every:[7,13],gain:.16,bright:260},dawn:{drone:.2,high:.012,beat:0,scale:n,every:[.8,2.6],gain:.5,bright:900},seat:{drone:.24,high:.02,beat:.12,scale:r,every:[2,5],gain:.34,bright:480}},ou=class{mood=`none`;next=4;beat=1;step=3;drone;high;tone;out;notes=new Map;ctx;constructor(e,t){this.ctx=e,this.out=e.createGain();let n=e.createGain();n.gain.value=.75,this.out.connect(n).connect(t);let r=e.createConvolver(),i=tu(e.sampleRate,`tunnel`,0),a=tu(e.sampleRate,`tunnel`,1),o=e.createBuffer(2,i.length,e.sampleRate);o.copyToChannel(i,0),o.copyToChannel(a,1),r.buffer=o;let s=e.createGain();s.gain.value=.3,this.out.connect(r).connect(s).connect(t),this.tone=e.createBiquadFilter(),this.tone.type=`lowpass`,this.tone.frequency.value=400,this.tone.Q.value=.7,this.drone=e.createGain(),this.drone.gain.value=0,this.tone.connect(this.drone).connect(this.out),this.high=e.createGain(),this.high.gain.value=0,this.high.connect(this.out);let c=(t,n,r,i,a)=>{let o=e.createOscillator(),s=e.createGain(),c=e.createOscillator(),l=e.createGain();o.type=n,o.frequency.value=t,s.gain.value=r,c.frequency.value=a,l.gain.value=t*.0035,c.connect(l).connect(o.frequency),o.connect(s).connect(i),o.start(),c.start()};c(ru,`sawtooth`,.4,this.tone,.07),c(ru*1.003,`sawtooth`,.32,this.tone,.11),c(ru*1.5,`triangle`,.35,this.tone,.05),c(ru/2,`sine`,.8,this.tone,.03),c(ru*8*1.0667,`sine`,.5,this.high,.19),c(ru*8*1.0125,`sine`,.45,this.high,.23),c(ru*12,`sine`,.25,this.high,.13)}go(e){if(e===this.mood)return;this.mood=e;let t=au[e],n=this.ctx.currentTime,r=e===`none`?1.2:3.2;this.drone.gain.setTargetAtTime(t.drone,n,r),this.high.gain.setTargetAtTime(t.high,n,r),this.tone.frequency.setTargetAtTime(t.bright,n,r),this.next=t.every[0]*.6}duck(e){this.out.gain.setTargetAtTime(1-.94*e,this.ctx.currentTime,.08)}get playing(){return this.mood}update(e){let t=au[this.mood];if(this.next-=e,this.next<=0&&t.gain>0){this.next=t.every[0]+Math.random()*(t.every[1]-t.every[0]);let e=Math.random()<.3?2:1;for(let n=0;n<e;n++)this.step=Math.max(0,Math.min(t.scale.length*2-1,this.step+Math.round((Math.random()-.5)*5))),this.note(ru*2*t.scale[this.step%t.scale.length]*(this.step>=t.scale.length?2:1),t.gain*(.7+Math.random()*.3),n*(.28+Math.random()*.2))}if(t.beat>0&&(this.beat-=e,this.beat<=0)){this.beat=this.mood===`final`?1.12:2.2;for(let[e,n]of[[0,1],[.26,.6]]){let r=this.ctx.currentTime+e,i=this.ctx.createOscillator(),a=this.ctx.createGain();i.frequency.setValueAtTime(58,r),i.frequency.exponentialRampToValueAtTime(32,r+.18),a.gain.setValueAtTime(0,r),a.gain.linearRampToValueAtTime(t.beat*n,r+.012),a.gain.exponentialRampToValueAtTime(8e-4,r+.42),i.connect(a).connect(this.out),i.start(r),i.stop(r+.5)}}}note(e,t,n){let r=Math.round(e*10),i=this.notes.get(r);if(!i){let t=eu(this.ctx.sampleRate,e,4,r);(i=this.ctx.createBuffer(1,t.length,this.ctx.sampleRate)).copyToChannel(t,0),this.notes.set(r,i)}let a=this.ctx.createBufferSource(),o=this.ctx.createGain();a.buffer=i,o.gain.value=t,a.connect(o).connect(this.out),a.start(this.ctx.currentTime+n)}},su={},F=Math.PI*2,cu=(e,t,n)=>Math.max(t,Math.min(n,e)),I=(e,t,n)=>{let r=new Float32Array(Math.round(e*t));for(let t=0;t<r.length;t++)r[t]=n(t/e,t);return r},L=(e,t,...n)=>{let r=new Float32Array(Math.round(e*t));for(let[t,i,a]of n){let n=Math.round(i*e);for(let e=0;e<t.length&&n+e<r.length;e++)n+e>=0&&(r[n+e]=r[n+e]+t[e]*a)}return r},lu=e=>Float32Array.from(e).reverse(),uu=(e,t)=>{let n=Math.floor(e.length/t)-1,r=new Float32Array(n);for(let i=0;i<n;i++){let n=i*t,a=Math.floor(n),o=n-a;r[i]=e[a]*(1-o)+(e[a+1]??0)*o}return r},du=(e,t,n,r)=>{let i=new Float32Array(e.length),a=0,o=0;for(let s=0;s<e.length;s++){let c=F*cu(n(s/t),20,t*.4)/t,l=Math.exp(-c/(2*r)),u=2*l*Math.cos(c)*a-l*l*o+e[s]*(1-l*l)*.5;o=a,a=u,i[s]=u}return i},fu=(e,t,n)=>{let r=1-Math.exp(-F*n/t),i=new Float32Array(e.length),a=0,o=0;for(let t=0;t<e.length;t++)a+=(e[t]-a)*r,o+=(a-o)*r,i[t]=o;return i},pu=(e,t,n)=>{let r=e.length/t;for(let i=0;i<e.length;i++)e[i]=e[i]*n(i/t,r);return e},R=(e,t,n)=>{let r=j(n);return I(e,t,()=>r()*2-1)},mu=(e,t,n,r,i)=>{let a=j(i);return I(e,t,e=>{let t=(a()*2-1)*r*Math.exp(-e*190);for(let[r,i,a]of n)t+=Math.sin(F*r*e)*i*Math.exp(-e*a);return t})},hu={a:[760,1180,2650],o:[480,860,2400],e:[480,1900,2600],i:[290,2250,3e3],u:[320,760,2250]},gu=(e,t,n)=>{let r=j(n.seed),i=0,a=0,o=0,s=I(e,t,t=>{a+=(r()*2-1-a)*.02,i+=n.f(t)*(1+a*n.rough*.9)/e,o=Math.floor(i)%2?1:1-n.rough*.6;let s=i%1;return((s<.6?Math.sin(Math.PI*s/.6)**2:0)-.3)*o*(1-n.air)*2+(r()*2-1)*(n.air+n.rough*.25)}),c=hu[n.from],l=hu[n.to??n.from],u=n.size??1,d=c.map((n,r)=>du(s,e,e=>(n+(l[r]-n)*cu(e/t,0,1))*u,7+r*3));return I(e,t,(e,t)=>Math.tanh((d[0][t]+d[1][t]*.75+d[2][t]*.55+s[t]*.06)*(2.4+n.rough*2))*n.env(e))},_u=(e,t,n)=>r=>r<e?(r/e)**2:r<e+t?1:Math.max(0,1-(r-e-t)/n)**1.6,ed=(e,t=52)=>I(e,.5,e=>Math.sin(F*(t*e+1.3*(1-Math.exp(-e*26))))*Math.exp(-e*10)*Math.min(1,e*160)),td=(e,t,n,r)=>{let i=R(e,t,r),a=du(i,e,e=>n?1500-e/t*700:1e3+e/t*1100,1.6),o=du(i,e,()=>420,1.2);return I(e,t,(e,r)=>(a[r]+o[r]*.7)*Math.sin(Math.PI*cu(e/t,0,1)**(n?.55:1.5))**1.3)},nd=(e,t,n)=>{let r=j(n),i=6,a=0,o=fu(e,t,900);return I(t,e.length/t,(e,n)=>(n%2400==0&&(i=5+r()*11),a+=i/t,o[n]*(.35+.65*Math.abs(Math.sin(Math.PI*a)))))},rd=e=>{let t=gu(e,2.2,{f:e=>74-14*e+9*Math.sin(e*31),from:`o`,to:`a`,rough:1,air:.3,size:.72,env:_u(.06,.7,1.4),seed:71}),n=gu(e,2.2,{f:e=>111-24*e,from:`u`,to:`o`,rough:.9,air:.42,size:.6,env:_u(.12,.5,1.5),seed:72});return L(e,2.4,[t,0,1],[n,.02,.8],[ed(e,34),0,1.6])},id={...su,E01:{rms:.1,make:e=>{let t=du(R(e,4.5,1),e,()=>1960,4);return I(e,4.5,(e,n)=>{let r=0;for(let[t,n]of[[73.4,1],[77.8,.55],[146.8,.35],[220.4,.2]])r+=Math.tanh(2*Math.sin(F*t*e+1.4*Math.sin(e*5.1)))*n;return(r+t[n]*1.2)*Math.min(1,(e/2.6)**2)*(e>4.44?Math.max(0,(4.5-e)/.06):1)})}},E02:{rms:.1,make:e=>L(e,2.2,[td(e,1.35,!1,2),0,1],[mu(e,.9,[[1320,.3,5],[1397,.25,6]],0,2),1.3,.35])},E03:{rms:.12,make:e=>{let t=t=>mu(e,.5,[[196,1,24],[412,.7,30],[1730,.35,42],[2610,.24,60]],.9,t);return L(e,1.8,[t(3),0,1],[t(4),.42,.9],[t(5),.86,1.15])}},E04:{rms:.09,make:e=>{let t=pu(R(e,.28,9),e,e=>(Math.sin(e*420)>.2?1:.15)*Math.exp(-e*7));return L(e,2,...Array.from({length:9},(t,n)=>[(t=>mu(e,.06,[[2900,.4,110],[1240,.6,90]],1,t))(n+20),n*.105,.8]),[mu(e,1.1,[[2093,1,4],[5274,.4,7]],.1,3),1.02,.55],[t,1.42,.8])}},E05:{rms:.08,make:e=>{let t=R(e,1.7,8),n=0;return I(e,1.7,(r,i)=>{let a=640+260*Math.sin(r*5.3)+120*Math.sin(r*17);n+=a/e;let o=Math.max(0,Math.sin(r*7.4))**.6;return(Math.tanh(4*(n%1-.5))*.35+t[i]*.14)*o*Math.min(1,r*9)*Math.min(1,(1.7-r)*4)})}},E06:{rms:.1,make:e=>{let t=pu(R(e,2.2,11),e,e=>Math.sin(e*97*(1+.6*Math.sin(e*2.1)))>.86?1:.02),n=du(t,e,e=>310+90*Math.sin(e*2.4),38),r=du(t,e,e=>742+190*Math.sin(e*2.4+.4),45);return I(e,2.2,(e,t)=>(n[t]+r[t]*.8)*_u(.25,1.1,.8)(e))}},E07:{rms:.08,make:e=>L(e,2.2,[td(e,1.5,!0,14),0,1],[fu(R(e,1.6,15),e,240),.1,.25])},E08:{rms:.1,make:e=>{let t=du(pu(R(e,1.1,16),e,e=>+(Math.sin(e*61)>.8)),e,()=>520,22),n=(t,n)=>gu(e,.15,{f:e=>t-260*e,from:`a`,to:`e`,rough:.1,air:.28,size:1.3,env:_u(.02,.05,.08),seed:n});return L(e,2.6,[t,0,1.1],[mu(e,.3,[[3100,.5,40],[2200,.5,34]],.4,17),.75,.6],[mu(e,.35,[[82,1,16],[140,.4,22]],.7,18),1.12,.9],[n(455,1),1.55,.7],[n(500,2),1.74,.75],[n(470,3),1.93,.6])}},E09:{rms:.09,make:e=>{let t=mu(e,.22,[[1100,.5,70],[320,1,46]],1,19),n=I(e,.6,e=>Math.tanh(3*Math.sin(F*100*e*(1-e*.35)))*Math.exp(-e*6));return L(e,.8,[t,0,1],[n,.02,.4])}},M01:{rms:.09,make:e=>{let t=(t,n)=>{let r=du(R(e,.42,t),e,e=>(1500+620*Math.sin(Math.PI*e/.42))*n,46);return I(e,.42,(e,t)=>r[t]*Math.sin(Math.PI*e/.42))};return L(e,3.4,[t(21,1),0,1],[t(22,.84),.72,.8],[t(23,1.02),1.44,.95],[t(24,.83),2.16,.8],[t(25,1),2.88,.7])}},M02:{rms:.13,make:e=>{let t=j(26),n=Array.from({length:15},(n,r)=>[mu(e,.05,[[900+t()*1700,.7,150],[260+t()*200,.8,100]],1.2,30+r),.02+r*.024+t()*.014,.5+t()*.8]),r=eu(e,58.3,2.8,5),i=eu(e,61.7,2.8,6);return L(e,3,...n,[r,.36,2.4],[i,.37,2],[eu(e,932,1.4,7),.36,.6])}},M03:{rms:.09,make:e=>lu(I(e,3.2,e=>{let t=0;for(let[n,r,i]of[[987,1,1.1],[1046.5,.7,1.3],[1976,.35,2],[493,.3,.9]])t+=Math.sin(F*n*e+.8*Math.sin(e*9))*r*Math.exp(-e*i);return t*Math.min(1,e*500)}))},M04:{rms:.13,make:e=>{let t=R(e,2.6,31),n=0,r=0,i=du(t,e,()=>1900,1.1);return I(e,2.6,(t,a)=>{let o=900+2200*Math.abs(Math.sin(t*2.6+Math.sin(t*11)*.5));n+=o/e,r+=(o*1.013+31)/e;let s=Math.sin(t*47)*Math.sin(t*13)>-.25?1:.12;return(Math.sin(F*n)*.6+Math.sin(F*r)*.5+i[a]*2.4)*s*_u(.03,1.7,.85)(t)})}},M05:{rms:.1,make:e=>{let t=j(33),n=fu(R(e,3.6,34),e,2600),r=I(e,3.6,(e,t)=>n[t]*.5*_u(.2,.8,2.4)(e));for(let n=0;n<90;n++){let n=Math.floor(t()**1.5*3.3*e),i=420+t()*1500,a=.25+t()*.6;for(let t=0;t<e*.05;t++){let o=t/e;n+t<r.length&&(r[n+t]=r[n+t]+a*Math.sin(F*(i+5200*o)*o)*Math.exp(-o*75))}}return r}},M06:{rms:.15,make:e=>{let t=fu(R(e,6,35),e,90);return I(e,6,(e,n)=>{let r=(21+5*Math.sin(Math.PI*cu(e/6,0,1)))*e%1;return(Math.exp(-r*6)*Math.sin(F*47*e)*1.2+Math.exp(-((r+.5)%1)*8)*Math.sin(F*71*e)*.7+t[n]*2.4)*Math.sin(Math.PI*e/6)**1.4})}},M07:{rms:.09,make:e=>{let t=t=>{let n=R(e,.2,t),r=du(n,e,()=>2300,1.4),i=fu(n,e,340);return I(e,.2,(e,t)=>i[t]*3*Math.exp(-e*60)+r[t]*.9*Math.exp(-(((e-.045)/.03)**2)))};return L(e,3,...Array.from({length:7},(e,n)=>[t(40+n),n*.37,n===6?1.4:.8+n%2*.2]))}},M08:{rms:.15,make:e=>L(e,3,[lu(pu(fu(R(e,.7,47),e,700),e,e=>Math.exp(-e*5))),0,1.4],[ed(e),1,2.4],[ed(e,44),1.28,1.7],[I(e,1.9,e=>Math.sin(F*8200*e)*.05*_u(.3,.8,.8)(e)),1,1])},M09:{rms:.13,make:e=>L(e,.55,[mu(e,.5,[[96,1,15],[173,.8,19],[288,.45,26],[611,.18,38]],.45,48),0,1],[pu(fu(R(e,.14,49),e,900),e,e=>Math.exp(-e*40)),.012,1.1])},M10:{rms:.1,make:e=>L(e,2.8,[td(e,2.2,!0,50),0,1.2],[gu(e,.9,{f:()=>78,from:`o`,to:`u`,rough:1,air:.7,size:.8,env:_u(.2,.2,.5),seed:51}),1.35,.25])},M11:{rms:.15,make:e=>{let t=I(e,2.9,e=>{let t=1-.035*e,n=n=>Math.tanh(2.6*(Math.sin(F*n*t*e)+.5*Math.sin(F*n*2*t*e)));return(n(233)+n(294)*.8+n(311)*.6)*_u(.05,1.9,.9)(e)});return L(e,4.7,[I(e,4.6,e=>Math.exp(-(41*e%1)*5)*Math.sin(F*66*e)*(e/4.6)**2*(e>4.5?(4.6-e)*10:1)),0,1.5],[fu(t,e,1300),1.5,.6])}},H01:{rms:.2,make:e=>{let t=mu(e,.8,[[118,1.4,12],[530,.9,20],[1870,.6,24],[3120,.45,30]],2,52),n=gu(e,1.9,{f:e=>520+260*Math.sin(Math.min(1.6,e*3))-190*e,from:`a`,to:`e`,rough:.8,air:.3,size:1.06,env:_u(.03,.85,1),seed:53}),r=gu(e,1.9,{f:e=>555+220*Math.sin(Math.min(1.6,e*2.7))-170*e,from:`a`,to:`i`,rough:.9,air:.36,size:.94,env:_u(.05,.75,1.05),seed:54}),i=L(e,1.9,[n,0,1],[r,0,.8]);return L(e,2.5,[t,0,1.2],[i,.05,.62],[nd(i,e,55),.12,1.5])}},H02:{rms:.16,make:e=>{let t=(t,n)=>gu(e,4.6,{f:e=>t*(1+.012*Math.sin(e*5+n))*(e>3?1+(e-3)*.16:1),from:`u`,to:`a`,rough:.12,air:.2,env:e=>Math.min(1,e/3.4)**2.2*(e>4.5?(4.6-e)*10:1),seed:56+n});return L(e,5.2,[ed(e),0,1.4],[ed(e),.71,1.2],[ed(e),1.13,1.5],[ed(e),2.05,1.6],[ed(e),2.34,1.5],[ed(e,47),3.2,1.8],[t(116.5,1),0,.6],[t(123.5,2),0,.6],[t(174.6,3),0,.5],[t(185,4),0,.5],[ed(e,36),4.58,2.6])}},H03:{rms:.18,make:e=>L(e,2.4,[gu(e,1.6,{f:e=>265+330*e-210*e*e,from:`i`,to:`e`,rough:.95,air:.42,size:.92,env:_u(.04,.6,.95),seed:61}),0,1],[gu(e,1.6,{f:e=>131+40*e,from:`i`,rough:1,air:.3,size:.8,env:_u(.04,.5,1),seed:62}),0,.7],[mu(e,.6,[[61,1.6,9]],.6,63),0,1.3])},H03b:{rms:.07,make:e=>{let t=t=>I(e,.35,e=>(Math.sin(F*t*e)*.6+Math.sin(F*t*2.76*e)*.4)*Math.exp(-e*24));return L(e,3,[t(700),0,1],[t(610),.63,.8],[t(760),1.05,1],[t(655),1.7,.9],[t(720),2.02,1],[t(590),2.5,.9])}},H04:{rms:.17,make:e=>{let t=I(e,3.4,e=>Math.sin(F*(31*e+2.4*(1-Math.exp(-e*5))))*Math.exp(-e*1.5));return L(e,5,[lu(pu(fu(R(e,1.5,64),e,420),e,e=>Math.exp(-e*2.6))),0,2.6],[t,1.46,1.5],[gu(e,3,{f:e=>41-4*e,from:`u`,to:`o`,rough:.5,air:.3,size:.55,env:_u(.3,.8,1.8),seed:65}),1.5,.8])}},H05:{rms:.18,make:e=>L(e,2.4,[mu(e,1.8,[[38,2,3.4],[57,1.1,5],[113,.6,9],[431,.3,14]],1.8,66),0,1.2],[pu(fu(R(e,1.4,67),e,260),e,e=>Math.exp(-e*3)),.02,2])},H05b:{rms:.08,make:e=>L(e,1.6,[lu(pu(fu(R(e,1.4,68),e,1400),e,e=>Math.exp(-e*3.2)*Math.min(1,e*90))),0,1.6])},H06:{rms:.2,make:e=>{let t=(t,n)=>mu(e,.95,[[n,2,7],[n*1.83,1,11],[n*5.1,.6,15],[n*12.7,.35,26]],2.2,t);return L(e,2.6,[t(69,47),0,1],[t(70,44),.66,1.1],[t(71,41),1.3,1.4])}},H07:{rms:.14,make:e=>{let t=0,n=fu(R(e,4.4,73),e,500);return I(e,4.4,(r,i)=>{let a=24+26*Math.sin(Math.PI*cu((r-.4)/3.4,0,1))**2;t+=a/e;let o=t%1;return(Math.exp(-o*5)*Math.sin(F*88*r)+Math.exp(-(o*3%1)*4)*.35*Math.sin(F*140*r)+n[i]*.9)*_u(.3,2.9,1.1)(r)})}},H08:{rms:.2,make:rd},H08b:{rms:.1,make:e=>L(e,.6,[mu(e,.5,[[84,1,14],[840,.5,60]],1.6,74),0,1])},H09:{rms:.15,make:e=>L(e,.6,[mu(e,.45,[[104,1.2,21],[243,.7,30],[1510,.25,50]],.7,76),0,1],[pu(fu(R(e,.3,77),e,3200),e,e=>Math.exp(-e*26)),0,.8])},H10:{rms:.17,make:e=>{let t=uu(_l(e,1.5,210,.9,9),.52),n=gu(e,2.6,{f:e=>240-120*Math.min(1,e/1.6)+10*Math.sin(e*22),from:`e`,to:`o`,rough:.7,air:.3,size:.86,env:e=>Math.min(1,e/1.1)**1.6*cu((2.6-e)*3,0,1),seed:78});return L(e,3.1,[t,0,.9],[n,.4,.9])}},H11:{rms:.15,make:e=>L(e,2.4,...Array.from({length:6},(t,n)=>[td(e,1.25+n*.07,!1,80+n),.14-n*.02,1]),[mu(e,1.1,[[44,2,5],[880,.12,7]],.8,90),1.32,1.4])}},ad=(e,t)=>{let n=id[e],r=N(n.make(t),n.rms),i=Math.min(r.length,Math.round(t*.012));for(let e=0;e<i;e++)r[r.length-1-e]=r[r.length-1-e]*(e/i);return r},od={"last-route/bisht/contractor-sahib-you-are-paying-3krgnx":4.42,"last-route/bisht/eyes-on-the-road-6tz5pr":1.54,"last-route/bisht/failing-to-stop-for-a-b3l7av":3.5,"last-route/bisht/forty-is-the-limit-on-j07h72":4.78,"last-route/bisht/night-duty-i-ride-free-za1g3q":1.97,"last-route/bisht/no-i-am-looking-for-8umd6x":3.46,"last-route/bisht/not-a-talker-i-will-1s7p8x":2.38,"last-route/bisht/that-goes-in-my-report-pcbxzj":2.38,"last-route/bisht/valid-to-31-december-1998-gy8ock":5.98,"last-route/bisht/you-cannot-park-here-regulations-pcu5ka":2.47,"last-route/bisht/you-left-your-seat-handbrake-4p9po3":4.06,"last-route/bisht/your-permit-when-does-it-yc5vg1":1.9,"last-route/bisht/your-set-picks-up-better-kx9md9":4.01,"last-route/driver/a-child-s-school-bag-vvfc0t":5.81,"last-route/driver/everyone-in-kalsar-knows-the-2q9rm9":4.85,"last-route/driver/first-stop-kalsar-bazaar-the-eq4tyf":3.05,"last-route/driver/kalsar-depot-twenty-to-midnight-8ebpn0":6.89,"last-route/driver/no-that-is-not-how-etof0s":2.38,"last-route/driver/the-note-on-the-office-w1ldsk":5.81,"last-route/driver/the-radio-clicks-by-itself-i0c5rf":5.38,"last-route/driver/the-ticket-machine-has-printed-yl6d49":8.14,"last-route/driver/tyres-hard-lamps-whole-mud-ngkuoi":6.86,"last-route/driver/you-did-not-stop-the-f5ipq0":4.46,"last-route/driver/you-kept-your-foot-down-3nogbg":5.9,"last-route/gopal/ah-7n-on-time-as-e7bd4w":3.46,"last-route/gopal/and-yet-i-always-count-x33ejr":2.57,"last-route/gopal/cold-tonight-colder-than-the-9ixo7h":3.1,"last-route/gopal/correct-two-were-built-full-0yr6ap":2.57,"last-route/gopal/driver-a-question-from-my-nlviav":6.55,"last-route/gopal/eleven-bends-to-dhungi-the-vm1dpn":6.12,"last-route/gopal/good-a-quiet-bus-is-8qu8aw":3.31,"last-route/gopal/i-am-marking-papers-geography-t8ygr8":7.51,"last-route/gopal/i-have-set-this-road-2050aq":5.38,"last-route/gopal/madam-in-thirty-years-i-w09hjq":4.3,"last-route/gopal/negi-i-taught-at-suryagaon-ux4135":6.74,"last-route/gopal/no-matter-beta-we-know-rlflq4":4.68,"last-route/gopal/now-that-is-a-new-mziut5":4.92,"last-route/gopal/rain-by-the-bridge-i-lo7whv":3.91,"last-route/gopal/slowly-slowly-we-have-all-bzutdq":3.82,"last-route/gopal/that-station-closed-years-ago-9lifct":3.05,"last-route/gopal/the-government-built-two-so-e8bfbg":4.42,"last-route/gopal/the-mountain-is-older-than-zrd9o6":4.8,"last-route/gopal/waiting-for-someone-they-are-wvgcjc":3.41,"last-route/gopal/yes-that-is-what-you-eybswp":2.64,"last-route/kamla/is-it-her-did-you-cwfto9":1.68,"last-route/kamla/it-is-there-it-is-o2hwdp":4.54,"last-route/kamla/leave-it-on-they-read-qy4r57":4.01,"last-route/kamla/masterji-did-you-teach-my-spa2so":4.44,"last-route/kamla/my-girl-never-sleeps-on-gedy7i":4.01,"last-route/kamla/please-do-not-move-the-l0sun6":3.6,"last-route/kamla/please-slow-down-if-she-qprxup":3.6,"last-route/kamla/please-there-are-children-on-0vsuvj":2.35,"last-route/kamla/seat-thirteen-and-fourteen-fourteen-k3j43b":4.03,"last-route/kamla/she-hates-the-dark-she-yrz8vy":3.02,"last-route/kamla/she-will-get-on-at-1rl6yz":4.58,"last-route/kamla/thank-you-the-last-driver-xp669u":2.54,"last-route/meher/it-keeps-breathing-in-it-xigqd6":3.17,"last-route/radio/this-is-devgarh-hill-radio-bic5ju":6.5,"last-route/saxena/an-inspection-a-formality-some-020mwx":5.06,"last-route/saxena/constable-if-i-start-paying-m7g15r":4.32,"last-route/saxena/driver-some-of-us-have-1m0gnw":2.11,"last-route/saxena/driver-whatever-happens-don-t-sqp6wp":4.85,"last-route/saxena/good-good-speed-i-have-slk5o9":2.83,"last-route/saxena/saxena-suryagaon-straight-through-there-zr63z7":4.66,"last-route/saxena/send-the-bill-to-the-91op62":2.95,"last-route/saxena/why-are-we-stopping-we-oisg75":2.57,"last-route/saxena/why-are-you-back-here-75kp81":2.76,"last-route/tara/excuse-me-the-person-behind-11p2zv":3.38,"last-route/whisper/devendra-g4fj4i":1.51,"last-route/whisper/is-this-the-seven-n-cbnw7k":2.09,"last-route/whisper/line-a39dc2":1.06,"last-route/whisper/one-two-three-four-aizc7z":1.7,"never-arrived/dsouza/good-evening-driver-do-you-dmd39v":5.04,"return-ticket/munni/you-got-old-fjguev":1.7,"road-beneath/rohan/evening-asha-ji-one-corpse-e08ycr":3.5},sd=(e,t)=>od[or(e,t)],cd={level:()=>0,stop:()=>void 0,done:!0},ld=class{missing=new Set;cache=new Map;live=new Set;ctx;out;room;base;most=60;constructor(e,t,n,r){this.ctx=e,this.out=t,this.room=n,this.base=r}prepare(e){for(let t of e)this.fetch(or(t.who,t.text))}fetch(e){let t=this.cache.get(e);if(t)return this.cache.delete(e),this.cache.set(e,t),t;if(od[e]===void 0)return this.missing.add(e),Promise.resolve(null);let n=fetch(`${this.base}assets/audio/voices/${e}.mp3`).then(e=>{if(!e.ok)throw Error(String(e.status));return e.arrayBuffer()}).then(e=>this.ctx.decodeAudioData(e)).catch(()=>(this.missing.add(e),null));for(this.cache.set(e,n);this.cache.size>this.most;)this.cache.delete(this.cache.keys().next().value);return n}play(e,t,n={}){let r=or(e,t);if(od[r]===void 0)return this.missing.add(r),cd;let i=this.ctx,a=i.createGain(),o=i.createAnalyser(),s=new Float32Array(512);o.fftSize=512;let c=null,l=!1,u=null,d={level:()=>{if(l||!c)return 0;o.getFloatTimeDomainData(s);let e=0;for(let t of s)e+=t*t;return O((Math.sqrt(e/s.length)-.012)*7.5,0,1)},stop:(e=.12)=>{if(l)return;l=!0,this.live.delete(d);let t=i.currentTime;a.gain.cancelScheduledValues(t),a.gain.setTargetAtTime(0,t,e/3),c?.stop(t+e+.05)},get done(){return l},move:()=>{if(u&&n.at){let e=n.at(),t=i.currentTime;u.positionX.setTargetAtTime(e.x,t,.03),u.positionY.setTargetAtTime(e.y,t,.03),u.positionZ.setTargetAtTime(e.z,t,.03)}}};return this.live.add(d),this.fetch(r).then(e=>{if(l)return;if(!e){l=!0,this.live.delete(d);return}c=i.createBufferSource(),c.buffer=e,c.playbackRate.value=n.rate??1,a.gain.value=n.gain??1;let t=c;t.connect(o);let r=(e,n,r=.7,a=0)=>{let o=i.createBiquadFilter();o.type=e,o.frequency.value=n,o.Q.value=r,o.gain.value=a,t.connect(o),t=o},s=n.as??`plain`;if(s===`radio`||s===`broken`){r(`highpass`,420),r(`lowpass`,s===`broken`?2100:2900),r(`peaking`,1500,1.4,7);let n=i.createWaveShaper(),a=new Float32Array(257),o=s===`broken`?14:5;for(let e=0;e<257;e++)a[e]=Math.tanh((e-128)/128*o)/Math.tanh(o);if(n.curve=a,t.connect(n),t=n,s===`broken`){let n=i.createOscillator(),r=i.createGain(),a=i.createGain();n.type=`square`,n.frequency.value=7.3,r.gain.value=.33,a.gain.value=.62,n.connect(r).connect(a.gain),n.start(),n.stop(i.currentTime+e.duration+2),t.connect(a),t=a}}if(s===`wall`&&r(`lowpass`,620),s===`far`&&(r(`lowpass`,1500),r(`highpass`,260)),t.connect(a),n.at){u=i.createPanner(),u.panningModel=`HRTF`,u.distanceModel=`inverse`,u.refDistance=s===`far`?7:1.9,u.rolloffFactor=.75;let e=n.at();if(u.positionX.value=e.x,u.positionY.value=e.y,u.positionZ.value=e.z,a.connect(u),u.connect(this.out),s!==`close`){let e=i.createGain();e.gain.value=s===`far`?.9:.28,u.connect(e).connect(this.room)}}else a.connect(this.out);c.onended=()=>{l=!0,this.live.delete(d)},c.start(i.currentTime+(n.delay??0))}),d}update(){for(let e of this.live)e.move()}stopAll(e=.1){for(let t of[...this.live])t.stop(e)}},ud=[`E02`,`E07`,`E09`,`H02`,`H03b`,`H04`,`H05`,`H11`,`M08`],dd={"last-route":`EMH`,"return-ticket":`R`,"never-arrived":`A`,"road-beneath":`B`},fd=Object.keys(id).filter(e=>rl?rl.includes(e):ud.includes(e)||dd[`last-route`].includes(e[0])||!1),pd=class{ctx;master;buses;buffers=new Map;loops=new Map;body;outside;tunnelSend;valleySend;room;music;last={bounce:0,brake:0,drip:2,far:9,whisper:8,rattle:0};ready=!1;radioTone;speaking=0;hushed;moving=new Set;voices;missing=[];constructor(){let e=this.ctx=new AudioContext({latencyHint:`interactive`});this.master=e.createGain();let t=e.createDynamicsCompressor();t.threshold.value=-9,t.ratio.value=6,t.attack.value=.004,t.release.value=.22,this.master.connect(t).connect(e.destination);let n=()=>{let t=e.createGain();return t.connect(this.master),t};this.buses={effects:n(),dialogue:n(),music:n(),scares:n()},this.hushed=e.createGain(),this.hushed.connect(this.buses.effects),this.body=e.createBiquadFilter(),this.body.type=`lowpass`,this.body.frequency.value=3200,this.body.connect(this.hushed),this.outside=e.createBiquadFilter(),this.outside.type=`lowpass`,this.outside.frequency.value=9e3,this.outside.connect(this.hushed),this.tunnelSend=e.createGain(),this.tunnelSend.gain.value=0,this.valleySend=e.createGain(),this.valleySend.gain.value=.2,this.room=e.createGain(),this.room.gain.value=.35}buffer(e,t){let n=t(),r=this.ctx.createBuffer(1,n.length,this.ctx.sampleRate);return r.copyToChannel(n,0),this.buffers.set(e,r),r}async file(e,t){try{let n=await fetch(t);if(!n.ok)throw Error(String(n.status));this.buffers.set(e,await this.ctx.decodeAudioData(await n.arrayBuffer()))}catch{this.missing.push(e)}}async load(e,t){let n=this.ctx.sampleRate,r=()=>new Promise(e=>setTimeout(e,0)),i=Promise.all([`diesel`,`skid`,`hit`].map(t=>this.file(t,`${e}assets/audio/${t}.mp3`))),a=[...fd.map(e=>()=>void this.buffer(`scare:${e}`,()=>ad(e,n))),...dl.flatMap(e=>[0,1].map(t=>()=>void this.buffer(`eng${e}${t}`,()=>fl(n,e,t)))),()=>void this.buffer(`air`,()=>pl(n,5,.35,3)),()=>void this.buffer(`deep`,()=>pl(n,6,.97,4)),()=>void this.buffer(`white`,()=>pl(n,3,0,5)),()=>void this.buffer(`roof`,()=>ml(n,4,520,1150,.018,6)),()=>void this.buffer(`leaves`,()=>ml(n,5,260,2600,.007,7)),()=>void this.buffer(`crickets`,()=>hl(n)),()=>void this.buffer(`thunderNear`,()=>gl(n,1,1)),()=>void this.buffer(`thunderFar`,()=>gl(n,.12,2)),()=>void this.buffer(`whisper`,()=>_l(n,5,140,0,3)),()=>void this.buffer(`murmur`,()=>_l(n,6,132,.8,4)),()=>void this.buffer(`station`,()=>_l(n,7,205,.9,5)),...[`click`,`tick`,`key`,`step`,`stepMetal`,`door`,`air2`,`gear`,`wiper`,`rattle`,`thump`,`knock`,`drip`,`starter`,`horn`,`paper`,`dog`,`owl`,`sting`,`shock`].map(e=>()=>void this.buffer(e,()=>nu(n,e===`air2`?`air`:e)))];for(let[e,n]of a.entries())n(),e%3==0&&(t(e/a.length),await r());await i;let o=(e,t,r)=>{let i=this.ctx.createConvolver(),a=tu(n,e,0),o=tu(n,e,1),s=this.ctx.createBuffer(2,a.length,n);s.copyToChannel(a,0),s.copyToChannel(o,1),i.buffer=s,t.connect(i).connect(r)};o(`tunnel`,this.tunnelSend,this.buses.effects),o(`valley`,this.valleySend,this.hushed),o(`cabin`,this.room,this.buses.effects),this.body.connect(this.tunnelSend),this.outside.connect(this.valleySend);for(let e of dl)for(let t of[0,1])this.loop(`eng${e}${t}`,this.body);this.buffers.has(`diesel`)&&this.loop(`diesel`,this.body),this.buffers.has(`skid`)&&this.loop(`skid`,this.outside);for(let[e,t,n]of[[`tyres`,`deep`,this.body],[`wind`,`air`,this.outside],[`gale`,`deep`,this.outside],[`roof`,`roof`,this.body],[`leaves`,`leaves`,this.outside],[`crickets`,`crickets`,this.outside],[`stream`,`air`,this.outside],[`whisper`,`whisper`,this.body],[`tunnelAir`,`deep`,this.outside],[`scrape`,`white`,this.body],[`dread`,`deep`,this.buses.effects]])this.loop(e,n,t);this.radioTone=this.ctx.createBiquadFilter(),this.radioTone.type=`bandpass`,this.radioTone.frequency.value=1500,this.radioTone.Q.value=.8,this.radioTone.connect(this.buses.dialogue),this.loop(`static`,this.radioTone,`white`),this.loop(`station`,this.radioTone,`station`),this.music=new ou(this.ctx,this.buses.music),this.voices=new ld(this.ctx,this.buses.dialogue,this.room,e),this.ready=!0}loop(e,t,n=e){let r=this.ctx.createBufferSource(),i=this.ctx.createGain();r.buffer=this.buffers.get(n),r.loop=!0,i.gain.value=0,r.connect(i).connect(t),r.start(0,Math.random()*r.buffer.duration),this.loops.set(e,{src:r,gain:i})}set(e,t,n=1,r=.06){let i=this.loops.get(e);if(!i)return;let a=this.ctx.currentTime;i.gain.gain.setTargetAtTime(O(t,0,2),a,r),i.rate!==n&&(i.src.playbackRate.setTargetAtTime(n,a,.05),i.rate=n)}volumes(e){let t=this.ctx.currentTime;this.master.gain.setTargetAtTime(e.master**1.6*1.15,t,.03),this.buses.effects.gain.setTargetAtTime(e.effects**1.6,t,.03),this.buses.dialogue.gain.setTargetAtTime(e.dialogue**1.6,t,.03),this.buses.music.gain.setTargetAtTime(e.music**1.6,t,.03),this.buses.scares.gain.setTargetAtTime(e.effects**1.6,t,.03)}async resume(){this.ctx.state!==`running`&&await this.ctx.resume().catch(()=>void 0)}suspend(){this.ctx.suspend().catch(()=>void 0)}play(e,t=1,n={}){let r=this.buffers.get(e);if(!r)return;let i=this.ctx.createBufferSource(),a=this.ctx.createGain();i.buffer=r,i.playbackRate.value=n.rate??1,a.gain.value=t,i.connect(a);let o=a;if(n.at){let e=this.ctx.createPanner();e.panningModel=`HRTF`,e.distanceModel=`inverse`,e.refDistance=1.6,e.rolloffFactor=1.1,e.positionX.value=n.at.x,e.positionY.value=n.at.y,e.positionZ.value=n.at.z,a.connect(e),o=e}if(o.connect(this.buses[n.bus??`effects`]),n.echo){let e=this.ctx.createGain();e.gain.value=n.echo,o.connect(e).connect(this.tunnelSend)}n.at&&o.connect(this.room),i.start(this.ctx.currentTime+(n.delay??0))}scare(e,t,n={}){let r=this.buffers.get(`scare:${e}`);if(!r)return{stop:()=>void 0};let i=this.ctx,a=i.createBufferSource(),o=i.createGain(),s=i.currentTime+(n.delay??0),c=Math.min(n.limit===!1?1.7:1.35,t)*(n.soft?.5:1);a.buffer=r,a.playbackRate.value=n.rate??1,a.connect(o),n.soft?(o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(c,s+.4)):o.gain.value=c;let l=o,u={p:null,at:n.at};if(n.at){let e=i.createPanner(),t=n.at();e.panningModel=`HRTF`,e.distanceModel=`inverse`,e.refDistance=2.4,e.rolloffFactor=.8,e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,o.connect(e),l=e,u.p=e,this.moving.add(u)}l.connect(this.buses.scares),l.connect(this.room);let d=i.createGain();d.gain.value=.35,l.connect(d).connect(this.tunnelSend),a.start(s);let f=!1;return a.onended=()=>{f=!0,this.moving.delete(u)},{stop:(e=.15)=>{if(f)return;f=!0;let t=i.currentTime;o.gain.cancelScheduledValues(t),o.gain.setTargetAtTime(0,t,e/3),a.stop(t+e+.05)}}}listener(e,t){let n=this.ctx.listener,r=this.ctx.currentTime;n.positionX&&(n.positionX.setTargetAtTime(e.x,r,.02),n.positionY.setTargetAtTime(e.y,r,.02),n.positionZ.setTargetAtTime(e.z,r,.02),n.forwardX.setTargetAtTime(t.x,r,.02),n.forwardY.setTargetAtTime(t.y,r,.02),n.forwardZ.setTargetAtTime(t.z,r,.02))}update(e){if(!this.ready)return;let t=e.dt,n=this.ctx.currentTime,r=1-e.stillness,i=e.inside;A.look.snow&&(e.rain*=.05);let a=1;for(;a<dl.length-1&&e.rpm>dl[a];)a++;let o=a-1,s=O((e.rpm-dl[o])/(dl[a]-dl[o]),0,1),c=+!!e.engine,l=k(1,.45,e.stillness);dl.forEach((t,n)=>{let r=n===o?Math.cos(s*Math.PI/2):n===a?Math.sin(s*Math.PI/2):0;for(let n of[0,1])this.set(`eng${t}${n}`,c*r*(n?e.load:1-e.load)*k(.42,.66,e.load)*l,O(e.rpm/t,.5,1.9))}),this.set(`diesel`,c*.34*O(1.5-e.rpm/1500,.15,1)*l,O(e.rpm/640,.7,2.6)),this.body.frequency.setTargetAtTime((i?2700+e.load*1400:7500)*k(1,.4,e.stillness),n,.12),this.outside.frequency.setTargetAtTime(i?2300:12e3,n,.12);let u=1-e.covered;this.tunnelSend.gain.setTargetAtTime(.42*e.covered*r,n,.15),this.valleySend.gain.setTargetAtTime(.22*u,n,.3);let d=O(e.speed/16,0,1);this.set(`tyres`,d**1.3*.75*(1+e.rain*.3),.8+d*.9),this.set(`wind`,O((e.speed/22)**2*.22+e.wind*.085*u,0,.6),.75+d*.5),this.set(`gale`,e.wind*.3*u*(i?.55:1),.9),this.set(`roof`,e.rain*u*(i?.62:.12)),this.set(`leaves`,e.rain*u*(i?.16:.5)),this.set(`crickets`,e.insects*u*(1-O(e.rain*2.5,0,1))*(i?.4:1.1)),this.set(`stream`,e.water*(i?.18:.42),1.25),this.set(`skid`,O((e.slip-1.02)*1.4,0,.5)*O(e.speed/4,0,1),.72),this.set(`scrape`,e.scrape*.3,.6),this.set(`tunnelAir`,e.covered*.5*k(1,1.4,e.stillness),.55),this.set(`whisper`,O(e.tension-.62,0,.38)*.5,.82,.8),this.set(`dread`,O(e.tension-.3,0,.7)*.85,.34,1.2);let f=+!!e.radio;this.speaking=Math.max(0,this.speaking-t),this.set(`static`,f*k(.17,.06,Math.max(e.radioNear,this.speaking>0?.6:0))*(.8+.2*Math.sin(n*3.1)*Math.sin(n*7.7)),1),this.set(`station`,f*e.radioNear*(this.speaking>0?0:.2),.92+.05*Math.sin(n*.9),.3);let p=this.last;e.bounce>.9&&n-p.bounce>.22&&(p.bounce=n,this.play(`thump`,O(e.bounce*.16,.05,.6)),this.play(`rattle`,O(e.bounce*.12,.04,.4),{rate:.85+Math.random()*.4,delay:.03})),p.brake>.35&&e.brake<.08&&e.engine&&this.play(`air2`,.4),p.brake=e.brake<.08?0:Math.max(p.brake,e.brake),p.drip-=t*e.covered,p.drip<=0&&(p.drip=.5+Math.random()*2.4,this.play(`drip`,.35,{rate:.7+Math.random()*.8,echo:1.6})),p.far-=t*u*(1-e.tension*.7),p.far<=0&&(p.far=22+Math.random()*40,this.play(Math.random()<.55?`dog`:`owl`,i?.12:.3,{rate:.85+Math.random()*.25,echo:.3})),this.hushed.gain.setTargetAtTime(1-.985*e.mute,n,.05);for(let e of this.moving){let t=e.at();e.p.positionX.setTargetAtTime(t.x,n,.02),e.p.positionY.setTargetAtTime(t.y,n,.02),e.p.positionZ.setTargetAtTime(t.z,n,.02)}this.voices.update(),this.music.duck(e.mute),this.music.update(t)}engineStart(){this.play(`key`,.6),this.play(`starter`,.8,{delay:.15})}boom(e,t){this.play(t>.75?`thunderNear`:`thunderFar`,.35+t*.65,{delay:e})}mood(e){this.music?.go(e)}murmur(e,t,n,r){let i=this.buffers.get(r>.65?`whisper`:`murmur`);if(!i)return;let a=this.ctx.createBufferSource(),o=this.ctx.createGain(),s=this.ctx.createBiquadFilter(),c=this.ctx.createPanner();a.buffer=i,a.loop=!0,a.playbackRate.value=t,s.type=`lowpass`,s.frequency.value=720,c.panningModel=`HRTF`,c.refDistance=1.2,c.rolloffFactor=.8,c.positionX.value=e.x,c.positionY.value=e.y,c.positionZ.value=e.z;let l=this.ctx.currentTime,u=Math.min(n*.72,5);o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(.17,l+.12),o.gain.setValueAtTime(.17,l+u-.25),o.gain.linearRampToValueAtTime(0,l+u),a.connect(s).connect(o).connect(c).connect(this.buses.dialogue),a.start(l,Math.random()*4),a.stop(l+u+.05)}onAir(e){this.speaking=e,this.play(`tick`,.3)}},md=e=>(sd(e.who,e.text)??Math.max(2,1.25+e.text.length*.052)-.3)+.3+(e.hold??0),hd=.45,gd=11,_d=26,ef=class{state;c;out;now=null;remarkRest=8;said=new Set;closed=!1;world;constructor(e,t,n=rn()){this.c=e,this.out=t,this.state=n}get talking(){return this.now!==null}get choosing(){return this.now?.waiting??null}get ended(){return this.closed}tick(e,t){if(this.world=t,!this.closed){this.stops();for(let e of this.c.events){if(this.closed)return;this.state.fired.includes(e.id)||(e.until&&dt(e.until,this.state,t)?this.state.fired.push(e.id):dt(e.if,this.state,t)&&(this.state.fired.push(e.id),e.interrupt&&this.cut(),e.play&&this.state.queue.push(e.play),this.run(e.do)))}this.talk(e),this.remarkRest-=e}}action(e,t){this.state.actions.includes(e)||this.state.actions.push(e),t&&this.run([{clue:t}])}boarded(e){this.state.passengers[e].state=`seated`,this.run([{flag:`boarded:${e}`}])}mark(e){this.run([{flag:e}])}choose(e){let t=this.now?.waiting?.[e];return t?(this.finish(t.do,t.goto),!0):!1}notice(e){if(this.closed||!this.world)return!1;if(e===`knock`||e===`speeding`)for(let e of this.c.passengers)he(this.state.passengers[e.id])&&this.remarkRest<=0&&this.run([{remember:[e.id,`droveBadly`]},{fear:[e.id,3]}]);if(this.now||this.state.queue.length||this.remarkRest>0)return!1;for(let t of[...this.c.passengers].sort((e,t)=>this.heat(t.id)-this.heat(e.id))){let n=t.remarks.find(t=>t.on===e),r=`${t.id}:${e}`;if(n&&!this.said.has(r)&&he(this.state.passengers[t.id])&&this.state.passengers[t.id].state!==`withdrawn`&&(!n.if||dt(n.if,this.state,this.world)))return this.said.add(r),this.remarkRest=_d,this.run(n.do),this.start({lines:[{who:t.id,text:n.text}]}),!0}return!1}heat(e){let t=this.state.passengers[e];return t.fear+(100-t.trust)*.3}stops(){for(let e of this.c.stops){if(!e.boards.length)continue;let t=this.world.mark(e.mark),n=this.world.s>=t+e.from-8&&this.world.s<=t+e.to+8;for(let n of e.boards)this.state.passengers[n].state===`absent`&&this.world.s>t-260&&this.world.s<t+e.to+20&&this.run([{state:[n,`waiting`]}]);if(n&&this.world.doors&&this.world.standing>.3)for(let t of e.boards)this.state.passengers[t].state===`waiting`&&this.run([{state:[t,`boarding`]}]);if(this.world.s>t+e.to+40&&e.boards.some(e=>[`waiting`,`absent`,`boarding`].includes(this.state.passengers[e].state))){for(let t of e.boards)he(this.state.passengers[t])||this.run([{state:[t,`seated`]}]);this.run([{flag:`missed:${e.id}`}])}}}run(e){for(let t of e??[]){if(this.closed)return;let e=this.state.clues.length,n=ln(t,this.state);`ending`in t&&(this.closed=!0,this.state.queue=[]),n&&this.out.effect(`flag`in t&&this.state.clues.length>e?{clue:this.state.clues[this.state.clues.length-1]}:t)}}cut(){this.now&&this.out.quiet(),this.now=null,this.state.queue=[]}start(e){this.now={d:e,line:-1,left:0,waiting:null,pause:0},this.advance()}finish(e,t){this.now=null,this.out.quiet(),this.run(e),t&&!this.closed&&this.state.queue.unshift(t)}upcoming(){let e=new Set(this.state.queue),t=[];if(this.now){t.push(...this.now.d.lines.slice(this.now.line+1));for(let t of[...(this.now.d.choices??[]).map(e=>e.goto),this.now.d.silence?.goto])t&&e.add(t)}for(let n of e)t.push(...this.c.dialogue[n]?.lines??[]);return t}stale(e){let t=this.c.events.find(t=>t.play===e);return!!t?.until&&dt(t.until,this.state,this.world)}talk(e){if(!this.now){let e=this.state.queue.shift();if(!e||this.stale(e))return;let t=this.c.dialogue[e];if(!t)throw Error(`Unknown conversation: ${e}`);this.state.heard.includes(e)||this.state.heard.push(e),this.start(t);return}let t=this.now;t.left-=e,t.left>0||(t.waiting?this.finish(t.d.silence?.do,t.d.silence?.goto):this.advance())}advance(){let e=this.now,t=e.d.lines[e.line];if(e.line>=0&&t&&e.pause===0&&this.run(t.do),this.closed){this.now=null;return}if(e.pause===0)for(e.line++;e.line<e.d.lines.length&&e.d.lines[e.line].if&&!dt(e.d.lines[e.line].if,this.state,this.world);)e.line++;let n=e.d.lines[e.line];if(n){if(n.wait&&e.pause===0){e.pause=1,e.left=n.wait,this.out.quiet();return}e.pause=0;let t=md(n);e.left=t+hd,this.out.line(n,t),n.gesture&&n.who!==`driver`&&n.who!==`radio`&&n.who!==`thought`&&n.who!==`harish`&&n.who!==`voice`&&this.out.effect({gesture:[n.who,n.gesture]});return}let r=(e.d.choices??[]).filter(e=>!e.if||dt(e.if,this.state,this.world));r.length?(e.waiting=r,e.left=e.d.seconds??gd,this.out.choices(r,e.left)):(this.now=null,this.out.quiet())}},tf=A.whispers,nf={1:40,2:17,3:11,4:8,5:5,6:4},rf={1:2.4,2:1.8,3:1.2,4:.8,5:.4,6:.3},af={1:[90,150],2:[55,100],3:[40,80],4:[30,60],5:[20,40],6:[20,40]},of=(e,t)=>t.mark(e.from[0])+e.from[1],sf=(e,t)=>t.mark(e.to[0])+e.to[1],cf=class{state;phase=`calm`;current=null;rest=20;left=0;nextWhisper=60;rnd;road;stage;all;run=0;enabled=!0;log=[];constructor(e,t,n=pn(),r=nn){this.road=e,this.stage=t,this.all=r,this.state=n,this.rnd=j(n.seed)}happened(e){return this.state.done.some(t=>t.id===e)}ahead(e){return this.all.filter(t=>!this.happened(t.id)&&sf(t,this.road)>e)}allowed(e){return this.enabled&&!e.choosing&&!e.reading&&!e.boarding&&!e.doors&&!e.hardBrake&&Math.abs(e.curve)<.034}fits(e,t){if(this.happened(e.id)||e.trigger===`story`)return!1;let n=of(e,this.road),r=sf(e,this.road);if(t.s<n||t.s>r||(e.trigger===`aisle`?t.seat:!t.seat||t.speed<2.2)||e.with?.some(e=>!t.aboard(e))||e.needs&&!t.check(e.needs)||e.trigger===`tunnel`&&!t.tunnel)return!1;let i=(t.s-n)/Math.max(1,r-n),a=this.all.some(r=>r!==e&&r.trigger!==`story`&&!this.happened(r.id)&&of(r,this.road)>n&&of(r,this.road)<t.s+60);return e.trigger===`mirror`?t.mirror||i>.4||a||t.stage>=5:!t.talking||i>.35||a}update(e,t){if(this.enabled){this.rest=Math.max(0,this.rest-e),this.left-=e,this.nextWhisper-=e;for(let e of this.all)e.trigger!==`story`&&!this.happened(e.id)&&!this.state.missed.includes(e.id)&&t.s>sf(e,this.road)+5&&e!==this.current&&this.state.missed.push(e.id);if(this.phase===`warning`){if(!this.allowed(t)){this.left=Math.max(this.left,.6);return}this.left<=0&&this.current&&this.fire(this.current,t)}else if(this.phase!==`scare`){if(this.phase===`recovery`)this.left<=0&&(this.phase=`calm`,this.current=null);else{if(this.rest<=0&&this.allowed(t)){let e=this.all.filter(e=>this.fits(e,t)).sort((e,t)=>sf(e,this.road)-sf(t,this.road))[0];if(e){this.current=e,this.phase=`warning`,this.left=rf[t.stage]??1,this.stage.warn(e,this.left);return}}this.nextWhisper<=0&&t.stage>=2&&!t.talking&&this.allowed(t)&&this.rest>3&&t.seat&&this.whisper(t)}}}}fire(e,t){this.phase=`scare`,this.current=e,this.happened(e.id)||this.state.done.push({id:e.id,at:Math.round(t.seconds)}),this.log.push(`${Math.round(t.seconds)}s @${Math.round(t.s)} ${e.id} ${e.name}`);let n=++this.run;this.stage.play(e,e.intensity/10).then(()=>{if(n!==this.run)return;this.phase=`recovery`,this.left=t.stage>=5?1:2.2;let r=nf[t.stage]??15;this.rest=e.kind===`slow`?r*.75:e.kind===`major`?r*1.15:r,this.nextWhisper=Math.max(this.nextWhisper,this.rest*.5)})}story(e,t){let n=this.all.find(t=>t.id===e);return!n||!this.enabled||this.happened(e)?!1:(this.phase===`scare`&&this.stage.stop(),this.fire(n,t),!0)}force(e,t){let n=this.all.find(t=>t.id===e);if(!n)return!1;this.phase===`scare`&&this.stage.stop(),this.phase=`scare`,this.current=n;let r=++this.run;return this.log.push(`test @${Math.round(t.s)} ${e}`),this.stage.play(n,n.intensity/10).then(()=>{r===this.run&&(this.phase=`recovery`,this.left=1)}),!0}whisper(e){let[t,n]=af[e.stage]??[40,80];this.nextWhisper=t+this.rnd()*(n-t);let r=tf.filter(t=>t.stage<=e.stage&&t.stage>=e.stage-2&&!this.state.whispers.includes(t.text));if(!r.length)return;let i=r[Math.floor(this.rnd()*r.length)];this.state.whispers.push(i.text),this.stage.whisper(i)}halt(){this.run++,this.stage.stop(),this.phase=`calm`,this.current=null,this.rest=Math.max(this.rest,9)}forget(){this.halt(),this.state.done=[],this.state.missed=[],this.state.whispers=[],this.rest=2}},lf=[{id:`last-route`,number:1,title:`The Last Route`,hindi:`आख़िरी सवारी`,tagline:`Whatever happens, don't stop the bus after the third tunnel.`,about:`Twenty to midnight at the Kalsar depot. You take the last bus over the mountain. Six passengers get on, and they already know how you drive.`,minutes:[25,35],year:`17 November`,driver:`Devendra. A night driver who does not remember when he last had a day off.`,endings:[`loop`,`dawn`,`seat`],scares:33},{id:`return-ticket`,number:2,title:`The Return Ticket`,hindi:`वापसी का टिकट`,tagline:`Naugaon and back. One child. Not yet used.`,about:`A child holds a return ticket to a mountain village. The village has been at the bottom of a lake for twenty-three years, and the other passengers cannot agree on who was left behind.`,minutes:[20,30],year:`26 January 2009`,driver:`Baldev Rana. Forty-two, on the buses since he was a boy. There is one winter he does not talk about.`,endings:[`left`,`refund`,`witness`],scares:12},{id:`never-arrived`,number:3,title:`The Bus That Never Arrived`,hindi:`जो बस कभी नहीं पहुँची`,tagline:`Do not count them. Do not ask their names. The rear door stays shut.`,about:`A bus rolls into a forgotten depot on the plateau. The engine is cold, the passengers are silent, and nobody sits at the wheel. The night watchman is told to take it to the next stop, and given four rules.`,minutes:[20,30],year:`9 March 1991`,driver:`Arun Thapa. A night watchman who has kept the lamp on for years without asking why.`,endings:[`handover`,`door`,`arrived`],scares:12},{id:`road-beneath`,number:4,title:`The Road Beneath the Road`,hindi:`सड़क के नीचे की सड़क`,tagline:`They remember tonight. It has not happened yet.`,about:`The last shuttle of the evening, on a road the driver could find in her sleep. Her passengers talk about this night as if it were long ago. Then a bend is missing, and the road goes down.`,minutes:[20,30],year:`Tonight`,driver:`Asha Bhandari. Nine years on the night shuttle. She has promised to be home before twelve.`,endings:[`above`,`beneath`,`stop`],scares:11}],uf={"last-route":{open:async function(e){let t=e.director,n=e.route,r=(e,t,r)=>n.level(n.mark(`depot`)+e,t,r);e.ui.cinema(!0),e.audio?.mood(`night`),t.cut({from:r(74,-14,5.2),to:r(66,-11,3.1),look:r(22,-7,2.1),seconds:10,fov:44,fovTo:40}),await e.ui.fade(0,2.4),await t.wait(1.6),await t.say(il.last,.4),t.cut({from:r(13,-7.4,1.15),to:r(17,-7.9,1.35),look:r(24,-1.9,1.7),seconds:7,fov:46}),await t.wait(5.4),await e.ui.fade(1,.9)},endings:{}}},df=class extends Error{},ff=class{shot=null;t=0;waits=[];camera;bus;root;speak;quiet;rush=1;constructor(e,t,n,r,i){this.camera=e,this.bus=t,this.root=n,this.speak=r,this.quiet=i}get filming(){return this.shot!==null}cut(e){this.shot=e,this.t=0}release(){this.shot=null}wait(e){return new Promise((t,n)=>this.waits.push({left:e,ok:t,bad:n}))}async say(e,t=.5){let n=md(e);this.speak(e,n),await this.wait(n),this.quiet(),await this.wait(t)}stop(){this.shot=null;let e=this.waits;this.waits=[],e.forEach(e=>e.bad(new df))}update(e){e*=this.rush;for(let t of[...this.waits])t.left-=e,t.left<=0&&(this.waits.splice(this.waits.indexOf(t),1),t.ok());let t=this.shot;if(!t)return;this.t+=e;let n=Math.min(1,this.t/t.seconds),r=n*n*(3-2*n),i=(e,t)=>t?P(k(e.x,t.x,r),k(e.y,t.y,r),k(e.z,t.z,r)):e,a=i(t.from,t.to),o=i(t.look,t.lookTo),s=this.camera,c=t.onBus?this.bus:this.root;s.parent!==c&&c.addChild(s),s.setLocalPosition(a.x,a.y,a.z);let l=o.x-a.x,u=o.y-a.y,d=o.z-a.z;s.setLocalEulerAngles(Math.atan2(u,Math.hypot(l,d))*180/Math.PI,-Math.atan2(l,-d)*180/Math.PI,0),s.camera.fov=k(t.fov??50,t.fovTo??t.fov??50,r)}},pf=[[.62,.6,.52],[.42,.56,.58],[.7,.52,.42],[.66,.64,.6],[.45,.52,.42],[.72,.62,.4]];function z(e,t,n,r,i,a=[0,0,0],o=`sign`){let[s,c]=t.sizes.get(n),l=t.rect(n),u=r*c/s;e.at(i,()=>e.quad(o,[-r/2,-u/2,0],[r/2,-u/2,0],[r/2,u/2,0],[-r/2,u/2,0],[l[0],l[1],l[2],l[3]]),a)}function mf(e,t,n,r,i,a,o){e.box(`wood`,[t,n,r+.02],[i+.16,a+.16,.09]),e.tint(o>0?[o,o,o]:[.02,.02,.03],()=>e.box(o>0?`lit`:`dark`,[t,n,r+.05],[i,a,.06])),e.box(`wood`,[t,n,r+.09],[.05,a,.03]),e.box(`wood`,[t,n,r+.09],[i,.05,.03])}function hf(e,t,n,r){let i=j(t),a=5.5+i()*3.5,o=5+i()*2,s=pf[Math.floor(i()*pf.length)];e.box(`rockwall`,[0,-1.6,0],[a+.3,3.7,o+.3]),e.tint(s,()=>e.box(`plaster`,[0,.25+n*2.7/2,0],[a,n*2.7,o])),function(e,t,n,r,i,a){let o=t/2+.55,s=n/2+.55;e.tint([.75+a*.25,.75-a*.2,.75-a*.35],()=>{e.quad(`tin`,[-o,r-.1,s],[o,r-.1,s],[o,r+i,0],[-o,r+i,0],[0,0,o*2,s*1.1]),e.quad(`tin`,[o,r-.1,-s],[-o,r-.1,-s],[-o,r+i,0],[o,r+i,0],[0,0,o*2,s*1.1]),e.quad(`tin`,[-o,r-.1,-s],[o,r-.1,-s],[o,r-.1,s],[-o,r-.1,s],[0,0,o*2,s*2],[0,-1,0])});for(let a of[-1,1])e.tri(`plaster`,[t/2*a,r,n/2*a],[t/2*a,r,-a*(n/2)],[t/2*a,r+i*.86,0])}(e,a,o,.25+n*2.7,1.1+i()*.5,i());for(let t=0;t<n;t++){let n=.25+t*2.7+1.45,s=Math.floor(a/2.1);for(let c=0;c<s;c++){let l=(c-(s-1)/2)*(a/s);t===0&&c===0?(e.box(`wood`,[l,1.27,o/2+.04],[.95,2.05,.1]),e.tint([.4,.35,.3],()=>e.box(`wood`,[l,1.27,o/2+.09],[.8,1.9,.05]))):mf(e,l,n,o/2,.85,1.05,i()<r?.5+i()*.6:0)}}if(n>1){e.box(`wood`,[0,2.95,o/2+.55],[a,.12,1.1]);for(let t=0;t<=12;t++)e.box(`wood`,[-a/2+t/12*a,3.4000000000000004,o/2+1.05],[.05,.85,.05]);e.box(`wood`,[0,3.85,o/2+1.05],[a,.07,.08]);for(let t of[-1,1])e.box(`wood`,[t*(a/2-.1),1.475,o/2+1],[.13,2.95,.13])}e.box(`concrete`,[0,.12,o/2+.7],[a*.8,.25,1.3]),i()>.5&&e.tube(`steel`,[[a/2-.4,.2,o/2+.08],[a/2-.4,.25+n*2.7,o/2+.08]],.05,6),i()>.4&&e.at([a*.2,.25+n*2.7+1.1,-.6],()=>{e.tint([.1,.1,.12],()=>e.lathe(`plaster`,[[.001,0],[.5,0],[.52,.9],[.4,1.05],[.15,1.1],[.001,1.12]],12))})}function gf(e,t,n,r,i){let a=j(r);n.forEach((r,o)=>{let s=(o-(n.length-1)/2)*3.6,c=pf[Math.floor(a()*pf.length)],l=a()<i;e.at([s,0,0],()=>{if(e.box(`rockwall`,[0,-1.5,0],[3.6,3.2,4.5]),e.tint(c,()=>{e.box(`plaster`,[0,1.6500000000000001,-.7],[3.6,3.1,3.0000000000000004]);for(let t of[-1,1])e.box(`plaster`,[t*(1.8-.12),1.6500000000000001,2.2-.7],[.24,3.1,1.4]);e.box(`plaster`,[0,3,2.2-.7],[3.6,.7,1.4])}),l){e.tint([.75,.6,.42],()=>e.box(`lit`,[0,1.35,2.2-1.38],[3,2.3,.04])),e.box(`wood`,[0,.55,1.85],[2.9000000000000004,.9,.6]);for(let t=0;t<7;t++){let n=a();e.tint([.25+n*.6,.2+a()*.4,.15+a()*.3],()=>e.box(`plaster`,[-1.15+t*.38,1.15+t%3*.06,2.2-.4],[.26,.28+t%3*.12,.26]))}for(let t=0;t<3;t++)e.box(`wood`,[0,1.5+t*.45,2.2-1.3],[2.9000000000000004,.05,.25])}else e.tint([.5+a()*.3,.52,.5],()=>{for(let t=0;t<14;t++)e.box(`tin`,[0,.2+t*.17,1.58+t%2*.025],[3.1,.17,.05])}),e.box(`steel`,[0,.32,2.2-.55],[.4,.12,.08]);z(e,t,r,3.25,[0,3.02,2.23],[0,0,0]),e.tint([.55,.42,.34],()=>e.quad(`tin`,[-1.8,2.35,3.45],[1.8,2.35,3.45],[1.8,2.72,2.2],[-1.8,2.72,2.2],[0,0,3.6,1.3])),e.quad(`tin`,[-1.8,2.72,2.2],[1.8,2.72,2.2],[1.8,2.35,3.45],[-1.8,2.35,3.45],[0,0,3.6,1.3]),e.box(`concrete`,[0,.05,2.8000000000000003],[3.6,.22,1.3])})}),e.tint([.5,.5,.5],()=>e.box(`concrete`,[0,3.3000000000000003,0],[n.length*3.6+.3,.2,4.7]))}function _f(e,t,n,r,i){let a=r?[.36,.42,.42]:[.32,.5,.62];if(e.box(`concrete`,[0,-.6,0],[6,1.5,2.8]),e.tint(a,()=>{e.box(`plaster`,[0,1.45,-1.1],[5.6,2.6,.22]),e.box(`plaster`,[-2.7,1.45,-.3],[.22,2.6,1.8]),r?e.box(`plaster`,[2.7,.7,-.3],[.22,1.1,1.8]):e.box(`plaster`,[2.7,1.45,-.3],[.22,2.6,1.8])}),r){e.at([.3,2.62,.1],()=>e.tint([.62,.42,.32],()=>e.box(`tin`,[0,0,0],[5.4,.05,2.9])),[7,0,-6]),e.at([1.6,.35,1.2],()=>e.box(`wood`,[0,0,0],[2.2,.07,.14]),[0,28,6]);for(let t=0;t<9;t++)e.at([2.2+t%3*.35,.24,-.9+Math.floor(t/3)*.4],()=>e.box(`rockwall`,[0,0,0],[.3,.2,.24]),[t*23,t*41,0])}else e.tint([.6,.55,.5],()=>e.box(`tin`,[0,2.86,.15],[6.2,.07,3.2]));for(let t of[-2.6,2.6])e.box(`steel`,[t,1.45,1.1],[.09,2.7,.09]);e.box(`wood`,[-.2,.62,-.75],[3.8,.08,.5]);for(let t of[-1.9,1.5])e.box(`concrete`,[t,.38,-.75],[.16,.45,.42]);z(e,t,n,2.6,[0,2.45,1.22]),e.box(`steel`,[0,2.45,1.18],[2.7,.86,.05]),i&&(e.tube(`steel`,[[0,2.8,0],[0,2.55,0]],.015,5),e.box(`lampWarm`,[0,2.48,0],[.09,.13,.09]))}function ep(e,t,n=!1){e.tube(`steel`,[[0,-.5,0],[0,6.2,0],[0,6.7,.35],[0,6.85,1.1]],e=>.085-e*.04,8),e.at([0,6.84,1.35],()=>{e.box(`steel`,[0,.05,0],[.24,.1,.62],.03),e.box(t?n?`lampCold`:`lampWarm`:`dark`,[0,-.02,.03],[.17,.05,.42])})}function tp(e){e.tube(`wood`,[[0,-.8,0],[0,7.4,0]],e=>.13-e*.045,7),e.box(`wood`,[0,6.9,0],[1.7,.1,.1]);for(let t of[-.75,0,.75])e.lathe(`dark`,[[.05,0],[.06,.05],[.03,.1],[.05,.15],[.001,.18]].map(([e,t])=>[e,t+6.95]),6),e.box(`dark`,[t,7.02,0],[.07,.14,.07])}var np=e=>{e.lathe(`rubber`,[[.26,-.12],[.46,-.13],[.5,-.08],[.5,.08],[.46,.13],[.26,.12],[.26,-.12]],20)},rp=(e,t)=>{e.tint(t,()=>e.lathe(`plaster`,[[.001,0],[.29,0],[.3,.28],[.31,.3],[.3,.32],[.3,.58],[.31,.6],[.3,.62],[.29,.9],[.27,.88],[.001,.88]],16))};function ip(e){e.box(`concrete`,[0,1.15,-.02],[1.35,2.4,.16]),e.tint([.35,.22,.16],()=>e.box(`steel`,[0,1.05,.08],[.95,2,.06]));for(let t of[.4,1.05,1.7])e.box(`steel`,[0,t,.12],[.95,.06,.03]);e.box(`steel`,[.35,1.05,.15],[.05,.22,.05])}var ap=class{p=[];n=[];t=[];c=[];i=[];get empty(){return this.i.length===0}vertex(e,t,n,r,i,a=1){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.t.push(n,r),this.c.push(i[0],i[1],i[2],a),this.p.length/3-1}mesh(e,t=!0){let n=new oe(e.graphicsDevice);return n.setPositions(this.p),n.setNormals(this.n),n.setUvs(0,this.t),n.setColors(this.c,4),t&&n.setVertexStream(`TANGENT`,d(this.p,this.n,this.t,this.i),4),n.setIndices(this.p.length/3>65535?new Uint32Array(this.i):new Uint16Array(this.i)),n.update(),n}},op=[1,1,1],sp=class{parts=new Map;stack=[new ne];colour=op;uvScale=1;get m(){return this.stack[this.stack.length-1]}geometry(e){let t=this.parts.get(e);return t||this.parts.set(e,t=new ap),t}at(e,t,n=[0,0,0],r=1){let i=typeof r==`number`?new T(r,r,r):new T(...r);return this.stack.push(new ne().mul2(this.m,new ne().setTRS(new T(...e),new s().setFromEulerAngles(...n),i))),t(),this.stack.pop(),this}frame(e,t){return this.stack.push(new ne().mul2(this.m,e)),t(),this.stack.pop(),this}tint(e,t){let n=this.colour;return this.colour=e,t(),this.colour=n,this}scaleUv(e,t){let n=this.uvScale;return this.uvScale=e,t(),this.uvScale=n,this}put(e,t,n,r,i){let a=new T(...t),o=new T(...n);return this.m.transformPoint(a,a),this.m.transformVector(o,o).normalize(),this.geometry(e).vertex(a,o,r*this.uvScale,i*this.uvScale,this.colour)}quad(e,t,n,r,i,a=[0,1,1,0],o){let s=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],l=o??[s[1]*c[2]-s[2]*c[1],s[2]*c[0]-s[0]*c[2],s[0]*c[1]-s[1]*c[0]],u=[this.put(e,t,l,a[0],a[1]),this.put(e,n,l,a[2],a[1]),this.put(e,r,l,a[2],a[3]),this.put(e,i,l,a[0],a[3])];return this.geometry(e).i.push(u[0],u[1],u[2],u[0],u[2],u[3]),this}tri(e,t,n,r){return this.quad(e,t,n,r,r)}box(e,t,n,r=0){let[i,a,o]=t,[s,c,l]=[n[0]/2,n[1]/2,n[2]/2],u=Math.min(r,s*.9,c*.9,l*.9),d=(t,n,r,s,c,l)=>{let d=(e,c)=>[i+t[0]*s+n[0]*e+r[0]*c,a+t[1]*s+n[1]*e+r[1]*c,o+t[2]*s+n[2]*e+r[2]*c],f=c-u,p=l-u;this.quad(e,d(-f,-p),d(f,-p),d(f,p),d(-f,p),[-f,-p,f,p],t)};if(d([0,0,1],[1,0,0],[0,1,0],l,s,c),d([0,0,-1],[-1,0,0],[0,1,0],l,s,c),d([1,0,0],[0,0,-1],[0,1,0],s,l,c),d([-1,0,0],[0,0,1],[0,1,0],s,l,c),d([0,1,0],[1,0,0],[0,0,-1],c,s,l),d([0,-1,0],[1,0,0],[0,0,1],c,s,l),u>0){let t=[-1,1],n=s-u,r=c-u,d=l-u;for(let u of t)for(let f of t){this.strip(e,[[i+u*n,a+f*c,o-d],[i+u*s,a+f*r,o-d]],[[i+u*n,a+f*c,o+d],[i+u*s,a+f*r,o+d]],[u,f,0]),this.strip(e,[[i+u*n,a-r,o+f*l],[i+u*s,a-r,o+f*d]],[[i+u*n,a+r,o+f*l],[i+u*s,a+r,o+f*d]],[u,0,f]),this.strip(e,[[i-n,a+u*r,o+f*l],[i-n,a+u*c,o+f*d]],[[i+n,a+u*r,o+f*l],[i+n,a+u*c,o+f*d]],[0,u,f]);for(let p of t){let t=[i+u*s,a+f*r,o+p*d],m=[i+u*n,a+f*c,o+p*d],h=[i+u*n,a+f*r,o+p*l];u*f*p>0?this.quad(e,t,m,h,h,[0,0,.1,.1],[u,f,p]):this.quad(e,t,h,m,m,[0,0,.1,.1],[u,f,p])}}}return this}strip(e,t,n,r){let i=new T(t[1][0]-t[0][0],t[1][1]-t[0][1],t[1][2]-t[0][2]),a=new T(n[0][0]-t[0][0],n[0][1]-t[0][1],n[0][2]-t[0][2]),o=new T().cross(i,a).dot(new T(...r)),s=a.length(),c=i.length();o>0?this.quad(e,t[0],t[1],n[1],n[0],[0,0,c,s],r):this.quad(e,t[1],t[0],n[0],n[1],[0,0,c,s],r)}tube(e,t,n,r=8,i=!0){let a=t.map(e=>new T(...e)),o=[],s=0,c=new T(0,1,0);a.forEach((t,l)=>{let u=new T().sub2(a[Math.min(l+1,a.length-1)],a[Math.max(l-1,0)]).normalize();Math.abs(u.dot(c))>.95&&(c=Math.abs(u.x)<.9?new T(1,0,0):new T(0,0,1));let d=new T().cross(u,c).normalize(),f=new T().cross(d,u).normalize();c=f.clone(),l&&(s+=t.distance(a[l-1]));let p=(e=>typeof n==`number`?n:n(e))(l/(a.length-1)),m=[];for(let n=0;n<=r;n++){let i=n/r*Math.PI*2,a=new T().add2(d.clone().mulScalar(Math.cos(i)),f.clone().mulScalar(Math.sin(i)));m.push(this.put(e,[t.x+a.x*p,t.y+a.y*p,t.z+a.z*p],[a.x,a.y,a.z],n/r*Math.max(.05,6.28*p),s))}if(o.push(m),i&&(l===0||l===a.length-1)){let n=l===0?-1:1,i=[u.x*n,u.y*n,u.z*n],a=this.put(e,[t.x,t.y,t.z],i,0,0),o=[];for(let n=0;n<=r;n++){let a=n/r*Math.PI*2,s=new T().add2(d.clone().mulScalar(Math.cos(a)*p),f.clone().mulScalar(Math.sin(a)*p));o.push(this.put(e,[t.x+s.x,t.y+s.y,t.z+s.z],i,Math.cos(a)*p,Math.sin(a)*p))}for(let t=0;t<r;t++)n>0?this.geometry(e).i.push(a,o[t],o[t+1]):this.geometry(e).i.push(a,o[t+1],o[t])}});for(let t=1;t<o.length;t++)for(let n=0;n<r;n++){let r=o[t-1],i=o[t];this.geometry(e).i.push(r[n],r[n+1],i[n+1],r[n],i[n+1],i[n])}return this}lathe(e,t,n=20){let r=t.map((r,i)=>{let a=t[Math.max(0,i-1)],o=t[Math.min(t.length-1,i+1)],s=o[1]-a[1],c=a[0]-o[0],l=[];for(let a=0;a<=n;a++){let o=a/n*Math.PI*2,u=Math.cos(o),d=Math.sin(o);l.push(this.put(e,[r[0]*u,r[1],r[0]*d],[s*u,c,s*d],a/n*2,i/t.length))}return l});for(let t=1;t<r.length;t++)for(let i=0;i<n;i++){let n=r[t-1],a=r[t];this.geometry(e).i.push(n[i],a[i],a[i+1],n[i],a[i+1],n[i+1])}return this}grid(e,t,n=!1){let r=t.length,i=t[0].length,a=this.geometry(e),o=(e,n)=>t[Math.max(0,Math.min(r-1,e))][Math.max(0,Math.min(i-1,n))].p,s=[];for(let e=0;e<r;e++){let r=[];for(let s=0;s<i;s++){let i=t[e][s],c=o(e,s+1),l=o(e,s-1),u=o(e+1,s),d=o(e-1,s),f=new T().cross(new T(c[0]-l[0],c[1]-l[1],c[2]-l[2]),new T(u[0]-d[0],u[1]-d[1],u[2]-d[2])).normalize();n&&f.mulScalar(-1);let p=new T(...i.p);this.m.transformPoint(p,p),this.m.transformVector(f,f).normalize(),r.push(a.vertex(p,f,i.u,i.v,i.c??this.colour,i.a??1))}s.push(r)}for(let e=1;e<r;e++)for(let t=1;t<i;t++){let r=s[e-1][t-1],i=s[e-1][t],o=s[e][t-1],c=s[e][t];n?a.i.push(r,o,c,r,c,i):a.i.push(r,i,c,r,c,o)}return this}build(e,t,n,r={}){let i=new B(n,e),a=[];for(let[n,r]of this.parts){if(r.empty)continue;let i=new S(r.mesh(e),t[n]);t[n].blendType!==3&&(i.castShadows=!1),a.push(i)}return i.addComponent(`render`,{meshInstances:a,castShadows:r.castShadows??!0,receiveShadows:r.receiveShadows??!0,...r.layers?{layers:r.layers}:{}}),i}};function cp(e){for(let t of e.findComponents(`render`))for(let e of t.meshInstances){let t=e.instancingData?.vertexBuffer;t&&e.ownsBuffer&&t.destroy()}e.destroy()}var lp={low:{scale:.75,samples:1,shadows:0,ssao:!1,bloom:!1,volumetric:0,lamps:4,viewDistance:190,treeDetail:15,treeDensity:.45,grass:!1,rain:1200,mirrorEvery:4,mirrorSize:256,sideMirrors:!1,textureSize:512,anisotropy:2,glassDrops:!1},medium:{scale:1,samples:2,shadows:1024,ssao:!1,bloom:!0,volumetric:36,lamps:7,viewDistance:260,treeDetail:45,treeDensity:.75,grass:!0,rain:2600,mirrorEvery:2,mirrorSize:384,sideMirrors:!0,textureSize:1024,anisotropy:4,glassDrops:!0},high:{scale:1,samples:4,shadows:2048,ssao:!0,bloom:!0,volumetric:52,lamps:10,viewDistance:340,treeDetail:70,treeDensity:1,grass:!0,rain:4500,mirrorEvery:1,mirrorSize:512,sideMirrors:!0,textureSize:1024,anisotropy:8,glassDrops:!0}},b={mass:9500,cgHeight:1.12,inertia:{x:62e3,y:66e3,z:15500},size:{width:2.36,height:3.05,front:-4.9,back:4.3},axle:{front:-2.98,rear:1.82,trackFront:1,trackRear:.92},wheel:{radius:.48,inertiaFront:11,inertiaRear:24},suspension:{front:{spring:152e3,damper:15500,roll:9e4},rear:{spring:238e3,damper:21e3,roll:6e4},travel:.16,stop:9e5},tyre:{side:7.2,along:11,relax:.42,damping:2600,loadFade:.05},steering:{lock:.66,ratio:15.5,rate:.5,returnRate:.62,comfort:3.1},engine:{idle:620,max:2650,inertia:2.1,drag:72,exhaustBrake:95,curve:[[400,210],[620,300],[900,372],[1200,408],[1500,414],[1900,392],[2300,340],[2550,270],[2700,0]]},gears:{ratios:[6.9,3.9,2.35,1.5,1],reverse:6.6,final:5.6,shift:.62,up:2250,down:1080,loss:.9},brakes:{peak:.62,frontShare:.5,lag:5.2,hand:26e3},drag:{air:2.108,roll:.0105,rollOff:.055},tank:160},up=[{x:-b.axle.trackFront,z:b.axle.front,front:!0},{x:b.axle.trackFront,z:b.axle.front,front:!0},{x:-b.axle.trackRear,z:b.axle.rear,front:!1},{x:b.axle.trackRear,z:b.axle.rear,front:!1}],dp=b.axle.rear-b.axle.front,fp=9.81,pp=e=>b.mass*fp*(e?b.axle.rear:-b.axle.front)/dp/2,mp=dp,hp=1.18,V=1.12,H=.92,gp=1.62,U=2.44,_p=3.04,W=-4.86,G=4.28,em=-2.3,tm=.735,nm=[-.89,-.46,.46,.89],rm=1.35,K={from:-4.62,to:-3.74},im=P(.62,2.12,-3.66);function am(e){let t=e-1,n=t%4,r=Math.floor(t/4);return{x:nm[n],z:em+r*tm,row:r,side:n<2?`left`:`right`,window:n===0||n===3}}var om=[-3.7,-2.62,-1.15,.32,1.79,3.26,4.2],q={key:P(.93,1.64,-4.38),lights:P(.2,1.58,-4.36),wipers:P(-.22,1.58,-4.36),radio:P(-.02,1.58,-4.37),ledger:P(-.1,1.42,-3.78),sheet:P(-.4,1.62,-4.42),door:P(-.42,1.55,-4),handbrake:P(1,1.28,-3.86),mirror:P(.16,2.47,-4.46)},sm=P(.62,1.66,-4.15),cm={x:.84,y:.98,z:-4.930000000000001},lm=.46,um=.63,dm=[b.axle.front,b.axle.rear];function fm(e){if(e<.75)return hp-(.75-e)*.09;if(e<2.3)return hp-Math.max(0,e-1.7)*.05;let t=O((e-2.3)/(_p-2.3),0,1);return(hp-.03)*Math.sqrt(Math.max(0,1-t**3.1))}var pm=e=>{let t=lm;for(let n of dm){let r=Math.abs(e-n);r<um&&(t=Math.max(t,b.wheel.radius+Math.sqrt(um*um-r*r)))}return t},mm=(e,t)=>{let n=O(1.12-(1.25-e)*.75+M(t*1.7,e*3)*.12,.35,1.05);return[n,n*.97,n*.92]};function hm(e,t,n,r,i,a,o,s=2,c=.12){let l=Math.max(1,Math.ceil((i-r)/c)),u=e=>typeof a==`number`?a:a(e),d=[];for(let e=0;e<=l;e++){let t=k(r,i,e/l);d.push(Array.from({length:s+1},(e,r)=>{let i=k(u(t),o,r/s);return{p:[n*fm(i),i,t],u:t,v:i,c:mm(i,t)}}))}e.grid(t,d,n<0)}function gm(e,t){for(let n of[-1,1]){let r=n<0?[[W+.02,K.from],[K.to,G]]:[[W+.02,G]];for(let[t,i]of r)hm(e,`busPaint`,n,t,i,pm,1.2,3,.06),hm(e,`busTrim`,n,t,i,1.2,1.27,1,.5),hm(e,`busCream`,n,t,i,1.27,gp,2,.3);hm(e,`busCream`,n,W+.02,G,U,2.62,2,.5),n<0&&hm(e,`busCream`,n,K.from,K.to,gp+.72,U,1,.5);let i=om.map(e=>e);e.tint([.95,.93,.86],()=>{for(let t of[W+.06,...i])e.box(`busCream`,[n*(fm(2)-.022),(gp+U)/2,t],[.05,U-gp+.03,t<-4?.1:.085])});for(let t=0;t<om.length-1;t++){let r=om[t],i=om[t+1],a=(r+i)/2,o=n*(fm(2)-.035);e.box(`chrome`,[o,(gp+U)/2,a],[.022,U-gp,.022]);for(let t of[gp+.012,U-.012])e.box(`chrome`,[o,t,a],[.03,.026,i-r-.08]);for(let t of[1.78,1.93])e.tube(`seatFrame`,[[n*(V-.015),t,r+.04],[n*(V-.015),t,i-.04]],.0085,6)}e.box(`rubber`,[n*(hp+.008),.74,-.55],[.018,.035,3.5]),z(e,t,`livery`,4.6,[n*(hp+.004),1.42,.7],[0,n*90,0],`signBlend`);for(let t of dm){let r=[];for(let e=0;e<=14;e++){let i=e/14*Math.PI;r.push([n*(fm(.9)+.012),Math.max(lm,b.wheel.radius+Math.sin(i)*um),t-Math.cos(i)*um])}e.tube(`rubber`,r,.018,6),e.grid(`dark`,r.map(e=>[{p:e,u:0,v:0},{p:[n*.62,e[1],e[2]],u:1,v:0}]),n>0),e.tint([.35,.33,.3],()=>e.box(`rubber`,[n*.95,.32,t+.78],[.42,.42,.02]))}for(let t of[-3.3,0,2.9])e.box(`indicator`,[n*(hp+.008),1.12,t],[.018,.045,.09])}(function(e){let t=[];for(let e=0;e<=20;e++){let n=k(W+.02,G,e/20);t.push(Array.from({length:19},(e,t)=>{let r=t/18*2-1,i=2.62+(_p-2.62)*(1-Math.abs(r)**2.4),a=Math.sign(r)*Math.min(fm(i),Math.abs(r)*fm(2.62)),o=.75+M(n,r*4)*.15;return{p:[Math.abs(r)>.98?Math.sign(r)*fm(2.62):a,i,n],u:a,v:n,c:[o,o,o*.95]}}))}e.grid(`busCream`,t,!0);for(let t of[-.78,.78]){e.tube(`seatFrame`,[[t,3.2,-2.9],[t,3.2,3.7]],.018,6);for(let n=-2.9;n<3.8;n+=1.1)e.tube(`seatFrame`,[[t,2.86,n],[t,3.2,n]],.014,5)}for(let t=-2.9;t<3.8;t+=.55)e.tube(`seatFrame`,[[-.78,3.09,t],[.78,3.09,t]],.012,5);for(let t of[-2.9,3.7])e.tube(`seatFrame`,[[-.78,3.2,t],[.78,3.2,t]],.018,6);let n=j(8),r=[[.6,.2,.16],[.24,.32,.45],[.62,.55,.42],[.3,.36,.22]];for(let t=0;t<7;t++){let i=.42+n()*.35,a=.2+n()*.24;e.at([-.38+t%2*.74,3.1+a/2,-.8+t*.52],()=>e.tint(r[t%4],()=>e.box(`cloth`,[0,0,0],[i,a,.5+n()*.3],.07)),[0,(n()-.5)*24,0])}for(let t=-.8;t<3;t+=.8)e.tube(`cloth`,[[-.78,3.2,t],[-.3,3.5,t+.1],[.4,3.5,t+.3],[.78,3.2,t+.4]],.008,4)})(e),function(e,t){let n=W,r=(t,r,i,a)=>e.grid(t,Array.from({length:a+1},(e,t)=>{let o=k(r,i,t/a);return Array.from({length:13},(e,t)=>{let r=t/12*2-1,i=r*fm(o);return{p:[i,o,n+.02+Math.abs(r)**6*.1+Math.max(0,o-1.5)*.075],u:i,v:o,c:mm(o,i)}})}),!0);r(`busPaint`,lm,1.2,3),r(`busTrim`,1.2,1.27,1),r(`busCream`,1.27,1.52,1),r(`busCream`,2.56,2.98,4),e.tint([.92,.9,.82],()=>{e.at([0,2.04,n+.075],()=>{e.box(`busCream`,[0,0,0],[.07,1.1,.06]);for(let t of[-1,1])e.box(`busCream`,[t*1.11,0,.03],[.1,1.1,.09])},[4.2,0,0])});for(let t of[1.525,2.555])e.box(`rubber`,[0,t,n+.03+(t-1.5)*.075],[2.16,.035,.05]);e.box(`dark`,[0,.92,+n],[.98,.4,.05]);for(let t=0;t<7;t++)e.box(`chrome`,[0,.76+t*.054,n-.03],[.96,.018,.022]);e.box(`chrome`,[0,.92,n-.02],[1.04,.46,.012]);for(let t of[-1,1])e.at([t*cm.x,cm.y,n+.02],()=>{e.lathe(`chrome`,[[.128,0],[.132,.05],[.112,.064],[.106,.045]],24),e.lathe(`headlamp`,[[.106,.042],[.08,.062],[.04,.071],[.001,.074]],24)},[-90,0,0]),e.box(`indicator`,[t*1.04,.72,n-.01],[.1,.07,.04],.012),e.at([t*.5,.52,n-.09],()=>e.box(`steel`,[0,0,0],[.09,.2,.03]));e.tint([.82,.8,.76],()=>e.box(`steel`,[0,.52,n-.1],[2.3,.22,.07],.025)),e.box(`busTrim`,[0,.52,n-.137],[2.28,.05,.008]),z(e,t,`plate`,.44,[0,.52,n-.145],[0,180,0]),e.box(`dark`,[0,2.76,n+.06],[1.34,.26,.09],.02);for(let t of[-1,1])e.tube(`seatFrame`,[[t*1.1,1.72,n+.08],[t*1.36,1.86,n-.12],[t*1.38,2.2,n-.1],[t*1.1,2.34,n+.1]],.012,6)}(e,t),function(e,t){let n=G;e.grid(`busPaint`,Array.from({length:4},(e,t)=>{let r=k(lm,1.55,t/3);return Array.from({length:9},(e,t)=>{let i=(t/8*2-1)*fm(r);return{p:[i,r,n],u:i,v:r,c:mm(r,i)}})})),e.grid(`busCream`,Array.from({length:4},(e,t)=>{let r=k(2.35,_p-.01,t/3);return Array.from({length:9},(e,t)=>{let i=(t/8*2-1)*fm(r);return{p:[i,r,n],u:i,v:r,c:mm(r,i)}})}));for(let t of[-1,1])e.box(`busCream`,[t*.98,1.95,n-.02],[.34,.82,.05]);for(let t of[-1,1])e.box(`tailLamp`,[t*.98,1.05,n+.015],[.14,.2,.04],.015),e.box(`indicator`,[t*.98,1.26,n+.015],[.14,.1,.04],.012);e.box(`steel`,[0,.52,n+.06],[2.2,.2,.07],.02),z(e,t,`plate`,.44,[.4,.8,n+.012]),z(e,t,`horn`,.62,[-.35,1.18,n+.012]);for(let t of[.45,.8])e.tube(`seatFrame`,[[t,.6,n+.09],[t,2.95,n+.09],[t,3.2,n-.3]],.016,6);for(let t=.75;t<3;t+=.32)e.tube(`seatFrame`,[[.45,t,n+.09],[.8,t,n+.09]],.012,5)}(e,t),function(e){e.tint([.5,.5,.5],()=>{for(let t of[-.42,.42])e.box(`dark`,[t,.62,-.3],[.09,.2,8.6]);e.box(`dark`,[0,H-.06,-.29],[2.3,.05,9]);for(let t of dm)e.tube(`dark`,[[-.95,.48,t],[.95,.48,t]],.075,8);e.lathe(`dark`,[[.001,.3],[.2,.34],[.23,.48],[.2,.62],[.001,.66]],10),e.box(`steel`,[.85,.64,.1],[.42,.36,1.1],.05),e.tube(`rubber`,[[-.7,.45,-1],[-.7,.42,3.4],[-.8,.4,4.35]],.045,8)})}(e)}function _m(e,t){let n=b.wheel.radius,r=t=>e.at([t,0,0],()=>{e.lathe(`rubber`,[[.27,-.12],[.36,-.135],[n-.03,-.128],[n,-.1],[n,-.035],[n-.014,-.03],[n-.014,-.02],[n,-.015],[n,.015],[n-.014,.02],[n-.014,.03],[n,.035],[n,.1],[n-.03,.128],[.36,.135],[.27,.12]],40);for(let t=0;t<36;t++){let r=t/36*Math.PI*2;e.at([Math.cos(r)*(n+.001),t%2?.068:-.068,Math.sin(r)*(n+.001)],()=>e.tint([.5,.5,.5],()=>e.box(`rubber`,[0,0,0],[.012,.05,.035])),[0,-r*180/Math.PI,0])}e.lathe(`rim`,[[.275,.115],[.262,.07],[.245,.03],[.17,-.005],[.12,0],[.115,.06],[.06,.085],[.001,.088]],28),e.lathe(`rim`,[[.001,-.06],[.2,-.06],[.275,-.11]],20);for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.at([Math.cos(n)*.145,0,Math.sin(n)*.145],()=>e.lathe(`chrome`,[[.014,-.005],[.014,.02],[.001,.024]],6))}},[0,0,-90]);r(t?.13:0),t&&r(-.16)}function eh(e,t){e.tint([.95,.93,.86],()=>{e.box(`busCream`,[0,.42,t/2],[.035,.82,t-.01],.008),e.box(`busCream`,[0,1.8599999999999999,t/2],[.035,.08,t-.01]);for(let n of[.03,t-.03])e.box(`busCream`,[0,.95,n],[.035,1.9,.055])}),e.box(`busTrim`,[-.02,.5,t/2],[.006,.07,t-.02]),e.tube(`chrome`,[[.045,.75,t-.07],[.045,1.3,t-.07]],.011,6)}var th=[`asphalt`,`rock`,`ground`,`concrete`,`paint`,`tin`,`leather`,`plaster`,`bark`,`floor`];function nh(e,t,n,r={}){let i=+!r.repeat,a=new mt(e,{name:n,width:t.width,height:t.height,format:r.srgb?20:7,mipmaps:!0,minFilter:5,magFilter:1,addressU:i,addressV:i,anisotropy:r.aniso??1});return a.setSource(t),a}function rh(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,{c:n,g:n.getContext(`2d`,{willReadFrequently:!1})}}async function ih(e,t){let n=await fetch(e);if(!n.ok)throw Error(`${e}: ${n.status}`);let r=await createImageBitmap(await n.blob(),{premultiplyAlpha:`none`,colorSpaceConversion:`none`});if(r.width<=t)return r;let i=await createImageBitmap(r,{resizeWidth:t,resizeHeight:t,resizeQuality:`high`,premultiplyAlpha:`none`});return r.close(),i}function ah(e){let{c:t,g:n}=rh(4,4);return n.fillStyle=e===`c`?`#6d675d`:e===`n`?`#8080ff`:`#ff4000`,n.fillRect(0,0,4,4),t}var oh=class{surfaces={};bough;missing=[];device;base;constructor(e,t){this.device=e,this.base=t}async load(e,t,n){let r=[...th.flatMap(e=>[`c`,`n`,`g`].map(t=>({s:e,k:t}))),{s:`bough`,k:`c`}],i=0,a=await Promise.all(r.map(async({s:a,k:o})=>{let s;try{s=await ih(`${this.base}assets/textures/${a}_${o}.webp`,e)}catch{s=ah(o),this.missing.push(`${a}_${o}`)}return n(++i/r.length),{s:a,k:o,t:nh(this.device,s,`${a}_${o}`,{srgb:o===`c`,repeat:a!==`bough`,aniso:t})}}));for(let e of th){let t=t=>a.find(n=>n.s===e&&n.k===t).t;this.surfaces[e]={colour:t(`c`),normal:t(`n`),gloss:t(`g`)}}this.bough=a.find(e=>e.s===`bough`).t}},sh=1024,ch=328,lh=.67,uh=.215,dh=[{x:180,y:166,r:138,lo:0,hi:100,steps:10,label:`km/h`,text:e=>String(e),red:.8,read:e=>Math.abs(e.speed)*3.6},{x:844,y:166,r:138,lo:0,hi:30,steps:6,label:`x100 r/min`,text:e=>String(e),red:.83,read:e=>e.rpm/100},{x:420,y:196,r:84,lo:0,hi:1,steps:4,label:`FUEL`,text:e=>e===0?`E`:e===1?`F`:e===.5?`½`:``,read:e=>e.engineOn?e.fuel/160:0},{x:604,y:196,r:84,lo:40,hi:120,steps:4,label:`TEMP °C`,text:e=>e%40==0?String(e):``,red:.8,read:e=>e.engineOn?Math.max(40,e.heat):40}],fh=130,ph=class{entity;needles=[];tex;face=rh(sh,ch);mat;seen=``;tremble=0;constructor(e,t){this.entity=new B(`dials`,e),this.draw(`N`,{}),this.tex=nh(e.graphicsDevice,this.face.c,`dials`,{srgb:!0,aniso:4});let n=this.mat=new f;n.diffuseMap=this.tex,n.emissiveMap=this.tex,n.emissive=new y(1,1,1),n.emissiveIntensity=.1,n.gloss=.85,n.useMetalness=!0,n.update();let r=new sp;r.quad(`face`,[-.335,-.1075,0],[lh/2,-.1075,0],[lh/2,uh/2,0],[-.335,uh/2,0]),this.entity.addChild(r.build(e,{face:n},`dial face`,{castShadows:!1}));let i=new f;i.diffuse=new y(.9,.25,.08),i.emissive=new y(1,.22,.04),i.emissiveIntensity=.35,i.update();for(let n of dh){let r=new sp,a=n.r/sh*lh;r.box(`red`,[0,a*.36,.004],[a*.045,a*.98,.0016]),r.at([0,0,.005],()=>r.lathe(`dark`,[[a*.13,0],[a*.12,.004],[1e-4,.005]],16),[90,0,0]);let o=r.build(e,{red:i,dark:t.all.dark},n.label,{castShadows:!1});o.setLocalPosition((n.x/sh-.5)*lh,(.5-n.y/ch)*uh,.002),this.entity.addChild(o),this.needles.push({e:o,d:n,shown:n.lo})}}update(e,t,n,r){for(let t of this.needles){t.shown=C(t.shown,Math.min(t.d.hi,Math.max(t.d.lo,t.d.read(e))),7,r);let n=(t.shown-t.d.lo)/(t.d.hi-t.d.lo);t.e.setLocalEulerAngles(0,0,fh-260*n+this.tremble*9)}let i=`${e.gear}|${Object.entries(t).filter(e=>e[1]).map(e=>e[0]).join()}`;i!==this.seen&&(this.seen=i,this.draw(String(e.gear),t),this.tex.setSource(this.face.c)),Math.abs(this.mat.emissiveIntensity-n)>.005&&(this.mat.emissiveIntensity=n,this.mat.update())}draw(e,t){let n=this.face.g;n.fillStyle=`#0a0c0b`,n.fillRect(0,0,sh,ch);for(let e of dh){n.save(),n.translate(e.x,e.y),n.fillStyle=`#11130f`,n.beginPath(),n.arc(0,0,e.r,0,7),n.fill(),n.strokeStyle=`#8b8a7c`,n.lineWidth=5,n.stroke();let t=(e,t)=>{let n=(-130+260*e-90)*Math.PI/180;return[Math.cos(n)*t,Math.sin(n)*t]};e.red!==void 0&&(n.strokeStyle=`#a8331c`,n.lineWidth=e.r*.07,n.beginPath(),n.arc(0,0,e.r*.87,(-130+260*e.red-90)*Math.PI/180,40*Math.PI/180),n.stroke());for(let r=0;r<=e.steps*5;r++){let i=r/(e.steps*5),a=r%5==0,[o,s]=t(i,e.r*.92),[c,l]=t(i,e.r*(a?.77:.85));if(n.strokeStyle=`#d9e2b8`,n.lineWidth=a?4:1.6,n.beginPath(),n.moveTo(o,s),n.lineTo(c,l),n.stroke(),a){let[r,a]=t(i,e.r*.59);n.fillStyle=`#d9e2b8`,n.font=`600 ${e.r*.19}px "Mukta", Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e.text(e.lo+(e.hi-e.lo)*i),r,a)}}n.fillStyle=`#9fa98a`,n.font=`500 ${e.r*.145}px "Mukta", Arial`,n.textAlign=`center`,n.fillText(e.label,0,e.r*.6),n.restore()}n.fillStyle=`#050605`,n.fillRect(470,22,84,66),n.strokeStyle=`#8b8a7c`,n.lineWidth=3,n.strokeRect(470,22,84,66),n.fillStyle=e===`R`?`#ff5a36`:`#ffc46a`,n.font=`700 58px "Mukta", Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,512,59);for(let[e,r,i,a]of[[`left`,`◄`,350,`#46e06a`],[`beam`,`≡D`,402,`#6fb0ff`],[`hand`,`(P)`,622,`#ff4a2a`],[`right`,`►`,676,`#46e06a`],[`door`,`DOOR`,446,`#ffb43a`],[`oil`,`OIL`,578,`#ff4a2a`]]){let o=e===`door`||e===`oil`;n.fillStyle=t[e]?a:`#23261f`,n.font=`700 ${o?22:30}px Arial`,n.fillText(r,o?e===`door`?400:624:i,o?84:40)}}},J={pivots:[[-.62,.03],[.5,.03]],length:.66,from:.12,sweep:1.72,period:1.55},mh=`attribute vec3 aPosition; attribute vec2 aUv; uniform mat4 matrix_model; uniform mat4 matrix_viewProjection; varying vec2 vUv; varying vec4 vScreen; void main(void) { vUv = aUv; gl_Position = matrix_viewProjection * matrix_model * vec4(aPosition, 1.0); vScreen = gl_Position; }`,hh=`varying vec2 vUv; varying vec4 vScreen; uniform sampler2D uSceneColorMap; uniform float uTime; uniform float uWet; uniform float uRain; uniform float uWipers; uniform float uPhase; uniform float uIdle; uniform float uSlant; uniform float uRefract; uniform vec3 uGlow; uniform vec4 uWiperA; uniform vec4 uWiperB;
float h1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float since(vec2 uv, vec4 w) { vec2 v = uv - w.xy; float r = length(v); if (r > w.z || r < 0.12) return 60.0; float a = (atan(v.y, v.x) - ${J.from.toFixed(2)}) / ${J.sweep.toFixed(2)}; if (a < 0.0 || a > 1.0) return 60.0; float T = ${J.period.toFixed(2)}, t1 = a * T * 0.5, t2 = T - a * T * 0.5; return (uPhase >= t2 ? uPhase - t2 : uPhase >= t1 ? uPhase - t1 : uPhase + T - t2) + uIdle; }
void main(void) {
  float left = 60.0; if (uWipers > 0.5) left = min(since(vUv, uWiperA), since(vUv, uWiperB)); float cover = uWet * (1.0 - exp(-left * (0.25 + uRain * 1.5))); vec2 bend = vec2(0.0); float body = 0.0;
  for (int i = 0; i < 3; i++) { float size = i == 0 ? 0.052 : i == 1 ? 0.024 : 0.0125; vec2 q = vUv; q.x += uSlant * vUv.y; float fi = float(i); if (i == 0) { float col = floor(q.x / size); float run = h1(vec2(col, 3.0)); q.y += uTime * (0.02 + 0.11 * run) * step(0.55, run) + 0.012 * sin(uTime * 2.0 + col); }
    vec2 c = floor(q / size), f = fract(q / size) - 0.5; float r = h1(c + fi * 17.0), r2 = h1(c.yx + fi * 5.0 + 2.0); float life = fract(r * 7.0 + uTime * 0.035 * (1.0 + fi)); vec2 o = f - vec2(r - 0.5, r2 - 0.5) * 0.55; o.y *= i == 0 ? 0.62 : 0.85; float rad = (0.17 + 0.17 * r2) * smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.85, 1.0, life)); float d = length(o); float on = step(r2 * 1.75 + 0.08, cover) * (1.0 - smoothstep(rad * 0.82, rad, d)); if (on > body) { body = on; bend = o / max(rad, 0.001); } }
  // Behind the blade a thin film is left for a moment.
  float film = uWet * exp(-left * 5.0) * 0.4 * step(0.02, uRain); vec2 s = vScreen.xy / vScreen.w * 0.5 + 0.5; vec3 c = uGlow * (0.45 + 0.55 * h1(floor(vUv * 420.0))); float a = 0.03 + film * 0.12;
  if (uRefract > 0.5) { vec2 at = clamp(s - bend * 0.03 * body + vec2(0.004, 0.0) * film * sin(vUv.y * 260.0 + vUv.x * 40.0), 0.002, 0.998); vec3 seen = textureLod(uSceneColorMap, at, body * 1.5 + film).rgb; float rim = body * smoothstep(0.62, 1.0, length(bend)); c = mix(c, seen * (1.0 - rim * 0.35) + uGlow * 1.6 * (1.0 - rim), clamp(body + film, 0.0, 1.0)); a = max(a, clamp(body * 0.8 + film, 0.0, 0.85)); }
  else { c += body * uGlow * 3.0 * smoothstep(0.2, 1.0, length(bend)); a = max(a, body * 0.4); }
  gl_FragColor = vec4(c, a);
}`,gh=`attribute aPosition: vec3f; attribute aUv: vec2f; uniform matrix_model: mat4x4f; uniform matrix_viewProjection: mat4x4f; varying vUv: vec2f; varying vScreen: vec4f; @vertex fn vertexMain(input: VertexInput) -> VertexOutput { var output: VertexOutput; output.vUv = input.aUv; let p = uniform.matrix_viewProjection * uniform.matrix_model * vec4f(input.aPosition, 1.0); output.position = p; output.vScreen = p; return output; }`,_h=`varying vUv: vec2f; varying vScreen: vec4f; uniform uTime: f32; uniform uWet: f32; uniform uRain: f32; uniform uWipers: f32; uniform uPhase: f32; uniform uIdle: f32; uniform uSlant: f32; uniform uGlow: vec3f; uniform uWiperA: vec4f; uniform uWiperB: vec4f;
fn h1(q: vec2f) -> f32 { var p = fract(q * vec2f(123.34, 456.21)); p = p + dot(p, p + 45.32); return fract(p.x * p.y); }
fn since(uv: vec2f, w: vec4f) -> f32 { let v = uv - w.xy; let r = length(v); if (r > w.z || r < 0.12) { return 60.0; } let a = (atan2(v.y, v.x) - ${J.from.toFixed(2)}) / ${J.sweep.toFixed(2)}; if (a < 0.0 || a > 1.0) { return 60.0; } let T = ${J.period.toFixed(2)}; let t1 = a * T * 0.5; let t2 = T - a * T * 0.5; var o = uniform.uPhase + T - t2; if (uniform.uPhase >= t2) { o = uniform.uPhase - t2; } else if (uniform.uPhase >= t1) { o = uniform.uPhase - t1; } return o + uniform.uIdle; }
@fragment fn fragmentMain(input: FragmentInput) -> FragmentOutput { var output: FragmentOutput; let uv = input.vUv; var left = 60.0; if (uniform.uWipers > 0.5) { left = min(since(uv, uniform.uWiperA), since(uv, uniform.uWiperB)); } let cover = uniform.uWet * (1.0 - exp(-left * (0.25 + uniform.uRain * 1.5))); var body = 0.0; var rimr = 0.0;
  for (var i = 0; i < 3; i++) { var size = 0.052; if (i == 1) { size = 0.024; } if (i == 2) { size = 0.0125; } let fi = f32(i); var q = uv; q.x = q.x + uniform.uSlant * uv.y; if (i == 0) { let col = floor(q.x / size); let run = h1(vec2f(col, 3.0)); q.y = q.y + uniform.uTime * (0.02 + 0.11 * run) * step(0.55, run); } let c = floor(q / size); let f = fract(q / size) - 0.5; let r = h1(c + fi * 17.0); let r2 = h1(c.yx + fi * 5.0 + 2.0); let life = fract(r * 7.0 + uniform.uTime * 0.035 * (1.0 + fi)); let o = f - vec2f(r - 0.5, r2 - 0.5) * 0.55; let rad = (0.17 + 0.17 * r2) * smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.85, 1.0, life)); let d = length(o); let on = step(r2 * 1.75 + 0.08, cover) * (1.0 - smoothstep(rad * 0.82, rad + 0.0001, d)); if (on > body) { body = on; rimr = d / max(rad, 0.001); } }
  output.color = vec4f(uniform.uGlow * (1.0 + body * 3.0 * smoothstep(0.2, 1.0, rimr)), max(0.03, body * 0.4)); return output; }`,eg=class{entity;mats;time=0;phase=0;idle=60;wet=0;constructor(e,t,n){let r=e=>{let t=new h({uniqueName:`attGlass`,vertexGLSL:mh,fragmentGLSL:hh,vertexWGSL:gh,fragmentWGSL:_h,attributes:{aPosition:w,aUv:tr}});return t.blendType=2,t.depthWrite=!1,t.cull=0,t.setParameter(`uWipers`,+!!e),t.setParameter(`uRefract`,+!!n),t.setParameter(`uWiperA`,[...J.pivots[0],J.length,0]),t.setParameter(`uWiperB`,[...J.pivots[1],J.length,0]),t.update(),t};this.mats={front:r(!0),side:r(!1)};let i=e=>W+.062+(e-1.5)*.075,a=(t,n,r,i=0)=>{let a=new oe(e.graphicsDevice);return a.setPositions(t.flat()),a.setUvs(0,[i,0,i+n,0,i+n,r,i,r]),a.setIndices([0,1,2,0,2,3]),a.update(),a},o=[],s=1.54,c=2.55,l=(e,t,n)=>{let r=new S(e,t);r.castShadows=!1,r.drawOrder=n,o.push(r)};for(let[e,t]of[[-1.08,-.035],[.035,1.08]])l(a([[e,s,i(s)],[t,s,i(s)],[t,c,i(c)],[e,c,i(c)]],t-e,1.0099999999999998,e),this.mats.front,2);for(let e of[-1,1])for(let[t,n]of[W+.12,...om].entries()){let r=[W+.12,...om][t+1];if(r===void 0||e<0&&t===0)continue;let i=e*(hp-.035),o=r-n-.06;l(a([[i,gp,n+.03],[i,gp,r-.03],[i-e*.03,U,r-.03],[i-e*.03,U,n+.03]],o,U-gp,n),this.mats.side,1)}l(a([[-.8,1.55,G-.02],[.8,1.55,G-.02],[.8,2.36,G-.02],[-.8,2.36,G-.02]],1.6,.8),this.mats.side,0),this.entity=new B(`glass`,e),this.entity.addComponent(`render`,{meshInstances:o,castShadows:!1,layers:[t]})}setRefract(e){for(let t of[this.mats.front,this.mats.side])t.setParameter(`uRefract`,+!!e)}get sweep(){let e=J.period;return this.phase<e/2?this.phase/(e/2):2-this.phase/(e/2)}get atRest(){return this.phase===0}update(e,t,n,r,i){this.time=(this.time+e)%900,this.wet+=(Math.min(1,t*1.5)-this.wet)*(1-Math.exp(-e*(t>this.wet*.6?.8:.07)));let a=!1;if(n||this.phase>0){let t=J.period/2,r=this.phase;this.phase+=e,this.idle=0,r<t&&this.phase>=t&&(a=!0),this.phase>=J.period&&(a=!0,this.phase=n?this.phase-J.period:0)}else this.idle=Math.min(60,this.idle+e);for(let e of[this.mats.front,this.mats.side])e.setParameter(`uTime`,this.time),e.setParameter(`uWet`,this.wet),e.setParameter(`uRain`,t),e.setParameter(`uPhase`,this.phase),e.setParameter(`uIdle`,this.idle),e.setParameter(`uSlant`,e===this.mats.side?Math.min(1.4,r*.11):0),e.setParameter(`uGlow`,[.0045*i,.0048*i,.0046*i]);return{turned:a}}};function tg(e,t,n,r){let i=t*.675,a=.75+j(r*9+t)()*.3,o=[a,a,a];e.tint(o,()=>{e.at([i,H+.4,n-.02],()=>e.box(`seat`,[0,0,0],[.86,.1,.43],.035),[3,0,0]),e.at([i,H+.78,n+.22],()=>{e.box(`seat`,[0,0,0],[.86,.64,.075],.03),e.box(`seat`,[0,.02,-.03],[.02,.6,.03])},[9,0,0])}),e.tube(`seatFrame`,[[i-.42,H+.6,n+.25],[i-.42,H+1.12,n+.295],[i-.34,H+1.17,n+.3],[i+.34,H+1.17,n+.3],[i+.42,H+1.12,n+.295],[i+.42,H+.6,n+.25]],.014,7);for(let t of[-.36,.36])e.tube(`seatFrame`,[[i+t,H,n-.16],[i+t,H+.36,n-.16]],.014,6),e.tube(`seatFrame`,[[i+t,H,n+.16],[i+t,H+.36,n+.16]],.014,6)}function ng(e){let t=.255,n=[];for(let e=0;e<=48;e++){let r=e/48*Math.PI*2;n.push([Math.cos(r)*t,Math.sin(r)*t,0])}e.tube(`rubber`,n,.0135,10,!1);for(let n of[90,210,330]){let r=n*Math.PI/180;e.tube(`seatFrame`,[[0,0,-.035],[Math.cos(r)*t*.55,Math.sin(r)*t*.55,-.028],[Math.cos(r)*t,Math.sin(r)*t,0]],.0085,7)}e.at([0,0,-.045],()=>e.lathe(`dark`,[[.05,0],[.052,.02],[.042,.032],[.001,.036]],22),[90,0,0]),e.tint([.9,.2,.1],()=>{for(let n=0;n<9;n++){let r=1.2+n*.05;e.at([Math.cos(r)*t,Math.sin(r)*t,0],()=>e.box(`cloth`,[0,0,0],[.012,.032,.032]),[0,0,r*180/Math.PI])}})}function rg(e){e.tube(`cloth`,[[0,0,0],[0,-.17,0]],.0016,4),e.at([0,-.085,0],()=>{e.tint([1,.86,.12],()=>e.lathe(`flower`,[[.001,-.024],[.013,-.017],[.019,0],[.013,.017],[.001,.023]],14))});for(let t=0;t<6;t++)e.at([0,-.118-t*.009,0],()=>e.tint([.16,.36,.06],()=>e.tube(`flower`,[[0,0,0],[.012,-.012,0],[.018,-.042,0],[.013,-.058,0]],e=>.0042*(1-e*.85),6)),[0,t*62,0])}function ig(e){for(let t=-3;t<G-.3;t+=.55)e.tube(`rubber`,[[0,-.01,t],[0,-.15,t]],.007,4),e.at([0,-.2,t],()=>e.tube(`rubber`,[[-.045,.045,0],[.045,.045,0],[.032,-.045,0],[-.032,-.045,0],[-.045,.045,0]],.007,5))}function ag(e){e.tint([.18,.28,.5],()=>{e.box(`cloth`,[0,.145,0],[.27,.29,.13],.035),e.box(`cloth`,[0,.095,-.08],[.2,.14,.05],.02)}),e.tint([.75,.15,.15],()=>e.box(`cloth`,[0,.225,-.07],[.28,.03,.012])),e.tube(`cloth`,[[-.05,.28,0],[-.03,.33,0],[.03,.33,0],[.05,.28,0]],.008,5)}var og=[nm[1],H+.455,em+3*tm+.04];function sg(e){e.tint([.35,.4,.42],()=>{e.box(`dash`,[0,.05,0],[.13,.1,.11],.014),e.box(`chrome`,[0,.103,-.02],[.075,.008,.02])});for(let t=0;t<6;t++)e.at([-.036+t%3*.036,.055-Math.floor(t/3)*.03,.057],()=>e.lathe(`chrome`,[[.011,0],[.01,.006],[5e-4,.007]],10),[90,0,0]);e.tube(`chrome`,[[.066,.05,0],[.09,.05,0],[.09,.08,.012]],.005,6)}function cg(e){let t=[[.82,.005,0],[.8,.075,0],[.72,.112,0],[.6,.108,0],[.52,.12,0],[.45,.235,0],[.3,.27,.02],[.1,.28,.06],[-.05,.31,.14],[-.35,.33,.2],[-.42,.34,.2]].map(([e,t,n],r)=>Array.from({length:25},(i,a)=>{let o=a/24*Math.PI*2,s=1+(r>3?.07:.015)*Math.sin(o*7+r*.9)+(r>4?.05*Math.sin(o*11+r):0);return{p:[Math.sin(o)*t*s*(r>4?1:.95),e,-Math.cos(o)*t*s*(r>4?.72:1)-(Math.cos(o)>0?n:0)],u:a/6,v:r/3}}));e.tint([.42,.42,.4],()=>{e.grid(`cloth`,t),e.grid(`cloth`,t,!0)})}var lg=[-.44,H+.62,em+3*tm+.04],ug=2.4,dg=class{entity;inside;list=[];count=0;every=1;sides=!0;constructor(e,t,n,r){this.entity=new B(`mirrors`,e);let i=q.mirror;this.inside=this.make(e,t,n,r,{at:[i.x,i.y-.03,i.z],turn:[-9,16,0],w:.6,h:.155,cam:[i.x,i.y-.02,i.z+.12],look:[-7.5,183,0],fov:17,far:90,size:r.mirrorSize*2,side:!1});for(let i of[-1,1])this.make(e,t,n,r,{at:[i*1.4,2.02,W-.1],turn:[0,i>0?-20:38,0],w:.21,h:.36,cam:[i*1.42,2.02,W+.05],look:[-5,180-i*-7,0],fov:34,far:110,size:Math.round(r.mirrorSize*.5),side:!0});this.setQuality(r)}make(e,t,n,r,i){let a=e.graphicsDevice,o=Math.max(64,i.size),s=Math.max(64,Math.round(i.size*i.h/i.w)),c=a.getRenderableHdrFormat()??7,l=new mt(a,{name:`mirror`,width:o,height:s,format:c,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1}),u=new ut({name:`mirror`,colorBuffer:l,depth:!0,samples:r.samples>1?2:1}),d=new B(`mirror eye`,e);d.addComponent(`camera`,{fov:i.fov,nearClip:.12,farClip:i.far,clearColor:new y(0,0,0),layers:[0,n.mirrorOnly],renderTarget:u,priority:-5,toneMapping:6,gammaCorrection:0,aspectRatioMode:1,aspectRatio:i.w/i.h}),d.setLocalPosition(...i.cam),d.setLocalEulerAngles(...i.look),this.entity.addChild(d);let p=new f;p.diffuse=new y(0,0,0),p.emissive=new y(.86,.88,.9),p.emissiveIntensity=i.side?1.2:ug,p.emissiveMap=l,p.useLighting=!1,p.useFog=!1,p.useSkybox=!1,p.update();let m=new B(`mirror`,e);m.setLocalPosition(...i.at),m.setLocalEulerAngles(...i.turn);let h=new sp;h.quad(`glass`,[-i.w/2,-i.h/2,.012],[i.w/2,-i.h/2,.012],[i.w/2,i.h/2,.012],[-i.w/2,i.h/2,.012],a.isWebGPU?[1,1,0,0]:[1,0,0,1]),h.box(`dark`,[0,0,-.008],[i.w+.022,i.h+.022,.03],.01),i.side||h.tube(`seatFrame`,[[0,i.h/2,-.01],[0,i.h/2+.09,-.04]],.009,6);let g=h.build(e,{glass:p,dark:t.all.dark,seatFrame:t.all.seatFrame},`mirror glass`,{castShadows:!1});return g.render.layers=[n.directOnly],m.addChild(g),this.entity.addChild(m),this.list.push({cam:d,glass:g,mat:p,target:u,map:l,side:i.side}),m}setQuality(e){this.every=e.mirrorEvery,this.sides=e.sideMirrors}update(e){this.count++,this.list.forEach((t,n)=>{let r=t.side?(this.count+n)%(this.every*2)==0&&this.sides:this.count%this.every===0,i=e&&r;t.cam.camera.enabled!==i&&(t.cam.camera.enabled=i)})}all(e){for(let t of this.list)t.cam.camera.enabled=e}aim(e){let t=this.list[0].cam,n=q.mirror;t.setLocalPosition(n.x-.06*e,n.y-.02-.02*e,n.z+.12-.06*e),t.setLocalEulerAngles(-7.5-10.5*e,183+24*e,0),t.camera.fov=17+10*e,this.inside.setLocalEulerAngles(-9-7*e,16+6*e,0)}tremble(e){this.inside.setLocalEulerAngles(-9+e*1.4,16+e*.9,e*.8)}dim(e){for(let t of this.list)t.mat.emissiveIntensity=e*(t.side?1.2:ug),t.mat.update()}},fg=class{root;glass;mirrors;dials;doorOpen=0;lampPower=0;headlampFactor=1;blink=0;blinkOn=!1;rows=[1,1,1];strapPush=0;radioGlow=0;doorPush=0;bag;cloth;keys;tickets;paper;straps=[];hang={a:0,v:0};wheels=[];steering;leaves=[];arms=[];charm;lever;hand;heads=[];cabin=[];dash;radioLight;radioEntity;tail;swing={x:0,z:0,vx:0,vz:0};m;from={pos:P(),rot:{x:0,y:0,z:0,w:1}};constructor(e,t,n,r,i){this.m=t,this.root=new B(`bus`,e),e.root.addChild(this.root);let a=(n,r,i=this.root,a=!0)=>{let o=new sp;n(o);let s=o.build(e,t.all,r,{castShadows:a});return i.addChild(s),s},o=(t,n,r=[0,0,0],i=this.root)=>{let a=new B(t,e);return a.setLocalPosition(...n),a.setLocalEulerAngles(...r),i.addChild(a),a};a(e=>gm(e,n),`body`),a(e=>function(e,t){e.quad(`lino`,[-V,H,G-.05],[V,H,G-.05],[V,H,K.to],[-V,H,K.to],[0,0,2.2,8]),e.quad(`lino`,[-.46,H,K.to],[V,H,K.to],[V,H,W+.06],[-.46,H,W+.06],[0,0,1.6,1.1]),e.box(`lino`,[-.79,.62,(K.from+K.to)/2],[.7,.04,.9]),e.box(`dark`,[-.46,.76,(K.from+K.to)/2],[.02,.32,.9]),e.box(`chrome`,[-.46,H,(K.from+K.to)/2],[.05,.02,.9]),e.box(`dark`,[-.8,.76,K.to+.01],[.68,.32,.02]),e.box(`dark`,[-.8,.76,K.from-.01],[.68,.32,.02]);for(let t of[-1,1]){let n=t<0?[[W+.05,K.from],[K.to,G]]:[[W+.05,G]];for(let[r,i]of n){let n=(n,a,o,s)=>e.tint(s,()=>t>0?e.quad(n,[V,a,r],[V,a,i],[V,o,i],[V,o,r],[0,0,i-r,o-a],[-1,0,0]):e.quad(n,[-V,a,i],[-V,a,r],[-V,o,r],[-V,o,i],[0,0,i-r,o-a],[1,0,0]));n(`busPaint`,H,1.35,[.9,1.05,1]),n(`ceiling`,1.35,gp,[.85,.82,.75]),e.box(`chrome`,[t*(V-.01),gp,(r+i)/2],[.05,.025,i-r])}e.tint([.9,.87,.78],()=>{for(let n of om)e.box(`ceiling`,[t*(V-.005),(gp+U)/2,n],[.05,U-gp,.11],.012)});for(let n of[.62,.78,.94])e.tube(`seatFrame`,[[t*n,2.5+(.94-n)*.14,-3.2],[t*n,2.5+(.94-n)*.14,G-.2]],.011,6);for(let n=-3.2;n<G;n+=1.47)e.tube(`seatFrame`,[[t*.6,2.56,n],[t*1.04,2.48,n],[t*1.06,2.42,n]],.012,6);e.tube(`chrome`,[[t*.25,2.7,-3.3],[t*.25,2.7,G-.2]],.014,8);for(let n of[-1.8,.4,2.6])e.box(`ceiling`,[t*.42,2.885,n],[.12,.03,.72]),e.box(`tube`,[t*.42,2.865,n],[.045,.022,.6]);t>0&&e.box(`lino`,[.86,1.02,b.axle.rear],[.52,.2,1.2],.03)}e.tint([.85,.82,.72],()=>{e.grid(`ceiling`,[U+.09,2.62,2.75,2.88].map(e=>Array.from({length:13},(t,n)=>{let r=n/12*2-1,i=U+(_p-.12-U)*(1-Math.abs(r)**2.6);return{p:[r*V,Math.min(e,Math.max(U+.09,i+.03)),W+.2],u:r,v:e}})))});for(let t of[-1,1])e.tint([.85,.82,.72],()=>e.box(`ceiling`,[t*.98,2.56,W+.17],[.34,.26,.08]));e.grid(`ceiling`,Array.from({length:12},(e,t)=>{let n=W+.1+(G-W-.15)*t/11;return Array.from({length:15},(e,t)=>{let r=t/14*2-1,i=U+(_p-.12-U)*(1-Math.abs(r)**2.6);return{p:[r*Math.min(V,fm(U)),i,n],u:r,v:n,c:[.9,.87,.8]}})})),e.tint([.85,.82,.72],()=>{e.box(`ceiling`,[0,1.45,G-.05],[2.2,1.05,.03]),e.box(`ceiling`,[0,2.62,G-.05],[2.1,.5,.03]);for(let t of[-1,1])e.box(`ceiling`,[t*.98,2,G-.05],[.34,.9,.03])}),z(e,t,`exit`,.56,[-.62,2.62,W+.24]);for(let t=0;t<9;t++)for(let n of[-1,1])tg(e,n,em+t*tm,t);z(e,t,`seatNo`,.2,[-V+.012,2.5,em+3*tm],[0,90,0]);for(let[t,n]of[[-.24,-2.62],[.24,-2.62],[-.24,.32],[.24,1.79]])e.tube(`chrome`,[[t,H,n],[t,2.72,n]],.017,8);(function(e,t){e.at([.62,H+.46,-3.62],()=>{e.box(`seat`,[0,0,0],[.52,.12,.48],.04),e.box(`cloth`,[0,.068,.02],[.47,.022,.42],.01)}),e.at([.62,H+.9,-3.35],()=>e.box(`seat`,[0,0,0],[.5,.7,.09],.04),[8,0,0]),e.box(`dark`,[.62,H+.2,-3.62],[.3,.4,.3]),e.tube(`chrome`,[[V-.02,1.95,-3.18],[.32,1.95,-3.18],[.32,H,-3.18]],.015,7),e.tint([.6,.6,.56],()=>e.box(`busPaint`,[.72,1.4,-3.18],[.78,.95,.02])),e.at([.08,1.52,-4.6],()=>e.box(`dash`,[0,0,0],[2.04,.12,.42],.045),[-6,0,0]),e.box(`dash`,[.08,1.2,-4.66],[2.02,.56,.24]),e.at([.62,1.69,-4.47],()=>{e.box(`dash`,[0,0,0],[.74,.27,.12],.04),e.box(`dark`,[0,.005,.062],[.67,.215,.006],.002)},[-24,0,0]),e.at([-.02,1.56,-4.42],()=>{e.box(`dash`,[0,0,0],[.52,.2,.1],.02)},[-12,0,0]),e.tint([.7,.72,.66],()=>{e.box(`lino`,[-.1,H+.2,-4.12],[.62,.4,.98],.09)}),e.box(`cloth`,[-.1,H+.415,-4.02],[.56,.02,.72],.008),e.tube(`dark`,[[.62,H+.02,-4.5],[.62,1.68,-4.19]],.034,10);for(let[t,n]of[[.36,.07],[.58,.08],[.82,.07]])e.at([t,H+.16,-4.42],()=>e.box(`rubber`,[0,0,0],[n,.12,.018],.005),[-34,0,0]),e.tube(`dark`,[[t,H+.14,-4.43],[t,H+.3,-4.56]],.01,5);e.at([q.radio.x,q.radio.y,q.radio.z],()=>{e.box(`dark`,[0,0,0],[.21,.075,.06],.008),e.box(`chrome`,[0,0,.031],[.19,.058,.004]);for(let t of[-.075,.075])e.at([t,-.004,.034],()=>e.lathe(`dark`,[[.016,0],[.015,.014],[.001,.015]],14),[90,0,0]);for(let t=0;t<5;t++)e.box(`dark`,[-.036+t*.018,-.019,.034],[.013,.01,.006])},[-12,0,0]),z(e,t,`sheet`,.2,[q.sheet.x,q.sheet.y,q.sheet.z+.012],[-14,12,0]),e.at([q.sheet.x,q.sheet.y,q.sheet.z],()=>{e.box(`wood`,[0,0,0],[.23,.3,.012]),e.box(`chrome`,[0,.14,.012],[.08,.025,.012])},[-14,12,0]),e.at([q.ledger.x,q.ledger.y-.05,q.ledger.z],()=>{e.box(`busTrim`,[0,0,0],[.33,.02,.25]),e.tint([.85,.8,.65],()=>e.box(`plaster`,[0,.014,0],[.31,.014,.235])),z(e,t,`ledger`,.3,[0,.0225,0],[-90,0,0]),e.tube(`dark`,[[.19,.02,.1],[.23,.02,-.04]],.005,5)},[0,-14,0]);for(let t=0;t<=84;t++){let n=t/84,r=-1+n*2,i=2.55-Math.abs(Math.sin(n*Math.PI*4))*.1;e.at([r,i,W+.17],()=>e.tint(t%6==0?[.55,.12,.05]:t%2?[1,.55,.08]:[1,.75,.16],()=>e.lathe(`flower`,[[.001,-.0125],[.011,-.008],[.0145,0],[.011,.008],[.001,.012]],9)),[t*31,t*17,0])}e.at([-.32,H+.43,-4.36],()=>e.lathe(`chrome`,[[.001,0],[.036,0],[.038,.17],[.022,.2],[.022,.225],[.026,.226],[.026,.25],[.001,.252]],16))})(e,t),function(e){let t=j(31),n=[[.5,.2,.15],[.2,.3,.4],[.55,.5,.38]];for(let r=0;r<9;r++){let i=t()>.5?1:-1,a=-2.4+t()*6;e.at([i*.82,2.6+t()*.03,a],()=>e.tint(n[r%3],()=>e.box(`cloth`,[0,0,0],[.3,.15+t()*.08,.3+t()*.25],.04)),[0,t()*30-15,0])}e.at([.86,H+.1,3],()=>e.tint([.6,.55,.45],()=>e.box(`cloth`,[0,0,0],[.35,.2,.3],.05)),[0,20,0]),e.at([.05,H+.012,1.4],()=>e.tint([.8,.78,.7],()=>e.box(`plaster`,[0,0,0],[.18,.003,.24])),[0,34,0])}(e)}(e,n),`interior`,this.root,!1);for(let e of up){let t=o(`hub`,[e.x,b.wheel.radius,e.z]);a(t=>_m(t,!e.front),`wheel`,o(`spin`,[0,0,0],[0,0,0],o(`side`,[0,0,0],[0,e.x<0?180:0,0],t))),this.wheels.push(t)}for(let e of[0,1]){let t=(K.to-K.from)/2,n=o(`leaf`,[-hp+.03,.56,e?K.to-.01:K.from+.01],[0,e?180:0,0]);a(e=>eh(e,t),`door`,n),this.leaves.push(n)}let s=o(`column`,[sm.x,sm.y,sm.z],[-50,0,0]);this.steering=o(`steering`,[0,0,0],[0,0,0],s),a(ng,`steering wheel`,this.steering,!1);for(let[e,t]of J.pivots){let n=o(`arm`,[0,0,0],[0,0,0],o(`wiper`,[e,1.54+t,W+.035],[4.2,0,0]));a(e=>{e.tube(`dark`,[[0,0,0],[J.length*.55,0,-.012]],.007,5),e.box(`rubber`,[J.length*.56,0,-.006],[J.length*.84,.014,.012])},`wiper arm`,n,!1),this.arms.push(n)}this.charm=o(`charm`,[q.mirror.x+.2,q.mirror.y-.1,q.mirror.z+.02]),a(rg,`lemon and chillies`,this.charm,!1);for(let e of[-.25,.25]){let t=o(`straps`,[e,2.7,0]);a(ig,`straps`,t,!1),this.straps.push(t)}this.bag=o(`school bag`,og,[-8,6,0]),a(ag,`bag`,this.bag,!1),this.bag.enabled=A.bag,this.cloth=o(`cloth`,lg),a(cg,`cloth`,this.cloth,!1),this.cloth.enabled=!!A.cloth,this.keys=o(`keys`,[.02,1.43,-4],[90,30,0]),a(e=>{e.tube(`chrome`,Array.from({length:13},(e,t)=>[Math.cos(t*.5236)*.025,Math.sin(t*.5236)*.025,0]),.002,4,!1);for(let t=0;t<4;t++)e.at([0,-.025,0],()=>e.box(`chrome`,[0,-.03,0],[.011,.06,.003]),[0,0,t*24-36])},`keys`,this.keys,!1),this.keys.enabled=!1,this.tickets=o(`ticket machine`,[-.21,1.58,-4.4],[-6,14,0]),a(sg,`machine`,this.tickets,!1),this.paper=o(`ticket`,[0,.104,-.02],[-14,0,0],this.tickets),a(e=>{let t=n.rect(`ticketEnd`);e.at([0,.06,0],()=>{e.quad(`sign`,[-.032,-.06,0],[.032,-.06,0],[.032,.06,0],[-.032,.06,0],t),e.quad(`sign`,[.032,-.06,0],[-.032,-.06,0],[-.032,.06,0],[.032,.06,0],t)})},`paper`,this.paper,!1),this.paper.setLocalScale(1,.001,1),this.lever=o(`gear lever`,[.24,H+.05,-3.98]),a(e=>{e.tube(`chrome`,[[0,0,0],[.01,.3,.02],[.03,.56,0]],.0085,7),e.at([.03,.58,0],()=>e.lathe(`dark`,[[.001,-.03],[.022,-.02],[.026,.004],[.018,.022],[.001,.027]],14)),e.lathe(`rubber`,[[.075,0],[.05,.05],[.02,.09]],12)},`lever`,this.lever,!1),this.hand=o(`handbrake`,[q.handbrake.x,H+.12,q.handbrake.z]),a(e=>{e.tube(`seatFrame`,[[0,0,0],[0,.3,0]],.011,7),e.at([0,.3,0],()=>e.lathe(`rubber`,[[.015,0],[.018,.05],[.016,.1],[.001,.106]],10))},`brake lever`,this.hand,!1),this.glass=new eg(e,r.glass,i.glassDrops&&!e.graphicsDevice.isWebGPU),this.root.addChild(this.glass.entity),this.mirrors=new dg(e,t,r,i),this.root.addChild(this.mirrors.entity),this.dials=new ph(e,t),this.dials.entity.setLocalPosition(.62,1.69+.067*Math.sin(.419)+.004,-4.47+.067*Math.cos(.419)),this.dials.entity.setLocalEulerAngles(-24,0,0),this.root.addChild(this.dials.entity),this.radioLight=new f,this.radioLight.diffuse=new y(.03,.03,.02),this.radioLight.emissive=new y(1,.66,.24),this.radioLight.emissiveIntensity=0,this.radioLight.update();let c=new sp;c.at([q.radio.x,q.radio.y,q.radio.z],()=>c.box(`lit`,[0,.006,.0345],[.108,.022,.003]),[-12,0,0]),this.radioEntity=c.build(e,{lit:this.radioLight},`radio dial`,{castShadows:!1}),this.root.addChild(this.radioEntity),a(e=>{let t=n.rect(`route`);e.at([0,2.76,W+.012],()=>e.tint([1,1,1],()=>e.quad(`sign`,[-.64,-.107,0],[.64,-.107,0],[.64,.107,0],[-.64,.107,0],t)),[0,180,0])},`route board`,this.root,!1);let l=[0,r.mirrorOnly,r.directOnly],u=(e,t,n=[0,0,0])=>{let r=o(`light`,t,n);return r.addComponent(`light`,{falloffMode:1,castShadows:!1,...e}),r};for(let e of[-1,1])this.heads.push(u({type:`spot`,color:new y(1,.88,.68),intensity:0,range:95,innerConeAngle:5,outerConeAngle:34,castShadows:i.shadows>0,shadowResolution:i.shadows,shadowType:0,shadowBias:.12,normalOffsetBias:.06,shadowUpdateMode:2,volumetricScattering:1},[e*cm.x,cm.y,cm.z-.12],[87.4,e*-1.2,0]));for(let e of[-2.3,.4,3])this.cabin.push(u({type:`omni`,color:new y(.95,.95,.84),intensity:0,range:3.9,volumetricScattering:0,layers:l},[0,2.62,e]));this.dash=u({type:`omni`,color:new y(1,.72,.38),intensity:0,range:1.3,volumetricScattering:0},[.55,1.95,-4.18]),this.tail=u({type:`omni`,color:new y(1,.1,.04),intensity:0,range:9,volumetricScattering:.7},[0,1.1,4.62])}setQuality(e){this.mirrors.setQuality(e),this.glass.setRefract(e.glassDrops);for(let t of this.heads)t.light.castShadows=e.shadows>0,t.light.shadowResolution=Math.max(256,e.shadows)}get headlight(){let e=this.root.getWorldTransform().transformPoint(new T(0,cm.y,cm.z)),t=this.root.forward;return{pos:P(e.x,e.y,e.z),dir:P(t.x,t.y-.06,t.z)}}shifted(e){let t=this.from.pos;this.from.pos=P(t.x+e.x,t.y+e.y,t.z+e.z)}remember(e){this.from.pos={...e.pos},this.from.rot={...e.rot}}update(e,t,n,r,i,a){let o=ae(this.from.rot,e.rot,r),s=this.from.pos,c=e.pos;this.root.setRotation(o.x,o.y,o.z,o.w);let l=this.root.up,u=b.cgHeight,d=t.engine?Math.sin(a*68)*.0011*(1-Math.min(.75,(e.rpm-600)/1500))*i:0;this.root.setPosition(s.x+(c.x-s.x)*r-l.x*u,s.y+(c.y-s.y)*r-l.y*u+d,s.z+(c.z-s.z)*r-l.z*u),e.wheels.forEach((t,n)=>{let r=this.wheels[n],i=up[n];r.setLocalPosition(i.x,b.wheel.radius+O(t.y,-.16,.15),i.z),r.setLocalEulerAngles(0,i.front?-e.steer*180/Math.PI:0,0),r.children[0].children[0].setLocalEulerAngles((i.x<0?1:-1)*t.spin*180/Math.PI%360,0,0)}),this.steering.setLocalEulerAngles(0,0,-e.steer*b.steering.ratio*180/Math.PI),this.doorOpen=C(this.doorOpen,t.doors?1:this.doorPush,3.2,n),this.leaves[0].setLocalEulerAngles(0,84*this.doorOpen,0),this.leaves[1].setLocalEulerAngles(0,180-84*this.doorOpen,0);let f=(J.from+J.sweep*this.glass.sweep)*57.296;for(let e of this.arms)e.setLocalEulerAngles(0,0,f);let p=this.swing,m=-e.accel.x,h=-e.accel.z;p.vx+=(m*5.4-p.x*52-p.vx*1.1)*n,p.vz+=(h*5.4-p.z*52-p.vz*1.1)*n,p.x=O(p.x+p.vx*n,-1.1,1.1),p.z=O(p.z+p.vz*n,-1.1,1.1),this.charm.setLocalEulerAngles(-p.z*57.3,0,p.x*57.3);let g=e.gear===`R`?[-9,-12]:e.gear===`N`?[0,0]:[[-7,9],[-7,-9],[0,9],[0,-9],[8,9]][e.gear-1],_=this.lever.getLocalEulerAngles();this.lever.setLocalEulerAngles(C(_.x,g[1]+(t.engine?Math.sin(a*52)*.35:0),9,n),0,C(_.z,g[0],9,n)),this.hand.setLocalEulerAngles(C(this.hand.getLocalEulerAngles().x,e.hand?26:-8,9,n),0,0);let v=+!!t.headlights;this.lampPower=C(this.lampPower,v*this.headlampFactor*(t.engine?1:.72),14,n);for(let e of this.heads)e.light.intensity=44*this.lampPower,e.light.enabled=this.lampPower>.01;this.m.glow(`headlamp`,14*this.lampPower);let ee=e.brake>.06;this.m.glow(`tailLamp`,ee?5:t.headlights?1.6:.15),this.tail.light.intensity=ee?.55:t.headlights?.16:0,this.blink=(this.blink+n)%.8,this.blinkOn=(t.left||t.right)&&this.blink<.42,this.m.glow(`indicator`,this.blinkOn?4:0),this.cabin.forEach((e,n)=>{e.light.intensity=1.15*t.cabin*this.rows[n]}),this.m.glow(`tube`,.05+1.5*t.cabin*Math.max(...this.rows));{let t=this.hang;t.v+=(-e.accel.z*4.2+this.strapPush*60-t.a*44-t.v*1.3)*n,t.a=O(t.a+t.v*n,-1.2,1.2);for(let e of this.straps)e.setLocalEulerAngles(0,0,0),e.setLocalEulerAngles(t.a*38,0,0)}this.dash.light.intensity=t.ignition?.3:.02,this.dials.update(e,{left:this.blinkOn&&t.left,right:this.blinkOn&&t.right,beam:t.headlights,hand:e.hand,door:t.doors,oil:t.ignition&&!t.engine},t.ignition?.5:.02,n);let y=(t.radio?1.1+Math.sin(a*13)*.08:0)+this.radioGlow;Math.abs(this.radioLight.emissiveIntensity-y)>.05&&(this.radioLight.emissiveIntensity=y,this.radioLight.update())}},pg=class{root;lamp=new f;board=new f;spot;constructor(e,t,n,r){this.root=new B(r?`the other bus`:`follower`,e),e.root.addChild(this.root),this.lamp.diffuse=new y(.1,.1,.1),this.lamp.emissive=new y(1,.86,.6),this.lamp.emissiveIntensity=0,this.lamp.update(),this.board.diffuse=new y(0,0,0),this.board.emissiveMap=n.texture,this.board.emissive=new y(1,1,1),this.board.emissiveIntensity=0,this.board.update();let i={...t.all};i.headlamp=this.lamp;for(let e of[`tailLamp`,`indicator`,`tube`])i[e]=t.all.dark;if(r){let e=t.all.tin.clone();e.diffuse=new y(.3,.17,.1),e.metalness=.1,e.gloss=.5,e.bumpiness=1.8,e.update();let n=t.all.concrete.clone();n.diffuse=new y(.2,.22,.15),n.update();for(let t of[`busPaint`,`busTrim`,`chrome`,`steel`,`tin`,`rim`])i[t]=e;i.busCream=n}let a=new sp;gm(a,n);for(let e of up)a.at([e.x,b.wheel.radius-(r&&e.x>0?.24:0),e.z],()=>_m(a,!e.front),[0,e.x<0?180:0,0]);this.root.addChild(a.build(e,i,`body`,{castShadows:r}));let o=new sp,s=n.rect(`route`);o.at([0,2.76,W-.045],()=>o.quad(`b`,[-.64,-.107,0],[.64,-.107,0],[.64,.107,0],[-.64,.107,0],s),[0,180,0]),this.root.addChild(o.build(e,{b:this.board},`board`,{castShadows:!1})),this.spot=new B(`its lamps`,e),this.spot.addComponent(`light`,{type:`spot`,color:new y(1,.88,.66),intensity:0,range:60,innerConeAngle:6,outerConeAngle:30,falloffMode:1,castShadows:!1,volumetricScattering:1}),this.spot.setLocalPosition(0,cm.y+.25,cm.z-.2),this.spot.setLocalEulerAngles(92,0,0),this.root.addChild(this.spot),this.root.enabled=!1}light(e){this.lamp.emissiveIntensity=26*e,this.lamp.update(),this.board.emissiveIntensity=.9*Math.min(1,e),this.board.update(),this.spot.light.intensity=26*e}},mg=class{lights=[];spots=new Set;time=0;rest=0;groupPower={tunnel1:1,tunnel2:1};chosen=[];level=[];constructor(e,t,n){for(let r=0;r<n;r++){let n=new B(`lamp${r}`,e);n.addComponent(`light`,{type:`omni`,color:new y(1,1,1),intensity:0,range:12,falloffMode:1,castShadows:!1,volumetricScattering:.22}),t.addChild(n),this.lights.push(n),this.chosen.push(null),this.level.push(0)}}update(e,t){if(this.time+=t,this.rest-=t,this.rest<=0){this.rest=.25;let t=[...this.spots].map(t=>({p:t,d:Math.hypot(t.pos.x-e.x,t.pos.y-e.y,t.pos.z-e.z)})).filter(e=>e.d<130).sort((e,t)=>e.d-t.d).slice(0,this.lights.length).map(e=>e.p);for(let e=0;e<this.chosen.length;e++)this.chosen[e]&&!t.includes(this.chosen[e])&&(this.chosen[e]=null);for(let e of t)if(!this.chosen.includes(e)){let t=this.chosen.indexOf(null);t>=0&&(this.chosen[t]=e,this.level[t]=0)}}this.lights.forEach((e,n)=>{let r=this.chosen[n],i=e.light;if(!r){i.enabled&&=!1;return}this.level[n]=Math.min(1,this.level[n]+t*3);let a=r.flicker?this.flicker(n,r.flicker):1,o=r.power*this.level[n]*a*(r.group?this.groupPower[r.group]??1:1);i.enabled=o>.01,e.setPosition(r.pos.x,r.pos.y,r.pos.z),i.color=new y(...r.colour),i.range=r.range,i.intensity=o})}flicker(e,t){let n=this.time*9+e*31;return Math.sin(n)+Math.sin(n*2.3+1)+Math.sin(n*.37+e)>1.6-t*1.4?.15+.2*Math.abs(Math.sin(n*7)):1}},hg=A.look.snow>0,gg=`attribute vec3 aPosition; attribute vec2 aUv; uniform mat4 matrix_viewProjection; uniform vec3 uEye; uniform vec3 uFall; uniform float uTime; uniform float uAmount; uniform mat4 uBusInv; uniform vec3 uLampA; uniform vec3 uLampDir; uniform float uLamp; uniform float uAmbient; uniform float uFlake; varying vec3 vC;
const vec3 BOX = vec3(26.0, 15.0, 26.0);
void main(void) {
  vec3 q = fract(aPosition - uEye / BOX + uFall * uTime / BOX) - 0.5, p = uEye + q * BOX; vec3 along = normalize(uFall), side = normalize(cross(along, p - uEye)); float len = mix(0.34 + 0.3 * fract(aPosition.x * 91.7), 0.022, uFlake), k = step(fract(aPosition.z * 57.3), uAmount);
  float dist = length(p - uEye); p += along * (aUv.y - 0.5) * len + side * (aUv.x - 0.5) * (0.0035 + dist * 0.0011 + 0.016 * uFlake) + uFlake * 0.35 * vec3(sin(uTime * 0.9 + aPosition.x * 40.0), 0.0, cos(uTime * 0.7 + aPosition.z * 40.0));
  vec3 b = (uBusInv * vec4(p, 1.0)).xyz; if (abs(b.x) < 1.25 && b.y < 3.2 && b.z > -5.0 && b.z < 4.4) k = 0.0;
  vec3 L = p - uLampA; float dl = length(L), cone = smoothstep(0.76, 0.95, dot(L / max(dl, 0.01), uLampDir)); float lamp = uLamp * cone * 16.0 / (dl * dl + 6.0);
  vC = (vec3(0.62, 0.72, 0.9) * uAmbient + vec3(1.0, 0.9, 0.72) * lamp) * k * smoothstep(0.4, 1.6, dist) * smoothstep(13.0, 8.0, dist); gl_Position = k > 0.0 ? matrix_viewProjection * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,_g=`varying vec3 vC; void main(void) { gl_FragColor = vec4(vC, 1.0); }`,e_=`attribute aPosition: vec3f; attribute aUv: vec2f; uniform matrix_viewProjection: mat4x4f; uniform uEye: vec3f; uniform uFall: vec3f; uniform uTime: f32; uniform uAmount: f32; uniform uBusInv: mat4x4f; uniform uLampA: vec3f; uniform uLampDir: vec3f; uniform uLamp: f32; uniform uAmbient: f32; uniform uFlake: f32; varying vC: vec3f;
@vertex fn vertexMain(input: VertexInput) -> VertexOutput { var output: VertexOutput; let BOX = vec3f(26.0, 15.0, 26.0); let q = fract(input.aPosition - uniform.uEye / BOX + uniform.uFall * uniform.uTime / BOX) - 0.5; var p = uniform.uEye + q * BOX; let along = normalize(uniform.uFall); let side = normalize(cross(along, p - uniform.uEye)); let len = mix(0.34 + 0.3 * fract(input.aPosition.x * 91.7), 0.022, uniform.uFlake); var k = step(fract(input.aPosition.z * 57.3), uniform.uAmount);
  let dist = length(p - uniform.uEye); p = p + along * (input.aUv.y - 0.5) * len + side * (input.aUv.x - 0.5) * (0.0035 + dist * 0.0011 + 0.016 * uniform.uFlake) + uniform.uFlake * 0.35 * vec3f(sin(uniform.uTime * 0.9 + input.aPosition.x * 40.0), 0.0, cos(uniform.uTime * 0.7 + input.aPosition.z * 40.0)); let b = (uniform.uBusInv * vec4f(p, 1.0)).xyz; if (abs(b.x) < 1.25 && b.y < 3.2 && b.z > -5.0 && b.z < 4.4) { k = 0.0; }
  let L = p - uniform.uLampA; let dl = length(L); let cone = smoothstep(0.76, 0.95, dot(L / max(dl, 0.01), uniform.uLampDir)); let lamp = uniform.uLamp * cone * 16.0 / (dl * dl + 6.0);
  output.vC = (vec3f(0.62, 0.72, 0.9) * uniform.uAmbient + vec3f(1.0, 0.9, 0.72) * lamp) * k * smoothstep(0.4, 1.6, dist) * (1.0 - smoothstep(8.0, 13.0, dist)); if (k > 0.0) { output.position = uniform.matrix_viewProjection * vec4f(p, 1.0); } else { output.position = vec4f(2.0, 2.0, 2.0, 1.0); } return output; }`,t_=`varying vC: vec3f; @fragment fn fragmentMain(input: FragmentInput) -> FragmentOutput { var output: FragmentOutput; output.color = vec4f(input.vC, 1.0); return output; }`,n_=class{entity;mat;time=0;constructor(e,t){let n=j(4),r=[],i=[],a=[];for(let e=0;e<t;e++){let e=[n(),n(),n()],t=r.length/3;for(let[t,n]of[[0,0],[1,0],[1,1],[0,1]])r.push(...e),i.push(t,n);a.push(t,t+1,t+2,t,t+2,t+3)}let o=new oe(e.graphicsDevice);o.setPositions(r),o.setUvs(0,i),o.setIndices(r.length/3>65535?new Uint32Array(a):new Uint16Array(a)),o.update(),this.mat=new h({uniqueName:`attRain`,vertexGLSL:gg,fragmentGLSL:_g,vertexWGSL:e_,fragmentWGSL:t_,attributes:{aPosition:w,aUv:tr}}),this.mat.blendType=6,this.mat.depthWrite=!1,this.mat.cull=0,this.mat.update();let s=new S(o,this.mat);s.cull=!1,s.castShadows=!1,this.entity=new B(`rain`,e),this.entity.addComponent(`render`,{meshInstances:[s],castShadows:!1}),e.root.addChild(this.entity)}update(e,t,n,r,i,a,o){this.entity.enabled=n>.02,this.time=(this.time+e)%600;let s=this.mat;s.setParameter(`uEye`,[t.x,t.y,t.z]),s.setParameter(`uFall`,hg?[r[0]*1.3,-1.7,r[1]*1.3]:[r[0]*1.6,-10.5,r[1]*1.6]),s.setParameter(`uTime`,this.time),s.setParameter(`uAmount`,n),s.setParameter(`uAmbient`,hg?i*1.6:i),s.setParameter(`uFlake`,+!!hg),s.setParameter(`uBusInv`,a.data),s.setParameter(`uLampA`,[o.pos.x,o.pos.y,o.pos.z]),s.setParameter(`uLampDir`,[o.dir.x,o.dir.y,o.dir.z]),s.setParameter(`uLamp`,o.power)}destroy(){this.entity.destroy()}},r_=`attribute vec3 aPosition; uniform mat4 matrix_model; uniform mat4 matrix_viewProjection; varying vec3 vDir; void main(void) { vDir = aPosition; vec4 p = matrix_viewProjection * matrix_model * vec4(aPosition, 1.0); gl_Position = p.xyww * vec4(1.0, 1.0, 0.99999, 1.0); }`,i_=`varying vec3 vDir; uniform float uTime; uniform float uDawn; uniform float uFlash; uniform float uCloud; uniform float uMurk; uniform vec3 uFog;
float h(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
float f4(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += n(p) * a; p = p * 2.03 + 17.0; a *= 0.5; } return s; }
void main(void) {
  vec3 d = normalize(vDir); float up = max(d.y, 0.0); vec3 moonDir = normalize(vec3(0.42, 0.5, -0.75)), sunDir = normalize(vec3(0.75, 0.07, -0.66)); float m = max(dot(d, moonDir), 0.0), s = max(dot(d, sunDir), 0.0);
  vec3 night = mix(vec3(0.0115, 0.0165, 0.027), vec3(0.0022, 0.0036, 0.0085), pow(up, 0.55));
  vec3 dawn = mix(vec3(1.0, 0.52, 0.27), vec3(0.2, 0.33, 0.55), pow(up, 0.42)) + vec3(1.5, 0.7, 0.25) * pow(s, 10.0) + vec3(4.0, 2.6, 1.3) * pow(s, 420.0);
  vec2 cp = d.xz / (d.y + 0.22) * 1.3 + vec2(uTime * 0.006, uTime * 0.003); float cl = smoothstep(0.62 - uCloud * 0.42, 0.98 - uCloud * 0.35, f4(cp) + 0.18);
  float star = step(0.9965, h(floor(d.xz / (d.y + 0.35) * 190.0))) * smoothstep(0.06, 0.4, d.y) * (0.5 + 0.5 * sin(uTime * 2.0 + d.x * 900.0));
  vec3 c = night + vec3(0.19, 0.2, 0.22) * star * (1.0 - cl); c += vec3(0.11, 0.12, 0.13) * pow(m, 60.0) + vec3(1.4, 1.45, 1.35) * smoothstep(0.99955, 0.9997, m) * (1.0 - cl * 0.9);
  c = mix(c, vec3(0.0065, 0.0085, 0.013) + vec3(0.075, 0.082, 0.095) * pow(m, 7.0) * (1.4 - cl), cl * 0.92); c += uFlash * vec3(0.55, 0.62, 0.8) * (0.25 + cl);
  vec3 dw = mix(dawn, vec3(0.95, 0.62, 0.45) * (0.45 + 0.6 * pow(s, 3.0)), cl * 0.5); c = mix(c, dw, uDawn);
  float az = atan(d.x, -d.z); vec3 ridge = c;
  for (int i = 0; i < 3; i++) { float k = float(i), freq = 5.0 + k * 3.0, top = 0.235 - k * 0.062 + (f4(vec2(az * freq + k * 40.0, k * 9.0)) - 0.5) * (0.24 - k * 0.05) + (n(vec2(az * freq * 6.0, k)) - 0.5) * 0.012; float inside = smoothstep(top + 0.0022, top - 0.0022, d.y); float snow = smoothstep(top - 0.075, top - 0.01, d.y + (n(vec2(az * 60.0, d.y * 90.0)) - 0.5) * 0.05) * (1.0 - k * 0.5);
    vec3 body = mix(vec3(0.0038, 0.0052, 0.0088), vec3(0.0012, 0.0019, 0.0032), k * 0.5) + snow * vec3(0.012, 0.0145, 0.019) + uFlash * 0.05; vec3 lit = mix(vec3(0.42, 0.34, 0.42), vec3(0.11, 0.13, 0.17), k * 0.5) + snow * vec3(0.6, 0.36, 0.24); ridge = mix(ridge, mix(body, lit, uDawn), inside); }
  float murk = clamp(uMurk * (1.25 - smoothstep(0.0, 0.55, d.y) * 0.75), 0.0, 1.0); ridge *= mix(3.2, 1.0, uDawn); gl_FragColor = vec4(mix(ridge, uFog * (1.0 + 0.7 * uDawn * pow(s, 4.0)), murk), 1.0);
}`,a_=`attribute aPosition: vec3f; uniform matrix_model: mat4x4f; uniform matrix_viewProjection: mat4x4f; varying vDir: vec3f;
@vertex fn vertexMain(input: VertexInput) -> VertexOutput { var output: VertexOutput; output.vDir = input.aPosition; let p = uniform.matrix_viewProjection * uniform.matrix_model * vec4f(input.aPosition, 1.0); output.position = vec4f(p.xy, p.w * 0.99999, p.w); return output; }`,o_=`varying vDir: vec3f; uniform uTime: f32; uniform uDawn: f32; uniform uFlash: f32; uniform uCloud: f32; uniform uMurk: f32; uniform uFog: vec3f;
fn h(q: vec2f) -> f32 { var p = fract(q * vec2f(123.34, 456.21)); p = p + dot(p, p + 45.32); return fract(p.x * p.y); }
fn n(p: vec2f) -> f32 { let i = floor(p); var f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2f(1.0, 0.0)), f.x), mix(h(i + vec2f(0.0, 1.0)), h(i + vec2f(1.0, 1.0)), f.x), f.y); }
fn f4(q: vec2f) -> f32 { var p = q; var s = 0.0; var a = 0.5; for (var i = 0; i < 4; i++) { s = s + n(p) * a; p = p * 2.03 + 17.0; a = a * 0.5; } return s; }
@fragment fn fragmentMain(input: FragmentInput) -> FragmentOutput { var output: FragmentOutput; let d = normalize(input.vDir); let up = max(d.y, 0.0); let m = max(dot(d, normalize(vec3f(0.42, 0.5, -0.75))), 0.0); let s = max(dot(d, normalize(vec3f(0.75, 0.07, -0.66))), 0.0);
  let night = mix(vec3f(0.0115, 0.0165, 0.027), vec3f(0.0022, 0.0036, 0.0085), pow(up, 0.55)); let dawn = mix(vec3f(1.0, 0.52, 0.27), vec3f(0.2, 0.33, 0.55), pow(up, 0.42)) + vec3f(1.5, 0.7, 0.25) * pow(s, 10.0) + vec3f(4.0, 2.6, 1.3) * pow(s, 420.0);
  let cp = d.xz / (abs(d.y) + 0.22) * 1.3 + vec2f(uniform.uTime * 0.006, uniform.uTime * 0.003); let cl = smoothstep(0.62 - uniform.uCloud * 0.42, 0.98 - uniform.uCloud * 0.35, f4(cp) + 0.18);
  var c = night + vec3f(0.11, 0.12, 0.13) * pow(m, 60.0) + vec3f(1.4, 1.45, 1.35) * smoothstep(0.99955, 0.9997, m) * (1.0 - cl * 0.9); c = mix(c, vec3f(0.0065, 0.0085, 0.013) + vec3f(0.075, 0.082, 0.095) * pow(m, 7.0) * (1.4 - cl), cl * 0.92); c = c + uniform.uFlash * vec3f(0.55, 0.62, 0.8) * (0.25 + cl);
  c = mix(c, mix(dawn, vec3f(0.95, 0.62, 0.45) * (0.45 + 0.6 * pow(s, 3.0)), cl * 0.5), uniform.uDawn); let az = atan2(d.x, -d.z); var ridge = c;
  for (var i = 0; i < 3; i++) { let k = f32(i); let fr = 5.0 + k * 3.0; let top = 0.235 - k * 0.062 + (f4(vec2f(az * fr + k * 40.0, k * 9.0)) - 0.5) * (0.24 - k * 0.05); let inside = 1.0 - smoothstep(top - 0.0022, top + 0.0022, d.y); let snow = smoothstep(top - 0.075, top - 0.01, d.y) * (1.0 - k * 0.5); let body = mix(vec3f(0.0038, 0.0052, 0.0088), vec3f(0.0012, 0.0019, 0.0032), k * 0.5) + snow * vec3f(0.012, 0.0145, 0.019) + uniform.uFlash * 0.05; let lit = mix(vec3f(0.42, 0.34, 0.42), vec3f(0.11, 0.13, 0.17), k * 0.5) + snow * vec3f(0.6, 0.36, 0.24); ridge = mix(ridge, mix(body, lit, uniform.uDawn), inside); }
  let murk = clamp(uniform.uMurk * (1.25 - smoothstep(0.0, 0.55, d.y) * 0.75), 0.0, 1.0); ridge = ridge * mix(3.2, 1.0, uniform.uDawn); output.color = vec4f(mix(ridge, uniform.uFog * (1.0 + 0.7 * uniform.uDawn * pow(s, 4.0)), murk), 1.0); return output; }`,s_=class{entity;mat;time=0;night;dawnMap;app;constructor(e){this.app=e,this.mat=new h({uniqueName:`attSky`,vertexGLSL:r_,fragmentGLSL:i_,vertexWGSL:a_,fragmentWGSL:o_,attributes:{aPosition:w}}),this.mat.cull=0,this.mat.depthWrite=!1,this.mat.update();let t=new S(oe.fromGeometry(e.graphicsDevice,new le({radius:1,latitudeBands:24,longitudeBands:32})),this.mat);t.cull=!1,t.castShadows=!1,t.receiveShadows=!1,this.entity=new B(`sky`,e),this.entity.addComponent(`render`,{meshInstances:[t],castShadows:!1,receiveShadows:!1}),this.entity.setLocalScale(400,400,400),e.root.addChild(this.entity),this.set({dawn:0,flash:0,cloud:.5,murk:.2,fog:[.01,.012,.018]}),this.night=this.light([`#34465f`,`#1f2b3d`,`#1a1c20`],`#8a9cba`),this.dawnMap=this.light([`#6d87b0`,`#e8a877`,`#3a3630`],`#ffd9a8`),e.scene.envAtlas=this.night,e.scene.skyboxIntensity=.3}light(e,t){let{c:n,g:r}=rh(256,128),i=r.createLinearGradient(0,0,0,128);i.addColorStop(0,e[0]),i.addColorStop(.5,e[1]),i.addColorStop(.53,e[2]),i.addColorStop(1,e[2]),r.fillStyle=i,r.fillRect(0,0,256,128);let a=r.createRadialGradient(170,40,2,170,40,60);a.addColorStop(0,t),a.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=a,r.fillRect(0,0,256,66);let o=nh(this.app.graphicsDevice,n,`skylight`,{srgb:!0});o.projection=_n;let s=se.generateLightingSource(o,{size:64}),c=se.generateAtlas(s,{size:256,numReflectionSamples:256,numAmbientSamples:512});return s.destroy(),o.destroy(),c}daylight(e){this.app.scene.envAtlas=e?this.dawnMap:this.night}set(e){this.mat.setParameter(`uDawn`,e.dawn),this.mat.setParameter(`uFlash`,e.flash),this.mat.setParameter(`uCloud`,e.cloud),this.mat.setParameter(`uMurk`,e.murk),this.mat.setParameter(`uFog`,e.fog)}update(e,t){this.time+=t,this.mat.setParameter(`uTime`,this.time),this.entity.setPosition(e.x,e.y,e.z)}},c_={clearNight:{fog:.0042,colour:[.0142,.0199,.0323],haze:.0055,rain:0,wind:.35,cloud:.35,murk:.15,sky:.42,moon:.5,storm:0,dawn:0},mist:{fog:.008,colour:[.0162,.0213,.0314],haze:.011,rain:0,wind:.3,cloud:.6,murk:.4,sky:.38,moon:.36,storm:0,dawn:0},lightRain:{fog:.0085,colour:[.0142,.0186,.0276],haze:.0099,rain:.35,wind:.6,cloud:.85,murk:.5,sky:.33,moon:.24,storm:.1,dawn:0},rain:{fog:.0105,colour:[.0129,.0167,.0247],haze:.011,rain:.65,wind:1,cloud:.95,murk:.65,sky:.3,moon:.18,storm:.45,dawn:0},heavyRain:{fog:.0125,colour:[.0114,.0152,.0228],haze:.0121,rain:1,wind:1.7,cloud:1,murk:.75,sky:.28,moon:.14,storm:1,dawn:0},heavyFog:{fog:.0215,colour:[.0199,.0247,.0333],haze:.0231,rain:.08,wind:.15,cloud:1,murk:.97,sky:.36,moon:.2,storm:0,dawn:0},stillFog:{fog:.0185,colour:[.0218,.0256,.0323],haze:.0198,rain:0,wind:.02,cloud:1,murk:.95,sky:.36,moon:.22,storm:0,dawn:0},white:{fog:.024,colour:[.057,.0646,.076],haze:.0275,rain:0,wind:0,cloud:1,murk:1,sky:.55,moon:.25,storm:0,dawn:0},moon:{fog:.0018,colour:[.02,.021,.024],haze:.003,rain:0,wind:.2,cloud:.1,murk:.05,sky:.62,moon:1.1,storm:0,dawn:0},dust:{fog:.011,colour:[.042,.032,.02],haze:.014,rain:0,wind:1.2,cloud:.5,murk:.5,sky:.4,moon:.5,storm:0,dawn:0},dustStorm:{fog:.026,colour:[.06,.042,.024],haze:.026,rain:0,wind:2.2,cloud:1,murk:.95,sky:.3,moon:.2,storm:.25,dawn:0},frost:{fog:.005,colour:[.02,.03,.048],haze:.006,rain:0,wind:.1,cloud:.2,murk:.1,sky:.55,moon:.95,storm:0,dawn:0},snowfall:{fog:.012,colour:[.026,.034,.05],haze:.012,rain:.5,wind:.5,cloud:1,murk:.6,sky:.42,moon:.4,storm:0,dawn:0},blizzard:{fog:.025,colour:[.04,.05,.068],haze:.022,rain:1,wind:2.4,cloud:1,murk:1,sky:.4,moon:.25,storm:0,dawn:0},underRoad:{fog:.017,colour:[.014,.062,.04],haze:.02,rain:0,wind:0,cloud:1,murk:1,sky:.12,moon:.08,storm:0,dawn:0},ash:{fog:.015,colour:[.03,.022,.024],haze:.016,rain:.12,wind:.1,cloud:1,murk:.9,sky:.25,moon:.2,storm:0,dawn:0},dawn:{fog:.0038,colour:[.62,.45,.36],haze:.0011,rain:0,wind:.35,cloud:.35,murk:.22,sky:1.15,moon:0,storm:0,dawn:1}},l_=class{now=structuredClone(c_.clearNight);wet=.05;flash=0;name=`clearNight`;speed=.09;target=c_.clearNight;next=14;rnd=j(99);pulse=0;gust=0;time=0;onThunder=null;go(e,t=!1){this.name=e,this.target=c_[e],t&&(Object.assign(this.now,structuredClone(this.target)),this.wet=this.wetness())}wetness(){return Math.min(1,this.target.rain*1.3+(this.name===`heavyFog`||this.name===`stillFog`||this.name===`white`?.45:.05))}get windVector(){let e=this.now.wind*(.7+.5*this.gust);return[e*1.1,e*.55]}update(e){this.time+=e;let t=this.now,n=this.target;for(let r of[`fog`,`haze`,`rain`,`wind`,`cloud`,`murk`,`sky`,`moon`,`storm`,`dawn`])t[r]=C(t[r],n[r],this.speed,e);for(let r=0;r<3;r++)t.colour[r]=C(t.colour[r],n.colour[r],this.speed,e);if(this.wet=C(this.wet,this.wetness(),this.wetness()>this.wet?.05:.012,e),this.gust=Math.sin(this.time*.41)*Math.sin(this.time*.17+1),this.next-=e*t.storm,this.next<=0&&t.storm>.05){this.next=9+this.rnd()*20;let e=this.rnd();this.pulse=.55+.45*(1-e),this.onThunder?.(.4+e*3.6,1-e*.6)}this.pulse=Math.max(0,this.pulse-e*1.9);let r=this.pulse;this.flash=r>0?r*(.4+.6*Math.abs(Math.sin(r*21))):0}},u_=180/Math.PI,d_=42,Y=e=>[e.x,e.y,e.z];function f_(e,t,n,r,i,a,o,s=0){let c=t.at(n),l=t.level(n,r,i),u=-c.h*u_+(a===`road`?r<0?90:-90:a===`ahead`?180:0)+s;return e.at(Y(l),o,[0,u,0]),l}function p_(e,t){let n=t()*99;e.lathe(`rockwall`,[[.001,-.5],[.34+M(n,1)*.08,-.42],[.52,-.1+M(n,2)*.1],[.46+M(n,3)*.08,.2],[.24,.4],[.001,.46]],7)}function m_(e,t,n,r,i,a,o){let s=A.tunnels[r.index],c=Math.max(i,r.from),l=Math.min(a,r.to),u=s.rough,d=s.rock?`rockwall`:`concrete`,f=s.tone,p=4.15,m=[[-4.15,-.1],[-4.25,.8],[-4.25,1.8],[-4.15,2.8]];for(let e=1;e<10;e++){let t=Math.PI-e/10*Math.PI;m.push([Math.cos(t)*p,2.8+Math.sin(t)*2.7])}if(m.push([p,2.8],[4.25,1.8],[4.25,.8],[p,-.1]),l>c){let n=[];for(let e=c;n.push(m.map(([n,r],i)=>{let a=1+M(e*.37,i*1.3)*u*.4+M(e*1.3,i*2.1)*u*.16,o=.72+.28*M(e*.13,i*.9);return{p:Y(t.level(e,n*a,Math.max(-.1,r*(.35+.65*a)))),u:i*.9,v:e,c:[f[0]*o,f[1]*o,f[2]*o]}})),!(e>=l);e=Math.min(l,e+2));e.grid(d,n,!0);for(let n of[-1,1])for(let r=c;r<l;r+=4){let i=Math.min(l,r+4),a=t.level(r,n*3.55,.17),o=t.level(i,n*3.55,.17),s=t.level(i,n*4.2,.17),c=t.level(r,n*4.2,.17),u=t.level(r,n*3.55,-.05),d=t.level(i,n*3.55,-.05);e.tint([.6,.58,.55],()=>{n>0?(e.quad(`concrete`,Y(a),Y(c),Y(s),Y(o),[0,0,.6,4]),e.quad(`concrete`,Y(d),Y(u),Y(a),Y(o),[0,0,4,.2])):(e.quad(`concrete`,Y(c),Y(a),Y(o),Y(s),[0,0,.6,4]),e.quad(`concrete`,Y(u),Y(d),Y(o),Y(a),[0,0,4,.2]))})}for(let n=Math.ceil((c-r.from)/24)*24+r.from+8;n<l;n+=24){let i=Math.round((n-r.from)/24),a=!!s.broken&&i%s.broken===1,c=s.lamps!==`none`&&!a,l=s.lamps===`red`,u=s.lamps===`cold`,d=f_(e,t,n,-3.3,4.05,`along`,()=>{e.box(`steel`,[0,.04,0],[.22,.1,.9],.02),e.box(c?u?`lampCold`:l?`tailLamp`:`lampWarm`:`dark`,[.03,-.03,0],[.13,.06,.78])});c&&o.push({pos:P(d.x,d.y-.35,d.z),colour:u?[.62,.8,1]:l?[1,.08,.04]:[1,.6,.25],power:u?9:l?6:14,range:17,s:n,flicker:u||l?.75:i%5==2?.5:0,...s.group?{group:s.group}:{}})}}for(let[o,s]of[[r.from,1],[r.to,-1]])o>=i&&o<a+ +(o===t.length)&&(f_(e,t,o,0,0,s>0?`back`:`ahead`,()=>g_(e,n,r.index,p,m,s>0)),h_(e,t,o,s))}function h_(e,t,n,r){let i=[.3,2,4,6.5,9.5].map((e,i)=>Array.from({length:21},(a,o)=>{let s=(o-10)*1.9,c=n+r*e,l=t.level(c,s),u=t.at(c),d=u.y+9.35,f=Math.max(t.terrain(l.x,l.z),u.y+8.9+e*.42),p=(i/4)**.75,m=i>0&&i<4?M(c*.7,s*.6)*.45:0;return{p:[l.x,d+(Math.max(d,f)-d)*p+m+(i===4?.15:0),l.z],u:s,v:e,c:[1,1,1],a:.7}}));e.grid(`terrain`,i,r<0)}function g_(e,t,n,r,i,a){let o=13.5,s=n===2?[.42,.42,.44]:[.82,.8,.74];e.tint(s,()=>{let t=i.map(([e,t])=>t<2.9&&Math.abs(e)>r-.2?[Math.sign(e)*o,t<0?-3:t/2.8*5]:[Math.max(-13.5,Math.min(o,e/r*o*1.35)),9.6]);t[3]=[-13.5,9.6],t[t.length-4]=[o,9.6],t[4]=[-11.61,9.6],t[t.length-5]=[o*.86,9.6];for(let n=1;n<i.length;n++){let r=i[n-1],a=i[n],o=t[n],s=t[n-1];e.quad(`rockwall`,[r[0],r[1],.5],[a[0],a[1],.5],[o[0],o[1],.5],[s[0],s[1],.5],[0,0,1,1],[0,0,1]);let c=e.geometry(`rockwall`),l=c.t.length/2;[r,a,o,s].forEach((e,t)=>{c.t[(l-4+t)*2]=e[0],c.t[(l-4+t)*2+1]=e[1]}),__(e,`rockwall`),e.quad(`concrete`,[r[0],r[1],.72],[r[0],r[1],-.6],[a[0],a[1],-.6],[a[0],a[1],.72],[0,0,1.1,.6]);let u=e=>[e[0]*1.13,e[1]>2.7?2.8+(e[1]-2.8)*1.13+.1:e[1]],d=u(r),f=u(a);Math.max(r[1],a[1])>.7&&(e.quad(`concrete`,[r[0],r[1],.72],[a[0],a[1],.72],[f[0],f[1],.72],[d[0],d[1],.72],[0,0,.8,.5],[0,0,1]),__(e,`concrete`),e.quad(`concrete`,[d[0],d[1],.72],[f[0],f[1],.72],[f[0],f[1],.5],[d[0],d[1],.5],[0,0,.8,.2]))}e.box(`concrete`,[0,9.75,.3],[27.6,.5,1.2],.05),e.box(`rockwall`,[0,9.5,-3.9000000000000004],[30,.5,8.4]);for(let t of[-1,1])e.at([t*13.3,3.4,2.9],()=>e.box(`rockwall`,[0,0,0],[.8,6.912,5.4]),[0,t*-24,0])});let c=A.tunnels[n].sign;a&&c&&(z(e,t,c,3.6,[0,7.2,.56]),e.box(`concrete`,[0,7.2,.52],[3.8,1.1,.06]))}function __(e,t){let n=e.geometry(t),r=n.i,i=r.length-6,a=e=>[n.p[r[i+e]*3],n.p[r[i+e]*3+1],n.p[r[i+e]*3+2]],[o,s,c]=[a(0),a(1),a(2)],l=r[i]*3,u=[n.n[l],n.n[l+1],n.n[l+2]],d=[s[0]-o[0],s[1]-o[1],s[2]-o[2]],f=[c[0]-o[0],c[1]-o[1],c[2]-o[2]];(d[1]*f[2]-d[2]*f[1])*u[0]+(d[2]*f[0]-d[0]*f[2])*u[1]+(d[0]*f[1]-d[1]*f[0])*u[2]<0&&([r[i+1],r[i+2]]=[r[i+2],r[i+1]],[r[i+4],r[i+5]]=[r[i+5],r[i+4]])}function e1(e,t,n,r,i){let a=n.broken?n.from+15:n.to;for(let o=Math.max(r,n.from);o<Math.min(i,a);o+=3){let r=t.at(o).half;f_(e,t,o+1.5,0,0,`along`,()=>{e.box(`concrete`,[0,-.55,0],[r*2+1.5,.75,3.02]);for(let t of[-r*.6,r*.6])e.tint([.6,.45,.38],()=>e.box(`steel`,[t,-1.5,0],[.3,1.3,3.02]))});for(let i of[-1,1])n.broken&&o>n.from+9||f_(e,t,o,i*(r+.6),0,`along`,()=>{e.tint([.85,.82,.75],()=>{e.box(`concrete`,[0,.45,0],[.22,1.1,.22],.03),e.box(`concrete`,[0,.92,-1.5],[.16,.14,3]),e.box(`concrete`,[0,.5,-1.5],[.12,.1,3])})});if(n.broken&&o>n.from+11)for(let n=0;n<7;n++)f_(e,t,a,(n-3)*1.1,-.3,`along`,()=>e.tint([.5,.3,.2],()=>e.tube(`steel`,[[0,0,0],[.05*n,.05-n*.02,-.8-n%3*.4],[.1,-.5,-1.4-n%2*.5]],.022,4)))}if(!n.broken&&n.from>=r&&n.from<i)for(let r of[n.from+12,n.to-12])f_(e,t,r,0,-14,`along`,()=>e.box(`rockwall`,[0,.5,0],[5.5,25,1.8]))}var t1={"last-route":function(e){let t=e.route,n=e.sheet,r=(e,n=0)=>t.mark(e)+n,i=t.mark(`depot`);e.depot(i+24),e.lamp(i+4,-8.4,!0,!1,30),e.lamp(i+27,-8.6,!0,!0,20),e.lamp(i+52,-9.5,!0,!1,26,.35);for(let[t,n,r]of[[8,-34,[.12,.25,.4]],[9.1,-34.4,[.5,.2,.1]],[46,-31,[.3,.3,.3]]])e.put(i+t,n,e=>rp(e,[...r]),[.35,.35]);e.put(i+50,-18,e=>{e.at([0,.16,0],()=>np(e)),e.at([.1,.42,.05],()=>np(e))},[.55,.55]),e.fence(i+58);let a=[[r(`bazaar`,20),-10.4,[`kirana`,`chai`,`wool`],.55],[r(`bazaar`,48),-10.4,[`tailor`,`dawa`,`repair`],.35],[r(`bazaar`,88),10.8,[`dhaba`,`kirana`],.5],[r(`bazaar`,-70),-9.8,[`repair`,`tailor`],.2]];for(let[t,r,i,o]of a)e.put(t,r,e=>gf(e,n,i,Math.round(t),o),[i.length*1.8,2.3]),e.glow(t,r-Math.sign(r)*1.4,2.1,6,9);e.houses(i+150,i+520,-1,13,.3,3),e.houses(i+170,i+500,1,13.5,.22,4),e.houses(r(`bazaar`,70),r(`bazaar`,130),-1,14,.3,5),e.put(r(`bazaar`,72),-8.2,e=>_f(e,n,`bazaar`,!1,!0),[3,1.4]),e.glow(r(`bazaar`,72),-8,2.3,9,10);for(let[t,n]of[[i+170,!0],[i+260,!1],[i+350,!0],[i+450,!0],[r(`bazaar`,40),!0],[r(`bazaar`,105),!0]])e.lamp(t,-7.2-(t>i+540?0:.3),n);e.houses(r(`dhunga`,8),r(`dhunga`,76),-1,18,.25,7),e.houses(r(`dhunga`,104),r(`dhunga`,165),-1,18,.2,8),e.houses(r(`dhunga`,30),r(`dhunga`,150),1,16.5,.15,9),e.put(r(`dhunga`,92),-10.4,e=>_f(e,n,`dhunga`,!1,!0),[3,1.4]),e.glow(r(`dhunga`,92),-10.2,2.3,9,10),e.put(r(`dhunga`,62),-12.5,e=>gf(e,n,[`chai`,`repair`],77,.5),[3.6,2.3]),e.glow(r(`dhunga`,62),-10.8,2.1,6,9),e.lamp(r(`dhunga`,40),-7.6),e.lamp(r(`dhunga`,118),-7.6,!0,!1,24,.4),e.put(r(`viewpoint`,60),12.6,e=>function(e,t){e.box(`rockwall`,[0,.1,0],[2.4,.5,1.4],.05),e.box(`rockwall`,[0,.45,-.05],[1.8,.3,.9],.04),e.box(`rockwall`,[0,1.4,-.1],[1.3,1.75,.26],.07),z(e,t,`memorial`,1.1,[0,1.42,.04]);for(let t=0;t<14;t++)e.tint(t%3?[1,.5,.05]:[1,.78,.2],()=>e.at([-.5+t%7*.16,.64+t%2*.03,.22+t%3*.07],()=>e.lathe(`flower`,[[.001,-.04],[.045,0],[.001,.035]],7)));e.lathe(`steel`,[[.001,.62],[.07,.62],[.09,.67],[.08,.66],[.001,.64]],10)}(e,n),[1.25,.8]),e.spots.memorial=t.level(r(`viewpoint`,60),12.4,1.4),e.lamp(r(`viewpoint`,48),8.2,!0,!0,22,.3),e.put(r(`viewpoint`,78),-7.4,e=>{e.box(`steel`,[0,1.2,0],[.08,2.4,.08]),o(e,n,`viewpoint`,1.8)},void 0,`back`),e.put(r(`viewpoint`,84),12,e=>{e.box(`wood`,[0,.5,0],[2,.08,.5]);for(let t of[-.8,.8])e.box(`concrete`,[t,.2,0],[.18,.6,.45])},[1,.3]);for(let t=r(`viewpoint`,8);t<r(`viewpoint`,115);t+=3)e.put(t,16.4,e=>{e.box(`steel`,[0,.5,0],[.07,1.3,.07]),e.box(`steel`,[0,1.05,1.5],[.05,.05,3]),e.box(`steel`,[0,.6,1.5],[.05,.05,3])},void 0,`along`);e.put(r(`purana`,70),-10.2,e=>{_f(e,n,`purana`,!0,!1),o(e,n,`ticket`,.13,[-.9,.672,-.72],[-90,24,0])},[3,1.4]),e.spots.halfTicket=e.route.level(r(`purana`,70.9),-10.9,.7),e.put(r(`puranaAgain`,70),-10.2,e=>{_f(e,n,`purana`,!1,!0),o(e,n,`newspaper`,.42,[.7,.675,-.72],[-90,-14,0])},[3,1.4]),e.glow(r(`puranaAgain`,70),-10,2.25,12,12,n1,.25),e.spots.newspaper=e.route.level(r(`puranaAgain`,69.3),-10.9,.7),e.put(r(`tunnel3Middle`,-6),-4.05,e=>ip(e)),e.spots.ironDoor=e.route.level(r(`tunnel3Middle`,-6),-3.8,1.2),e.houses(r(`suryagaon`,40),t.length-14,-1,13,.75,21),e.houses(r(`suryagaon`,55),t.length-10,1,13,.7,22),e.put(r(`suryagaon`,90),-9.6,e=>_f(e,n,`suryagaon`,!1,!0),[3,1.4]),e.glow(r(`suryagaon`,90),-9.4,2.3,9,10),e.put(r(`suryagaon`,130),-14,e=>{e.tint([.72,.62,.42],()=>e.box(`plaster`,[0,1.8,0],[15,3.8,6])),e.tint([.6,.4,.34],()=>e.box(`tin`,[0,3.75,.2],[15.8,.1,7])),o(e,n,`school`,5,[0,3.1,3.03])},[7.5,3]);function o(e,t,n,r,i=[0,2.1,.06],a=[0,0,0]){z(e,t,n,r,i,a)}}},n1=[1,.62,.28],r1=[.72,.86,1],i1=class{solids=[];spots={};list=[];route;sheet;constructor(e,t){this.route=e,this.sheet=t,t1[A.id](this)}build(e,t,n,r){for(let i of this.list)i.s>=t&&i.s<n&&i.draw(e,r)}put(e,t,n,r,i=`road`,a=0){if(this.list.push({s:e,draw:(r,o)=>{let s=this.route.level(e,t);f_(r,this.route,e,t,0,i,()=>n(r,o,s),a)}}),r){let n=this.route.level(e,t),o=this.route.at(e).h+(i===`road`?t<0?-Math.PI/2:Math.PI/2:0)-a*Math.PI/180;this.solids.push({x:n.x,z:n.z,hw:r[0],hd:r[1],turn:o})}}lamp(e,t,n=!0,r=!1,i=26,a=0){this.put(e,t,(o,s)=>{if(ep(o,n,r),n){let n=this.route.level(e,t-Math.sign(t)*1.35,6.6);s.push({pos:n,colour:r?r1:n1,power:i,range:24,s:e,flicker:a})}},[.12,.12])}glow(e,t,n,r,i=9,a=n1,o=0){this.list.push({s:e,draw:(s,c)=>c.push({pos:this.route.level(e,t,n),colour:a,power:r,range:i,s:e,flicker:o})})}houses(e,t,n,r,i,a){let o=j(a);for(let a=e;a<t;a+=11+o()*7){let e=r+o()*3.5,t=Math.floor(o()*99999),s=o()>.45?2:1;this.put(a,n*e,e=>hf(e,t,s,i),[4.6,3.6],`road`,(o()-.5)*14)}}shops(e,t,n,r,i=!0){this.put(e,t,t=>gf(t,this.sheet,n,Math.round(e),r),[n.length*1.8,2.3]),i&&this.glow(e,t-Math.sign(t)*1.4,2.1,6,9)}shelter(e,t,n,r,i,a=9,o){this.put(e,t,e=>{_f(e,this.sheet,n,r,i),o?.(e)},[3,1.4]),i&&this.glow(e,t-Math.sign(t)*-.2,2.3,a,10)}depot(e){let t=this.route;this.put(e,-26,e=>function(e,t){e.tint([.66,.62,.48],()=>{e.box(`plaster`,[0,1.75,-3.4],[15,3.5,.3]),e.box(`plaster`,[-7.4,1.75,-.7],[.3,3.5,5.6]),e.box(`plaster`,[7.4,1.75,-.7],[.3,3.5,5.6]),e.box(`plaster`,[-5.2,1.75,2],[4.4,3.5,.25]),e.box(`plaster`,[4.9,1.75,2],[5,3.5,.25]),e.box(`plaster`,[-.3,3.1,2],[5.6,.8,.25]),e.box(`plaster`,[-2.6,1.75,2],[.8,3.5,.25])}),e.tint([.3,.42,.38],()=>{e.box(`plaster`,[-5.2,.6,2.05],[4.42,1.2,.25]),e.box(`plaster`,[4.9,.6,2.05],[5.02,1.2,.25])}),e.box(`concrete`,[0,-.35,.6],[16,.9,9]),e.tint([.55,.5,.47],()=>{e.box(`tin`,[0,3.62,.8],[16.6,.08,9.4])});for(let t of[-7,-3.5,0,3.5,7])e.box(`steel`,[t,1.8,4.8],[.12,3.6,.12]);mf(e,-5.2,1.9,2.12,1.5,1.2,.9),mf(e,4.9,1.9,2.12,1.8,1.2,0),e.tint([.7,.68,.6],()=>e.box(`ceiling`,[0,3.5,-.7],[15,.05,5.4])),e.box(`wood`,[2.6,.85,-1.9],[1.9,.07,.85]);for(let t of[1.75,3.45])e.box(`wood`,[t,.45,-1.9],[.08,.8,.75]);e.box(`wood`,[2.6,.55,-2.75],[.5,.06,.5]),e.box(`wood`,[2.6,.95,-3],[.5,.75,.05]),e.tint([.8,.76,.62],()=>{e.box(`plaster`,[2.2,.92,-1.85],[.42,.06,.3]),e.box(`plaster`,[2.95,.91,-2],[.32,.04,.24])});for(let n=0;n<4;n++)z(e,t,`portrait`,.36,[-1.9+n*.55,1.95,-3.22]);t.has(`photo`)&&z(e,t,`photo`,.44,[.55,1.95,-3.22]),t.has(`notice`)&&z(e,t,`notice`,.62,[1.55,1.75,2.14]),e.box(`wood`,[1.55,1.75,2.1],[.72,.95,.04]);for(let t=0;t<=16;t++){let n=t/16,r=2.2-Math.sin(Math.PI*n)*.62;e.tint(t%4==3?[1,.8,.2]:[1,.5,.05],()=>e.at([.29+n*.52,r,-3.18],()=>e.lathe(`flower`,[[.001,-.03],[.028,-.016],[.036,0],[.028,.016],[.001,.029]],9)))}e.box(`lampWarm`,[-.3,3.3,3.2],[.1,.14,.1]),e.box(`lampWarm`,[1,3.3,-.8],[.1,.14,.1]),z(e,t,`depot`,6.4,[-.3,4.35,5.5]),e.box(`steel`,[-.3,4.35,5.45],[6.6,1.45,.06]),e.at([-15.5,0,0],()=>{e.tint([.55,.47,.4],()=>{e.box(`tin`,[0,2.6,-3.6],[11,5.2,.1]),e.box(`tin`,[-5.5,2.6,0],[.1,5.2,7.2]),e.box(`tin`,[5.5,2.6,-1],[.1,5.2,5.2]),e.box(`tin`,[0,5.3,0],[11.6,.1,8.2])});for(let t of[-5.4,0,5.4])e.box(`steel`,[t,2.6,3.6],[.2,5.2,.2]);e.box(`concrete`,[0,-.3,0],[11.4,.7,8]);for(let t=0;t<5;t++)e.at([-3.9+t%3*.3,.2+t*.27,-2.4],()=>np(e));e.at([2.6,.05,-2.2],()=>{e.box(`wood`,[0,.45,0],[2.6,.9,.8]),e.tint([.5,.15,.1],()=>e.box(`plaster`,[-.6,1.05,0],[.5,.3,.3]))}),e.at([4.2,.06,1.4],()=>rp(e,[.12,.25,.4])),e.at([3.5,.06,1.9],()=>rp(e,[.5,.18,.1]))})}(e,this.sheet)),this.glow(e,-21.6,3,5,12),this.glow(e-1,-27,3,1.5,8);let n=(n,r,i,a)=>{let o=t.at(e),s=t.level(e-n,-26+r);this.solids.push({x:s.x,z:s.z,hw:i,hd:a,turn:o.h-Math.PI/2})};return n(0,-3.4,7.5,.2),n(-7.4,-.7,.2,2.8),n(7.4,-.7,.2,2.8),n(-5.2,2,2.2,.18),n(4.9,2,2.5,.18),n(-2.6,2,.4,.18),n(2.6,-2.2,1.05,.7),n(-15.5,-3.6,5.5,.2),this.depotSpots(e)}depotSpots(e){let t=(t,n,r)=>{let i=this.route.level(e-t,-26+r);return P(i.x,i.y+n,i.z)};return this.spots.photo=t(.55,1.95,-3.2),this.spots.notice=t(1.55,1.75,2.3),this.spots.desk=t(2.6,.95,-1.9),t}fence(e){for(let t=-9;t>-44;t-=5)this.put(e,t,e=>{e.box(`concrete`,[0,.9,0],[.18,2.2,.18]);for(let t of[.5,1.1,1.7])e.tint([.6,.5,.45],()=>e.box(`steel`,[0,t,2.5],[.03,.03,5]))},void 0,`along`,90)}};function a1(e,t,n){let r=j(t*977+5),i=11+r()*9,a=1.4+r()*2.4,o=2.5+r()*1.4,s=(r()-.5)*.5,c=n?14:8,l=n?5:3;e.tube(`bark`,n?[[0,-.8,0],[.04,i*.3,.02],[s*.5,i*.65,0],[s,i*.97,0]]:[[0,-.8,0],[s,i*.95,0]],e=>(.3+i*.011)*(1-e*.93),n?7:4,!1);for(let t=0;t<c;t++){let u=t/(c-1),d=a+(i-a)*u**.92,f=o*(1-u)**.72*(.82+r()*.36)+.35,p=d/i*s,m=r()*6.28;for(let t=0;t<l;t++){let i=m+t/l*6.283+(r()-.5)*.5,a=f*(.8+r()*.4),o=a*(n?.62:.95),s=.28+(1-u)*.3+r()*.12,c=Math.cos(i),h=Math.sin(i),g=.5+.5*u+r()*.12,_=(e,t,n)=>[p+c*e-h*t,d-n,h*e+c*t];e.tint([g,g,g],()=>{let t=a*.5,r=s*t*.45,i=s*a*1.05,l=[c*.35,.93,h*.35];if(!n){e.quad(`bough`,_(.05,-o*.5,.1*a),_(.05,o*.5,.1*a),_(t,o*.5,r+.1*a),_(t,-o*.5,r+.1*a),[.1,.98,.9,.5],l),e.quad(`bough`,_(t,-o*.5,r+.1*a),_(t,o*.5,r+.1*a),_(a,o*.42,i),_(a,-o*.42,i),[.1,.5,.9,0],l);return}let u=.42*o;for(let n of[-1,1]){let s=n<0?[.1,.5]:[.9,.5],l=[c*.3-h*n*.4,.86,h*.3+c*n*.4];e.quad(`bough`,_(.05,n*o*.5,u*.7),_(.05,0,0),_(t,0,r),_(t,n*o*.5,r+u),[s[0],.98,s[1],.5],l),e.quad(`bough`,_(t,n*o*.5,r+u),_(t,0,r),_(a,0,i),_(a,n*o*.4,i+u*.6),[s[0],.5,s[1],0],l)}})}}e.at([s,i*.8,0],()=>{for(let t of[0,90])e.at([0,0,0],()=>e.quad(`bough`,[-.7,0,0],[.7,0,0],[.5,i*.24,0],[-.5,i*.24,0],[.12,.98,.88,0],[0,.7,.7]),[0,t,0])})}var o1=class{near=[];far=[];grass=[];app;materials;format;constructor(e,t){this.app=e,this.materials=t,this.format=rt.getDefaultInstancingFormat(e.graphicsDevice);let n=t=>{let n=new sp;return t(n),[...n.parts].map(([t,n])=>({part:t,mesh:this.keep(n.mesh(e,t===`bark`))}))};for(let e=0;e<4;e++)this.near.push(n(t=>a1(t,e+1,!0))),this.far.push(n(t=>a1(t,e+1,!1)));this.grass=n(e=>{for(let t of[0,60,120])e.at([0,0,0],()=>e.quad(`grass`,[-.55,-.06,0],[.55,-.06,0],[.55,.62,.08],[-.55,.62,.08],[0,1,1,0],[0,.95,.3]),[0,t,0])})}keep(e){return e.incRefCount(),e}group(e,t,n,r){let i=new pt(this.app.graphicsDevice,this.format,t.length/16,{usage:0,data:t.buffer});return e.map(({mesh:e,part:t},a)=>{let o=new S(e,this.materials.all[t]);return o.setInstancing(i,!0),o.setCustomAabb(n),o.castShadows=r,o.receiveShadows=!0,a===0&&(o.ownsBuffer=!0),o})}},X=60,s1=4,c1=90,l1=class{places;root;stretches=new Map;tiles=new Map;plants;wanted=[];last=-999;tileMs=0;app;route;m;sheet;lamps;q;constructor(e,t,n,r,i,a){this.app=e,this.route=t,this.m=n,this.sheet=r,this.lamps=i,this.q=a,this.root=new B(`world`,e),e.root.addChild(this.root),this.places=new i1(t,r),this.plants=new o1(e,n)}get pending(){return this.wanted.length}look(e){this.last=e;let t=this.q.viewDistance,n=this.route.tunnelAt(e-c1),r=Math.max(0,n?n.from-30:e-c1),i=Math.min(this.route.length,e+t),a=[],o=this.route.tunnelAt(e,-30),s=o?Math.min(i,o.to+140):i,c=new Set,l=new Set;for(let t=Math.floor(r/60);t*60<s;t++)c.add(t),this.stretches.has(t)||a.push({d:Math.abs(t*60-e),run:()=>this.stretch(t)});for(let t=Math.floor(r/30)*30;t<=s;t+=30){let n=this.route.at(t);for(let r=Math.floor((n.x-118)/X);r*X<n.x+118;r++)for(let i=Math.floor((n.z-118)/X);i*X<n.z+118;i++){let n=`${r},${i}`;l.has(n)||(l.add(n),this.tiles.has(n)||a.push({d:Math.abs(t-e)+10,run:()=>this.tile(r,i)}))}}for(let[e,t]of this.stretches)c.has(e)||(t.lamps.forEach(e=>this.lamps.spots.delete(e)),cp(t.entity),this.stretches.delete(e));for(let[e,t]of this.tiles)l.has(e)||(cp(t.entity),this.tiles.delete(e));this.wanted=a.sort((e,t)=>e.d-t.d).map(e=>e.run)}work(e){let t=performance.now();for(;this.wanted.length&&performance.now()-t<e;)this.wanted.shift()()}update(e,t){Math.abs(e-this.last)>15&&this.look(e),this.work(this.wanted.length>60?7:3.5);for(let e of this.tiles.values()){let n=Math.hypot(e.x-t.x,e.z-t.z)<this.q.treeDetail+30?`near`:`far`;if(n!==e.detail){e.detail=n;for(let t of e.near)t.visible=n===`near`;for(let t of e.far)t.visible=n===`far`;for(let t of e.grass)t.visible=n===`near`}}}clear(){for(let e of this.stretches.values())e.lamps.forEach(e=>this.lamps.spots.delete(e)),cp(e.entity);for(let e of this.tiles.values())cp(e.entity);this.stretches.clear(),this.tiles.clear(),this.wanted=[],this.last=-999}setQuality(e){this.q=e,this.clear()}stats(){return{stretches:this.stretches.size,tiles:this.tiles.size,tileMs:this.tileMs}}stretch(e){let t=e*60,n=Math.min(this.route.length,t+60),r=new sp,i=[];(function(e,t,n,r,i,a){let o=[];for(let e=r;e<=i+.01;e+=2)o.push({s:Math.min(e,t.length)});let s=t.bridges.find(e=>e.broken)??{from:1/0,to:1/0},c=o.filter(e=>e.s<=s.from+14||e.s>=s.to),l=[c.filter(e=>e.s<=s.from+14),c.filter(e=>e.s>=s.to)].filter(e=>e.length>1);for(let n of l){let r=[-1,-.94,-.62,-.3,0,.3,.62,.94,1];e.grid(`road`,n.map(({s:e})=>{let n=t.at(e).half;return r.map(r=>{let i=Math.abs(r)>.99,a=r*(n+(i?.16+M(e*.7,r*9)*.2:0)),o=t.level(e,a,i?-.05:.012*(1-r*r)),s=i?.72:Math.abs(r)>.9?.88:1;return{p:Y(o),u:a,v:e,c:[s,s*.97,s*.92],a:Math.abs(r)>.55&&Math.abs(r)<.97?1:.55}})})),e.grid(`concrete`,n.map(({s:e})=>[-1,1].map(n=>{let r=n*(t.at(e).half+.5);return{p:Y(t.level(e,r,-.6)),u:r,v:e}})),!0)}for(let{s:n}of o){if(n>=i-.01)continue;let r=t.at(n),a=Math.min(i,n+2);if(n>s.from+12&&n<s.to)continue;let o=(n,r,i,a,o)=>{let s=[t.level(i,n-r,.022),t.level(i,n+r,.022),t.level(a,n+r,.022),t.level(a,n-r,.022)].map(Y);e.tint([o,o,o*.93],()=>e.quad(`line`,...s))},c=M(n*.09,3)+M(n*.6,9)*.5;if(Math.floor(n/4)%3==0&&c>-.45&&r.kind!==`tunnel`&&o(0,.055,n,a,.55+c*.25),M(n*.14,20)>-.1)for(let e of[-1,1])M(n*.5,e*30)>-.35&&o(e*(r.half-.18),.045,n,a,.5)}(function(e,t,n,r){for(let i of[-1,1]){let a=[],o=()=>{a.length>1&&e.grid(`terrain`,a,i<0),a=[]};for(let e=n;e<=r+.01;e+=2){let n=t.at(Math.min(e,t.length));if(t.tunnelAt(e,-1.5)||n.kind===`bridge`||n.kind===`broken`&&e>t.mark(`brokenBridge`)+4){o();continue}let r=i<0?n.flatL:n.flatR,s=i<0?n.riseL:n.riseR,c=n.half-.1,l=1/Math.max(1e-4,i<0?-n.curve:n.curve),u=n.curve*i>0?l*.82:60,d=r-c>5,f=[0,.25,.7,1.4,2.4,3.8,5.6,8],p=[c,c+.45,...d?[c+(r-c)*.33,c+(r-c)*.66]:[c+(r-c)*.5,c+(r-c)*.75],...f.map(e=>r+e)];a.push(p.map((n,a)=>{let o=Math.min(n,u),c=o-r,l=t.level(e,i*o),d=l.y,f=0;if(c>.01){let n=t.level(e,i*o),r=t.terrain(n.x,n.z),a=_(0,3,c);d=l.y+(r-l.y)*Math.min(1,c/.7),s>.2&&(d+=M(e*.42,o*.9)*.5*a+M(e*1.1,o*1.7)*.2*a,f=.6)}else d+=a===0?-.07:M(e*.5,o*1.3*i)*.035;let m=c>.2&&s>.2?M(e*.33,c*.8+i*7)*.55*Math.min(1,c):0,h=t.level(e,i*(o+m));return{p:[h.x,d+(a===p.length-1?-.35:.03),h.z],u:o,v:e,c:[1,1,1],a:f}}))}o()}})(e,t,r,i),function(e,t,n,r){for(let i of[-1,1])for(let a=n;a<r;a+=4){let n=t.at(a),o=i<0?n.riseL:n.riseR,s=i<0?n.flatL:n.flatR;if(n.kind!==`road`||o>-.12||s>n.half+4||t.tunnelAt(a,3)||t.railGap(a))continue;let c=Math.min(r,a+4),l=i*(n.half+.95),u=n.zone===`cliff`||n.zone===`ridge`||Math.abs(n.curve)>.03,d=t.railGap(a-5)||t.railGap(a+5);if(u){let n=d?.35:0,r=t.level(a,l+i*n,.62-n*.6),o=t.level(c,i*(t.at(c).half+.95),.62),s=(e,t)=>[e.x,e.y+t,e.z],u=d?[.55,.36,.26]:[.85,.82,.78],f=t.level(a,l-i*.07,.62-n*.6),p=t.level(c,i*(t.at(c).half+.88),.62);e.tint(u,()=>{let t=(t,n,r,i)=>{let a=s(t,r),o=s(n,r),c=s(n,i),l=s(t,i);e.quad(`steel`,a,o,c,l,[0,0,4,.2]),e.quad(`steel`,o,a,l,c,[0,0,4,.2])};t(r,o,.05,.16),t(f,p,-.02,.05),t(r,o,-.13,-.02)}),f_(e,t,a,l+i*.1,0,`along`,()=>e.box(`steel`,[0,.35,0],[.09,.9,.13]))}else f_(e,t,a+1,l+i*.12,0,`along`,()=>{let t=Math.floor(a/4)%2;e.tint([.86,.84,.76],()=>e.box(`concrete`,[0,.2,0],[.3,.95,1.15],.04)),e.tint(t?[.12,.12,.12]:[.8,.62,.1],()=>e.box(`concrete`,[0,.42,0],[.315,.2,1.165]))},M(a,4)*5)}}(e,t,r,i),function(e,t,n,r,i){let a=Math.ceil(r/d_)*d_,o=e=>t.at(e).riseR>.1?1:-1,s=e=>{let n=t.at(e);return n.kind===`road`&&!t.tunnelAt(e,14)&&n.zone!==`void`&&n.zone!==`cliff`},c=e=>{let n=t.at(e),r=o(e);return r*((r<0?n.flatL:n.flatR)>9?7.6:n.half+1.55)};for(let n=a;n<i;n+=d_){if(!s(n))continue;f_(e,t,n,c(n),0,`along`,()=>tp(e));let r=n+d_;if(r>t.length||!s(r))continue;let i=t.level(n,c(n),7.08),a=t.level(r,c(r),7.08),o=t.at(n).h,l=t.at(r).h;for(let t of[-.75,.75]){let n=[];for(let e=0;e<=6;e++){let r=e/6;n.push([i.x+(a.x-i.x)*r+t*(Math.cos(o)*(1-r)+Math.cos(l)*r),i.y+(a.y-i.y)*r-Math.sin(Math.PI*r)*.75,i.z+(a.z-i.z)*r+t*(Math.sin(o)*(1-r)+Math.sin(l)*r)])}e.tube(`dark`,n,.012,3,!1)}}let l=A.stones.map(([e,n,r])=>[t.mark(e)+n,r]);for(let[a,o]of l)a>=r&&a<i&&!t.tunnelAt(a,4)&&f_(e,t,a,-(t.at(a).half+1),0,`back`,()=>{e.tint([.9,.87,.78],()=>{e.box(`concrete`,[0,.3,-.09],[.42,1,.17],.03)}),z(e,n,o,.4,[0,.46,.003])});for(let[a,o,s,c]of A.plates){let l=t.mark(a)+o;l<r||l>=i||f_(e,t,l,-(t.at(l).half+1.35),0,`back`,()=>{let[t,r]=n.sizes.get(s),i=c*r/t;e.box(`steel`,[0,2,-.03],[c+.06,i+.06,.03]),z(e,n,s,c,[0,2,0]);for(let t of[-c*.32,c*.32])e.tube(`steel`,[[t,-.4,-.06],[t,2+i/2,-.06]],.035,6)},-6)}for(let[n,a,o]of A.rockfall.list){let s=t.mark(A.rockfall.mark)+n;if(s<r||s>=i)continue;let c=t.level(s,a),l=j(n);e.at(Y(P(c.x,c.y+o*.55,c.z)),()=>p_(e,l),[n*7,n*13,0],o*2.1)}let u=j(Math.round(r)+11),d=t.at((r+i)/2).zone===`cliff`?26:9;for(let n=0;n<d;n++){let n=r+u()*(i-r),a=t.at(n),o=(a.riseR>.1?1:-1)*(a.half+.35+u()*1.3),s=.08+u()*u()*.5;if(t.tunnelAt(n,1)||a.kind!==`road`)continue;let c=t.level(n,o);e.at(Y(P(c.x,c.y+s*.25,c.z)),()=>p_(e,u),[u()*360,u()*360,0],s)}}(e,t,n,r,i);for(let o of t.tunnels)o.to>r&&o.from<i&&m_(e,t,n,o,r,i,a);for(let n of t.bridges)n.to>r&&n.from<i&&e1(e,t,n,r,i)})(r,this.route,this.sheet,t,n,i),this.places.build(r,t,n,i);let a=r.build(this.app,this.m.all,`road ${t}`,{castShadows:this.q.shadows>0});this.root.addChild(a),i.forEach(e=>this.lamps.spots.add(e)),this.stretches.set(e,{entity:a,lamps:i})}tile(e,t){let n=performance.now(),r=X/s1,i=e*X,a=t*X,o=this.route,s=[],c=o.nearest(i+X/2,a+X/2);for(let e=0;e<=r;e++){let t=[];for(let n=0;n<=r;n++){let r=i+n*s1,s=a+e*s1,l=o.nearest(r,s,c.s,130),u=o.terrain(r,s),d=0,f=o.at(l.s),p=l.d<0?f.flatL:f.flatR,m=Math.abs(l.d),h=o.tunnelAt(l.s,7),g=h?Math.min(l.s-h.from,h.to-l.s):-99;if(!h||g<1){let e=_(p+12,p+6,m);u-=1.5*e,m<p+1.2&&(u=Math.min(u,f.y-.6)),(f.kind===`bridge`||f.kind===`broken`)&&m<9&&(u=Math.min(u,f.y-3))}h&&m<15&&(g>.8?(g<26&&(u=Math.max(u,f.y+8.9+Math.min(g,16)*.42)),d=2):d=1),t.push({p:[r,u,s],u:r,v:s,c:[1,1,1],a:.35,cut:d,off:m})}s.push(t)}let l=new sp;l.grid(`terrain`,s,!0);let u=l.geometry(`terrain`),d=[];for(let e=0;e<u.i.length;e+=3){let t=[0,1,2].map(t=>{let n=u.i[e+t];return s[Math.floor(n/16)][n%16]}),n=t.map(e=>e.cut);n.includes(1)&&n.includes(2)&&Math.min(...t.map(e=>e.off))<6.6||d.push(u.i[e],u.i[e+1],u.i[e+2])}u.i.length=0;for(let e of d)u.i.push(e);let f=l.build(this.app,this.m.all,`hill ${e},${t}`,{castShadows:!1});this.root.addChild(f);let p={entity:f,near:[],far:[],grass:[],x:i+X/2,z:a+X/2,detail:``};this.grow(p,i,a,c.s,s),this.tiles.set(`${e},${t}`,p),this.tileMs=Math.max(this.tileMs*.98,performance.now()-n)}grow(e,t,n,r,i){let a=j(Math.imul(Math.round(t),73856093)^Math.imul(Math.round(n),19349663)),o=Array.from({length:4},()=>[]),c=[],u=new ne,d=new s,f=1/0,p=-1/0,m=(e,r)=>{let a=Math.min(X/s1-.001,(e-t)/s1),o=Math.min(X/s1-.001,(r-n)/s1),s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=i[c][s].p[1],f=i[c][s+1].p[1],p=i[c+1][s].p[1],m=i[c+1][s+1].p[1];return[d*(1-l)*(1-u)+f*l*(1-u)+p*(1-l)*u+m*l*u,Math.max(Math.abs(f-d),Math.abs(p-d))/s1]},h=(e,t,n,r,i,a,o=a)=>{u.setTRS(new T(t,n,r),d.setFromEulerAngles(0,i,0),new T(o,a,o)),e.push(...u.data),f=Math.min(f,n),p=Math.max(p,n)},g=Math.round(150*this.q.treeDensity);for(let e=0;e<g;e++){let e=t+a()*X,i=n+a()*X,s=a(),c=a(),l=a(),u=this.route.nearest(e,i,r,130),d=this.route.at(u.s),f=u.d<0?d.flatL:d.flatR,p=Math.abs(u.d)-f;if(p<3.2||s>(d.zone===`plain`||A.look.dry?0:d.zone===`forest`||d.zone===`void`?1:d.zone===`ridge`?.55:d.zone===`cliff`?.3:d.zone===`tunnel`?.75:p<14?0:.5)*(.62+M(e*.03,i*.03)*.6))continue;let[g,_]=m(e,i);_>1.5||h(o[Math.floor(c*4)],e,g-.2,i,l*360,.62+a()*.62)}if(this.q.grass&&!A.look.snow&&!A.look.dry)for(let e=0;e<520;e++){let e=t+a()*X,i=n+a()*X,o=a(),s=this.route.nearest(e,i,r,130),l=this.route.at(s.s),u=s.d<0?l.flatL:l.flatR,d=Math.abs(s.d);l.zone===`plain`||d<l.half+.8||d>u+20||l.kind!==`road`||this.route.tunnelAt(s.s,4)||u>9&&d<u-1&&o>.1||h(c,e,(d<=u?this.route.level(s.s,s.d).y:d<u+8.5?this.route.terrain(e,i):m(e,i)[0])-.03,i,o*3600,.3+a()*.55,.55+a()*.6)}if(f>p)return;let _=new l(new T(t+X/2,(f+p)/2+9,n+X/2),new T(35,(p-f)/2+14,35)),v=[];if(o.forEach((t,n)=>{if(!t.length)return;let r=new Float32Array(t),i=this.plants.group(this.plants.near[n],r,_,this.q.shadows>0),a=this.plants.group(this.plants.far[n],r,_,!1);e.near.push(...i),e.far.push(...a),v.push(...i,...a)}),c.length){let t=this.plants.group(this.plants.grass,new Float32Array(c),_,!1);e.grass.push(...t),v.push(...t)}if(v.length){let t=new B(`plants`,this.app);t.addComponent(`render`,{meshInstances:v,customAabb:_});for(let e of v)e.setCustomAabb(_);e.entity.addChild(t)}}},u1=`
float attHash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float attNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(attHash(i), attHash(i + vec2(1.0, 0.0)), f.x), mix(attHash(i + vec2(0.0, 1.0)), attHash(i + vec2(1.0, 1.0)), f.x), f.y); }
`,d1=`
fn attHash(q: vec2f) -> f32 { var p = fract(q * vec2f(123.34, 456.21)); p = p + dot(p, p + 45.32); return fract(p.x * p.y); }
fn attNoise(p: vec2f) -> f32 { let i = floor(p); var f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(attHash(i), attHash(i + vec2f(1.0, 0.0)), f.x), mix(attHash(i + vec2f(0.0, 1.0)), attHash(i + vec2f(1.0, 1.0)), f.x), f.y); }
`,f1={glsl:{diffusePS:`
uniform vec3 material_diffuse; uniform sampler2D attRock; uniform sampler2D attGround; uniform sampler2D attRockN; uniform sampler2D attGroundN; uniform float attWet; uniform float attSnow; uniform float attDry;
${u1}
float attRockiness; vec3 attBlend;
void getAlbedo() {
  vec3 n = normalize(dVertexNormalW); vec3 p = vPositionW;
  attBlend = pow(abs(n), vec3(5.0)); attBlend /= attBlend.x + attBlend.y + attBlend.z;
  float edge = attNoise(p.xz * 0.6) * 0.16 + attNoise(p.xz * 2.3) * 0.08;
  attRockiness = smoothstep(0.34, 0.54, 1.0 - n.y + edge + 0.26 * vVertexColor.a - 0.08);
  vec3 rock = texture2D(attRock, p.zy * 0.16).rgb * attBlend.x + texture2D(attRock, p.xz * 0.16).rgb * attBlend.y + texture2D(attRock, p.xy * 0.16).rgb * attBlend.z;
  vec3 far = texture2D(attRock, p.zy * 0.031).rgb * attBlend.x + texture2D(attRock, p.xz * 0.031).rgb * attBlend.y + texture2D(attRock, p.xy * 0.031).rgb * attBlend.z;
  rock = mix(rock, vec3(dot(rock, vec3(0.33))) * vec3(0.95, 0.97, 1.0), 0.72) * (0.55 + 1.6 * dot(far, vec3(0.33)));
  vec3 soil = texture2D(attGround, p.xz * 0.27).rgb * (0.65 + 0.6 * attNoise(p.xz * 0.21));
  soil = mix(soil, vec3(dot(soil, vec3(0.36, 0.42, 0.22))) * vec3(1.18, 0.98, 0.74), attDry);
  float moss = smoothstep(0.42, 0.72, attNoise(p.xz * 0.33) + n.y * 0.22) * (1.0 - attDry);
  soil = mix(soil, soil * vec3(0.62, 0.86, 0.45), moss); rock = mix(rock, rock * vec3(0.6, 0.78, 0.48), moss * 0.55);
  dAlbedo = mix(soil, rock, attRockiness) * vVertexColor.rgb * material_diffuse * (1.0 - 0.42 * attWet);
  float white = attSnow * smoothstep(0.42, 0.8, n.y + attNoise(p.xz * 1.7) * 0.22 + attNoise(p.xz * 0.23) * 0.3 - 0.12); dAlbedo = mix(dAlbedo, vec3(0.34, 0.38, 0.44) * (0.85 + 0.15 * attNoise(p.xz * 9.0)), white);
}`,normalMapPS:`
void getNormal() {
  vec3 n = normalize(dVertexNormalW), p = vPositionW;
  vec2 a = texture2D(attRockN, p.zy * 0.16).xy * 2.0 - 1.0, b = texture2D(attRockN, p.xz * 0.16).xy * 2.0 - 1.0, c = texture2D(attRockN, p.xy * 0.16).xy * 2.0 - 1.0, g = texture2D(attGroundN, p.xz * 0.27).xy * 2.0 - 1.0;
  vec3 r = vec3(0.0, a.y, a.x) * attBlend.x + vec3(b.x, 0.0, b.y) * attBlend.y + vec3(c.x, c.y, 0.0) * attBlend.z;
  dNormalW = normalize(n + mix(vec3(g.x, 0.0, g.y) * 0.9, r * 1.25, attRockiness));
}`,glossPS:`
void getGlossiness() { dGlossiness = mix(0.22, 0.34, attRockiness) + attWet * mix(0.26, 0.4, attRockiness) + 0.0000001; }`},wgsl:{diffusePS:`
uniform material_diffuse: vec3f;
uniform attWet: f32;
uniform attSnow: f32;
uniform attDry: f32;
var attRock: texture_2d<f32>;
var attRockSampler: sampler;
var attGround: texture_2d<f32>;
var attGroundSampler: sampler;
var attRockN: texture_2d<f32>;
var attRockNSampler: sampler;
var attGroundN: texture_2d<f32>;
var attGroundNSampler: sampler;
${d1}
var<private> attRockiness: f32;
var<private> attBlend: vec3f;
fn getAlbedo() {
  let n = normalize(dVertexNormalW); let p = vPositionW;
  attBlend = pow(abs(n), vec3f(5.0)); attBlend = attBlend / (attBlend.x + attBlend.y + attBlend.z);
  let edge = attNoise(p.xz * 0.6) * 0.16 + attNoise(p.xz * 2.3) * 0.08;
  attRockiness = smoothstep(0.34, 0.54, 1.0 - n.y + edge + 0.26 * vVertexColor.a - 0.08);
  var rock = textureSample(attRock, attRockSampler, p.zy * 0.16).rgb * attBlend.x + textureSample(attRock, attRockSampler, p.xz * 0.16).rgb * attBlend.y + textureSample(attRock, attRockSampler, p.xy * 0.16).rgb * attBlend.z;
  let far = textureSample(attRock, attRockSampler, p.zy * 0.031).rgb * attBlend.x + textureSample(attRock, attRockSampler, p.xz * 0.031).rgb * attBlend.y + textureSample(attRock, attRockSampler, p.xy * 0.031).rgb * attBlend.z;
  rock = mix(rock, vec3f(dot(rock, vec3f(0.33))) * vec3f(0.95, 0.97, 1.0), 0.72) * (0.55 + 1.6 * dot(far, vec3f(0.33)));
  var soil = textureSample(attGround, attGroundSampler, p.xz * 0.27).rgb * (0.65 + 0.6 * attNoise(p.xz * 0.21));
  soil = mix(soil, vec3f(dot(soil, vec3f(0.36, 0.42, 0.22))) * vec3f(1.18, 0.98, 0.74), uniform.attDry);
  let moss = smoothstep(0.42, 0.72, attNoise(p.xz * 0.33) + n.y * 0.22) * (1.0 - uniform.attDry);
  soil = mix(soil, soil * vec3f(0.62, 0.86, 0.45), moss); rock = mix(rock, rock * vec3f(0.6, 0.78, 0.48), moss * 0.55);
  dAlbedo = mix(soil, rock, attRockiness) * vVertexColor.rgb * uniform.material_diffuse * (1.0 - 0.42 * uniform.attWet);
  let white = uniform.attSnow * smoothstep(0.42, 0.8, n.y + attNoise(p.xz * 1.7) * 0.22 + attNoise(p.xz * 0.23) * 0.3 - 0.12);
  dAlbedo = mix(dAlbedo, vec3f(0.34, 0.38, 0.44) * (0.85 + 0.15 * attNoise(p.xz * 9.0)), white);
}`,normalMapPS:`
fn getNormal() {
  let n = normalize(dVertexNormalW); let p = vPositionW;
  let a = textureSample(attRockN, attRockNSampler, p.zy * 0.16).xy * 2.0 - 1.0; let b = textureSample(attRockN, attRockNSampler, p.xz * 0.16).xy * 2.0 - 1.0; let c = textureSample(attRockN, attRockNSampler, p.xy * 0.16).xy * 2.0 - 1.0; let g = textureSample(attGroundN, attGroundNSampler, p.xz * 0.27).xy * 2.0 - 1.0;
  let r = vec3f(0.0, a.y, a.x) * attBlend.x + vec3f(b.x, 0.0, b.y) * attBlend.y + vec3f(c.x, c.y, 0.0) * attBlend.z;
  dNormalW = normalize(n + mix(vec3f(g.x, 0.0, g.y) * 0.9, r * 1.25, attRockiness));
}`,glossPS:`
fn getGlossiness() { dGlossiness = mix(0.22, 0.34, attRockiness) + uniform.attWet * mix(0.26, 0.4, attRockiness) + 0.0000001; }`}},p1={glsl:{diffusePS:`
uniform vec3 material_diffuse; uniform sampler2D attColour; uniform float attWet;
${u1}
float attPuddle;
void getAlbedo() {
  vec2 q = vPositionW.xz; vec3 c = texture2D(attColour, q * 0.31).rgb, big = texture2D(attColour, q * 0.047).rgb;
  float worn = attNoise(q * 0.35) * 0.6 + attNoise(q * 1.3) * 0.4, patchy = smoothstep(0.62, 0.66, attNoise(floor(q * 0.22) * 3.7) * 0.7 + attNoise(q * 0.5) * 0.3);
  float crack = 1.0 - smoothstep(0.0, 0.035, abs(attNoise(q * 1.1 + attNoise(q * 3.0) * 0.5) - 0.5)); crack *= smoothstep(0.5, 0.7, attNoise(q * 0.13 + 7.0));
  vec3 a = c * (0.35 + 0.95 * big) * mix(0.62, 0.95, worn); a = mix(a, a * 0.52, patchy * 0.8); a *= 1.0 - 0.6 * crack;
  attPuddle = smoothstep(0.60 - 0.2 * attWet, 0.72 - 0.2 * attWet, attNoise(q * 0.42 + 3.0) * 0.75 + attNoise(q * 1.9) * 0.25) * smoothstep(0.15, 0.6, attWet) * vVertexColor.a;
  dAlbedo = a * vVertexColor.rgb * material_diffuse * (1.0 - 0.5 * attWet) * (1.0 - 0.35 * attPuddle);
}`,normalMapPS:`
uniform sampler2D attNormalMap;
void getNormal() { vec2 t = texture2D(attNormalMap, vPositionW.xz * 0.31).xy * 2.0 - 1.0; dNormalW = normalize(normalize(dVertexNormalW) + vec3(t.x, 0.0, t.y) * mix(0.75 - 0.3 * attWet, 0.02, attPuddle)); }`,glossPS:`
void getGlossiness() { dGlossiness = mix(0.28 + 0.38 * attWet + 0.1 * attNoise(vPositionW.xz * 2.0), 0.95, attPuddle) + 0.0000001; }`},wgsl:{diffusePS:`
uniform material_diffuse: vec3f;
uniform attWet: f32;
var attColour: texture_2d<f32>;
var attColourSampler: sampler;
${d1}
var<private> attPuddle: f32;
fn getAlbedo() {
  let q = vPositionW.xz; let c = textureSample(attColour, attColourSampler, q * 0.31).rgb; let big = textureSample(attColour, attColourSampler, q * 0.047).rgb;
  let worn = attNoise(q * 0.35) * 0.6 + attNoise(q * 1.3) * 0.4; let patchy = smoothstep(0.62, 0.66, attNoise(floor(q * 0.22) * 3.7) * 0.7 + attNoise(q * 0.5) * 0.3);
  var crack = 1.0 - smoothstep(0.0, 0.035, abs(attNoise(q * 1.1 + attNoise(q * 3.0) * 0.5) - 0.5)); crack = crack * smoothstep(0.5, 0.7, attNoise(q * 0.13 + 7.0));
  var a = c * (0.35 + 0.95 * big) * mix(0.62, 0.95, worn); a = mix(a, a * 0.52, patchy * 0.8); a = a * (1.0 - 0.6 * crack);
  let w = uniform.attWet;
  attPuddle = smoothstep(0.60 - 0.2 * w, 0.72 - 0.2 * w, attNoise(q * 0.42 + 3.0) * 0.75 + attNoise(q * 1.9) * 0.25) * smoothstep(0.15, 0.6, w) * vVertexColor.a;
  dAlbedo = a * vVertexColor.rgb * uniform.material_diffuse * (1.0 - 0.5 * w) * (1.0 - 0.35 * attPuddle);
}`,normalMapPS:`
var attNormalMap: texture_2d<f32>;
var attNormalMapSampler: sampler;
fn getNormal() { let t = textureSample(attNormalMap, attNormalMapSampler, vPositionW.xz * 0.31).xy * 2.0 - 1.0; dNormalW = normalize(normalize(dVertexNormalW) + vec3f(t.x, 0.0, t.y) * mix(0.75 - 0.3 * uniform.attWet, 0.02, attPuddle)); }`,glossPS:`
fn getGlossiness() { dGlossiness = mix(0.28 + 0.38 * uniform.attWet + 0.1 * attNoise(vPositionW.xz * 2.0), 0.95, attPuddle) + 0.0000001; }`}},m1={glsl:{transformInstancingVS:`
attribute vec4 instance_line1; attribute vec4 instance_line2; attribute vec4 instance_line3; attribute vec4 instance_line4; uniform vec4 attWind;
mat4 getModelMatrix() { mat4 m = matrix_model * mat4(instance_line1, instance_line2, instance_line3, instance_line4); float y = max(0.0, vertex_position.y), k = y * y * attWind.w; m[3].xz += attWind.xy * k * (0.6 + sin(attWind.z * 1.7 + m[3].x * 0.4 + m[3].z * 0.3) * 0.5 + sin(attWind.z * 4.1 + vertex_position.x * 2.0 + m[3].x) * 0.16); return m; }`},wgsl:{transformInstancingVS:`
attribute instance_line1: vec4f;
attribute instance_line2: vec4f;
attribute instance_line3: vec4f;
attribute instance_line4: vec4f;
uniform attWind: vec4f;
fn getModelMatrix() -> mat4x4f { var m = uniform.matrix_model * mat4x4f(instance_line1, instance_line2, instance_line3, instance_line4); let y = max(0.0, vertex_position.y); let k = y * y * uniform.attWind.w; let o = uniform.attWind.xy * k * (0.6 + sin(uniform.attWind.z * 1.7 + m[3].x * 0.4 + m[3].z * 0.3) * 0.5 + sin(uniform.attWind.z * 4.1 + vertex_position.x * 2.0 + m[3].x) * 0.16); m[3] = m[3] + vec4f(o.x, 0.0, o.y, 0.0); return m; }`}},h1=class{all={};wetOnes=[];store;signs;constructor(e,t){this.store=e,this.signs=t,this.make()}chunks(e,t){for(let[n,r]of Object.entries(t.glsl))e.getShaderChunks(ie).set(n,r);for(let[n,r]of Object.entries(t.wgsl))e.getShaderChunks(a).set(n,r);e.shaderChunksVersion=`2.8`,t.glsl.transformInstancingVS&&[gt,me,gn,rr].forEach((t,n)=>e.setAttribute(`instance_line${n+1}`,t))}base(e,t){let n=new f;return n.name=e,n.useMetalness=!0,n.metalness=0,n.gloss=.3,n.diffuseVertexColor=!0,t(n),n.update(),this.all[e]=n,n}mapped(e,t,n,r={}){let i=this.store.surfaces[t],a=r.tile??.5;this.base(e,e=>{e.diffuse=new y().fromString(n),e.diffuseMap=i.colour,e.normalMap=i.normal,e.glossMap=i.gloss,e.glossMapChannel=`g`,e.aoMap=i.gloss,e.aoMapChannel=`r`,e.gloss=r.gloss??1,e.metalness=r.metal??0,e.bumpiness=r.bump??1;for(let t of[`diffuseMapTiling`,`normalMapTiling`,`glossMapTiling`,`aoMapTiling`])e[t]=new iu(a,a)}),r.wet&&this.wetOnes.push({m:this.all[e],dry:r.gloss??1})}plain(e,t,n,r=0,i,a=1){this.base(e,e=>{e.diffuse=new y().fromString(t),e.gloss=n,e.metalness=r,i&&(e.emissive=new y().fromString(i),e.emissiveIntensity=a)})}make(){let e=this.store.surfaces,t=e.asphalt.colour.device;this.base(`road`,t=>{this.chunks(t,p1),t.setParameter(`attColour`,e.asphalt.colour),t.setParameter(`attNormalMap`,e.asphalt.normal),t.setParameter(`attWet`,0)}),this.base(`terrain`,t=>{this.chunks(t,f1),t.setParameter(`attRock`,e.rock.colour),t.setParameter(`attRockN`,e.rock.normal),t.setParameter(`attGround`,e.ground.colour),t.setParameter(`attGroundN`,e.ground.normal),t.setParameter(`attWet`,0),t.setParameter(`attSnow`,A.look.snow),t.setParameter(`attDry`,A.look.dry??0)}),this.plain(`line`,`#b9b4a4`,.35),this.all.line.depthBias=-2,this.all.line.slopeDepthBias=-2,this.all.line.update(),this.mapped(`concrete`,`concrete`,`#a7a69e`,{tile:.33,gloss:.7,wet:!0}),this.mapped(`rockwall`,`rock`,`#8d8a86`,{tile:.3,gloss:.7,wet:!0,bump:1.4}),this.mapped(`steel`,`floor`,`#c9ccd0`,{tile:.8,gloss:.75,metal:.55,bump:.5}),this.mapped(`tin`,`tin`,`#b9bfc0`,{tile:.5,gloss:.7,metal:.4}),this.mapped(`plaster`,`plaster`,`#ffffff`,{tile:.4,gloss:.6}),this.mapped(`wood`,`bark`,`#8d6a4c`,{tile:1.1,gloss:.6,bump:.5}),this.mapped(`bark`,`bark`,`#8f8176`,{tile:.55,gloss:.6,bump:1.3}),this.base(`bough`,e=>{e.diffuseMap=this.store.bough,e.opacityMap=this.store.bough,e.opacityMapChannel=`a`,e.alphaTest=.38,e.cull=0,e.twoSidedLighting=!1,e.gloss=.25,e.diffuse=A.look.snow?new y(1.9,2.05,2.25):new y(.8,.86,.74),this.chunks(e,m1),e.setParameter(`attWind`,[0,0,0,0])});let n=nh(t,this.tuft(),`grass`,{srgb:!0});this.base(`grass`,e=>{e.diffuseMap=n,e.opacityMap=n,e.opacityMapChannel=`a`,e.alphaTest=.35,e.cull=0,e.twoSidedLighting=!1,e.gloss=.3,this.chunks(e,m1),e.setParameter(`attWind`,[0,0,0,0])}),this.base(`sign`,e=>{e.diffuseMap=this.signs.texture,e.gloss=.45}),this.base(`signBlend`,e=>{e.diffuseMap=this.signs.texture,e.opacityMap=this.signs.texture,e.opacityMapChannel=`a`,e.blendType=2,e.depthWrite=!1,e.gloss=.5,e.depthBias=-3,e.slopeDepthBias=-3}),this.base(`lit`,e=>{e.diffuse=new y(.1,.08,.05),e.emissive=new y(1,.62,.26),e.emissiveIntensity=1.5,e.emissiveVertexColor=!0}),this.plain(`dark`,`#0d0d0e`,.5),this.plain(`void`,`#000000`,0),this.plain(`lampWarm`,`#40301c`,.5,0,`#ff9d42`,9),this.plain(`lampCold`,`#303a40`,.5,0,`#cfe8ff`,8),this.base(`flower`,e=>{e.diffuse=new y(.95,.42,.03),e.gloss=.35}),this.base(`busPaint`,t=>{let n=e.paint;t.diffuse=new y().fromString(A.look.paint),t.gloss=.68,t.metalness=0,t.normalMap=n.normal,t.normalMapTiling=new iu(.4,.4),t.bumpiness=.1,t.glossMap=n.gloss,t.glossMapChannel=`r`,t.glossMapTiling=new iu(.4,.4),t.clearCoat=.25,t.clearCoatGloss=.8}),this.base(`busCream`,t=>{let n=e.paint;t.diffuse=new y().fromString(A.look.cream),t.gloss=.6,t.normalMap=n.normal,t.normalMapTiling=new iu(.4,.4),t.bumpiness=.1,t.glossMap=n.gloss,t.glossMapChannel=`r`,t.glossMapTiling=new iu(.4,.4)}),this.plain(`busTrim`,A.look.trim,.55),this.mapped(`chrome`,`floor`,`#f2f2f0`,{tile:1.2,gloss:1.35,metal:.9,bump:.15}),this.plain(`rubber`,`#15151a`,.32),this.mapped(`rim`,`floor`,`#c9c4b8`,{tile:1,gloss:.8,metal:.4,bump:.4}),this.mapped(`seat`,`leather`,A.look.seat,{tile:1.6,gloss:.9}),this.mapped(`seatFrame`,`floor`,`#b8bcbc`,{tile:1.4,gloss:.95,metal:.7,bump:.3}),this.mapped(`lino`,`floor`,`#8d8478`,{tile:.7,gloss:.8,metal:.25,bump:.8}),this.base(`ceiling`,t=>{t.diffuse=new y(.62,.58,.47),t.gloss=.45,t.normalMap=e.paint.normal,t.normalMapTiling=new iu(.5,.5),t.bumpiness=.4}),this.mapped(`dash`,`leather`,`#4b443d`,{tile:1.4,gloss:.85,bump:.7}),this.plain(`headlamp`,`#888880`,.95,.2,`#fff1cf`,0),this.plain(`tailLamp`,`#52100a`,.8,0,`#ff1c08`,.4),this.plain(`indicator`,`#6e3c08`,.8,0,`#ff8a10`,0),this.plain(`tube`,`#c8ccc0`,.5,0,`#e6f2d8`,1.3),this.mapped(`cloth`,`leather`,`#8f7a5c`,{tile:3,gloss:.4,bump:.5})}tuft(){let{c:e,g:t}=rh(256,256),n=5,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;t.fillStyle=`rgba(62,64,34,0.004)`,t.fillRect(0,0,256,256);for(let e=0;e<46;e++){let e=96+r()*64,n=80+r()*160,i=(e-128)*1.5+(r()-.5)*90,a=60+r()*60;t.strokeStyle=`rgb(${a*(r()>.7?1.05:.78)},${a},${a*.5})`,t.lineWidth=2+r()*2.2,t.lineCap=`round`,t.beginPath(),t.moveTo(e,256),t.quadraticCurveTo(e+i*.2,256-n*.6,e+i,256-n),t.stroke()}return e}setSnow(e){this.all.terrain.setParameter(`attSnow`,e)}setWet(e){this.all.road.setParameter(`attWet`,e),this.all.terrain.setParameter(`attWet`,e);for(let{m:t,dry:n}of this.wetOnes)t.gloss=n*(1+.55*e),t.update()}setWind(e,t,n){this.all.bough.setParameter(`attWind`,[e,t,n,.0011]),this.all.grass.setParameter(`attWind`,[e,t,n*1.6,.09])}glow(e,t){let n=this.all[e];Math.abs(n.emissiveIntensity-t)<.01||(n.emissiveIntensity=t,n.update())}static additive(e,t){return e.emissiveMap=t,e.opacityMap=t,e.opacityMapChannel=`a`,e.blendType=6,e.depthWrite=!1,e.useLighting=!1,e.useFog=!1,e.cull=0,e.update(),e}},g1=class{frame;brightness=1;app;camera;tint=new y(...A.look.tint);strain=0;saturation=.92;constructor(e,t,n){this.app=e,this.camera=t,this.frame=new tl(e,t.camera),this.apply(n)}apply(e){let t=this.frame;t.rendering.toneMapping=4,t.rendering.renderTargetScale=e.scale,t.rendering.samples=e.samples,t.rendering.sharpness=e.scale<1?.5:0,t.rendering.sceneColorMap=e.glassDrops,t.rendering.sceneDepthMap=e.volumetric>0,t.ssao.type=e.ssao?lr:cr,t.ssao.radius=.6,t.ssao.intensity=.55,t.ssao.samples=10,t.ssao.scale=.5,t.bloom.enabled=e.bloom,t.bloom.intensity=e.bloom?.035:0,t.bloom.blurLevel=8,t.vignette.enabled=!0,t.grading.enabled=!0;let n=t.volumetricFog;n.enabled=e.volumetric>0,n.light=null,n.localSpotLights=!0,n.localOmniLights=e.volumetric>40,n.localSteps=Math.max(4,e.volumetric),n.steps=8,n.scale=.5,n.anisotropy=.35,n.ambientIntensity=0,n.maxDistance=90,n.heightFalloff=0,n.extinction=.35,t.update()}setBrightness(e){this.brightness=e}update(e,t){let n=this.frame,r=n.volumetricFog;r.density=e,r.localIntensity=t,n.grading.brightness=this.brightness,n.grading.contrast=1.06,n.grading.saturation=this.saturation*(1-this.strain*.5),n.grading.tint=this.tint,n.vignette.inner=.5-this.strain*.2,n.vignette.outer=1.25-this.strain*.25,n.vignette.curvature=.5,n.vignette.intensity=.42+this.strain*.35,n.fringing.intensity=this.strain*14,n.update()}destroy(){this.frame.destroy(),this.app,this.camera}},_1=2048,e0=3072,t0=`"Mukta", "Nirmala UI", sans-serif`,Z=`"Mukta", Arial, sans-serif`,n0=`"Rozha One", "Mukta", serif`;function r0(e,t,n,r,i=1){let a=r*7919+3,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff;for(let r=0;r<26*i;r++){let r=o()*t,i=o()*n*.6,a=e.createLinearGradient(0,i,0,i+n*(.2+o()*.6));a.addColorStop(0,`rgba(70,38,18,${.12+o()*.22})`),a.addColorStop(1,`rgba(70,38,18,0)`),e.fillStyle=a,e.fillRect(r,i,1+o()*5,n)}for(let r=0;r<60*i;r++)e.fillStyle=`rgba(${o()>.5?`30,26,22`:`120,90,60`},${o()*.25})`,e.beginPath(),e.arc(o()*t,o()*n,o()*7,0,7),e.fill()}var Q=(e,t,n,r,i,a,o,s,c=`700`,l=`center`)=>{e.font=`${c} ${i}px ${a}`,e.fillStyle=o,e.textAlign=l,e.textBaseline=`middle`,e.fillText(t,n,r,s)},$=(e,t,n,r,i,a=512,o=160,s=1,c=1)=>({id:e,w:a,h:o,draw(e){e.fillStyle=r,e.fillRect(0,0,a,o),e.strokeStyle=i,e.lineWidth=6,e.strokeRect(9,9,a-18,o-18),Q(e,t,a/2,o*.36,o*.4,t0,i,a-44),Q(e,n,a/2,o*.74,o*.24,Z,i,a-44,`600`),r0(e,a,o,s,c)}}),i0=(e,t,n=`सूर्यगाँव`)=>({id:e,w:128,h:192,draw(e,r,i){e.fillStyle=`#e8e2d2`,e.fillRect(0,0,r,i),e.fillStyle=`#d9a514`,e.fillRect(0,0,r,i*.36),Q(e,n,r/2,i*.52,30,t0,`#1c1a17`,r-12),Q(e,t,r/2,i*.78,54,Z,`#1c1a17`,r-12),r0(e,r,i,t.length+5)}}),a0=(e,t,n,r,i,a)=>({id:e,w:512,h:112,draw(e,o,s){let c=e.createLinearGradient(0,0,0,s);c.addColorStop(0,r),c.addColorStop(1,`#1c1613`),e.fillStyle=c,e.fillRect(0,0,o,s),Q(e,t,o/2,s*.4,52,n0,i,o-30,`400`),Q(e,n,o/2,s*.8,22,Z,i,o-30,`500`),r0(e,o,s,a,1.3)}}),o0=[$(`depot`,`पहाड़ी परिवहन · कलसर डिपो`,`PAHARI PARIVAHAN · KALSAR DEPOT`,`#1f3d36`,`#eadfb8`,768,160,2),$(`bazaar`,`कलसर बाज़ार`,`KALSAR BAZAAR`,`#20497a`,`#f3efe2`,512,160,3),$(`dhunga`,`धुंगी`,`DHUNGI`,`#20497a`,`#f3efe2`,512,160,4),$(`viewpoint`,`देवी पॉइंट`,`DEVI POINT · 2,140 m`,`#20497a`,`#f3efe2`,512,160,5),$(`purana`,`पुराना मोड़`,`PURANA MOR`,`#34596b`,`#cfc7ae`,512,160,9,3.4),$(`suryagaon`,`सूर्यगाँव`,`SURYAGAON WELCOMES YOU`,`#20497a`,`#f3efe2`,512,160,7),$(`route`,`7N रात्रि सेवा`,`KALSAR · DHUNGI · SURYAGAON`,`#14130f`,`#ffb545`,768,128,1,.3),$(`slow`,`धीरे चलें`,`SLOW · SHARP BENDS`,`#e2b21c`,`#191713`,320,192,11),$(`horn`,`हॉर्न दें`,`BLOW HORN`,`#e2b21c`,`#191713`,320,192,12),$(`slide`,`भूस्खलन क्षेत्र`,`SLIDE ZONE · DO NOT STOP`,`#a83524`,`#f0e8d8`,384,192,13),$(`better`,`दुर्घटना से देर भली`,`BETTER LATE THAN NEVER`,`#e2b21c`,`#191713`,512,176,14),$(`home`,`घर पर कोई इंतज़ार कर रहा है`,`SOMEONE IS WAITING AT HOME`,`#e2b21c`,`#191713`,512,176,15),$(`stopped`,`आप रुके क्यों नहीं?`,`WHY DID YOU NOT STOP?`,`#e2b21c`,`#191713`,512,176,16,2.5),$(`tunnel1`,`सुरंग सं. 1 · 190 मी`,`TUNNEL No. 1 · 190 m · 1961`,`#4b4a45`,`#dcd6c6`,512,128,17,2),$(`tunnel2`,`सुरंग सं. 2 · 280 मी`,`TUNNEL No. 2 · 280 m · 1964`,`#4b4a45`,`#dcd6c6`,512,128,18,3),{id:`tunnel3`,w:512,h:128,draw(e,t,n){e.fillStyle=`#3a3936`,e.fillRect(0,0,t,n),r0(e,t,n,19,6)}},i0(`km11`,`11`),i0(`km10`,`10`),i0(`km9`,`9`),i0(`km8`,`8`),i0(`km7`,`7`),i0(`km6`,`6`),i0(`km5`,`5`),i0(`km4`,`4`),i0(`km0`,`0`),i0(`km1998`,`1998`),i0(`kmWait`,`--`,`रुको`),a0(`chai`,`नेगी टी स्टॉल`,`NEGI TEA STALL · SINCE 1971`,`#7b2a1c`,`#ffe0a0`,21),a0(`kirana`,`कमल किराना भंडार`,`KAMAL GENERAL STORE`,`#1c5a4a`,`#fff0c8`,22),a0(`tailor`,`दर्ज़ी · लेडीज़ जेंट्स`,`HIMGIRI TAILORS`,`#3a2d6b`,`#ffe6d0`,23),a0(`dawa`,`दवाख़ाना`,`JEEVAN MEDICAL HALL`,`#e8e4d8`,`#a31d1d`,24),a0(`wool`,`ऊन और शॉल`,`PAHARI WOOL HOUSE`,`#6b2347`,`#ffe9c4`,25),a0(`repair`,`टायर पंचर`,`TYRE & RADIO REPAIR`,`#20304a`,`#ffd24a`,26),a0(`dhaba`,`शेर-ए-हिमालय ढाबा`,`HOT FOOD · ROOMS`,`#8a3a12`,`#fff2cc`,27),a0(`school`,`राजकीय विद्यालय सूर्यगाँव`,`GOVT. SCHOOL SURYAGAON`,`#d8cfae`,`#5b1d14`,28),{id:`notice`,w:384,h:512,draw(e,t,n){e.fillStyle=`#d8d0b8`,e.fillRect(0,0,t,n),Q(e,`सूचना`,t/2,46,48,n0,`#7d1f14`,t-30,`400`),[`Conductor on leave.`,`Driver to keep the ledger`,`himself until further notice.`,``,`7N dep. 11:40 pm. No delay.`,`Do not carry luggage on the`,`roof in rain.`,``,`- Depot Incharge, Kalsar`].forEach((n,r)=>Q(e,n,28,110+r*40,26,Z,`#26221c`,t-50,`500`,`left`)),r0(e,t,n,31,1.4)}},{id:`photo`,w:256,h:320,draw(e,t,n){e.fillStyle=`#4a3322`,e.fillRect(0,0,t,n),e.fillStyle=`#b9ae95`,e.fillRect(18,18,t-36,n-36);let r=e.createRadialGradient(t/2,130,8,t/2,140,90);r.addColorStop(0,`#6d6252`),r.addColorStop(.55,`#55493c`),r.addColorStop(1,`rgba(85,73,60,0)`),e.fillStyle=r,e.fillRect(30,30,t-60,190),e.fillStyle=`#4b4438`,e.beginPath(),e.ellipse(t/2,246,74,54,0,Math.PI,0),e.fill(),e.fillStyle=`#2a241d`,e.fillRect(18,252,t-36,50),Q(e,`D. RAWAT`,t/2,268,21,Z,`#d8cba8`,180),Q(e,`1959 – 1998`,t/2,290,17,Z,`#d8cba8`,180,`500`);for(let t=0;t<90;t++)e.fillStyle=`rgba(200,190,170,${.05+t%7*.02})`,e.beginPath(),e.arc(40+t*53%176,40+t*97%190,5+t%9,0,7),e.fill()}},{id:`portrait`,w:128,h:160,draw(e,t,n){e.fillStyle=`#3b2b1e`,e.fillRect(0,0,t,n),e.fillStyle=`#a89c84`,e.fillRect(9,9,t-18,n-18),e.fillStyle=`#574a3c`,e.beginPath(),e.arc(t/2,64,24,0,7),e.fill(),e.beginPath(),e.ellipse(t/2,132,38,36,0,Math.PI,0),e.fill(),r0(e,t,n,41)}},{id:`memorial`,w:384,h:512,draw(e,t,n){e.fillStyle=`#77736a`,e.fillRect(0,0,t,n),[`IN MEMORY OF`,`the passengers and driver`,`of the 7N night service`,`lost between the`,`third tunnel and Suryagaon`,`17 NOVEMBER 1998`].forEach((n,r)=>Q(e,n,t/2,64+r*42,r===0||r===5?32:27,`"Mukta", serif`,`#33302a`,t-50,`600`));for(let t=0;t<6;t++)e.fillStyle=`#4a463d`,e.fillRect(70,334+t*24,180+t*47%70,7);for(let n=0;n<260;n++)e.fillStyle=`rgba(${52+n%20},${66+n%24},34,${.35+n%5*.1})`,e.beginPath(),e.arc(n*71%t,318+n*37%190,5+n%13,0,7),e.fill()}},{id:`newspaper`,w:384,h:512,draw(e,t,n){e.fillStyle=`#c9bc98`,e.fillRect(0,0,t,n),Q(e,`THE HILL HERALD`,t/2,40,38,n0,`#1f1a14`,t-24,`400`),e.fillStyle=`#1f1a14`,e.fillRect(16,66,t-32,3),Q(e,`SURYAGAON BRIDGE OPENED`,t/2,96,26,Z,`#1f1a14`,t-28),e.fillStyle=`#7a7058`,e.fillRect(24,122,t-48,150),e.strokeStyle=`#3a342a`,e.lineWidth=6,e.beginPath(),e.moveTo(24,220),e.quadraticCurveTo(t/2,150,t-24,220),e.stroke();for(let t=0;t<8;t++)e.fillStyle=`rgba(40,34,26,.6)`,e.fillRect(26,290+t*15,156-t*31%30,5),e.fillRect(204,290+t*15,150-t*17%40,5);r0(e,t,n,51,2)}},{id:`ticket`,w:192,h:112,draw(e,t,n){e.fillStyle=`#d9b7a4`,e.fillRect(0,0,t,n),Q(e,`PAHARI PARIVAHAN`,t/2,18,15,Z,`#4a1f16`,t-12),Q(e,`HALF · CHILD`,t/2,44,24,Z,`#4a1f16`,t-12),Q(e,`SEAT 14`,t/2,72,24,Z,`#4a1f16`,t-12),Q(e,`17 NOV 1998`,t/2,97,16,Z,`#4a1f16`,t-12,`500`),r0(e,t,n,61,.6)}},{id:`ledger`,w:512,h:384,draw(e,t,n){e.fillStyle=`#d6c9a4`,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(120,60,50,.5)`;for(let n=0;n<12;n++)e.beginPath(),e.moveTo(10,66+n*26),e.lineTo(t-10,66+n*26),e.stroke();Q(e,`7N · 17 NOV`,t/2,34,28,Z,`#4a2f1c`,t),[[`5`,`G. Negi`,`14.00`],[`13`,`Kamla Devi`,`14.00`],[`14`,`Tara (half) - not boarded`,`7.00`],[`3`,`Const. Bisht`,`duty`],[`9`,`R.K. Saxena`,`14.00`],[`25`,`M. Anand`,`14.00`]].forEach((t,n)=>{let r=80+n*26;Q(e,t[0],40,r,22,`"Segoe Print", cursive`,`#5b3a22`,60,`400`),Q(e,t[1],80,r,21,`"Segoe Print", cursive`,`#5b3a22`,300,`400`,`left`),Q(e,t[2],450,r,21,`"Segoe Print", cursive`,`#5b3a22`,80,`400`)}),r0(e,t,n,71,.7)}},{id:`sheet`,w:384,h:512,draw(e,t,n){e.fillStyle=`#cfd0bd`,e.fillRect(0,0,t,n),Q(e,`ROUTE SHEET 7N`,t/2,36,32,Z,`#24221c`,t-20);let r=[[90,`Kalsar`],[160,`Dhungi`],[230,`Devi Point`],[380,`Suryagaon`]];e.strokeStyle=`#24221c`,e.lineWidth=4,e.beginPath(),e.moveTo(70,90),e.lineTo(70,380),e.stroke();for(let[t,n]of r)e.fillStyle=`#24221c`,e.beginPath(),e.arc(70,t,9,0,7),e.fill(),Q(e,n,96,t,28,Z,`#24221c`,260,`600`,`left`);for(let t of[272,304])e.strokeRect(56,t-9,28,18),Q(e,`tunnel`,96,t,20,Z,`#4a473c`,200,`500`,`left`);e.strokeStyle=`rgba(40,40,44,.85)`,e.lineWidth=7,e.strokeRect(50,330,42,20),e.beginPath(),e.moveTo(44,356),e.lineTo(104,326),e.stroke(),r0(e,t,n,81,.6)}},$(`depotAgain`,`कलसर डिपो  0`,`KALSAR DEPOT · 0 km`,`#20497a`,`#f3efe2`,512,160,91,1.6),$(`neverHere`,`7N · 17 NOV`,`NOT YET ARRIVED`,`#20497a`,`#f3efe2`,512,160,92,2.6),$(`names`,`नेगी · कमला · बिष्ट · सक्सेना`,`NEGI · KAMLA · BISHT · SAXENA`,`#e2b21c`,`#191713`,512,176,93,2),{id:`ticketEnd`,w:112,h:208,draw(e,t,n){e.fillStyle=`#dccfae`,e.fillRect(0,0,t,n),Q(e,`PAHARI`,t/2,22,17,Z,`#33261a`,t-8),Q(e,`PARIVAHAN`,t/2,40,15,Z,`#33261a`,t-8),Q(e,`SEAT 14`,t/2,78,25,Z,`#33261a`,t-8),Q(e,`TO:`,t/2,112,18,Z,`#33261a`,t-8),e.fillStyle=`#33261a`;for(let t=0;t<9;t++)e.fillRect(12+t*8,128+t*4,60-t*5,5);Q(e,`17 NOV`,t/2,190,17,Z,`#33261a`,t-8)}},{id:`livery`,w:1024,h:96,draw(e,t,n){e.clearRect(0,0,t,n),Q(e,`पहाड़ी परिवहन सेवा`,t*.27,n*.52,62,n0,`#f2e3b4`,480,`400`),Q(e,`PAHARI PARIVAHAN SEVA`,t*.76,n*.54,38,Z,`#f2e3b4`,470)}},{id:`plate`,w:256,h:64,draw(e,t,n){e.fillStyle=`#e6b41e`,e.fillRect(0,0,t,n),Q(e,`PP 07 N 1998`,t/2,n/2+2,36,Z,`#17140f`,t-16)}},{id:`exit`,w:256,h:64,draw(e,t,n){e.fillStyle=`#7d1f14`,e.fillRect(0,0,t,n),Q(e,`चालक से बात न करें`,t/2,n/2,27,t0,`#f0e4c4`,t-14,`600`)}},{id:`seatNo`,w:256,h:64,draw(e,t,n){e.fillStyle=`#e9e0c6`,e.fillRect(0,0,t,n),Q(e,`13    14`,t/2,n/2+2,40,Z,`#22201a`,t-14)}}],s0=e=>{let t=e.kind===`ledger`,n=t?512:384,r=t?384:e.kind===`photo`?480:512,i=e.kind===`stone`,a=i?`#33302a`:`#2b2118`;return{id:e.id,w:n,h:r,draw(o){o.fillStyle=i?`#77736a`:e.kind===`photo`?`#b9ae95`:e.kind===`drawing`?`#e8e2d0`:`#d3c7a4`,o.fillRect(0,0,n,r),e.kind===`drawing`?function(e,t,n,r){e.lineWidth=5,e.lineCap=`round`,e.strokeStyle=`#2a2a33`;let i=(t,n,r)=>{e.beginPath(),e.arc(t,n-52*r,13*r,0,7),e.moveTo(t,n-38*r),e.lineTo(t,n),e.lineTo(t-13*r,n+34*r),e.moveTo(t,n),e.lineTo(t+13*r,n+34*r),e.moveTo(t-20*r,n-22*r),e.lineTo(t+20*r,n-22*r),e.stroke()};r.forEach((a,o)=>{if(a===`bus`){e.strokeStyle=`#23508a`,e.strokeRect(60,150,230,100);for(let t=0;t<4;t++)e.strokeRect(76+t*52,166,36,32);e.beginPath(),e.arc(112,258,18,0,7),e.moveTo(256,258),e.arc(238,258,18,0,7),e.stroke(),e.strokeStyle=`#2a2a33`}else if(a===`girl`)e.strokeStyle=`#a3262b`,i(t-60,300,1),e.strokeStyle=`#2a2a33`;else if(a===`tall man`)i(t-70,280,2.1);else if(a===`road`)e.beginPath(),e.moveTo(10,340),e.lineTo(t-10,330),e.moveTo(10,400),e.lineTo(t-10,396),e.stroke();else if(a===`moon`)e.fillStyle=`#d8b13a`,e.beginPath(),e.arc(70,70,28,0,7),e.fill();else if(a===`water`){e.strokeStyle=`#2f6d9c`;for(let r=350;r<n-20;r+=20){e.beginPath();for(let n=10;n<t;n+=20)e.lineTo(n,r+(n%40?6:-6));e.stroke()}e.strokeStyle=`#2a2a33`}else if(a===`line`)for(let e=0;e<6;e++)i(50+e*55,330,.75);else Q(e,a,t/2,n-40-(r.length-1-o)*34,30,`"Mukta", cursive`,`#2a2a33`,t-30,`500`)})}(o,n,r,e.lines):(Q(o,e.title,n/2,42,e.title.length>22?24:31,e.kind===`paper`?n0:Z,a,n-28,e.kind===`paper`?`400`:`700`),o.fillStyle=a,o.fillRect(24,68,n-48,2),e.lines.forEach((s,c)=>Q(o,s,t?26:30,98+c*Math.min(34,(r-130)/e.lines.length),t?21:23,i?`"Mukta", serif`:Z,a,n-52,`500`,`left`))),r0(o,n,r,e.id.length*13+e.lines.length,1.2)}}},c0=[`bazaar`,`dhunga`,`viewpoint`,`purana`,`suryagaon`,`home`,`stopped`,`tunnel1`,`tunnel2`,`tunnel3`,`notice`,`memorial`,`newspaper`,`ticket`,`ledger`,`sheet`,`depotAgain`,`neverHere`,`names`,`photo`],l0=()=>{let e=[...A.boards.map((e,t)=>$(e.id,e.hi,e.en,e.bg??`#20497a`,e.fg??`#f3efe2`,e.w??512,e.h??160,100+t,e.worn??1.4)),...A.pages.map(s0)],t=new Set(e.map(e=>e.id));return[...o0.filter(e=>!t.has(e.id)&&(A.number===1||!c0.includes(e.id))).map(e=>e.id===`route`?$(`route`,A.look.route[0],A.look.route[1],`#14130f`,`#ffb545`,768,128,1,.3):e.id===`plate`?{...e,draw(e,t,n){e.fillStyle=`#e6b41e`,e.fillRect(0,0,t,n),Q(e,A.look.number,t/2,n/2+2,36,Z,`#17140f`,t-16)}}:e),...e]},u0=class{texture;sheet;rects=new Map;sizes=new Map;draw(e,t){let{c:n,g:r}=rh(_1,e0);this.sheet=n;let i=0,a=0,o=0;for(let e of l0().sort((e,t)=>t.h-e.h||t.w-e.w)){if(i+e.w>_1&&(i=0,a+=o+4,o=0),a+e.h>e0)throw Error(`The sign sheet is full`);r.save(),r.beginPath(),r.rect(i,a,e.w,e.h),r.clip(),r.translate(i,a),e.draw(r,e.w,e.h),r.restore(),this.rects.set(e.id,[(i+1.5)/_1,(a+e.h-1.5)/e0,(i+e.w-1.5)/_1,(a+1.5)/e0]),this.sizes.set(e.id,[e.w,e.h]),i+=e.w+4,o=Math.max(o,e.h)}this.texture=nh(e,n,`signs`,{srgb:!0,aniso:t})}crop(e){let t=this.rect(e),[n,r]=this.sizes.get(e),{c:i,g:a}=rh(n,r);return a.drawImage(this.sheet,t[0]*_1,t[3]*e0,(t[2]-t[0])*_1,(t[1]-t[3])*e0,0,0,n,r),i}has(e){return this.rects.has(e)}rect(e){let t=this.rects.get(e);if(!t)throw Error(`Unknown sign: ${e}`);return t}},d0=class{app;renderer;materials;signs=new u0;textures;world;bus;sky;weather=new l_;rain;lamps;picture;camera;moon;quality;qualityName;layers={mirrorOnly:0,directOnly:0,glass:0};time=0;covered=0;dimmer=1;air=1;deep=0;wetShown=-1;route;canvas;constructor(e,t,n){this.canvas=e,this.route=t,this.qualityName=n,this.quality=lp[n]}async start(e,t){let{app:n,renderer:r}=await ir(this.canvas,e);this.app=n,this.renderer=r;let i=this.quality;t(.05,`Pictures`),this.textures=new oh(n.graphicsDevice,`./`),await Promise.all([this.textures.load(i.textureSize,i.anisotropy,e=>t(.05+e*.45,`Pictures`)),...[`400 40px "Rozha One"`,`700 40px "Mukta"`,`500 40px "Mukta"`].map(e=>document.fonts.load(e,`पहाड़ी Aa`).catch(()=>[]))]),this.signs.draw(n.graphicsDevice,i.anisotropy),t(.55,`Materials`),this.materials=new h1(this.textures,this.signs);let a=n.scene.layers,o=new m({name:`MirrorOnly`}),s=new m({name:`DirectOnly`}),c=new m({name:`Glass`});a.insertOpaque(o,1),a.insertTransparent(o,1),a.insertOpaque(s,1),a.insertTransparent(s,1);let l=a.getTransparentIndex(a.getLayerById(0))+1;a.insertOpaque(c,l),a.insertTransparent(c,l+1),this.layers={mirrorOnly:o.id,directOnly:s.id,glass:c.id};let u=n.scene.lighting;u.shadowsEnabled=i.shadows>0,u.shadowAtlasResolution=2048,u.cookiesEnabled=!1,u.maxLightsPerCell=14,u.cells=new T(14,5,22),u.shadowType=0,n.scene.fog.type=un,n.scene.ambientLight=new y(0,0,0),n.scene.exposure=1,this.camera=new B(`eye`,n),this.camera.addComponent(`camera`,{fov:66,nearClip:.06,farClip:700,clearColor:new y(0,0,0),layers:[0,2,s.id,c.id]}),n.root.addChild(this.camera),this.moon=new B(`moon`,n),this.moon.addComponent(`light`,{type:`directional`,color:new y(.62,.74,1),intensity:.1,castShadows:!1,layers:[0,o.id,s.id]}),this.moon.setEulerAngles(42,28,0),n.root.addChild(this.moon),this.sky=new s_(n),this.lamps=new mg(n,n.root,i.lamps),this.world=new l1(n,this.route,this.materials,this.signs,this.lamps,i),t(.62,`The bus`),await this.breathe(),this.bus=new fg(n,this.materials,this.signs,this.layers,i),this.rain=new n_(n,i.rain),this.rain.entity.render.layers=[c.id],this.picture=new g1(n,this.camera,i),t(.7,`The road`)}breathe(){return new Promise(e=>setTimeout(e,0))}async prepare(e,t){this.world.look(e);let n=Math.max(1,this.world.pending);for(;this.world.pending;)this.world.work(24),t(1-this.world.pending/n),await this.breathe()}second=null;follower(){return this.second??=new pg(this.app,this.materials,this.signs,!1)}setQuality(e){this.qualityName=e;let t=this.quality=lp[e];this.world.setQuality(t),this.bus.setQuality(t),this.picture.apply(t),this.app.scene.lighting.shadowsEnabled=t.shadows>0,this.rain.destroy(),this.rain=new n_(this.app,t.rain),this.rain.entity.render.layers=[this.layers.glass]}update(e,t,n,r,i){this.time+=e;let a=this.weather,o=a.now;a.update(e),this.covered=this.route.inTunnel(t.s);let s=1-this.covered,c=this.app.scene,l=o.dawn,u=k(1,.75,this.covered),d=(this.quality.volumetric?1:2.3)*(1+a.flash*9*s),f=this.deep;c.fog.density=k(o.fog*u*this.air,.34,f),c.fog.color=new y(k(o.colour[0]*d*k(1,.25,this.covered),.008,f),k(o.colour[1]*d*k(1,.25,this.covered),.06,f),k(o.colour[2]*d*k(1,.25,this.covered),.048,f)).gamma(),c.skyboxIntensity=k(o.sky*6,o.sky*2.2,l)*k(1,.07,this.covered)*this.dimmer;let p=this.moon.light;p.intensity=(o.moon*2.4+a.flash*2.6+l*2.2)*s,p.color=l>.4?new y(1,.72,.48):new y(.62,.74,1),this.moon.setEulerAngles(k(42,78,l),k(28,48,l),0),this.sky.set({dawn:o.dawn,flash:a.flash,cloud:o.cloud,murk:o.murk,fog:o.colour}),this.sky.update(r,e),Math.abs(a.wet-this.wetShown)>.015&&(this.wetShown=a.wet,this.materials.setWet(+a.wet));let m=a.windVector;this.materials.setWind(m[0],m[1],this.time),this.lamps.update(r,e),this.world.update(t.s,r);let h=this.bus.headlight;this.rain.update(e,r,o.rain*(this.covered>.92?0:1),m,.011+a.flash*.4,this.bus.root.getWorldTransform().clone().invert(),{...h,power:.5*this.bus.lampPower});let g=this.bus.glass.update(e,o.rain*s*(A.look.snow?.3:1),n.wipers,i,.5+n.cabin*2.4+o.dawn*6);return this.picture.update(o.haze*k(1,.8,this.covered)*this.air,1),{wiperTurned:g.turned}}},f0=class{data;clips={};fps=12;async load(e){let[t,n]=await Promise.all([fetch(`${e}assets/models/moves.json`).then(e=>e.json()),fetch(`${e}assets/models/moves.bin`).then(e=>e.arrayBuffer())]);this.clips=t.clips,this.fps=t.fps,this.data=new DataView(n)}sample(e,t,n=!1){let r=this.clips[e],i=r.frames-1,a=n?Math.min(i,t*this.fps):i-Math.abs(i-t*this.fps%(2*i)),o=Math.min(i-1,Math.floor(a)),s=a-o,c=new Map;for(let e of r.tracks){let t=c.get(e.bone);if(t||c.set(e.bone,t={}),e.kind===`rotation`)t.r=this.rot(e.offset,o,s);else{let n=(t,n)=>this.data.getFloat32(e.offset+(t*3+n)*4,!0);t.t=[0,1,2].map(e=>n(o,e)*(1-s)+n(o+1,e)*s)}}return c}length(e){return(this.clips[e].frames-1)/this.fps}rot(e,t,n){let r=(t,n)=>this.data.getInt16(e+(t*4+n)*2,!0)/32767,i=[0,1,2,3].reduce((e,n)=>e+r(t,n)*r(t+1,n),0)<0?-1:1,a=[0,1,2,3].map(e=>r(t,e)*(1-n)+r(t+1,e)*i*n),o=Math.hypot(...a)||1;return{x:a[0]/o,y:a[1]/o,z:a[2]/o,w:a[3]/o}}},p0={agnes:{eyes:[[.7832,.188,.0181],[.7167,.188,.0181]],mouth:[.7475,.2571,.0264],ball:[.5925,.675,.5333,.6667],head:.6667},bisht:{eyes:[[.7866,.19,.0197],[.714,.1895,.0198]],mouth:[.7502,.2694,.0285],ball:[.5925,.675,.5333,.6667],head:.6667},chotu:{eyes:[[.7753,.2947,.6922],[.7045,.2947,.6772]],mouth:[.7499,.4039,.0293],ball:[.5925,.675,.8,1],head:1},driver:{eyes:[[.7897,.19,.0213],[.7106,.19,.0193]],mouth:[.7499,.2689,.0273],ball:[.5925,.675,.5333,.6667],head:.6667},dsouza:{eyes:[[.7866,.2855,.0234],[.714,.2855,.0234]],mouth:[.7502,.4044,.0377],ball:[.5925,.675,.8,1],head:1},dutta:{eyes:[[.7866,.1897,.0181],[.7167,.1897,.0164]],mouth:[.7499,.2698,.0306],ball:[.5925,.675,.5333,.6667],head:.6667},escort:{eyes:[[.7854,.19,.0184],[.714,.19,.0191]],mouth:[.7502,.2689,.028],ball:[.5925,.675,.5333,.6667],head:.6667},gopal:{eyes:[[.7895,.191,.0185],[.7106,.1917,.019]],mouth:[.7502,.2559,.0269],ball:[.5925,.675,.5333,.6667],head:.6667},hariram:{eyes:[[.7861,.1902,.0192],[.714,.1902,.0191]],mouth:[.7502,.2689,.028],ball:[.5925,.675,.5333,.6667],head:.6667},harish:{eyes:[[.7893,.2906,.0226],[.7087,.2874,.0245]],mouth:[.7499,.401,.0443],ball:[.5925,.675,.8,1],head:1},ira:{eyes:[[.7832,.188,.0153],[.7167,.1861,.0189]],mouth:[.7499,.2623,.0304],ball:[.5925,.675,.5333,.6667],head:.6667},kabir:{eyes:[[.7893,.2825,.0244],[.714,.285,.0248]],mouth:[.7499,.4037,.045],ball:[.56,.6375,.63,.8],head:1},kamla:{eyes:[[.7832,.1917,.0151],[.7138,.1924,.0166]],mouth:[.7499,.2701,.0249],ball:[.5925,.675,.5333,.6667],head:.6667},kapoor:{eyes:[[.7866,.1875,.02],[.7138,.19,.0199]],mouth:[.7502,.2694,.0285],ball:[.5925,.675,.5333,.6667],head:.6667},leela:{eyes:[[.7832,.1924,.0189],[.7184,.1912,.0161]],mouth:[.7499,.2647,.0272],ball:[.5925,.675,.5333,.6667],head:.6667},meher:{eyes:[[.7863,.1897,.0159],[.714,.1897,.017]],mouth:[.7446,.2669,.0263],ball:[.5925,.675,.5333,.6667],head:.6667},munni:{eyes:[[.7817,.2847,.0226],[.7175,.2847,.0224]],mouth:[.7499,.4051,.0354],ball:[.5925,.675,.8,1],head:1},noor:{eyes:[[.7863,.1897,.0187],[.7138,.19,.0187]],mouth:[.7499,.2647,.0301],ball:[.5925,.675,.5333,.6667],head:.6667},rohan:{eyes:[[.7863,.1902,.0189],[.7153,.19,.0185]],mouth:[.7499,.2689,.0283],ball:[.5925,.675,.5333,.6667],head:.6667},sahil:{eyes:[[.791,.2852,.0225],[.7089,.285,.0241]],mouth:[.7499,.4044,.0345],ball:[.5925,.675,.8,1],head:1},saxena:{eyes:[[.7846,.2877,.0279],[.7101,.2874,.0337]],mouth:[.7499,.4032,.0401],ball:[.5925,.675,.8,1],head:1},sunita:{eyes:[[.7863,.19,.0178],[.7167,.19,.0198]],mouth:[.7499,.2696,.029],ball:[.5925,.675,.5333,.6667],head:.6667},tara:{eyes:[[.7863,.1912,.0225],[.7143,.1924,.0223]],mouth:[.7472,.263,.0297],ball:[.5925,.675,.5333,.6667],head:.6667}},m0=new Set([`munni`,`chotu`]),h0=new Map,g0=new T(1,0,0),_0=new T(0,1,0),ev=new T(0,0,1),tv=new Map,nv=e=>tv.get(e).instantiateRenderEntity({castShadows:!1});async function rv(e,t,n){let r=new ce(n,`container`,{url:`${t}assets/models/${n}.glb`});e.assets.add(r),await new Promise((t,n)=>{r.once(`load`,()=>t()),r.once(`error`,e=>n(Error(String(e)))),e.assets.load(r)});let i=r.resource;return tv.set(n,i),i.instantiateRenderEntity({castShadows:!0})}var iv=class{root;sex;bones=new Map;moves;seed;time;stand=1;walk=0;phase=0;small=1;want={yaw:0,pitch:0,lean:0,bow:0,handToFace:0,raise:0,wave:0,wheel:0,reach:0};is={yaw:0,pitch:0,lean:0,bow:0,handToFace:0,raise:0,wave:0,wheel:0,reach:0};push={x:0,z:0};sway={x:0,z:0};frozen=!1;breath=1;glance={yaw:0,pitch:0,left:2};rnd;quick=1;fidget=1;materials=[];own=new Set;face={talk:0,gape:0,eyeYaw:0,eyePitch:0,lids:0,noBlink:!1};mouth={jaw:0,yaw:0,pitch:0};blink={next:2,t:9};dart={yaw:0,pitch:0,left:1};snap=0;twist=0;twisted=0;constructor(e,t,n,r,i){this.sex=n,this.moves=r,this.seed=i,this.rnd=j(i*131),this.time=this.rnd()*20,this.root=new B(`person`,e),this.root.addChild(t),t.forEach(e=>{(e.name.startsWith(`Bip01`)||e.name.startsWith(`Face_`))&&this.bones.set(e.name,e)});{let e=this.bones.get(`Bip01_Pelvis`)??this.bones.get(`Bip01`),t=(e?e.getPosition().y-this.root.getPosition().y:.93)/.93;t<.82&&(this.small=t)}for(let e of t.findComponents(`render`))for(let t of e.meshInstances)t.material.glossInvert=!1,t.material.gloss=.2,t.material.useMetalness=!0,t.material.metalness=0,t.material.update(),this.materials.push(t.material)}drown(e,t=1){for(let n of this.root.findComponents(`render`))for(let r of n.meshInstances){let n=this.own.has(r.material)?r.material:r.material.clone();this.own.add(n),n.diffuse=new y((1-.1*e)*t,(1-.06*e)*t,(1-.06*e)*t),n.gloss=.2+.22*e,this.dead&&(n.diffuseMap=this.dead),n.update(),r.material=n}}settle(){Object.assign(this.is,this.want),this.mouth.yaw=this.face.eyeYaw,this.mouth.pitch=this.face.eyePitch,this.mouth.jaw=this.face.gape*46,this.twisted=this.twist}dead=null;die(e,t){this.dead=function(e,t,n){let r=h0.get(t);if(r)return r;let i=n.getSource(),a=Math.min(1024,n.width),o=Math.round(a*n.height/n.width),{c:s,g:c}=rh(a,o),l=p0[t],u=j(t.length*77+5),d=e=>e*a,f=e=>e*o;c.filter=`grayscale(.55) brightness(.62) contrast(1.1)`,c.drawImage(i,0,0,a,o),c.save(),c.beginPath(),c.rect(a/2,0,a/2,f(l.head)),c.clip(),c.filter=`grayscale(.82) brightness(1.5) contrast(1.16)`,c.drawImage(i,0,0,a,o),c.filter=`none`,c.globalCompositeOperation=`multiply`,c.fillStyle=`#cfd8d0`,c.fillRect(a/2,0,a/2,f(l.head));let p=(e,t,n,r,i,a=1)=>{c.save(),c.translate(d(e),f(t)),c.scale(1,a);let o=c.createRadialGradient(0,0,n*.15,0,0,n);o.addColorStop(0,r.replace(`K`,String(i))),o.addColorStop(.55,r.replace(`K`,String(i*.72))),o.addColorStop(1,r.replace(`K`,`0`)),c.fillStyle=o,c.fillRect(-n,-n,2*n,2*n),c.restore()},m=m0.has(t)?.56:1,h=m0.has(t)?.72:1;for(let[e,t]of l.eyes)p(e,t,a*.052*m,`rgba(16,14,24,K)`,.94,.86),p(e,t+.02*m,a*.075*m,`rgba(40,36,60,K)`,.6*h,1.1);p(l.mouth[0],l.mouth[1],a*.055*m,`rgba(26,20,38,K)`,.85,.6),p(.75,l.mouth[1]-l.head*.03,a*.2,`rgba(70,86,96,K)`,.4*h,.8),c.globalCompositeOperation=`multiply`,c.lineCap=`round`;let g=(e,t,n,r,i)=>{for(let o=0;o<i;o++){let s=a*(.006+u()*.008),l=e+Math.cos(n)*s,d=t+Math.sin(n)*s;c.strokeStyle=`rgba(46,52,86,${.34+u()*.24})`,c.lineWidth=r*(1-o/(i+2)),c.beginPath(),c.moveTo(e,t),c.lineTo(l,d),c.stroke(),u()<.2&&i>4&&g(l,d,n+(u()-.5)*1.8,r*.6,Math.floor(i*.6)),e=l,t=d,n+=(u()-.5)*.75}};for(let[e,t]of[...l.eyes,l.mouth])for(let n=0;n<9;n++)g(d(e),f(t),u()*6.283,2.2,13);c.globalCompositeOperation=`source-over`,c.filter=`none`,c.restore();let[_,v,ee,y]=l.ball;c.fillStyle=`#020204`,c.fillRect(d(_),f(ee),d(v)-d(_),f(y)-f(ee));let te=nh(e.graphicsDevice,s,`dead ${t}`,{srgb:!0,aniso:4});return h0.set(t,te),te}(t,e,this.materials[0].diffuseMap)}setLayers(e){for(let t of this.root.findComponents(`render`))t.layers=e}bone(e){return this.bones.get(e)}set standing(e){this.stand=e}get standing(){return this.stand}set walking(e){this.walk=e}headPosition(){return this.bones.get(`Bip01_Head`).getPosition()}seatOffset(){return this.apply(this.moves.sample(`${this.sex}_sit`,0)),this.root.getWorldTransform().clone().invert().transformPoint(this.bones.get(`Bip01_Pelvis`).getPosition(),new T)}update(e){let t=+!this.frozen;this.time+=e*t;let n=`${this.sex}_sit`,r=`${this.sex}_idle`,i;if(this.stand<=.001)i=this.moves.sample(n,this.time);else if(this.stand>=.999)i=this.moves.sample(r,this.time);else{let e=this.moves.sample(n,this.time),t=this.moves.sample(r,this.time),a=this.stand*this.stand*(3-2*this.stand);i=new Map;for(let[n,r]of e){let e=t.get(n);i.set(n,{r:r.r&&e?.r?ae(r.r,e.r,a):r.r??e?.r,t:r.t&&e?.t?[0,1,2].map(t=>r.t[t]*(1-a)+e.t[t]*a):r.t??e?.t})}}if(this.apply(i),this.glance.left-=e*t,this.glance.left<=0){this.glance.left=1.4+this.rnd()*5;let e=this.rnd()>.45;this.glance.yaw=e?0:(this.rnd()-.5)*34*this.fidget,this.glance.pitch=e?0:(this.rnd()-.5)*12*this.fidget}let a=this.want,o=this.is,s=this.snap>0?this.snap:3.4*this.quick;o.yaw=C(o.yaw,O(a.yaw+this.glance.yaw*t,-88,88),s,e),o.pitch=C(o.pitch,O(a.pitch+this.glance.pitch*t,-42,34),s,e);for(let t of[`lean`,`bow`,`handToFace`,`raise`,`wave`,`wheel`,`reach`])o[t]=C(o[t],a[t],2.6*this.quick,e);this.sway.x=C(this.sway.x,O(this.push.x*3.1,-15,15),3.2,e),this.sway.z=C(this.sway.z,O(this.push.z*3.4,-13,13),3.2,e);let c=this.frozen?0:M(this.time*.35,this.seed*7)*1.6,l=Math.sin(this.time*1.55+this.seed)*this.breath*t;if(this.turn(`Bip01_Spine`,this.sway.x+c*.5,-(this.sway.z+o.lean*.45+o.bow*.4),0),this.turn(`Bip01_Spine1`,0,-(o.lean*.4+o.bow*.35)+l*.55,-o.yaw*.1),this.turn(`Bip01_Spine2`,0,-(o.lean*.15+o.bow*.25)+l*.8,-o.yaw*.16),this.turn(`Bip01_Neck`,-this.sway.x*.45,this.sway.z*.35+o.pitch*.4+o.lean*.35,-o.yaw*.26),this.turn(`Bip01_Head`,-this.sway.x*.35-o.yaw*.05,this.sway.z*.3+o.pitch*.6-o.bow*.3+o.lean*.3-l*.4,-o.yaw*.46),o.handToFace>.02){let e=o.handToFace;this.aim(`Bip01_R_UpperArm`,new T(.18,-.72,-.62),e),this.aim(`Bip01_R_Forearm`,new T(-.34,.86,-.12),e)}if(o.wheel>.02)for(let[e,t]of[[`R`,1],[`L`,-1]])this.aim(`Bip01_${e}_UpperArm`,new T(.2*t,-.62,-.72),o.wheel),this.aim(`Bip01_${e}_Forearm`,new T(-.12*t,.22,-.95),o.wheel);if(o.reach>.02)for(let[e,t]of[[`R`,1],[`L`,-1]])this.aim(`Bip01_${e}_UpperArm`,new T(.16*t,.02,-.98),o.reach),this.aim(`Bip01_${e}_Forearm`,new T(-.2*t,.05,-.97),o.reach);if(o.raise>.02){let e=o.raise,t=Math.sin(this.time*3.1)*o.wave;this.aim(`Bip01_R_UpperArm`,new T(.55+t*.35,.42,-.55),e),this.aim(`Bip01_R_Forearm`,new T(.12+t*.75,.94,-.25),e)}this.twisted=C(this.twisted,this.twist,7,e),Math.abs(this.twisted)>.2&&(this.turn(`Bip01_Neck`,this.twisted*.35,0,0),this.turn(`Bip01_Head`,this.twisted*.65,0,0)),this.moveFace(e,t),this.walk>.02&&this.stride(e)}moveFace(e,t){let n=this.face,r=this.mouth;for(let e of[`Face_Jaw`,`Face_EyeL`,`Face_EyeR`,`Face_LidL`,`Face_LidR`])this.bones.get(e)?.setLocalRotation(0,0,0,1);r.jaw=C(r.jaw,Math.max(n.talk*15,n.gape*46),n.talk>.02?26:9,e),r.jaw>.15&&this.turn(`Face_Jaw`,0,-r.jaw,0),this.dart.left-=e*t,this.dart.left<=0&&(this.dart.left=.5+this.rnd()*2.6,this.dart.yaw=n.noBlink?0:(this.rnd()-.5)*9,this.dart.pitch=n.noBlink?0:(this.rnd()-.5)*5);let i=O((this.want.yaw-this.is.yaw)*.6,-24,24);r.yaw=C(r.yaw,O(n.eyeYaw+this.dart.yaw+i,-34,34),30,e),r.pitch=C(r.pitch,O(n.eyePitch+this.dart.pitch,-20,20),30,e);for(let e of[`Face_EyeL`,`Face_EyeR`])this.turn(e,0,r.pitch,-r.yaw);this.blink.next-=e*t,this.blink.t+=e,this.blink.next<=0&&(this.blink.next=n.noBlink?3:1.6+this.rnd()*4.4,n.noBlink||(this.blink.t=0));let a=Math.max(n.lids,this.blink.t<.17?Math.sin(Math.PI*this.blink.t/.17):0,O(-r.pitch*.02,0,.3));if(a>.02)for(let e of[`Face_LidL`,`Face_LidR`])this.turn(e,0,-a*34,0)}stride(e){this.phase+=e*this.walk*3.9;let t=Math.sin(this.phase),n=Math.min(1,this.walk/.7),r=e=>Math.max(0,Math.sin(e+1.9))*46*n+5;for(let[e,i]of[[`L`,t],[`R`,-t]])this.turn(`Bip01_${e}_Thigh`,0,i*25*n,0),this.turn(`Bip01_${e}_Calf`,0,-r(e===`L`?this.phase:this.phase+Math.PI),0),this.turn(`Bip01_${e}_UpperArm`,0,-i*17*n,0),this.turn(`Bip01_${e}_Forearm`,0,9*n,0);this.turn(`Bip01_Spine`,Math.cos(this.phase)*1.4*n,-2*n,t*3*n)}apply(e){for(let[t,n]of e){let e=this.bones.get(t);e&&(n.r&&e.setLocalRotation(n.r.x,n.r.y,n.r.z,n.r.w),n.t&&e.setLocalPosition(n.t[0]*this.small,n.t[1]*this.small,n.t[2]*this.small))}}q=new s;q2=new s;turn(e,t,n,r){let i=this.bones.get(e);if(!i||!t&&!n&&!r)return;let a=this.root.getRotation(),o=this.q.setFromAxisAngle(_0,r);o.mul(this.q2.setFromAxisAngle(g0,-n)),o.mul(this.q2.setFromAxisAngle(ev,t));let c=new s().mul2(a,o).mul(a.clone().invert());i.setRotation(c.mul(i.getRotation()))}aim(e,t,n){let r=this.bones.get(e),i=r?.children.find(e=>e.name.startsWith(`Bip01`));if(!r||!i)return;let a=this.root.getRotation().transformVector(new T(-t.x,t.y,-t.z).normalize(),new T),o=new T().sub2(i.getPosition(),r.getPosition()).normalize(),c=new T().cross(o,a),l=c.length();if(l<1e-4)return;let u=Math.atan2(l,o.dot(a))*180/Math.PI;r.setRotation(new s().setFromAxisAngle(c.mulScalar(1/l),u*n).mul(r.getRotation()))}handPosition(){return this.bones.get(`Bip01_R_Hand`).getPosition()}},av=e=>Math.max(-20,Math.min(20,e)),ov=class{actors=new Map;man;lantern;flag;lampLight;manPlace=`gone`;manAt=P();manFade=0;frozen=!1;fog;fogMat;fogged=0;time=0;manGreets=!0;moves;over=new Map;speech=new Map;extras=new Set;born=20;onSeated=null;onStep=null;stepLeft=0;app;bus;route;layers;m;constructor(e,t,n,r,i){this.app=e,this.bus=t,this.route=n,this.layers=r,this.m=i}async load(e,t){let n=this.moves=new f0,r=0,i=dn.length+1+A.bodies.length,a=e=>(t(++r/i),e),[,o,...s]=await Promise.all([n.load(e),(A.stranger,Promise.resolve(null)),...dn.map(t=>rv(this.app,e,A.models[t.id]??t.id).then(a))]);for(let t of[`driver`])(await rv(this.app,e,t)).destroy(),a(0);dn.forEach((e,t)=>{let r=new iv(this.app,s[t],e.sex,n,t+1);r.fidget=e.nerve,this.app.root.addChild(r.root);let i=r.seatOffset();r.root.enabled=!1,this.actors.set(e.id,{id:e.id,person:r,mode:`hidden`,path:[],leg:0,pos:P(),turn:0,offset:P(i.x,i.y,i.z),gesture:`lookWindow`,hold:0,habit:t*1.7,delay:0,leaving:!1})}),this.man=new iv(this.app,o??nv(A.models[dn[0].id]??dn[0].id),`m`,n,9),this.app.root.addChild(this.man.root),this.man.root.enabled=!1,this.props()}props(){let e=new sp;e.lathe(`steel`,[[.001,0],[.07,0],[.072,.03],[.05,.05],[.05,.055]],16),e.lathe(`lampWarm`,[[.02,.06],[.034,.1],[.018,.16],[.001,.19]],12),e.lathe(`steel`,[[.055,.2],[.05,.225],[.03,.25],[.001,.256]],16);for(let t=0;t<4;t++){let n=t*1.571+.4;e.tube(`steel`,[[Math.cos(n)*.058,.04,Math.sin(n)*.058],[Math.cos(n)*.058,.21,Math.sin(n)*.058]],.003,4)}e.tube(`steel`,[[-.05,.22,0],[-.045,.3,0],[0,.335,0],[.045,.3,0],[.05,.22,0]],.003,5),this.lantern=e.build(this.app,this.m.all,`lantern`),this.lampLight=new B(`lantern light`,this.app),this.lampLight.addComponent(`light`,{type:`omni`,color:new y(1,.62,.26),intensity:0,range:15,falloffMode:1,castShadows:!1,volumetricScattering:1}),this.lampLight.setLocalPosition(0,.12,0),this.lantern.addChild(this.lampLight),this.app.root.addChild(this.lantern),this.lantern.enabled=!1;let t=new sp;t.tint([.75,.05,.03],()=>{let e=Array.from({length:6},(e,t)=>Array.from({length:6},(e,n)=>({p:[.09*n,-.075*t,Math.sin(n*1.4+t*.5)*.02*n],u:n,v:t})));t.grid(`flower`,e),t.grid(`flower`,e,!0)}),t.tube(`wood`,[[0,.05,0],[0,-.75,0]],.011,6),this.flag=t.build(this.app,this.m.all,`flag`),this.app.root.addChild(this.flag),this.flag.enabled=!1;let{c:n,g:r}=rh(256,256),i=r.createRadialGradient(120,140,10,128,128,126);i.addColorStop(0,`rgba(255,255,255,1)`),i.addColorStop(.45,`rgba(255,255,255,.75)`),i.addColorStop(1,`rgba(255,255,255,0)`),r.fillStyle=i,r.fillRect(0,0,256,256),r.globalCompositeOperation=`destination-out`,r.lineWidth=5,r.lineCap=`round`,r.strokeStyle=`rgba(0,0,0,.8)`;for(let e of[92,116])r.beginPath(),r.moveTo(e,120),r.lineTo(e+3,176),r.stroke();let a=nh(this.app.graphicsDevice,n,`breath`),o=this.fogMat=new f;o.diffuse=new y(0,0,0),o.emissive=new y(.62,.68,.72),o.emissiveMap=a,o.opacityMap=a,o.opacityMapChannel=`a`,o.blendType=6,o.depthWrite=!1,o.useLighting=!1,o.opacity=0,o.update();let s=new sp;s.quad(`fog`,[0,-.21,-.24],[0,-.21,.24],[0,.21,.24],[0,.21,-.24]),s.quad(`fog`,[0,-.21,.24],[0,-.21,-.24],[0,.21,-.24],[0,.21,.24],[1,1,0,0]),this.fog=s.build(this.app,{fog:o},`breath`,{castShadows:!1});let c=am(et(A.breath??``)?.seat??17);this.fog.setLocalPosition(-1.1,2.08,c.z-.12),this.bus.addChild(this.fog),this.fog.enabled=!1}waitPlace(e){let t=cl.find(t=>t.boards.includes(e));if(!t)return null;let n=this.route.mark(t.mark)+(t.from+t.to)/2-2+t.boards.indexOf(e)*1.5,r=t.id===`viewpoint`;return{at:this.route.level(n,r?10.2:-5.4-t.boards.indexOf(e)*.5),heading:this.route.at(n).h+(r?-Math.PI/2:Math.PI/2)}}sync(e){for(let[t,n]of this.actors){let r=e.passengers[t].state;r===`absent`||r===`left`?this.hide(n):r===`waiting`||r===`boarding`?this.wait(n):n.mode!==`seated`&&n.mode!==`sitting`&&this.seat(n)}}state(e,t){let n=this.actors.get(e);t===`waiting`?this.wait(n):t===`boarding`?this.board(n):t===`absent`||t===`left`?this.hide(n):(n.mode===`hidden`||n.mode===`waiting`||n.mode===`gone`)&&this.seat(n)}hide(e){e.mode=`hidden`,e.person.root.enabled=!1}wait(e){let t=this.waitPlace(e.id);t&&(this.app.root.addChild(e.person.root),e.person.root.enabled=!0,e.mode=`waiting`,e.person.standing=1,e.person.walking=0,e.person.push={x:0,z:0},e.person.root.setPosition(t.at.x,t.at.y+.03,t.at.z),e.person.root.setEulerAngles(0,180-t.heading*180/Math.PI,0))}seat(e){let t=am(et(e.id).seat);this.bus.addChild(e.person.root),e.person.root.enabled=!0,e.mode=`seated`,e.person.standing=0,e.person.walking=0,e.turn=0,e.pos=P(t.x+e.offset.x,rm+.075-e.offset.y,t.z+.06+e.offset.z),this.place(e),e.leaving=!1}place(e){e.person.root.setLocalPosition(e.pos.x,e.pos.y,e.pos.z),e.person.root.setLocalEulerAngles(0,180-e.turn,0)}board(e){e.mode!==`waiting`&&this.wait(e);let t=this.bus.getWorldTransform().clone().invert().transformPoint(e.person.root.getPosition()),n=am(et(e.id).seat),r=(K.from+K.to)/2,i=t.y;this.bus.addChild(e.person.root),e.pos=P(t.x,t.y,t.z),e.path=[...t.x>0?[P(1.9,i,-6.4),P(-1.7,i,-6.2)]:[],P(-1.75,i,r),P(-1.12,i+.1,r),P(-.82,.64,r),P(-.6,H,-3.42),P(-.02,H,-2.95),P(-.02,H,n.z-.2)],e.leg=0,e.mode=`walking`,e.leaving=!1,e.delay=cl.find(t=>t.boards.includes(e.id)).boards.indexOf(e.id)*2.6}leave(e,t,n,r){let i=this.actors.get(e);if(i.mode===`hidden`){r?.();return}let a=(K.from+K.to)/2;i.leaving=!0,i.after=r,i.delay=t,i.path=[P(-.02,H,i.pos.z-.35),P(-.02,H,-2.95),P(-.6,H,-3.42),P(-.82,.64,a),P(-1.75,.02,a),...n],i.leg=0,i.mode=`walking`,i.person.standing=0}standAt(e,t,n){let r=this.actors.get(e);this.app.root.addChild(r.person.root),r.person.root.enabled=!0,r.mode=`posing`,r.person.standing=1,r.person.walking=0,r.person.push={x:0,z:0},r.person.want.yaw=0,r.person.want.pitch=-8,r.person.root.setPosition(t.x,t.y+.02,t.z),r.person.root.setEulerAngles(0,180-n*180/Math.PI,0)}release(e){this.hide(this.actors.get(e))}extra(e,t){let n=new iv(this.app,nv(e),t,this.moves,this.born++);return this.app.root.addChild(n.root),n.root.enabled=!1,this.extras.add(n),n}drop(e){this.extras.delete(e),e.root.destroy()}sit(e,t){let n=e.seatOffset(),r=typeof t==`number`?(({x:e,z:t})=>P(e,rm+.075,t+.06))(am(t)):t;this.bus.addChild(e.root),e.standing=0,e.walking=0,e.root.setLocalPosition(r.x+n.x,r.y-n.y,r.z+n.z),e.root.setLocalEulerAngles(0,180,0)}standIn(e,t,n){this.bus.addChild(e.root),e.standing=1,e.walking=0,e.root.setLocalPosition(t.x,t.y,t.z),e.root.setLocalEulerAngles(0,180-n,0)}standOn(e,t,n){this.app.root.addChild(e.root),e.standing=1,e.root.setPosition(t.x,t.y,t.z),e.root.setEulerAngles(0,180-n*180/Math.PI,0)}reseat(e){let t=this.actors.get(e);t.mode===`seated`&&this.seat(t)}show(e,t){let n=this.actors.get(e);n.mode===`seated`&&(n.person.root.enabled=t)}static towards(e,t){let n=t.x-e.x,r=t.z-e.z;return{yaw:Math.atan2(n,-r)*180/Math.PI,pitch:Math.atan2(t.y-e.y,Math.hypot(n,r))*180/Math.PI}}headAt(e){let t=am(et(e).seat);return P(t.x,H+1.18,t.z)}gesture(e,t){let n=this.actors.get(e);n&&(n.gesture=t,n.hold=4.2)}person(e){return this.actors.get(e).person}aboard(e){return this.actors.get(e).mode===`seated`}get boarding(){return[...this.actors.values()].some(e=>e.mode===`walking`||e.mode===`sitting`)}showMan(e,t,n=0,r){if(!A.stranger)return;this.manPlace=e;let i=e!==`gone`,a=e===`road`;if(this.man.root.enabled=this.lantern.enabled=this.flag.enabled=i,!i)return;let o=r===void 0?a?[0]:[this.layers.mirrorOnly]:[r];this.man.setLayers(o);for(let e of[this.lantern,this.flag])e.render.layers=o;this.man.standing=1,this.manFade=0,this.lampLight.light.layers=o,a&&t?(this.app.root.addChild(this.man.root),this.man.root.setPosition(t.x,t.y,t.z),this.man.root.setEulerAngles(0,180-n*180/Math.PI,0),this.manAt=t):(this.bus.addChild(this.man.root),this.man.root.setLocalPosition(0,H,e===`far`?3.7:e===`near`?.2:-2.2),this.man.root.setLocalEulerAngles(0,180,0))}get manPosition(){return this.manAt}update(e,t,n,r){this.time+=e;let i={x:-t.accel.x,z:t.accel.z*-1};for(let t of this.actors.values()){if(!t.person.root.enabled)continue;let a=t.person,o=t.mode===`seated`;a.frozen=this.frozen&&o,a.push=t.mode===`waiting`||t.mode===`posing`?{x:0,z:0}:{x:i.x,z:i.z};let s=n.passengers[t.id].fear,c=n.passengers[t.id].state;if(a.quick=.8+s*.012,a.face.talk=this.speech.get(t.id)?.()??0,a.breath=t.id===A.breath?1.9:.35+s*.004,t.mode===`walking`)this.walk(t,e);else if(t.mode===`sitting`){a.standing=Math.max(0,a.standing-e*1.15);let n=am(et(t.id).seat),r=1-a.standing,i=r*r*(3-2*r);t.pos.x=-.02+(n.x+t.offset.x+.02)*_(0,.75,r),t.pos.z=n.z-.2+(.26+t.offset.z)*i,t.pos.y=H+(rm+.075-t.offset.y-H)*i,t.turn=C(t.turn,0,5,e),this.place(t),r>=1&&(this.seat(t),this.onSeated?.(t.id))}this.attitude(t,e,c);let l=a.root.getPosition();Math.hypot(l.x-r.x,l.z-r.z)<60&&a.update(e)}this.man.root.enabled&&(this.man.face.talk=this.speech.get(`harish`)?.()??0,this.moveMan(e));for(let t of this.extras)t.root.enabled&&t.update(e);let a=!!A.breath&&this.aboard(A.breath);this.fogged=C(this.fogged,+!!a,.045,e),this.fog.enabled=this.fogged>.03,this.fog.enabled&&(this.fogMat.opacity=this.fogged*(.1+.022*Math.sin(this.time*1.55)),this.fogMat.update())}moveMan(e){let t=this.man;this.manFade=Math.min(1,this.manFade+e);let n=this.manPlace===`road`,r=n&&this.manGreets;t.want.raise=r?1:.55,t.want.wave=+!!r,t.want.yaw=0,t.want.pitch=n?6:-4,t.quick=1.4,t.breath=0,n||(t.want.wave=.25),t.update(e);let i=t.handPosition();this.lantern.setPosition(i.x,i.y-.33,i.z),this.lantern.setEulerAngles(0,0,Math.sin(this.time*2.3)*8),this.lampLight.light.intensity=(n?5.5:.5)*this.manFade*(.9+.1*Math.sin(this.time*17)*Math.sin(this.time*7.3));let a=t.bone(`Bip01_L_Hand`).getPosition();this.flag.setPosition(a.x,a.y+.02,a.z),this.flag.setEulerAngles(12,t.root.getEulerAngles().y+40,-16+Math.sin(this.time*1.7)*5)}walk(e,t){let n=e.person;if(e.delay>0){e.delay-=t,n.walking=0;return}if(e.leaving&&n.standing<1){n.standing=Math.min(1,n.standing+t*1.1);let r=n.standing*n.standing*(3-2*n.standing),i=am(et(e.id).seat);e.pos.y=(rm+.075-e.offset.y)*(1-r)+H*r,e.pos.x=(i.x+e.offset.x)*(1-_(.3,1,r))+-.02*_(.3,1,r),this.place(e);return}let r=e.path[e.leg];if(!r){n.walking=0,e.leaving?(e.mode=`gone`,e.after?.()):e.mode=`sitting`;return}let i=r.x-e.pos.x,a=r.z-e.pos.z,o=r.y-e.pos.y,s=Math.hypot(i,a),c=Math.hypot(s,o),l=(Math.abs(o)>.12?.62:e.pos.x<-1.4||e.pos.x>1.4?1.25:.95)*t;if(n.walking=l/t,c<=l?(e.pos={...r},e.leg++):(e.pos.x+=i/c*l,e.pos.y+=o/c*l,e.pos.z+=a/c*l),s>.02){let n=(Math.atan2(i,-a)*180/Math.PI-e.turn+540)%360-180;e.turn+=n*(1-Math.exp(-7*t))}if(this.place(e),this.stepLeft-=t,this.stepLeft<=0){this.stepLeft=.52;let e=n.root.getPosition();this.onStep?.(P(e.x,e.y,e.z))}}attitude(e,t,n){let r=e.person,i=r.want,a=et(e.id),o=am(a.seat);if(e.hold-=t,e.hold<=0&&(e.habit-=t,e.habit<=0&&(e.habit=5+Math.random()*6,e.gesture=n===`afraid`?Math.random()<.5?`lookBack`:`lookAround`:n===`withdrawn`?`lookWindow`:n===`knowing`?`lookDriver`:a.habits[Math.floor(Math.random()*a.habits.length)])),e.mode===`posing`)return;let s=this.over.get(e.id);if(s&&e.mode===`seated`){s(r);return}let c=(t,n,r)=>{let a=t-e.pos.x,o=r-e.pos.z;i.yaw=Math.atan2(a,-o)*180/Math.PI-e.turn,i.yaw>180&&(i.yaw-=360),i.pitch=Math.atan2(n-(H+1.18),Math.hypot(a,o))*180/Math.PI};if(i.lean=i.bow=i.handToFace=0,r.face.eyeYaw=r.face.eyePitch=0,e.mode===`waiting`){let e=this.bus.getPosition(),t=r.root.getPosition(),n=r.root.forward,a=e.x-t.x,o=e.z-t.z,s=Math.atan2(-n.x,n.z);i.yaw=Math.max(-70,Math.min(70,((Math.atan2(a,-o)-s)*180/Math.PI+540)%360-180)),i.pitch=0;return}if(e.mode!==`seated`){i.yaw=i.pitch=0;return}if(this.frozen){i.yaw=0,i.pitch=-3;return}let l=o.side===`left`?-1:1;switch(e.gesture){case`lookDriver`:c(im.x,im.y,im.z),r.face.eyeYaw=av(i.yaw*.12);break;case`lookWindow`:i.yaw=l*62,i.pitch=-3;break;case`lookDown`:i.yaw=l*-4,i.pitch=-30,i.bow=9;break;case`lookBack`:i.yaw=-l*84,i.pitch=2;break;case`lookAround`:i.yaw=Math.sin(this.time*.9+a.seat)*60,i.pitch=2;break;case`lean`:c(im.x,im.y,im.z),i.lean=20;break;case`handToFace`:i.pitch=-18,i.bow=12,i.handToFace=1;break;case`stand`:c(im.x,im.y,im.z),i.lean=26;break;default:i.yaw=0,i.pitch=0}}},sv=1.66,cv=1.75,lv=46,uv=(K.from+K.to)/2,dv=[[-.19,.19,-3.05,4.05,H],[-.72,.24,-3.55,-2.72,H],[-.98,-.52,-3.95,-3.2,H],[-1.08,-.52,K.from+.1,K.to-.06,.64]],fv={normal:66,close:27},pv=class{where=`ground`;yaw=0;pitch=0;local=P(0,H,-2.9);ground=P();shown={yaw:0,pitch:0};bob=0;stepAt=0;fov=fv.normal;nod={x:0,z:0,y:0};shake=0;close=!1;warp=0;roll=0;moving=0;onStep=null;onBoard=null;camera;bus;root;route;solids;constructor(e,t,n,r,i){this.camera=e,this.bus=t,this.root=n,this.route=r,this.solids=i}get shownYaw(){return this.shown.yaw}jolt(e){this.shake=Math.min(1,this.shake+e)}sit(){this.where=`seat`,this.yaw=this.shown.yaw=0,this.pitch=this.shown.pitch=-6}stand(){this.where=`bus`,this.local=P(-.05,H,-3.1),this.yaw=180,this.pitch=-4}put(e,t){this.where=`ground`,this.ground={...e},this.yaw=this.shown.yaw=t,this.pitch=this.shown.pitch=0}busYaw(){let e=this.bus.forward;return Math.atan2(e.x,-e.z)*180/Math.PI}update(e,t,n,r,i){let a=t.takeLook(),o=k(.03,.22,n.sensitivity)*(this.close?.4:1);this.yaw+=a.x*o,this.pitch=O(this.pitch-a.y*o,-72,62),this.close=t.held(`mirror`),this.where===`seat`?this.yaw=O(this.yaw,-165,150):this.walk(e,t,i,r);let s=n.smoothing<=.01?1:1-Math.exp(-e*k(60,9,n.smoothing));this.shown.yaw+=(this.yaw-this.shown.yaw)*s,this.shown.pitch+=(this.pitch-this.shown.pitch)*s,this.fov=C(this.fov,this.close?fv.close:fv.normal,9,e);let c=n.motion,l=r.accel;this.nod.x=C(this.nod.x,O(-l.x*.011,-.05,.05)*c,5,e),this.nod.z=C(this.nod.z,O(-l.z*.013,-.06,.06)*c,5,e),this.nod.y=C(this.nod.y,O(-l.y*.0045,-.03,.03)*c,14,e),this.shake=C(this.shake,0,5,e)}walk(e,t,n,r){let i=Number(t.held(`throttle`))-Number(t.held(`brake`)),a=Number(t.held(`right`))-Number(t.held(`left`)),o=Math.hypot(i,a);if(this.moving=C(this.moving,+(o>0),9,e),o>0){let t=this.yaw*Math.PI/180,s=cv*(this.where===`bus`?.72:1)*e/o,c=(Math.sin(t)*i+Math.cos(t)*a)*s,l=(-Math.cos(t)*i+Math.sin(t)*a)*s;this.where===`bus`?this.inBus(c,l,n):this.onGround(c,l,n,r),this.bob+=e*7.4,this.bob-this.stepAt>Math.PI&&(this.stepAt=this.bob,this.onStep?.(this.where===`bus`))}if(this.where===`ground`){let t=this.route.ground(this.ground.x,this.ground.z,r.s,0);this.ground.y=C(this.ground.y,t.height,12,e)}else if(this.where===`bus`){let t=this.floorIn(this.local.x,this.local.z);t!==null&&(this.local.y=C(this.local.y,t,9,e))}}floorIn(e,t){let n=null;for(let[r,i,a,o,s]of dv)e>=r&&e<=i&&t>=a&&t<=o&&(n=n===null?s:Math.max(n,s));return n}inBus(e,t,n){let r=this.local,i=(e,t)=>this.floorIn(e,t)!==null;i(r.x+e,r.z+t)?(r.x+=e,r.z+=t):i(r.x+e,r.z)?r.x+=e:i(r.x,r.z+t)&&(r.z+=t),n>.7&&r.x<-.98&&Math.abs(r.z-uv)<.42&&e<0&&this.leave()}leave(){let e=this.bus.getWorldTransform().transformPoint(new T(-1.62,0,uv));this.yaw+=this.busYaw(),this.shown.yaw=this.yaw,this.where=`ground`,this.ground=P(e.x,e.y,e.z),this.onBoard?.()}enter(){this.where=`bus`,this.local=P(-.95,.64,uv),this.yaw-=this.busYaw(),this.shown.yaw=this.yaw,this.onBoard?.()}onGround(e,t,n,r){let i=this.ground,a=this.bus.getWorldTransform().clone().invert(),o=(e,t)=>{let n=a.transformPoint(new T(e,i.y,t));if(Math.abs(n.x)<1.5&&n.z>-5.21&&n.z<4.65)return!1;for(let n of this.solids){let r=e-n.x,i=t-n.z;if(Math.abs(r)+Math.abs(i)>24)continue;let a=Math.cos(n.turn),o=Math.sin(n.turn),s=r*a+i*o,c=-r*o+i*a;if(Math.abs(s)<n.hw+.28&&Math.abs(c)<n.hd+.28)return!1}let o=this.route.nearest(e,t,r.s,80),s=this.route.at(o.s),c=o.d<0?s.flatL:s.flatR;return Math.abs(o.d)<Math.max(c,s.half+1.4)+.3&&Math.hypot(e-this.bus.getPosition().x,t-this.bus.getPosition().z)<lv},s=a.transformPoint(new T(i.x+e,i.y,i.z+t));n>.7&&s.x>-1.52&&s.x<-.9&&Math.abs(s.z-uv)<.5?this.enter():o(i.x+e,i.z+t)?(i.x+=e,i.z+=t):o(i.x+e,i.z)?i.x+=e:o(i.x,i.z+t)&&(i.z+=t)}look(e,t){let n=this.camera,r=e.motion,i=this.shake*r*(e.lessShake?.15:1),a=Math.sin(t*61)*i*.02,o=Math.sin(t*53+1)*i*.024,s=this.where===`seat`?0:Math.abs(Math.sin(this.bob*.5+.8))*.035*this.moving*r;n.camera.fov=this.fov+this.warp,this.where===`ground`?(n.parent!==this.root&&this.root.addChild(n),n.setLocalPosition(this.ground.x+a,this.ground.y+sv+s+o,this.ground.z)):(n.parent!==this.bus&&this.bus.addChild(n),this.where===`seat`?n.setLocalPosition(im.x+this.nod.x+a,im.y+this.nod.y+o,im.z+this.nod.z):n.setLocalPosition(O(this.local.x,-V,V)+a,this.local.y+sv-.1+s+o,this.local.z)),n.setLocalEulerAngles(this.shown.pitch+this.nod.z*14,-this.shown.yaw,this.nod.x*-9+this.roll)}eye(){let e=this.camera.getPosition();return P(e.x,e.y,e.z)}gaze(){let e=this.camera.forward;return P(e.x,e.y,e.z)}angleTo(e){let t=this.bus.getWorldTransform().transformPoint(new T(e.x,e.y,e.z)),n=this.eye(),r=this.gaze(),i=[t.x-n.x,t.y-n.y,t.z-n.z],a=Math.hypot(...i)||1;return Math.acos(O((i[0]*r.x+i[1]*r.y+i[2]*r.z)/a,-1,1))*180/Math.PI}watchingMirror(){return this.where===`seat`&&this.angleTo(q.mirror)<(this.close?13:9)}nearSeat(){return this.where===`bus`&&this.local.z<-2.5}},mv={async E01(e){let t=e.g,n=t.route,r=t.sim.s+40,i=e.ghost(`driver`,`all`,.7,1.3),a=n.at(r),o=-(a.half+.35);e.halo(i,2.4),t.cast.standOn(i,n.level(r,o,.02),a.h+Math.PI/2-.5),i.breath=0;let s=e.sound(`E01`,.75,{at:()=>n.level(r,o,1.5)}),c=0;e.each(e=>{let n=t.player.eye(),r=i.headPosition(),a=t.player.gaze(),o=r.x-n.x,s=r.y-n.y,l=r.z-n.z,u=Math.hypot(o,s,l)||1;(o*a.x+s*a.y+l*a.z)/u>.88&&u<60&&(c+=e),i.want.yaw=0,i.want.pitch=4}),await e.until(()=>t.sim.s>r-11||c>1.6&&t.player.watchingMirror(),14),t.fx.head=.25,await e.wait(.13),e.drop(i),s.stop(.03),t.fx.head=1,await e.wait(1.2)},async E04(e){let t=e.g.scene.bus.paper,n=e.inBus(-.21,1.62,-4.4),r=t.getLocalScale().y;e.sound(`E04`,1.1,{at:n}),e.end(()=>{t.getLocalScale().y<.5&&t.setLocalScale(1,r,1)});for(let n=1;n<=9;n++)await e.wait(.105),t.setLocalScale(1,n/9,1);await e.wait(.45);for(let n=0;n<4;n++)t.setLocalEulerAngles(-14-(n+1)*7,0,n*3),await e.wait(.05);await e.wait(2)}},hv=()=>({head:1,cabin:1,strain:0,still:0,mute:0,radio:0,black:0,deep:0,roll:0}),gv={kamla:`f`,tara:`f`,meher:`f`},_v=class{g;waits=[];ticks=new Set;pool=new Map;busy=new Set;undo=[];list;run=0;time=0;filming=!1;errors=[];constructor(e,t){this.g=e,this.list=t}prepare(e){for(let t of e){let e=this.make(t);e.drown(.9);let n=this.pool.get(t)??[];n.push(e),this.pool.set(t,n)}}make(e){let t=this.g.cast.extra(e,gv[e]??`m`);return t.die(e,this.g.scene.app),t}warm(e){let t=this.g,n=t.scene.app,r=new ey(this,1,this.run),i=t.scene.camera.getPosition(),a=t.scene.camera.forward,o=[...this.pool.values()].flat(),s=[!1,!0].map(e=>r.decal({w:.2,h:.2,at:P(i.x+a.x*3,i.y,i.z+a.z*3),world:!0,dark:e,draw:ty}));s.forEach(e=>e.opacity(.01));let c=o.map(e=>e.root.enabled),l=e.map(e=>e.enabled);r.light(P(0,2.4,-4),[1,1,1],3).power(.01),o.forEach((e,t)=>{c[t]||e.root.setPosition(i.x+a.x*6+(t-o.length/2)*.5,i.y-1.4,i.z+a.z*6),e.root.enabled=!0,e.update(0)});for(let t of e)t.enabled=!0;let u=[...o.map(e=>e.root),...e,...s.map(e=>e.e)].flatMap(e=>e.findComponents(`render`).flatMap(e=>e.meshInstances));for(let e of u)e.cull=!1;t.scene.bus.mirrors.all(!0),t.scene.picture.update(.1,1),n.update(0),n.render(),n.render();for(let e of u)e.cull=!0;o.forEach((e,t)=>{e.root.enabled=c[t]}),e.forEach((e,t)=>{e.enabled=l[t]}),t.scene.bus.mirrors.update(!1),this.clean()}borrow(e){let t=this.pool.get(e)??[],n=t.find(e=>!this.busy.has(e));n||(n=this.make(e),t.push(n),this.pool.set(e,t)),this.busy.add(n),Object.assign(n.want,{yaw:0,pitch:0,lean:0,bow:0,handToFace:0,raise:0,wave:0,wheel:0,reach:0}),Object.assign(n.face,{talk:0,gape:0,eyeYaw:0,eyePitch:0,lids:0,noBlink:!0}),n.snap=n.twist=n.walking=0,n.breath=0,n.frozen=!1,n.fidget=0,n.root.setLocalScale(1,1,1);for(let e of[`Bip01_Head`,`Bip01_R_UpperArm`,`Bip01_L_UpperArm`])n.bone(e)?.setLocalScale(1,1,1);return n.setLayers([0]),n}giveBack(e){e.root.enabled=!1,this.busy.delete(e)}warn(e,t){if(t<1||e.stage>4)return;let n=this.run,r=this.g,i=new ey(this,.3,n),a=this.undo;(async()=>{await i.tween(t*.5,e=>{r.fx.still=.5*e,r.fx.cabin=1-.3*e}),await i.tween(t*.45,e=>{r.fx.cabin=.7+.3*e})})().catch(()=>void 0),a.push(()=>Object.assign(r.fx,hv()))}async play(e,t){let n=this.list[e.id],r=this.run,i=new ey(this,t,r);if(this.g.story.mark(`scare:${e.id}`),n)try{await n(i)}catch(t){t instanceof df||(this.errors.push(`${e.id}: ${String(t)}`),console.error(e.id,t))}finally{r===this.run&&this.clean()}}whisper(e){let t=this.g,n=am(14),r={behind:P(-.25,2,-1.4),window:P(1.45,2.05,-3.9),seat14:P(n.x,H+.95,n.z),roof:P(.1,3.3,-2),ahead:P(.1,1.9,-7),ear:P(im.x+.24,im.y-.02,im.z+.3),radio:P(-.02,1.58,-4.37)};t.voices?.play(`whisper`,e.text,{at:()=>t.world(r[e.place]),as:e.place===`radio`?`radio`:e.place===`window`?`wall`:e.place===`ear`?`close`:`plain`,gain:.9}),t.ui.whisper(e.caption)}stop(){this.run++;let e=this.waits;this.waits=[],e.forEach(e=>e.bad(new df)),this.clean()}clean(){this.ticks.clear();let e=this.undo;this.undo=[];for(let t of e.reverse())t();Object.assign(this.g.fx,hv()),this.g.scene.bus.rows.fill(1);let t=this.g.scene.bus;t.strapPush=0,t.doorPush=0,t.dials.tremble=0}update(e){if(!(e<=0)){this.time+=e;for(let t of[...this.ticks])t(e,this.time);for(let t of[...this.waits]){t.left-=e;let n=t.test?.()??!1;(n||t.left<=0)&&(this.waits.splice(this.waits.indexOf(t),1),t.ok(n))}}}sleep(e,t,n){return e===this.run?new Promise((e,r)=>this.waits.push({left:t,ok:e,bad:r,...n?{test:n}:{}})):Promise.reject(new df)}tick(e){return this.ticks.add(e),()=>this.ticks.delete(e)}after(e){this.undo.push(e)}},ey=class{stage;g;k;run;v;constructor(e,t,n){this.stage=e,this.g=e.g,this.k=t,this.run=n,this.v=1}wait(e){return this.stage.sleep(this.run,e)}until(e,t){return this.stage.sleep(this.run,t,e)}end(e){this.stage.after(e)}each(e){let t=0;return this.stage.tick(n=>{t+=n,e(n,t)})}async tween(e,t){let n=0,r=this.stage.tick(r=>{n+=r;let i=O(n/e,0,1);t(i*i*(3-2*i))});try{await this.wait(e)}finally{r()}t(1)}inBus(e,t,n){return()=>this.g.world(P(e,t,n))}sound(e,t=1,n={}){let r=this.g.audio?.scare(e,t*(.5+.55*this.k),{...n,limit:this.g.set.limiter})??{stop:()=>void 0};return this.end(()=>r.stop(.5)),r}voice(e,t,n={}){return this.g.voices?.play(e,t,n)}jolt(e){this.g.player.jolt(e*this.v)}ghost(e,t=`all`,n=.9,r=1){let i=this.stage.borrow(e),a=this.g.scene.layers;return i.drown(n,r),i.setLayers([t===`mirror`?a.mirrorOnly:t===`direct`?a.directOnly:0]),i.root.enabled=!0,this.end(()=>this.stage.giveBack(i)),i}drop(e){e.root.enabled=!1}take(e,t){let n=this.g.cast,r=n.person(e),i=()=>{n.over.delete(e),r.snap=r.twist=0,r.face.noBlink=!1,r.face.gape=r.face.eyeYaw=r.face.eyePitch=0,r.frozen=!1};return n.over.set(e,t),this.end(i),i}onlySeen(e,t){let n=this.g.cast.person(e),r=this.g.scene.layers;n.setLayers([t===`all`?0:t===`mirror`?r.mirrorOnly:r.directOnly]),this.end(()=>n.setLayers([0]))}light(e,t,n,r){let i=new B(`scare light`,this.g.scene.app);return i.addComponent(`light`,{type:`omni`,color:new y(...t),intensity:0,range:n,falloffMode:1,castShadows:!1,volumetricScattering:0,layers:r??[0,this.g.scene.layers.mirrorOnly,this.g.scene.layers.directOnly]}),i.setLocalPosition(e.x,e.y,e.z),this.g.scene.bus.root.addChild(i),this.end(()=>i.destroy()),{e:i,power:e=>{i.light.intensity=e}}}mirrorLamp(e,t=.35,n=2.2){this.light(e,[.88,.94,1],n,[this.g.scene.layers.mirrorOnly]).power(t)}halo(e,t,n=4){let r=this.light(P(),[.75,.88,1],n);e.root.addChild(r.e),r.e.setLocalPosition(.35,2.05,1.25),r.power(t)}async flicker(e,t,n=.42){let r=this.g.scene.bus.rows;for(let i=0;i<e;i++){let e=t;await this.tween(n*.35,t=>{r.fill(1-(1-e)*t)}),await this.tween(n*.65,t=>{r.fill(e+(1-e)*t)})}}ink(e){let[t,n]=e.px,{c:r,g:i}=rh(t,n);e.draw(i);let a=nh(this.g.scene.app.graphicsDevice,r,`scare mark`),o=new f;return o.diffuse=new y(0,0,0),o.emissive=e.dark?new y(0,0,0):new y(...e.colour??(e.paper?[.2,.19,.17]:[.62,.68,.72])),e.dark||(o.emissiveMap=a),o.opacityMap=a,o.opacityMapChannel=`a`,o.blendType=e.dark||e.paper?2:6,o.depthWrite=!!e.paper,e.paper&&(o.alphaTest=.5),o.useLighting=!1,o.opacity=0,o.update(),this.end(()=>{o.destroy(),a.destroy()}),{m:o,opacity:e=>{o.opacity=e,o.update()},draw:e=>{i.clearRect(0,0,t,n),e(i),a.setSource(r)}}}strip(e){let t=this.g.route,n=this.ink(e),r=new sp,i=Math.ceil(e.length/1.5);r.grid(`m`,Array.from({length:i+1},(n,r)=>[-1,-.33,.33,1].map(n=>{let a=t.level(Math.min(t.length-1,e.s+r/i*e.length),n*e.half,e.up);return{p:[a.x,a.y,a.z],u:(n+1)/2,v:r/i}}))),n.m.cull=0,n.m.update();let a=r.build(this.g.scene.app,{m:n.m},`strip`,{castShadows:!1});return this.g.scene.app.root.addChild(a),this.end(()=>a.destroy()),{opacity:n.opacity,draw:n.draw}}headTo(e,t){e.update(0);let n=e.headPosition(),r=this.g.toBus(P(n.x,n.y,n.z)),i=e.root.getLocalPosition();e.root.setLocalPosition(i.x+t.x-r.x,i.y+t.y-r.y,i.z+t.z-r.z)}decal(e){let t=this.ink({...e,px:e.px??[256,Math.round(256*e.h/e.w)]}),n=t.m,r=this.g.scene.app,i=new sp,a=e.w/2,o=e.h/2;i.quad(`m`,[-a,-o,0],[a,-o,0],[a,o,0],[-a,o,0]),i.quad(`m`,[a,-o,0],[-a,-o,0],[-a,o,0],[a,o,0],[1,1,0,0]);let s=i.build(r,{m:n},`mark`,{castShadows:!1});return(e.world?r.root:this.g.scene.bus.root).addChild(s),s.setLocalPosition(e.at.x,e.at.y,e.at.z),e.turn&&s.setLocalEulerAngles(...e.turn),this.end(()=>s.destroy()),{e:s,opacity:t.opacity,draw:t.draw}}aboard(){return dn.map(e=>e.id).filter(e=>this.g.cast.aboard(e))}};function ty(e){let t=e.canvas.width,n=e.canvas.height;e.save(),e.scale(1,n/t);let r=e.createRadialGradient(t/2,t/2,t*.04,t/2,t/2,t*.5);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.5,`rgba(255,255,255,.7)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,t),e.restore()}var ny={},ry=class{round=0;light=1;strain=0;everything=[];reset(){}update(){}},iy=1,ay=14,oy=36,sy=18,cy=6,ly=150,uy=40,dy=1.75;function fy(e,t){let n=e.length,r=new Float64Array(n+1),i=new Float64Array(n),a=Math.round(t/2/iy);for(let t=0;t<n;t++)r[t+1]=r[t]+e[t];for(let e=0;e<n;e++){let t=Math.max(0,e-a),o=Math.min(n,e+a+1);i[e]=(r[o]-r[t])/(o-t)}return i}var py=class e{length;marks={};tunnels=[];bridges=[];n;f;hill;kinds=[];zones=[];cells=new Map;constructor(e=al){let t=[],n={grade:0,uphill:-90,steep:1,half:3.5,flatL:5.4,flatR:5.2,kind:`road`,zone:`forest`},r=0;for(let i of e){for(let e of[`grade`,`uphill`,`steep`,`half`,`flatL`,`flatR`])i[e]!==void 0&&(n[e]=i[e]);i.zone&&(n.zone=i.zone),i.kind&&(n.kind=i.kind),i.mark&&(this.marks[i.mark]=r),i.kind===`tunnel`&&this.tunnels.push({from:r,to:r,index:this.tunnels.length}),n.kind===`tunnel`&&(this.tunnels[this.tunnels.length-1].to=r+i.len),(i.kind===`bridge`||i.kind===`broken`)&&this.bridges.push({from:r,to:r+i.len,broken:i.kind===`broken`});for(let e=0;e<i.len;e+=iy)t.push({curve:(i.turn??0)*at/i.len,grade:n.grade/100,half:n.half,flatL:n.flatL,flatR:n.flatR,up:n.uphill*at,steep:n.steep}),this.kinds.push(n.kind),this.zones.push(n.zone);r+=i.len}let a=this.n=t.length,o=e=>Float64Array.from(t,e);this.length=(a-1)*iy;let s=fy(fy(o(e=>e.curve),ay),ay/2),c=fy(o(e=>e.grade),oy),l=fy(o(e=>e.steep),sy),u=new Float64Array(a),d=new Float64Array(a),f=new Float64Array(a),p=new Float64Array(a),m=new Float64Array(a),h=new Float64Array(a);d[0]=1e3;for(let e=1;e<a;e++){p[e]=p[e-1]+(s[e-1]+s[e])/2*iy;let t=(p[e]+p[e-1])/2,n=i(t);u[e]=u[e-1]+n.x*iy,f[e]=f[e-1]+n.z*iy,d[e]=d[e-1]+c[e]*iy}for(let e=0;e<a;e++){let n=Math.cos(p[e]+Math.PI/2-t[e].up)*l[e];h[e]=n,m[e]=-n}for(let e of this.bridges)for(let t=Math.max(0,e.from-30);t<Math.min(a,e.to+30);t++){let n=_(0,1,1-Math.max(e.from-t,t-e.to,0)/30);m[t]=k(m[t],-2,n),h[t]=k(h[t],-2,n)}let g=new Float64Array(a);for(let e of this.bridges){let t=e.broken?e.from+12:e.from;for(let n=t;n<e.to;n++)g[n]=-_(0,11,Math.min(n-t,e.to-n))*(e.broken?62:26)}this.hill=g;for(let e of this.tunnels)for(let t=Math.max(0,e.from-40);t<Math.min(a,e.to+40);t++){let n=Math.min(t-e.from,e.to-t);this.hill[t]=this.hill[t]+_(1,15,n)*25;let r=_(-40,-4,n);m[t]=Math.max(m[t],k(m[t],1.05,r)),h[t]=Math.max(h[t],k(h[t],1.05,r))}this.f={x:u,y:d,z:f,h:p,curve:s,grade:c,bank:s.map(e=>O(e*1.3,-.045,.045)),half:fy(o(e=>e.half),sy),flatL:fy(o(e=>e.flatL),sy),flatR:fy(o(e=>e.flatR),sy),riseL:fy(m,sy),riseR:fy(h,sy)};for(let e=0;e<a;e+=cy){let t=`${Math.floor(u[e]/uy)},${Math.floor(f[e]/uy)}`,n=this.cells.get(t);n||this.cells.set(t,n=[]),n.push(e)}}mark(e){let t=this.marks[e];if(t===void 0)throw Error(`Unknown place on the route: ${e}`);return t}at(e){let t=O(e/iy,0,this.n-1.001),n=Math.floor(t),r=t-n,i=e=>k(this.f[e][n],this.f[e][n+1],r);return{s:e,x:i(`x`),y:i(`y`),z:i(`z`),h:i(`h`),curve:i(`curve`),grade:i(`grade`),bank:i(`bank`),half:i(`half`),flatL:i(`flatL`),flatR:i(`flatR`),riseL:i(`riseL`),riseR:i(`riseR`),kind:this.kinds[n],zone:this.zones[n]}}place(e,t,n=0){let r=this.at(e),i=tn(r.h);return P(r.x+i.x*t,r.y-t*r.bank*+(Math.abs(t)<r.half+1)+n,r.z+i.z*t)}level(e,t,n=0){let r=this.at(e),i=tn(r.h);return P(r.x+i.x*t,this.levelY(r,t)+n,r.z+i.z*t)}levelY(e,t){let n=Math.abs(t),r=e.bank*O(1-(n-e.half-1)/3,0,1);return e.y-t*r-O((n-e.half)/.4,0,1)*.07}laneCentre(e){return-Math.min(dy,this.at(e).half*.5)}tunnelAt(e,t=0){return this.tunnels.find(n=>e>=n.from-t&&e<=n.to+t)}inTunnel(e){let t=this.tunnelAt(e,25);return t?O(Math.min(e-t.from+6,t.to-e+6)/24,0,1):0}nearest(e,t,n,r=40){let a=0,o=1/0,s=n=>{let r=e-this.f.x[n],i=t-this.f.z[n],s=r*r+i*i;s<o&&(o=s,a=n)};if(n!==void 0)for(let e=Math.max(0,Math.floor((n-r)/iy)),t=Math.min(this.n-1,Math.ceil((n+r)/iy));e<=t;e++)s(e);else{for(let e=0;e<this.n;e+=4)s(e);let e=a;for(let t=Math.max(0,e-4);t<=Math.min(this.n-1,e+4);t++)s(t)}let c=i(this.f.h[a]),l=tn(this.f.h[a]),u=e-this.f.x[a],d=t-this.f.z[a];return{s:O(a*iy+O(u*c.x+d*c.z,-1,iy),0,this.length),d:u*l.x+d*l.z}}static side(e,t){return t<=0?0:e>=0?e*(4.6*(1-Math.exp(-t/2.4))+.6*t):e*(6*(1-Math.exp(-t/5))+.62*t)}terrain(t,n){let r=Math.floor(t/uy),i=Math.floor(n/uy),a=Math.ceil(ly/uy),o=0,s=0,c=1/0,l=5;for(let u=-4;u<=a;u++)for(let d=-4;d<=a;d++){let a=this.cells.get(`${r+u},${i+d}`);if(a)for(let r of a){let i=t-this.f.x[r],a=n-this.f.z[r],u=i*i+a*a;if(u>22500)continue;let d=this.f.h[r],f=i*Math.cos(d)+a*Math.sin(d),p=Math.sqrt(u),m=f>0,h=m?this.f.flatR[r]:this.f.flatL[r],g=(.04+f*f/(u+1))/(u*u+40);o+=g*(this.f.y[r]+this.hill[r]+e.side(m?this.f.riseR[r]:this.f.riseL[r],p-h)),s+=g,p<c&&(c=p,l=h)}}if(!s)return 900;let u=_(0,26,c-l);return o/s+u*(ul(t*.021,n*.021,4)*11+M(t*.14,n*.14)*.9)+_(0,5,c-l)*M(t*.3,n*.3)*.35}railGap(e){let t=this.marks[ol.mark];return t!==void 0&&ol.list.some(([n,r])=>e>t+n&&e<t+r)}walls(e){let t=this.at(e);if(t.kind===`tunnel`)return{left:t.half+.55,right:t.half+.55};if(t.kind===`bridge`)return{left:t.half+.35,right:t.half+.35};if(t.kind===`broken`)return{left:1/0,right:1/0};let n=this.railGap(e),r=(e,t,n)=>e>t+4?e-.6:n>.12?e+.35:t+.75;return{left:n&&t.riseL<0?1/0:r(t.flatL,t.half,t.riseL),right:n&&t.riseR<0?1/0:r(t.flatR,t.half,t.riseR)}}ground(t,n,r,a=0){let{s:o,d:s}=this.nearest(t,n,r,24),c=this.at(o),l=Math.abs(s)<=c.half+.15,u=s>0?c.flatR:c.flatL,d=k(l?.8:.6,l?.52:.36,O(a*1.15,0,1));if(this.kinds[Math.floor(O(o,0,this.n-1))]===`broken`&&o-this.bridges[this.bridges.length-1].from>14)return{height:c.y-90,normal:P(0,1,0),s:o,d:s,onRoad:!1,grip:.3,rough:1};let f=i(c.h),p=tn(c.h);if(Math.abs(s)<=u||c.kind===`tunnel`||c.kind===`bridge`){let t=c.bank*O(1-(Math.abs(s)-c.half-1)/3,0,1);return{height:this.levelY(c,s)+this.bumps(o,s,l?1:2.6),normal:e.unit(-f.x*c.grade+p.x*t,1,-f.z*c.grade+p.z*t),s:o,d:s,onRoad:l,grip:d,rough:l?.25:.8}}let m=this.terrain(t,n),h=this.terrain(t+.6,n),g=this.terrain(t,n+.6);return{height:m,normal:e.unit(-(h-m)/.6,1,-(g-m)/.6),s:o,d:s,onRoad:!1,grip:d*.8,rough:1}}static unit(e,t,n){let r=Math.hypot(e,t,n);return P(e/r,t/r,n/r)}bumps(e,t,n=1){let r=M(e*.42,t*.5)*.007+M(e*1.7,t*1.4)*.0035,i=0,a=Math.floor(e/23),o=a*23+6+a*7919%11,s=a*104729%5-2.2;if(a%3==1){let n=Math.hypot((e-o)/.75,(t-s)/.6);n<1&&(i=.045*(1-n*n))}return(r-i)*n}};function my(e,t,n=-1.65){let r=Math.max(0,e.speed),i=5.5+r*.75,a=e.s+i,o=t.place(a,n*O(t.at(a).half/3.5,.8,1.2)),s=o.x-e.pos.x,c=o.z-e.pos.z,l=Math.hypot(s,c),u=_t(Math.atan2(s,-c),e.heading),d=Math.atan2(2*mp*Math.sin(u),l),f=Math.min(b.steering.lock,Math.atan(b.steering.comfort*mp/Math.max(1,r*r))*1.25+.02);return O(d/f,-1,1)}function hy(e,t,n={}){let r=n.top??12;for(let n=4;n<60;n+=4){let i=Math.abs(t.at(e.s+n).curve),a=Math.sqrt(1.7/Math.max(1e-4,i));r=Math.min(r,Math.sqrt(a*a+2.2*Math.max(0,n-6)))}n.stopAt!==void 0&&(r=Math.min(r,Math.sqrt(Math.max(0,2*(n.stopAt-e.s-.6)))));let i=e.speed,a=r-i;return{throttle:r<.3?0:O(a*.55+.12,0,1),brake:r<.3?.7:O(-a*.35-.05,0,1),steer:my(e,t,n.lane),hand:!1}}var gy=9.81,_y=4,e2=1/60,t2=()=>({omega:0,spin:0,load:0,squash:0,along:0,side:0,slip:0,grounded:!1,onRoad:!0,y:0}),n2=class{pos=P();rot={x:0,y:0,z:0,w:1};vel=P();spin=P();wheels=[t2(),t2(),t2(),t2()];s=0;d=0;wet=0;engineOn=!1;rpm=0;gear=`N`;reverseWish=!1;shiftLeft=0;lastShift=9;throttle=0;brake=0;steer=0;hand=!0;fuel=96;heat=24;knock=0;scraping=0;lost=!1;shifted=!1;accel=P();odometer=0;road;blocks=[];constructor(e){this.road=e}shift(e,t){this.pos=P(this.pos.x+e.x,this.pos.y+e.y,this.pos.z+e.z),this.s+=t}jump(e,t,n,r,i){let a=-(r-t),s=Math.cos(a),c=Math.sin(a),l=e=>P(e.x*s+e.z*c,e.y,-e.x*c+e.z*s),u=l(P(this.pos.x-e.x,this.pos.y-e.y,this.pos.z-e.z));this.pos=P(n.x+u.x,n.y+u.y,n.z+u.z),this.vel=l(this.vel),this.spin=l(this.spin),this.rot=te(o(pe(P(0,1,0),a),this.rot)),this.s=i}put(e,t,n){this.rot=pe(P(0,1,0),-t),this.vel=P(),this.spin=P(),this.s=n,this.lost=!1;let r=this.road.ground(e.x,e.z,n,this.wet);this.pos=P(e.x,r.height+b.cgHeight+.02,e.z);let i=r.normal,a=_e(P(0,1,0),i),s=Math.hypot(a.x,a.y,a.z);s>1e-5&&(this.rot=te(o(pe(sn(a,1/s),Math.asin(O(s,0,1))),this.rot)));for(let e of this.wheels)Object.assign(e,t2());this.throttle=0,this.brake=1,this.steer=0,this.hand=!0,this.gear=`N`,this.reverseWish=!1,this.accel=P(),this.knock=0}get heading(){let e=hn(this.rot,P(0,0,-1));return Math.atan2(e.x,-e.z)}get speed(){return er(this.vel,hn(this.rot,P(0,0,-1)))}get inReverse(){return this.reverseWish}toggleReverse(){return Math.abs(this.speed)>.7?!1:(this.reverseWish=!this.reverseWish,this.gear=`N`,this.shiftLeft=.5,!0)}startEngine(){this.engineOn=!0,this.rpm=420}stopEngine(){this.engineOn=!1}step(e,t=e2){this.controls(e,t),this.gearbox(t);let n={...this.vel},r=t/_y;this.scraping=0;for(let e=0;e<_y;e++)this.substep(r);let i=sn(ee(this.vel,n),1/t),a=hn(nr(this.rot),i),o=1-Math.exp(-9*t);this.accel=P(k(this.accel.x,a.x,o),k(this.accel.y,a.y,o),k(this.accel.z,a.z,o)),this.odometer+=Math.abs(this.speed)*t,this.fuel=Math.max(0,this.fuel-(this.engineOn?4e-4+.0062*this.throttle*(this.rpm/b.engine.max):0)*t*.6),this.heat=C(this.heat,this.engineOn?80+13*this.throttle:14,.011,t)}controls(e,t){this.throttle=C(this.throttle,e.throttle,e.throttle>this.throttle?4:9,t),this.brake=C(this.brake,e.brake,e.brake>this.brake?b.brakes.lag:8,t),this.hand=e.hand;let n=Math.abs(this.speed),r=Math.min(b.steering.lock,Math.atan(b.steering.comfort*mp/Math.max(1,n*n))*1.25+.02),i=O(e.steer,-1,1)*r,a=Math.abs(i)<Math.abs(this.steer),o=n<1?.72:1;this.steer=fn(this.steer,i,(a?b.steering.returnRate:b.steering.rate)*o*t)}ratio(){return this.gear===`N`?0:(this.gear===`R`?-b.gears.reverse:b.gears.ratios[this.gear-1])*b.gears.final}gearbox(e){this.shifted=!1,this.lastShift+=e;let t=b.engine,n=b.gears,r=(this.wheels[2].omega+this.wheels[3].omega)/2;if(this.shiftLeft>0)this.shiftLeft-=e;else if(!this.engineOn)this.gear=`N`;else if(this.reverseWish)this.gear!==`R`&&(this.gear=`R`,this.shifted=!0);else if(this.gear===`N`||this.gear===`R`){let e=1;for(;e<5&&r*n.ratios[e-1]*n.final*9.55>n.up;)e++;this.gear=e,this.shifted=!0,this.lastShift=0}else{let e=r*this.ratio()*9.55,t=k(1650,n.up,this.throttle),i=this.gear,a=i<5?e*n.ratios[i]/n.ratios[i-1]:0;i<5&&e>t&&a>n.down*1.04&&this.lastShift>1.1?this.change(i+1):i>1&&e<k(n.down-160,n.down+120,Math.max(this.throttle,this.brake))&&this.lastShift>.9&&this.change(i-1)}let i=Math.abs(r*this.ratio()*9.55),a=0,o=5;this.engineOn&&(a=Math.max(t.idle,i),(this.gear===1||this.gear===`R`)&&(a=Math.max(a,t.idle+this.throttle*780*(1-O(i/1300,0,1)))),(this.shiftLeft>0||this.gear===`N`)&&(a=t.idle+this.throttle*(this.gear===`N`?1700:300)),o=this.shiftLeft>0?3.4:11),this.rpm=C(this.rpm,Math.min(a,t.max+120),o,e)}change(e){this.gear=e,this.shiftLeft=b.gears.shift,this.lastShift=0,this.shifted=!0}driveTorque(){if(!this.engineOn||this.gear===`N`||this.shiftLeft>0)return 0;let e=this.ratio(),t=(this.wheels[2].omega+this.wheels[3].omega)/2*e*9.55,n=this.throttle*function(e){let t=b.engine.curve;if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++)if(e<=t[n][0])return k(t[n-1][1],t[n][1],(e-t[n-1][0])/(t[n][0]-t[n-1][0]));return 0}(Math.max(this.rpm,t))*(t>b.engine.max?0:1),r=t>b.engine.idle?(1-this.throttle)*(b.engine.drag*(.4+t/b.engine.max)+(this.brake>.05?b.engine.exhaustBrake:0)):0;return(n+(this.throttle<.05&&t<b.engine.idle&&this.brake<.05&&!this.hand?14:0)-r)*e*b.gears.loss}substep(e){let t=P(0,-b.mass*gy,0),n=P(),r=hn(this.rot,P(0,1,0)),i=hn(this.rot,P(0,0,-1)),a=this.driveTorque()/2,s=b.tyre,l=b.suspension,u=b.wheel.radius,d=0,f=[],p=[];for(let e=0;e<4;e++){let t=up[e],n=on(this.pos,hn(this.rot,P(t.x,-b.cgHeight,t.z))),i=this.road.ground(n.x,n.z,this.s,this.wet);f.push(i),p.push((i.height-n.y)*r.y)}for(let r=0;r<4;r++){let o=up[r],m=this.wheels[r],h=f[r],g=o.front?l.front:l.rear,_=pp(o.front),v=p[r],y=p[r^1],te=m.squash;m.squash=v;let ne=m.grounded?O((v-te)/e,-2.5,2.5):0,x=o.front?b.wheel.inertiaFront:b.wheel.inertiaRear,S=_+g.spring*v+g.damper*ne+g.roll*(v-y);v>l.travel*.6&&(S+=l.stop*(v-l.travel*.6)),S=O(S,0,13e4),m.grounded=v>-_/g.spring&&S>0,m.load=m.grounded?S:0,m.onRoad=h.onRoad,m.y=O(v,-.18,l.travel);let re=this.hand&&!o.front,C=this.brake*b.brakes.peak*b.mass*gy*u*(o.front?b.brakes.frontShare:1-b.brakes.frontShare)*.5+(re?b.brakes.hand*u*.5:0),ie=o.front?0:a;if(!m.grounded){m.omega+=ie/x*e,m.omega-=O(m.omega,-(C/x)*e,C/x*e),m.spin+=m.omega*e,m.along=m.side=m.slip=0;continue}d++;let ae=hn(this.rot,P(o.x,-b.cgHeight+O(v,-.2,.2),o.z)),oe=on(this.vel,_e(this.spin,ae)),se=h.normal,ce=o.front?this.steer:0,le=ce?on(sn(i,Math.cos(ce)),sn(hn(this.rot,P(1,0,0)),Math.sin(ce))):i,ue=c(ee(le,sn(se,er(le,se)))),de=_e(ue,se),fe=er(oe,ue),pe=er(oe,de),me=Math.abs(m.omega*u),he=m.omega*u-fe,ge=s.along*S/s.relax,w=s.side*S/s.relax;m.along=(m.along+he*e)/(1+me/s.relax*e),m.side=(m.side-pe*e)/(1+Math.max(me,Math.abs(fe))/s.relax*e);let et=ge*m.along+s.damping*he*.6,tt=w*m.side-s.damping*pe,nt=h.grip*(1-s.loadFade*(S/_-1))*S,rt=Math.hypot(et,tt);if(m.slip=rt/Math.max(1,nt),rt>nt){let e=nt/rt;et*=e,tt*=e,m.along=O(m.along,-(1.2*nt)/ge,1.2*nt/ge),m.side=O(m.side,-(1.2*nt)/w,1.2*nt/w)}let it=S*(h.onRoad?b.drag.roll:b.drag.rollOff)*O(fe*2,-1,1);m.omega+=(ie-et*u)/x*e;let at=C/x*e;m.omega=Math.abs(m.omega)<=at?0:m.omega-Math.sign(m.omega)*at,m.spin+=m.omega*e;let ot=on(sn(se,S),on(sn(ue,et-it),sn(de,tt)));en(t,ot),en(n,_e(ae,ot))}let m=Math.hypot(this.vel.x,this.vel.y,this.vel.z);en(t,this.vel,-b.drag.air*m),en(this.vel,t,e/b.mass);let h=b.inertia,g=hn(nr(this.rot),this.spin),_=hn(nr(this.rot),n),v=P(g.x+(_.x-(h.z-h.y)*g.y*g.z)/h.x*e,g.y+(_.y-(h.x-h.z)*g.z*g.x)/h.y*e,g.z+(_.z-(h.y-h.x)*g.x*g.y)/h.z*e);this.spin=hn(this.rot,sn(v,d?1-.25*e:1)),this.walls(),en(this.pos,this.vel,e);let y=this.rot,ne=this.spin,x=o({x:ne.x,y:ne.y,z:ne.z,w:0},y);this.rot=te({x:y.x+x.x*e*.5,y:y.y+x.y*e*.5,z:y.z+x.z*e*.5,w:y.w+x.w*e*.5});let S=this.road.ground(this.pos.x,this.pos.z,this.s,this.wet);this.s=S.s,this.d=S.d,(this.pos.y<S.height-1||Math.abs(S.d)>13&&this.pos.y-S.height>6||r.y<.35||S.height<this.pos.y-30)&&(this.lost=!0)}walls(){let{front:e,back:t,width:n}={front:b.size.front,back:b.size.back,width:b.size.width/2};for(let r of[e,e*.5,.4,t])for(let e of[-n,n]){let t=hn(this.rot,P(e,-b.cgHeight+.7,r)),n=on(this.pos,t),i=this.road.ground(n.x,n.z,this.s+(r<0?3:-3),this.wet),a=this.road.walls(i.s),o=i.d>0?i.d-a.right:-i.d-a.left;if(o>0&&o<2.5){let e=this.roadHeading(i),n=sn(tn(e),i.d>0?-1:1);this.push(t,n,o)}}for(let r of this.blocks){let i=hn(nr(this.rot),ee(P(r.x,this.pos.y,r.z),this.pos)),a=O(i.x,-n,n),o=O(i.z,e,t),s=a-i.x,c=o-i.z,l=Math.hypot(s,c);l<r.radius&&l>1e-4&&this.push(hn(this.rot,P(a,-.4,o)),hn(this.rot,P(s/l,0,c/l)),r.radius-l)}}roadHeading(e){return this.headingAt?this.headingAt(e.s):this.heading}headingAt;push(e,t,n){let r=on(this.vel,_e(this.spin,e)),i=-er(r,t);if(en(this.pos,t,Math.min(n,.05)*.5),i<=0)return;let a=P(e.x,0,e.z),o=_e(a,t).y,s=1/(1/b.mass+o*o/b.inertia.y),c=i*1.08*s,l=ee(r,sn(t,er(r,t))),u=Math.hypot(l.x,l.z),d=u>.05?P(-l.x/u,0,-l.z/u):P(),f=Math.min(.32*c,u*b.mass*.2),p=_e(a,d).y;en(this.vel,t,c/b.mass),en(this.vel,d,f/b.mass),this.spin.y+=(o*c+p*f)/b.inertia.y,this.knock=Math.max(this.knock,i),this.scraping=Math.max(this.scraping,O(u/8,0,1))}},r2=A.tension,i2=(e,t)=>`past`in e?t.s>t.mark(e.past[0])+e.past[1]-160:`all`in e&&e.all.some(e=>`past`in e&&i2(e,t)),a2=A.scares.filter(e=>e.trigger===`story`&&e.id!==`H04`&&e.id!==`H07`&&!e.needs).map(e=>[e.id,e.from[0],e.from[1],e.to[0]===e.from[0]?e.to[1]:e.from[1]+60]),o2=class{route=new py;sim=new n2(this.route);input;scene;cast;player;director;story;audio=null;mode=`loading`;on={headlights:!1,wipers:!1,radio:!1,cabin:.5,doors:!1,left:!1,right:!1,engine:!1,ignition:!1};undoWreck=null;demo=!1;targets=[];target=null;left=0;time=0;seconds=0;standing=0;auto=null;lightsFail=0;stillness=0;stillTarget=0;tension=0;tensionTarget=0;gazeMirror=0;fast=0;saveSoon=!1;third=null;lastGear=``;ironLight;ironMesh=null;busy=!1;slow=0;told=!1;boardedStops=new Set;scares;scares3d;tunnel;fx=hv();speech=null;get voices(){return this.audio?.voices}ui;store;canvas;exits;constructor(e,t,n,r){this.canvas=e,this.ui=t,this.store=n,this.exits=r,this.input=new mn(e),this.sim.headingAt=e=>this.route.at(e).h,this.sim.blocks=sl.list.map(([e,t,n])=>{let r=this.route.level(this.route.mark(sl.mark)+e,t);return{x:r.x,z:r.z,radius:n}})}get set(){return this.store.data.settings}async start(){let e=this.ui.loading();this.scene=new d0(this.canvas,this.route,this.set.quality),await this.scene.start(this.set.webgpu,(t,n)=>e(t*.62,n));let t=this.scene.app;this.cast=new ov(t,this.scene.bus.root,this.route,this.scene.layers,this.scene.materials);try{this.audio=new pd}catch{this.audio=null}await Promise.all([this.cast.load(`./`,t=>e(.45+t*.2,`The passengers`)),this.audio?.load(`./`,()=>void 0).catch(()=>{this.audio=null})]),e(.72,`The depot`),this.player=new pv(this.scene.camera,this.scene.bus.root,t.root,this.route,this.scene.world.places.solids),this.director=new ff(this.scene.camera,this.scene.bus.root,t.root,(e,t)=>this.line(e,t),()=>this.ui.quiet()),this.ironLight=new B(`iron door light`,t),this.ironLight.addComponent(`light`,{type:`omni`,color:new y(1,.86,.66),intensity:0,range:14,falloffMode:1,castShadows:!1}),t.root.addChild(this.ironLight),this.scene.weather.onThunder=(e,t)=>{this.mode!==`paused`&&this.audio?.boom(e,t)},this.cast.onSeated=e=>this.story.boarded(e),this.cast.onStep=e=>this.audio?.play(`step`,.5,{at:e,rate:.9+Math.random()*.2}),this.player.onStep=e=>this.audio?.play(e?`stepMetal`:`step`,.55,{rate:.9+Math.random()*.2}),this.player.onBoard=()=>this.audio?.play(`stepMetal`,.7),this.input.onAction=e=>this.action(e),this.input.onChoice=e=>this.choose(e),this.ui.onChoice=e=>this.choose(e),this.input.onPause=()=>this.escape(),this.input.onUnlock=()=>{this.mode===`playing`&&!this.ui.reading&&this.pause()},this.input.onAny=()=>void this.audio?.resume(),addEventListener(`pointerdown`,()=>void this.audio?.resume()),addEventListener(`resize`,()=>t.resizeCanvas()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.mode===`playing`&&this.pause()}),t.graphicsDevice.on(`devicelost`,()=>this.ui.message(`The graphics stopped`,[`The browser took the graphics card away from the game. Your journey is saved up to the last checkpoint.`],[{text:`Load again`,act:()=>location.reload()}])),this.newStory(rn()),this.applySettings(),this.targets=function(e){let t=t=>()=>{let n=e.scene.bus.root.getWorldTransform().transformPoint(new T(t.x,t.y,t.z));return P(n.x,n.y,n.z)},n=()=>e.player.where===`seat`,r=()=>e.player.where!==`ground`,i=()=>e.player.where===`ground`,a=e.scene.world.places.spots,o=(t,n,r=t)=>{let i=ct.find(e=>e.id===r);e.audio?.play(`paper`,.7),e.ui.paper(e.scene.signs.crop(n),i.title,i.text),e.story.action(`read:${t}`,r)},s=A.number===1,c=()=>A.begin.foot&&l(A.begin.mark,75),l=(t,n)=>Math.abs(e.sim.s-e.route.mark(t))<n;return[{id:`key`,label:()=>e.on.engine?`Switch off the engine`:`Turn the key`,at:t(q.key),reach:1.4,wide:7,when:n,use:()=>e.key()},{id:`lights`,label:()=>`Headlights`,at:t(q.lights),reach:1.4,wide:5,when:n,use:()=>e.toggle(`headlights`)},{id:`wipers`,label:()=>`Wipers`,at:t(q.wipers),reach:1.5,wide:5,when:n,use:()=>e.toggle(`wipers`)},{id:`radio`,label:()=>e.on.radio?`Radio off`:`Radio on`,at:t(q.radio),reach:1.6,wide:6,when:n,use:()=>e.toggle(`radio`)},{id:`sheet`,label:()=>`Read the route sheet`,at:t(q.sheet),reach:1.8,wide:8,when:r,use:()=>o(`sheet`,`sheet`)},{id:`ledger`,label:()=>`Open the ticket ledger`,at:t(q.ledger),reach:1.8,wide:11,when:r,use:()=>o(`ledger`,`ledger`)},{id:`doorLever`,label:()=>e.on.doors?`Close the doors`:`Open the doors`,at:t(q.door),reach:1.7,wide:9,when:()=>r()&&Math.abs(e.sim.speed)<.4,use:()=>e.doors()},{id:`chair`,label:()=>`Take the driver's seat`,at:t(P(.62,1.55,-3.5)),reach:1.9,wide:24,when:()=>e.player.where===`bus`,use:()=>e.takeSeat()},{id:`doorOut`,label:()=>e.on.doors?`Climb in`:`Open the doors`,at:t(P(-1.2,1.35,(K.from+K.to)/2)),reach:2.6,wide:22,when:()=>i()&&!e.on.doors,use:()=>e.doors()},{id:`tyre`,label:()=>`Kick the front tyre`,at:t(P(-1.15,.5,-2.98)),reach:2.3,wide:16,when:()=>i()&&c()&&!e.did(`checkTyre`),use:()=>{e.audio?.play(`thump`,.7),e.ui.notice(`Hard as stone. Good.`),e.story.action(`checkTyre`)}},{id:`lamp`,label:()=>`Wipe the headlamp`,at:t(P(-.84,.98,W-.1)),reach:2.3,wide:16,when:()=>i()&&c()&&!e.did(`checkLamp`),use:()=>{e.audio?.play(`paper`,.5),e.ui.notice(`Clean glass. There are fingerprints on the inside.`),e.story.action(`checkLamp`)}},{id:`photo`,label:()=>`Look at the photograph`,at:()=>a.photo,reach:2.6,wide:11,when:()=>s&&i()&&l(`depot`,75),use:()=>o(`photo`,`photo`)},{id:`notice`,label:()=>`Read the notice`,at:()=>a.notice,reach:2.8,wide:12,when:()=>s&&i()&&l(`depot`,75),use:()=>{e.audio?.play(`paper`,.5),e.ui.paper(e.scene.signs.crop(`notice`),`Notice`,`The ink is old. The pin that holds it has rusted into the wood.`)}},{id:`memorial`,label:()=>`Read the stone`,at:()=>a.memorial,reach:3,wide:16,when:()=>s&&i()&&l(`viewpoint`,170),use:()=>o(`memorial`,`memorial`)},{id:`halfTicket`,label:()=>`Pick up the ticket`,at:()=>a.halfTicket,reach:2.6,wide:14,when:()=>s&&i()&&l(`purana`,170),use:()=>o(`halfTicket`,`ticket`)},{id:`newspaper`,label:()=>`Read the newspaper`,at:()=>a.newspaper,reach:2.6,wide:14,when:()=>s&&i()&&l(`puranaAgain`,170),use:()=>o(`newspaper`,`newspaper`)},{id:`count`,label:()=>`Count the heads`,at:t(P(0,1.95,-.6)),reach:5.4,wide:40,when:()=>e.player.where===`bus`&&e.player.local.z>1.7&&e.story.state.heard.includes(`headCountYes`)&&!e.did(`count`),use:()=>e.story.action(`count`)},{id:`bag`,label:()=>`Look at the school bag`,at:t(P(am(14).x,rm+.2,am(14).z)),reach:1.9,wide:11,when:()=>A.bag&&e.player.where===`bus`&&!e.did(`bag`),use:()=>{e.audio?.play(`paper`,.4),e.story.action(`bag`)}},{id:`breath`,label:()=>`Look at the window`,at:t(P(-1.08,2.06,am(17).z-.12)),reach:2.2,wide:9,when:()=>e.player.where===`bus`&&e.cast.fogged>.5&&!e.knows(`breath`),use:()=>e.foundBreath()},...A.finds.map(t=>({id:t.id,label:()=>t.label,at:()=>a[t.spot],reach:3,wide:15,when:()=>i()&&!!a[t.spot]&&Math.abs(e.sim.s-e.route.mark(t.near)-(t.at??60))<120,use:()=>o(t.id,t.id,t.clue)})),...dn.map(t=>({id:`talk:${t.id}`,label:()=>`Speak to ${t.name}`,at:()=>{let n=e.cast.person(t.id).headPosition();return P(n.x,n.y,n.z)},reach:1.9,wide:10,when:()=>e.player.where===`bus`&&e.cast.aboard(t.id)&&!e.did(`talk:${t.id}`),use:()=>e.story.action(`talk:${t.id}`)}))]}(this),this.scares3d=new _v(this,{...mv,...ny}),this.scares3d.prepare([`driver`]),this.newScares(pn()),this.tunnel=new ry(this),await this.stageAt(A.begin.mark,A.begin.metres,`clearNight`,t=>e(.74+t*.26,`The road`)),this.scene.app.on(`update`,e=>this.frame(e)),this.scene.app.start(),this.scares3d.warm([...this.tunnel.everything]),await this.title()}newStory(e){this.story=new ef({events:re,dialogue:nl,stops:cl,passengers:dn},this,e)}newScares(e){this.scares?.halt(),this.scares=new cf(this.route,this.scares3d,e)}beginOnFoot(){let e=this.route.mark(A.begin.mark)+A.begin.metres;this.player.put(this.route.level(e+2.4,-19.2),this.route.at(e+2).h*180/Math.PI+90)}applySettings(){let e=this.set;this.audio?.volumes(e),this.scene.picture.setBrightness(e.brightness),this.ui.setText(e.subtitles,e.subtitleSize),this.input.setKeys(e.keys),e.quality!==this.scene.qualityName&&this.scene.setQuality(e.quality)}change=()=>{this.applySettings(),this.store.write()};async title(){this.director.stop(),this.scares?.halt(),this.mode=`title`,this.input.active=!1,this.input.unlock(),this.ui.closePaper(),this.quiet(),this.ui.cinema(!1),this.ui.playing(!1),this.resetWorld(),await this.stageAt(A.begin.mark,A.begin.metres,`clearNight`),this.on={...this.on,engine:!0,ignition:!0,headlights:!0,cabin:.6,doors:!0,radio:!1};let e=this.route,t=e.mark(A.begin.mark);this.director.cut({from:e.level(t+35.5,3.4,1.3),to:e.level(t+33,5.2,1.7),look:e.level(t+23.5,-5.2,2.35),seconds:40,fov:50}),this.audio?.mood(`night`),this.titleMenu(),this.ui.fade(0,1.6)}titleMenu(){let e=this.store.journey,t=this.store.note,n=t===`repaired`?`The newest save was damaged. The one before it has been loaded.`:t===`lost`?`The saved journey was damaged and could not be read. You can start a new one.`:t===`unavailable`?`This browser does not allow saving here. You can play, but the journey ends when you close the page.`:``,r=[];if(e)r.push({text:`Continue`,small:`${A.title}. Chapter ${e.story.chapter}: ${u[e.story.chapter].title}. ${p[e.checkpoint].name}`,act:()=>void this.resume(e)});else{let e=this.store.data.profile.last;e!==`last-route`&&this.store.data.journeys[e]&&r.push({text:`Continue`,small:lf.find(t=>t.id===e).title,act:()=>this.exits.story(e,`continue`)})}r.push({text:`Start a story`,small:lf.length>1&&!this.demo?`${lf.length} journeys. One way through`:A.title,act:()=>this.shelf()},{text:`Settings`,act:()=>this.settings()},{text:`Controls`,act:()=>this.ui.controls(this.set,this.change)},{text:`Credits`,act:()=>this.ui.credits()},{text:`About`,act:()=>this.ui.about()}),this.demo&&r.push({text:`Get the whole game`,small:`This is the free opening`,act:this.exits.unlock}),r.push({text:`Exit to the website`,act:this.exits.site});let i=lf.reduce((e,t)=>e+(this.store.data.profile.stories[t.id]?.endings.length??0),0),a=lf.reduce((e,t)=>e+t.endings.length,0);this.ui.title(r,n,`${i} of ${a} endings seen · Headphones. Darkness.`)}shelf(){let e=this.store.data;this.ui.stories(lf.map(t=>{let n=t.id===`last-route`?this.store.journey:e.journeys[t.id]??null,r=e.profile.stories[t.id],i=this.demo&&t.id!==`last-route`;return{...t,art:`./assets/site/story-${t.id}.webp`,progress:n?n.story.chapter:0,found:r?.endings.length??0,locked:i,open:()=>{i?this.exits.unlock():t.id===`last-route`?this.choose1():this.exits.story(t.id,`open`)}}}))}choose1(){let e=this.store.journey;e?this.ui.message(A.title,[A.tagline,`Your journey waits in chapter ${e.story.chapter}: ${u[e.story.chapter].title}.`],[{text:`Continue`,act:()=>void this.resume(e)},{text:`Begin again`,small:`Replaces the saved journey of this story. Endings and discoveries stay.`,act:()=>this.ui.message(`Begin again?`,[`The saved journey of this story will be replaced.`],[{text:`Yes, begin again`,act:()=>this.fresh()},{text:`No`,act:()=>this.choose1()}])},{text:`Back`,act:()=>this.titleMenu()}]):this.fresh()}opened(e){let t=this.store.journey;e===`continue`&&t?this.ui.message(A.title,[A.tagline],[{text:`Continue`,act:()=>void this.resume(t)},{text:`Main menu`,act:()=>this.titleMenu()}]):this.pick0()}pick0(){this.store.journey?this.choose1():this.ui.message(A.title,[A.tagline,A.about],[{text:`Begin`,act:()=>this.fresh()},{text:`Main menu`,act:()=>this.titleMenu()}])}fresh(){let e=this.store.data.profile;e.warned?this.begin():this.ui.warning(this.set,this.change,()=>{e.warned=!0,this.store.write(),this.begin()})}settings(){this.ui.settings(this.set,this.change,()=>void(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>void 0)))}pause(){this.mode===`playing`&&(this.mode=`paused`,this.input.active=!1,this.input.clear(),this.input.unlock(),this.audio?.suspend(),this.pauseMenu())}pauseMenu(){let e=this.store.journey?.checkpoint,t=this.story.state;this.ui.pause([{text:`Resume`,act:()=>this.unpause()},{text:`Restart from the last checkpoint`,small:e?p[e].name:``,act:()=>{let e=this.store.journey;e&&this.resume(e)},off:!e},{text:`Restart chapter ${t.chapter}`,small:`Your discoveries stay`,act:()=>void this.restartChapter(),off:t.chapter>Object.keys(u).length-1},{text:`Notebook`,act:()=>this.ui.notebook(t,()=>this.pauseMenu())},{text:`Settings`,act:()=>this.settings()},{text:`Controls`,act:()=>this.ui.controls(this.set,this.change)},{text:`Return to the main menu`,act:()=>void this.toTitle()}],`Chapter ${t.chapter}: ${u[t.chapter].title}`)}unpause(){this.ui.close(),this.mode=`playing`,this.input.active=!0,this.input.lock(),this.audio?.resume()}escape(){this.ui.closePaper()||(this.mode===`playing`?this.pause():this.mode===`paused`&&!this.ui.deep?this.unpause():this.mode===`film`&&(this.director.rush=3))}async toTitle(){await this.ui.fade(1,.5),await this.audio?.resume(),await this.title()}resetWorld(){this.undoWreck?.(),this.undoWreck=null,this.scene.sky.daylight(!1),this.scene.bus.root.enabled=!0,this.scene.bus.glass.entity.enabled=!0,this.cast.showMan(`gone`),this.cast.manGreets=!0,this.cast.frozen=!1,this.cast.fogged=0,this.auto=null,this.lightsFail=0,this.stillTarget=this.stillness=0,this.scene.lamps.groupPower.tunnel2=1,this.scene.weather.speed=.09,this.director.rush=1,this.ironDoorLight(0,0),this.ironMesh?.destroy(),this.ironMesh=null,this.boardedStops.clear(),this.gazeMirror=0,this.told=!1,this.scares?.halt(),this.tunnel?.reset(),this.voices?.stopAll(),this.scene.bus.paper.setLocalScale(1,.001,1),this.scene.bus.keys.enabled=!1;for(let e of dn)this.cast.state(e.id,`absent`)}async stageAt(e,t,n,r=()=>void 0){let i=this.route.mark(e)+t;this.auto=null,this.sim.put(this.route.level(i,e===A.begin.mark?-1.9:-1.7),this.route.at(i).h,i),this.sim.wet=this.scene.weather.wet,this.scene.bus.remember(this.sim),this.left=0,this.scene.weather.go(n,!0),await this.scene.prepare(i,r)}async begin(){if(!this.busy){this.busy=!0,this.store.record.journeys++;try{await this.audio?.resume(),this.input.lock(),await this.ui.fade(1,1),this.ui.close(),this.director.release(),this.resetWorld(),this.newStory(rn()),this.newScares(pn(Math.floor(Math.random()*1e9))),this.cast.sync(this.story.state),this.seconds=0,this.third=null,await this.stageAt(A.begin.mark,A.begin.metres,`clearNight`),this.on={headlights:!1,wipers:!1,radio:!1,cabin:.5,doors:!0,left:!1,right:!1,engine:!1,ignition:!1},this.sim.stopEngine(),this.sim.fuel=96,this.mode=`film`,await uf[ar].open(this),this.director.release(),this.ui.cinema(!1),A.begin.foot?this.beginOnFoot():(this.on={...this.on,headlights:!0,doors:!1,engine:!0,ignition:!0,cabin:.4},this.sim.startEngine(),this.sim.rpm=640,this.handSet=!0,this.player.sit()),this.play(),await this.ui.fade(0,1.6)}catch(e){if(!(e instanceof df))throw e}finally{this.busy=!1}}}async resume(e){if(!this.busy){this.busy=!0;try{await this.audio?.resume(),this.input.lock(),await this.ui.fade(1,.7),this.ui.close(),this.ui.closePaper(),this.quiet(),this.director.stop(),this.resetWorld();let t=structuredClone(e);this.newStory(t.story),this.newScares(t.scares),t.scares.done.some(e=>e.id===`E04`)&&this.scene.bus.paper.setLocalScale(1,1,1),this.seconds=t.seconds;let n=p[t.checkpoint],r=`clearNight`,i=`none`,a=[];for(let e of re)if(t.story.fired.includes(e.id))for(let t of e.do??[])`cue`in t&&(t.cue===`weather`?r=t.value:t.cue===`music`?i=t.value:[`freeze`,`lanternMan`].includes(t.cue)&&a.push(t));await this.stageAt(n.mark,n.metres,r),this.cast.sync(this.story.state),A.breath&&![`absent`,`waiting`].includes(t.story.passengers[A.breath].state)&&(this.cast.fogged=.8);let o=A.begin.foot&&t.checkpoint===Object.keys(p)[0];this.on={headlights:!o,wipers:this.scene.weather.now.rain>.1,radio:!1,cabin:.4,doors:o,left:!1,right:!1,engine:!o,ignition:!o},o?(this.sim.stopEngine(),this.beginOnFoot()):(this.sim.startEngine(),this.sim.rpm=640,this.player.sit()),this.audio?.mood(i),a.forEach(e=>this.effect(e)),this.play(),this.ui.objective(this.story.state.objective),await this.ui.fade(0,1.3)}catch(e){if(!(e instanceof df))throw e}finally{this.busy=!1}}}async restartChapter(){let e=this.story.state,t=u[e.chapter],n=p[t.checkpoint],r=this.route.mark(n.mark)+n.metres;if(e.chapter===1){await this.begin();return}let i=structuredClone(e),a=this.view();i.checkpoint=t.checkpoint,i.queue=[];let o=re.filter(e=>{let t=e=>`past`in e?a.mark(e.past[0])+e.past[1]:`all`in e?Math.max(-1,...e.all.map(t)):-1;return t(e.if)>r});i.fired=i.fired.filter(e=>!o.some(t=>t.id===e)),i.heard=i.heard.filter(e=>!o.some(t=>t.play===e));let s=structuredClone(this.scares.state);s.done=s.done.filter(e=>!o.some(t=>JSON.stringify(t.if).includes(`scare:${e.id}`))),await this.resume({story:i,checkpoint:t.checkpoint,seconds:this.seconds,scares:s})}play(){this.mode=`playing`,this.input.clear(),this.input.active=!0,this.ui.playing(!0),this.story.state.objective&&this.ui.objective(this.story.state.objective),this.player.look(this.set,this.time)}line(e,t){this.speech?.stop(.1),this.cast.speech.clear(),this.ui.line(e);let n=e.who===`harish`||e.who in this.story.state.passengers,r=()=>{if(e.who===`harish`){let e=this.cast.manPosition;return P(e.x,e.y+1.6,e.z)}let t=this.cast.person(e.who).headPosition();return P(t.x,t.y,t.z)};e.who===`radio`&&this.audio?.onAir(t);let i=this.voices,a=sd(e.who,e.text)!==void 0;if(i){if(a){let t=this.speech=i.play(e.who,e.text,e.who===`radio`?{at:()=>this.world(P(-.02,1.58,-4.37)),as:`radio`,gain:1.35}:n?{at:r,gain:1.25}:{as:`close`,gain:.8});n&&this.cast.speech.set(e.who,()=>t.level())}else if(n){let n=e.who===`harish`?null:et(e.who);this.audio?.murmur(r(),n?.voice??.7,t,e.who===`harish`?.9:this.story.state.passengers[e.who].fear/100)}}}choices(e,t){this.ui.choices(e,t)}quiet(){this.speech?.stop(.14),this.speech=null,this.cast?.speech.clear(),this.ui.quiet()}choose(e){this.mode===`playing`&&this.story.choose(e)&&this.audio?.play(`tick`,.4)}effect(e){if(`state`in e)this.cast.state(e.state[0],e.state[1]);else if(`gesture`in e)this.cast.gesture(e.gesture[0],e.gesture[1]);else if(`objective`in e)this.ui.objective(e.objective);else if(`checkpoint`in e)this.saveSoon=!0;else if(`notice`in e)this.ui.notice(e.notice);else if(`clue`in e){let t=ct.find(t=>t.id===e.clue);this.ui.reading||this.ui.notice(`Written down: ${t.title}`),this.audio?.play(`paper`,.5);let n=this.store.record;n.clues.includes(e.clue)||n.clues.push(e.clue)}else`ending`in e?this.end(e.ending):`cue`in e&&this.cue(e.cue,e.value)}cue(e,t){let n=this.audio;switch(e){case`scare`:this.scares.story(String(t),this.moment());break;case`shift`:this.shift(String(t));break;case`impact`:n?.scare(`B03`,1.1,{limit:this.set.limiter}),this.player.jolt(.8);break;case`weather`:this.scene.weather.speed=t===`white`?.55:.09,this.scene.weather.go(t);break;case`music`:n?.mood(t);break;case`sting`:n?.play(t===`hard`?`shock`:`sting`,t===`hard`?.85:.6),this.player.jolt(t===`hard`?.35:0);break;case`tunnel`:this.story.notice(`dark`),t===2&&(this.tensionTarget=.75);break;case`lights`:t===`fail`?(this.lightsFail=1,n?.play(`tick`,.8)):(this.lightsFail=0,n?.play(`tick`,.7));break;case`knocks`:n?.play(`knock`,.85,{at:this.world(P(.5,2.95,2)),echo:.5}),setTimeout(()=>{this.mode===`playing`&&n?.play(`knock`,.95,{at:this.world(P(.2,2.95,-1)),echo:.5})},5200);break;case`mirrorMan`:this.cast.showMan(t);break;case`whispers`:this.tensionTarget=1;break;case`freeze`:this.freeze(t===1);break;case`ironDoor`:this.placeIronDoor();break;case`lanternMan`:{let e=this.route.mark(`afterThird`)+88;this.cast.showMan(`road`,this.route.level(e,-1.2,.02),this.route.at(e).h+Math.PI)}}}async shift(e){if(this.shifting)return;this.shifting=!0;let[t,n]=e.split(`:`),r=this.route.mark(t)+Number(n);this.scares.halt(),this.audio?.scare(`H04`,1.1,{limit:this.set.limiter});try{await this.ui.fade(1,.28);let e=this.sim.s,t=this.route;await this.scene.prepare(r,()=>void 0);let n=t.level(e,0),i=t.level(r,0);this.sim.jump(n,t.at(e).h,i,t.at(r).h,r),this.scene.bus.remember(this.sim),this.player.jolt(.35),await this.ui.fade(0,.55)}finally{this.shifting=!1}}shifting=!1;freeze(e){this.cast.frozen=e,this.stillTarget=e?.82:0}placeIronDoor(){if(this.ironMesh)return;let e=this.sim.s+5.5,t=this.route.level(e,-4.02),n=new sp;ip(n),this.ironMesh=n.build(this.scene.app,this.scene.materials.all,`iron door`),this.ironMesh.setPosition(t.x,t.y,t.z),this.ironMesh.setEulerAngles(0,90-this.route.at(e).h*180/Math.PI,0),this.scene.app.root.addChild(this.ironMesh)}ironDoorLight(e,t){let n=this.route.level(e,-3.3,1.5);this.ironLight.setPosition(n.x,n.y,n.z),this.ironLight.light.intensity=t*2.2,this.ironLight.enabled=t>0}async end(e){if(this.busy)return;this.busy=!0,this.scares.halt(),this.mode=`film`,this.input.active=!1,this.ui.closePaper(),this.ui.prompt(``,``),this.ui.cinema(!0),this.auto=e===`loop`&&!this.story.state.flags.includes(`stoppedUnknowing`)?{top:9}:null;let t=this.store.record;t.endings.includes(e)||t.endings.push(e),e===Object.keys(A.endings)[0]&&t.loops++,this.third&&(this.store.data.journeys[ar]=structuredClone(this.third)),this.store.write();let n=structuredClone(this.story.state);try{await this.director.wait(e===`loop`?.1:.7),await uf[ar].endings[e](this,n),this.mode=`over`,this.auto=null,this.audio?.mood(`none`),this.input.unlock(),this.ui.cinema(!1),this.ui.playing(!1),this.on.engine=!1,this.ui.results(e,n,this.seconds,t.endings,[{text:`Go back: ${p[(this.third??this.store.journey)?.checkpoint??``]?.name??``}`,act:()=>{let e=this.third??this.store.journey;this.busy=!1,e&&this.resume(e)},off:!this.third&&!this.store.journey},{text:`New Journey`,act:()=>{this.busy=!1,this.fresh()}},{text:`Return to the main menu`,act:()=>{this.busy=!1,this.toTitle()}}]),this.ui.fade(0,1.4)}catch(e){if(!(e instanceof df))throw e}finally{this.busy=!1}}did(e){return this.story.state.actions.includes(e)}knows(e){return this.story.state.clues.includes(e)}world(e){let t=this.scene.bus.root.getWorldTransform().transformPoint(new T(e.x,e.y,e.z));return P(t.x,t.y,t.z)}toBus(e){let t=this.scene.bus.root.getWorldTransform().clone().invert().transformPoint(new T(e.x,e.y,e.z));return P(t.x,t.y,t.z)}autopilotOn(e){this.auto={top:e},this.sim.startEngine()}key(){this.on.engine?(this.on.engine=this.on.ignition=!1,this.sim.stopEngine(),this.audio?.play(`key`,.6)):(this.on.ignition=!0,this.audio?.engineStart(),setTimeout(()=>{this.on.ignition&&this.mode!==`title`&&(this.on.engine=!0,this.sim.startEngine(),this.player.jolt(.35))},1350))}toggle(e){this.on[e]=!this.on[e],this.audio?.play(`click`,.7),e===`radio`&&this.on.radio&&this.story.notice(`radioOn`)}doors(){Math.abs(this.sim.speed)>.5?this.ui.notice(`Stop the bus first`,!0):(this.on.doors=!this.on.doors,this.audio?.play(`door`,.85,{at:this.world(P(-1.1,1.3,-4.1))}))}takeSeat(){this.player.sit(),this.audio?.play(`stepMetal`,.4)}foundBreath(){this.story.action(`breath`,`breath`)}action(e){if(this.mode===`film`||this.mode!==`playing`||this.ui.closePaper())return;let t=this.player.where===`seat`;switch(e){case`interact`:this.target?this.target.use():t&&Math.abs(this.sim.speed)<.4&&this.doors();break;case`seat`:t?Math.abs(this.sim.speed)>.3?this.ui.notice(`Stop the bus first`,!0):(this.sim.hand=!0,this.handSet=!0,this.player.stand()):this.player.nearSeat()&&this.takeSeat();break;case`headlights`:case`wipers`:case`radio`:t&&this.toggle(e);break;case`handbrake`:t&&(this.handSet=!this.handSet,this.audio?.play(this.handSet?`gear`:`air2`,.5));break;case`horn`:t&&this.audio?.play(`horn`,.7,{echo:.35*(1+this.scene.covered*2)});break;case`reverse`:t&&(this.sim.toggleReverse()?this.audio?.play(`gear`,.7):this.ui.notice(`Stand still before changing direction`,!0));break;case`signalLeft`:this.on.left=!this.on.left,this.on.right=!1;break;case`signalRight`:this.on.right=!this.on.right,this.on.left=!1;break;case`sheet`:this.mode=`paused`,this.input.active=!1,this.input.clear(),this.input.unlock(),this.audio?.suspend(),this.ui.notebook(this.story.state,()=>this.unpause())}}handSet=!0;driver(){if(this.auto)return hy(this.sim,this.route,this.auto);if(this.mode!==`playing`||this.player.where!==`seat`)return{throttle:0,brake:this.mode===`playing`||this.mode===`film`?.8:1,steer:0,hand:!0};let e=this.input,t=Number(e.held(`right`))-Number(e.held(`left`)),n=this.sim.speed,r=this.set.steeringHelp*_(1,4,n)*+!this.sim.inReverse,i=this.on.doors||this.cast.boarding,a=Number(e.held(`throttle`));return a&&i&&Math.abs(n)<.3&&!this.told&&(this.told=!0,this.ui.notice(this.on.doors?`Close the doors first (E)`:`Someone is still finding a seat`,!0)),a||(this.told=!1),{throttle:i?0:a,brake:Number(e.held(`brake`)),steer:O(t+(1-Math.abs(t)*.7)*r*my(this.sim,this.route,O(this.sim.d,-2.1,2.1)),-1,1),hand:this.handSet}}view(){return{s:this.sim.s,standing:this.standing,doors:this.on.doors,radio:this.on.radio,seated:this.player.where===`seat`,loops:this.store.record.loops,mark:e=>this.route.mark(e)}}moment(){let e=this.sim.s,t=[6,5,4,3,2].find(t=>e>=this.stageAtMetre[t])??1,n=this.view();return{s:e,speed:Math.abs(this.sim.speed),standing:this.standing,seat:this.player.where===`seat`,seconds:this.seconds,stage:t,mirror:this.gazeMirror>.18,talking:this.story.talking,choosing:this.story.choosing!==null,reading:this.ui.reading,boarding:this.cast.boarding,doors:this.on.doors,tunnel:this.scene.covered>.7,hardBrake:this.sim.accel.z>2.6||this.sim.knock>.8,curve:this.route.at(Math.min(this.route.length,e+12)).curve,aboard:e=>this.cast.aboard(e),check:e=>dt(e,this.story.state,n)}}preload(e){if(this.ahead-=e,this.ahead>0)return;this.ahead=.7;let t=this.story.upcoming(),n=this.view();for(let e of re)e.play&&!this.story.state.fired.includes(e.id)&&i2(e.if,n)&&t.push(...nl[e.play]?.lines??[]);this.voices?.prepare(t.slice(0,26))}ahead=0;stageAtMetre=Object.fromEntries(Object.entries(A.stages).map(([e,[t,n]])=>[e,this.route.mark(t)+n]));frame(e){let t=Math.min(e,.1),n=this.mode!==`paused`&&this.mode!==`loading`;if(n)for(this.time+=t,this.left+=t;this.left>=e2;)this.scene.bus.remember(this.sim),this.sim.wet=this.scene.weather.wet,this.mode!==`title`&&this.mode!==`over`&&!this.shifting&&this.sim.step(this.driver()),this.left-=e2;this.mode===`playing`?this.playing(t):this.mode===`film`&&this.scares3d?.filming&&this.scares3d.update(t),this.director.update(n?t:0),this.mood(n?t:0);let r=n?t:0;this.director.filming||this.player.look(this.set,this.time);let i=this.scene.camera.getPosition(),a=P(i.x,i.y,i.z),o=this.scene.bus.blinkOn;if(this.scene.bus.update(this.sim,this.on,r,this.left/e2,this.set.motion,this.time),this.scene.bus.blinkOn!==o&&this.player.where===`seat`&&this.audio?.play(`tick`,.35),this.cast.update(r,this.sim,this.story.state,a),this.scene.bus.mirrors.update(this.player.where===`seat`||this.mode===`film`),this.scene.update(r,this.sim,this.on,a,this.sim.speed).wiperTurned&&this.audio?.play(`wiper`,.5),this.sound(r,a),this.saveSoon&&this.mode===`playing`){this.saveSoon=!1;let e={story:this.story.state,checkpoint:this.story.state.checkpoint,seconds:this.seconds,scares:this.scares.state};e.checkpoint===A.chapters[Math.max(...Object.keys(A.chapters).map(Number))-1].checkpoint&&(this.third=structuredClone(e)),this.store.checkpoint(e)}}playing(e){if(this.shifting)return;this.seconds+=e;let t=this.sim,n=Math.abs(t.speed);this.standing=n<.25?this.standing+e:0,this.player.update(e,this.input,this.set,t,this.scene.bus.doorOpen),this.scares3d.update(e),this.scares.update(e,this.moment()),this.tunnel.update(e);for(let[e,r,i,a]of a2)this.story.state.chapter&&t.s>this.route.mark(r)+i&&t.s<this.route.mark(r)+a&&n>2&&this.scares.story(e,this.moment());if(this.story.tick(e,this.view()),this.preload(e),this.mode!==`playing`)return;if(this.demo&&t.s>this.route.mark(g[0])+g[1]&&!this.story.talking){this.demoOver();return}if(t.knock>.8&&(this.audio?.play(`hit`,O(t.knock*.12,.1,.9)),this.player.jolt(O(t.knock*.12,.1,.8)),t.knock>1.4&&this.story.notice(`knock`)),t.knock=0,t.accel.z>3.9&&this.story.notice(`hardBrake`),this.fast=n*3.6>54?this.fast+e:0,this.fast>3&&(this.fast=-20,this.story.notice(`speeding`)),this.standing>26&&this.standing<26.2&&!cl.some(e=>Math.abs(this.route.mark(e.mark)+70-t.s)<90)&&this.story.notice(`longStop`),t.lost){this.fall();return}let r=this.story.state,i=this.player.watchingMirror();if(this.gazeMirror=i?this.gazeMirror+e*(this.player.close?1.7:1):Math.max(0,this.gazeMirror-e*2),this.gazeMirror>1.1&&[`far`,`near`,`beside`].includes(this.cast.manPlace)&&!this.knows(`lantern`)&&this.story.action(`sawMan`,`lantern`),this.gazeMirror>2.8&&this.player.close&&A.breath===`tara`&&this.cast.aboard(`tara`)&&this.cast.fogged>.55&&!this.knows(`breath`)&&this.foundBreath(),A.white){let e=this.route.mark(A.white[0]),n=this.route.mark(A.white[1]);this.scene.materials.setSnow(.92*_(e-160,e+80,t.s)*_(n+160,n-40,t.s))}this.pick(),this.hud(n);let a=cl.find(e=>e.boards.length&&t.s>this.route.mark(e.mark)+e.from-8&&t.s<this.route.mark(e.mark)+e.to+8);a&&this.standing>.6&&!this.on.doors&&!this.boardedStops.has(a.id)&&a.boards.some(e=>r.passengers[e].state===`waiting`)&&(this.boardedStops.add(a.id),this.ui.notice(`Passengers are waiting. E opens the doors.`)),e>.042?this.slow+=e:this.slow=Math.max(0,this.slow-e*.5),this.slow>9&&this.set.quality!==`low`&&(this.slow=-9999,this.ui.notice(`The game runs slowly here. Settings, Graphics can make it lighter.`))}pick(){let e=this.player.eye(),t=this.player.gaze(),n=null,r=1/0;if(!this.ui.reading)for(let i of this.targets){if(!i.when())continue;let a=i.at(),o=a.x-e.x,s=a.y-e.y,c=a.z-e.z,l=Math.hypot(o,s,c);if(l>i.reach||l<.05)continue;let u=Math.acos(O((o*t.x+s*t.y+c*t.z)/l,-1,1))*180/Math.PI;if(u>i.wide)continue;let d=u/i.wide+l*.12;d<r&&(r=d,n=i)}this.target=n;let i=nt(this.set.keys.interact),a=this.player.where===`seat`;n?this.ui.prompt(i,n.label()):a&&this.standing>.5&&this.on.engine?this.ui.prompt(i,this.on.doors?`Close the doors`:`Open the doors`):this.player.nearSeat()?this.ui.prompt(nt(this.set.keys.seat),`Take the driver's seat`):this.ui.prompt(``,``)}hud(e){let t=this.sim,n=this.player.where===`seat`,r=n?this.on.engine?t.hand?`Handbrake on`:this.on.doors?`Doors open`:this.on.headlights?t.fuel<12?`Fuel low`:``:`Lights off`:`Engine off`:``;this.ui.drive(n?e*3.6:null,String(t.gear),r);let i=`${t.gear}`;i!==this.lastGear&&(this.lastGear&&t.gear!==`N`&&this.audio?.play(`gear`,.4),this.lastGear=i)}mood(e){let t=this.mode===`title`?0:this.story.state.chapter;this.route.tunnelAt(this.sim.s)?.index!==1&&(this.tensionTarget=r2[t]??0),this.tension=C(this.tension,this.mode===`over`?0:this.tensionTarget,.35,e),this.stillness=C(this.stillness,this.stillTarget,.8,e);let n=this.scene.picture;n.strain=O((this.tension-.6)*.9+this.stillness*.25+this.fx.strain+this.tunnel.strain,0,.55+.45*this.fx.strain)*(this.scene.weather.now.dawn>.3?0:1);let r=this.lightsFail,i=Math.sin(this.time*23)*Math.sin(this.time*7.1)>.35?1:.12,a=this.fx,o=this.tunnel.light;if(this.scene.deep=a.deep,this.player.roll=a.roll,this.scene.bus.headlampFactor=C(this.scene.bus.headlampFactor,(r?.16+.3*i:1-.35*this.stillness)*a.head*o,a.head<1||o<1?45:9,e),this.scene.lamps.groupPower.tunnel2=C(this.scene.lamps.groupPower.tunnel2,+!r,6,e),this.mode===`playing`){let t=this.player.where===`bus`||this.on.doors;this.on.cabin=C(this.on.cabin,r?.05+.25*(1-i):(t?.75:.3-.14*this.stillness)*a.cabin*o,a.cabin!==1||o<1?22:4,e)}}sound(e,t){let n=this.audio;if(!n?.ready)return;let r=this.scene.camera.forward,i=this.sim,a=this.scene.weather.now,o=this.story.state,s=e=>this.route.mark(e);n.listener(t,P(r.x,r.y,r.z));let c=A.radioZones.map(e=>[s(e.mark)+e.from,s(e.mark)+e.to,e.flag]),l=Math.max(0,...c.map(([e,t,n])=>(o.flags.includes(n)?.15:1)*_(e-120,e,i.s)*_(t+90,t,i.s))),u=this.route.bridges[0],d=u?Math.max(u.from-i.s,i.s-u.to,0):999,f=Math.max(0,...i.wheels.map(e=>e.grounded?Math.abs(e.load-23e3)/9e3:0));n.update({rpm:i.rpm,load:i.throttle,engine:this.on.engine,speed:Math.abs(i.speed),slip:Math.max(...i.wheels.map(e=>e.grounded?e.slip:0)),scrape:i.scraping,bounce:Math.abs(i.speed)>1.5?f*.8:0,brake:i.brake,rain:a.rain,wind:a.wind,covered:this.scene.covered,inside:this.director.filming?this.scene.camera.parent===this.scene.bus.root:this.player.where!==`ground`,radio:this.on.radio&&this.on.ignition,radioNear:l,tension:this.tension,stillness:Math.max(this.stillness,this.fx.still),mute:this.fx.mute,insects:o.chapter<4?1:.35,water:_(130,10,d),dt:e})}async fall(){if(this.busy)return;this.scares.halt(),this.mode=`film`,this.input.active=!1,this.quiet(),this.audio?.play(`sting`,.9),await this.ui.fade(1,.8),this.audio?.play(`thump`,1),this.line(il.fell,2.6),await new Promise(e=>setTimeout(e,2600)),this.quiet();let e=this.store.journey;e?await this.resume(e):await this.begin()}async demoOver(){if(this.busy)return;this.busy=!0,this.scares.halt(),this.mode=`film`,this.input.active=!1,this.auto={top:6},this.ui.prompt(``,``);let e=this.scene.bus.rows,t=P(-.46,1.9,0);try{await this.director.wait(.8),this.voices?.play(`whisper`,`One. Two. Three. Four.`,{at:()=>this.world(t),gain:1.3}),this.ui.whisper(`[A child counts, somewhere behind you]`);for(let t of[2,1,0])this.audio?.play(`tick`,.8,{at:this.world(P(0,2.7,[-2.3,.4,3][t]))}),e[t]=0,await this.director.wait(.95);this.audio?.play(`tick`,1),this.fx.head=0,await this.director.wait(.7),this.audio?.play(`sting`,.7),await this.ui.fade(1,.5),await this.director.wait(1.2)}catch(e){if(!(e instanceof df))throw e;return}finally{this.busy=!1,e.fill(1),this.fx.head=1,this.auto=null}this.mode=`over`,this.ui.fade(0,1),this.demoMenu()}demoMenu(){this.input.active=!1,this.input.unlock(),this.ui.playing(!1),this.quiet(),this.audio?.suspend(),this.ui.message(`The road goes on`,[`You have reached the end of the free opening. Three tunnels, whoever sits in seat fourteen and three endings lie ahead.`,`Your journey is saved. It continues from here when you have the full game.`],[{text:`Get the whole journey`,act:this.exits.unlock},{text:`Return to the main menu`,act:()=>void this.toTitle()}])}probe(){let e=this.sim;return{mode:this.mode,s:Math.round(e.s),kmh:+(e.speed*3.6).toFixed(1),chapter:this.story?.state.chapter,clues:this.story?.state.clues,checkpoint:this.story?.state.checkpoint,where:this.player?.where,target:this.target?.id,talking:this.story?.talking}}};export{o2 as Game};