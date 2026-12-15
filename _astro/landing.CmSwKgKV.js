import{h as it,O as mt,B as At,i as ft,j as Te,U as Ke,k as ue,l as $e,H as Oe,N as pt,T as Pt,g as Ve,V as ze,A as gt,m as Ft,R as Rt,n as Lt,o as kt,p as Et,q as Ut,r as Bt,s as It,t as Nt,u as Dt,v as zt,W as $t,S as ct,w as Ot,I as Vt,e as Ht,x as vt,y as ut,z as Gt,D as Wt}from"./three.module.DieS7tF0.js";const O=1/60,de=Math.PI*2,Qt={count:4e3,density:2,species:5,timeScale:1,deal:"random",life:0,space:0,beta:.3,friction:.08,force:10,drift:0,align:0,cohere:0,noise:0,breathe:0,breathPeriod:60,speed:4,propel:0,reach:1,ownKind:!1,spin:0,spinSpread:0,leaders:0,leaderPull:1,leaderGoal:"wander",showLeaders:!0,pointer:"stir",pointerRadius:5,pointerStrength:1,twin:!1,nudge:-9,ghost:!1,theme:"night",colorBy:"kind",size:3,glow:.55,trail:.9,blend:"max",bloom:.4,bloomRadius:.4,homeText:!1},ht="abcdefghjkmnpqrstuvwxyz23456789";function qt(){const r=new Uint32Array(6);return crypto.getRandomValues(r),Array.from(r,e=>ht[e%ht.length]).join("")}function fe(r){return r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,r>>>0}function jt(r){let e=2166136261;for(let t=0;t<r.length;t++)e=Math.imul(e^r.charCodeAt(t),16777619);return fe(e)}function ae(r,e,t){return fe(r^fe((e|0)^fe((t|0)+2654435769)))/4294967296}function Kt(r,e,t){const o=new Float64Array(e*e);for(let i=0;i<e;i++)for(let s=0;s<e;s++){let a;r==="symmetric"?a=2*ae(t,Math.min(i,s),Math.max(i,s))-1:r==="chains"?a=i===s?1:s===(i+1)%e?.2:0:r==="chase"?a=i===s?.3:e===2?i===0?1:-1:s===(i+1)%e?1:i===(s+1)%e?-1:.2*(2*ae(t,i,s)-1):r==="all pull"?a=.5:a=2*ae(t,i,s)-1,o[i*e+s]=a}return o}function Xt(r,e,t,o){const i=jt(e),s=Math.max(10,Math.round(r.count)),a=Math.max(1,Math.min(8,Math.round(r.species))),f=s/r.density;let n=Math.sqrt(f/t),d=n*t;d<3&&(d=3),n<3&&(n=3);const h=Math.floor(d),v=Math.floor(n),b=h*v,l=new Int32Array(b*9);for(let g=0;g<v;g++)for(let w=0;w<h;w++){let K=(g*h+w)*9;for(let V=-1;V<=1;V++)for(let H=-1;H<=1;H++)l[K++]=(g+V+v)%v*h+(w+H+h)%h}const c=new Uint8Array(s),x=new Float64Array(s),S=fe(i^2577),T=fe(i^2850);for(let g=0;g<s;g++)c[g]=Math.floor(ae(S,g,0)*a),x[g]=ae(T,g,0);const M=Kt(r.deal,a,fe(i^3123)),_=fe(i^3396),y=fe(i^3669),F=Float64Array.from({length:a},(g,w)=>2*ae(_,w,0)-1),E=Float64Array.from({length:a*a},(g,w)=>40+120*ae(y,w,0)),k=Float64Array.from({length:a*a},(g,w)=>de*ae(y,w,1));return{seed:i,seedStr:e,n:s,K:a,Lx:d,Ly:n,gx:h,gy:v,cw:d/h,ch:n/v,ncell:b,nbr:l,kind:c,rank:x,base:M,live:Float64Array.from(M),spinU:F,period:E,phase:k,goal:de*ae(fe(i^3942),0,0),noiseKey:fe(i^2465)}}function Yt(r){const e=r.n,t=()=>new Float64Array(e);return{n:e,x:t(),y:t(),vx:t(),vy:t(),hx:t(),hy:t(),fx:t(),fy:t(),ax:t(),ay:t(),cx:t(),cy:t(),ws:t(),lo:t(),cell:new Int32Array(e),order:new Int32Array(e),start:new Int32Array(r.ncell+1),fill:new Int32Array(r.ncell),SX:t(),SY:t(),SHX:t(),SHY:t(),SK:new Uint8Array(e)}}function Jt(r,e){const t=Yt(r),o=fe(r.seed^1975),i=e.propel>0?e.speed:0;for(let s=0;s<r.n;s++){t.x[s]=ae(o,s,0)*r.Lx,t.y[s]=ae(o,s,1)*r.Ly;const a=ae(o,s,2)*de;t.hx[s]=Math.cos(a),t.hy[s]=Math.sin(a),t.vx[s]=i*t.hx[s],t.vy[s]=i*t.hy[s]}return t}function Zt(r,e,t){const{base:o,live:i,period:s,phase:a}=r;if(e.drift>0){const f=t*O;for(let n=0;n<i.length;n++){const d=o[n]+e.drift*Math.sin(de*f/s[n]+a[n]);i[n]=d>1?1:d<-1?-1:d}}else i.set(o)}function ei(r,e){return r.breathe>0?Math.max(0,r.noise*(1+r.breathe*Math.sin(de*e*O/r.breathPeriod))):r.noise}function ti(r,e,t,o,i){const{n:s,K:a,Lx:f,Ly:n,gx:d,gy:h,cw:v,ch:b,ncell:l,nbr:c,kind:x,rank:S,spinU:T}=r,M=f*.5,_=n*.5,{x:y,y:F,vx:E,vy:k,hx:g,hy:w,fx:K,fy:V,ax:H,ay:Y,cx:te,cy:ne,ws:m,lo:L,cell:P,order:q,start:C,fill:U,SX:N,SY:W,SHX:D,SHY:Q,SK:z}=e;C.fill(0);for(let p=0;p<s;p++){let $=y[p]/v|0;$>=d&&($=d-1);let X=F[p]/b|0;X>=h&&(X=h-1);const G=X*d+$;P[p]=G,C[G+1]++}for(let p=0;p<l;p++)C[p+1]+=C[p];U.set(C.subarray(0,l));for(let p=0;p<s;p++){const $=U[P[p]]++;q[$]=p,N[$]=y[p],W[$]=F[p],D[$]=g[p],Q[$]=w[p],z[$]=x[p]}const j=t.life,B=t.space,ee=t.beta,ce=j!==0||B!==0,_e=t.reach*t.reach,Le=t.ownKind,Be=r.live,Ie=1/ee,Ge=1/(1-ee);for(let p=0;p<l;p++){const $=p*9,X=C[p+1];for(let G=C[p];G<X;G++){const re=N[G],oe=W[G],se=z[G],Pe=se*a;let xe=0,me=0,ke=0,Ee=0,Fe=0,be=0,ye=0;for(let J=0;J<9;J++){const pe=c[$+J],Ct=C[pe+1];for(let ge=C[pe];ge<Ct;ge++){let Me=N[ge]-re;Me>M?Me-=f:Me<-M&&(Me+=f);let we=W[ge]-oe;we>_?we-=n:we<-_&&(we+=n);const De=Me*Me+we*we;if(De>=1)continue;if(De<_e&&(!Le||z[ge]===se)){let Re=1-De/_e;Re*=Re,ke+=Re*D[ge],Ee+=Re*Q[ge],ye+=Re,Fe+=Re*Me,be+=Re*we}if(!ce||ge===G||De===0)continue;const Qe=Math.sqrt(De),lt=(Qe<ee?B*(Qe*Ie-1):j*Be[Pe+z[ge]]*(1-Math.abs(2*Qe-1-ee)*Ge))/Qe;xe+=lt*Me,me+=lt*we}}const Z=q[G];K[Z]=xe,V[Z]=me,H[Z]=ke,Y[Z]=Ee,te[Z]=Fe,ne[Z]=be,m[Z]=ye}}const u=Math.pow(.5,O/Math.max(.001,t.friction)),A=O*t.force,R=O*t.cohere,ie=t.align,Se=t.speed,I=t.propel,ve=ei(t,o)*Math.PI,he=t.spin,yt=t.spinSpread,at=t.leaders,We=t.leaderPull,nt=t.leaderGoal==="wander"?r.goal+de*o*O/90:r.goal,Mt=Math.cos(nt),wt=Math.sin(nt),Ce=i&&i.active?i:null,Ne=t.pointer,Xe=t.pointerRadius,Tt=Xe*Xe,Ae=t.pointerStrength,_t=Ce&&Ne==="lead",ot=.5/O,St=r.noiseKey;for(let p=0;p<s;p++){let $=E[p]*u+A*K[p],X=k[p]*u+A*V[p];R!==0&&m[p]>0&&($+=R*te[p]/m[p],X+=R*ne[p]/m[p]);let G=0,re=0,oe=0;if(Ce){G=Ce.x-y[p],G>M?G-=f:G<-M&&(G+=f),re=Ce.y-F[p],re>_?re-=n:re<-_&&(re+=n);const Z=G*G+re*re;if(oe=Math.sqrt(Z)||1e-9,Z<Tt){const J=1-oe/Xe;if(Ce.down&&Ne!=="butterfly")$-=O*90*Ae*J*G/oe,X-=O*90*Ae*J*re/oe;else if(Ne==="attract")$+=O*25*Ae*J*G/oe,X+=O*25*Ae*J*re/oe;else if(Ne==="repel")$-=O*25*Ae*J*G/oe,X-=O*25*Ae*J*re/oe;else if(Ne==="stir"){const pe=Math.min(1,8*O*Ae*J);$+=pe*(Ce.vx-$),X+=pe*(Ce.vy-X)}}}let se=Math.sqrt($*$+X*X),Pe=g[p],xe=w[p];se>1e-9&&(Pe=$/se,xe=X/se);let me=Math.atan2(xe,Pe);const ke=H[p],Ee=Y[p],Fe=Math.sqrt(ke*ke+Ee*Ee);if(L[p]=m[p]>0?Fe/m[p]:0,ie>0){let Z=0,J=0;if(Fe>1e-12&&(Z=ke/Fe,J=Ee/Fe),at>0&&S[p]<at&&(_t?(Z+=We*G/oe,J+=We*re/oe):(Z+=We*Mt,J+=We*wt)),Z!==0||J!==0){let pe=Math.atan2(J,Z)-me;pe-=de*Math.round(pe/de),me+=ie*pe}}me+=O*(he+yt*T[x[p]]),ve>0&&(me+=ve*(2*ae(St,o,p)-1)),Pe=Math.cos(me),xe=Math.sin(me),se+=I*(Se-se),se>ot?se=ot:se<0&&(se=0),$=se*Pe,X=se*xe,E[p]=$,k[p]=X,g[p]=Pe,w[p]=xe;let be=y[p]+O*$;be>=f?be-=f:be<0&&(be+=f);let ye=F[p]+O*X;ye>=n?ye-=n:ye<0&&(ye+=n),y[p]=be,F[p]=ye}}const je={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class He{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ii=new mt(-1,1,1,-1,0,1);class si extends At{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}}const ri=new si;class st{constructor(e){this._mesh=new it(ri,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ii)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class xt extends He{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Te?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ke.clone(e.uniforms),this.material=new Te({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new st(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class dt extends He{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,f;this.inverse?(a=0,f=1):(a=1,f=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(f),s.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class ai extends He{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ni{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const o=e.getSize(new ue);this._width=o.width,this._height=o.height,t=new $e(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Oe}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xt(je),this.copyPass.material.blending=pt,this.timer=new Pt}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let o=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),a.needsSwap){if(o){const f=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(f.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(f.EQUAL,1,4294967295)}this.swapBuffers()}dt!==void 0&&(a instanceof dt?o=!0:a instanceof ai&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const o=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(o,i),this.renderTarget2.setSize(o,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(o,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const oi={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ue extends He{constructor(e,t=1,o,i){super(),this.strength=t,this.radius=o,this.threshold=i,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new $e(s,a,{type:Oe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const v=new $e(s,a,{type:Oe,depthBuffer:!1});v.texture.name="UnrealBloomPass.h"+h,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);const b=new $e(s,a,{type:Oe,depthBuffer:!1});b.texture.name="UnrealBloomPass.v"+h,b.texture.generateMipmaps=!1,this.renderTargetsVertical.push(b),s=Math.round(s/2),a=Math.round(a/2)}const f=oi;this.highPassUniforms=Ke.clone(f.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Te({uniforms:this.highPassUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader}),this.separableBlurMaterials=[];const n=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(n[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ue(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new ze(1,1,1),new ze(1,1,1),new ze(1,1,1),new ze(1,1,1),new ze(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ke.clone(je.uniforms),this.blendMaterial=new Te({uniforms:this.copyUniforms,vertexShader:je.vertexShader,fragmentShader:je.fragmentShader,premultipliedAlpha:!0,blending:gt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new Ft,this._fsQuad=new st(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(o,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(o,i),this.renderTargetsVertical[s].setSize(o,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ue(1/o,1/i),o=Math.round(o/2),i=Math.round(i/2)}render(e,t,o,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let f=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=f.texture,this.separableBlurMaterials[n].uniforms.direction.value=Ue.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[n]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=Ue.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[n]),e.clear(),this._fsQuad.render(e),f=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],o=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(o*o))/o);const i=[],s=[];for(let a=1;a<e;a+=2){const f=t[a],n=a+1<e?t[a+1]:0,d=f+n;i.push((a*f+(a+1)*n)/d),s.push(d)}return new Te({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Te({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Ue.BlurDirectionX=new ue(1,0);Ue.BlurDirectionY=new ue(0,1);const qe={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class li extends He{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ke.clone(qe.uniforms),this.material=new Rt({name:qe.name,uniforms:this.uniforms,vertexShader:qe.vertexShader,fragmentShader:qe.fragmentShader}),this._fsQuad=new st(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Lt.getTransfer(this._outputColorSpace)===kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Et?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ut?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===It?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Dt?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===zt&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const le=r=>{const e=new Ve(r);return[e.r,e.g,e.b]},Ze={night:{bg:"#15151a",kinds:["#ff7a59","#ffd166","#7bdff2","#b892ff","#6ee7a8","#ff6fb5","#5b8cff","#f4f1de"].map(le),cycle:["#ff7a59","#ffd166","#6ee7a8","#7bdff2","#5b8cff","#b892ff","#ff6fb5"].map(le),ramp:["#283152","#7a5cc4","#ff7a59","#ffd166"].map(le),div:["#4b5060","#7a5cc4","#ff6fb5","#ffd166"].map(le),lead:le("#ffffff"),ghost:le("#dfe6ff")},paper:{bg:"#fbfaf7",kinds:["#b5482a","#c18c12","#1f7a99","#5b3fa0","#2f8a57","#a8336b","#2f4fb0","#4a4a4a"].map(le),cycle:["#b5482a","#c18c12","#2f8a57","#1f7a99","#2f4fb0","#5b3fa0","#a8336b"].map(le),ramp:["#d9d3c6","#7a6aa8","#b5482a","#5a1d0e"].map(le),div:["#dcd7cc","#8a7bb8","#a8336b","#5a1d0e"].map(le),lead:le("#111111"),ghost:le("#333a55")}};function Ye(r,e,t,o){e=e<0?0:e>1?1:e;const i=e*(r.length-1),s=Math.min(r.length-2,Math.floor(i)),a=i-s,f=r[s],n=r[s+1];t[o]=f[0]+(n[0]-f[0])*a,t[o+1]=f[1]+(n[1]-f[1])*a,t[o+2]=f[2]+(n[2]-f[2])*a}function bt(r,e,t,o){e-=Math.floor(e);const i=e*r.length,s=Math.floor(i)%r.length,a=i-Math.floor(i),f=r[s],n=r[(s+1)%r.length];t[o]=f[0]+(n[0]-f[0])*a,t[o+1]=f[1]+(n[1]-f[1])*a,t[o+2]=f[2]+(n[2]-f[2])*a}function fi(r,e,t,o,i=0){bt(Ze[r].cycle,Math.atan2(t,e)/de+.5,o,i)}const ci="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ui=`
  attribute vec2 iPos; attribute vec2 iVel; attribute vec4 iCol;
  uniform vec4 uView; uniform float uRad, uStreak, uMaxLen;
  varying vec2 vP; varying float vLen; varying vec4 vCol;
  void main() {
    vec2 v = iVel * uStreak;
    float L = min(length(v), uMaxLen);
    vec2 dir = L > 1e-6 ? normalize(v) : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);
    // The quad runs from a radius ahead of the particle to a radius behind
    // where it was a frame ago.
    float along = mix(-L - uRad, uRad, position.x);
    float across = position.y * uRad;
    vec2 p = iPos + dir * along + nrm * across;
    vP = vec2(along, across) / uRad; vLen = L / uRad; vCol = iCol;
    gl_Position = vec4(p * uView.xy + uView.zw, 0.0, 1.0);
  }`,hi=`
  uniform float uInk;
  varying vec2 vP; varying float vLen; varying vec4 vCol;
  void main() {
    // distance to the segment the particle swept this frame, in radii
    float t = clamp(vP.x, -vLen, 0.0);
    vec2 d = vec2(vP.x - t, vP.y);
    float a = exp(-dot(d, d) * 4.0) * vCol.a;
    vec3 c = mix(vCol.rgb, 1.0 - vCol.rgb, uInk);
    gl_FragColor = vec4(c * a, 1.0);
  }`;function Je(r){const e=new Vt;e.setAttribute("position",new Ht(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),e.setIndex([0,1,2,0,2,3]);const t=(n,d)=>{const h=new Gt(new Float32Array(r*d),d);return h.setUsage(Wt),e.setAttribute(n,h),h},o=t("iPos",2),i=t("iVel",2),s=t("iCol",4);e.instanceCount=0;const a=new Te({uniforms:{uView:{value:new vt},uRad:{value:.1},uStreak:{value:O},uMaxLen:{value:.6},uInk:{value:0}},vertexShader:ui,fragmentShader:hi,blending:gt,transparent:!0,depthTest:!1,depthWrite:!1}),f=new it(e,a);return f.frustumCulled=!1,{mesh:f,mat:a,g:e,pos:o,vel:i,col:s,cap:r}}function di(r,{maxPixels:e=1/0}={}){const t=new $t({canvas:r,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.autoClear=!1;const o=new mt(-1,1,1,-1,0,1),i=new ct;let s=Je(1),a=Je(1);i.add(s.mesh,a.mesh);const f=()=>new $e(2,2,{type:Oe,minFilter:ut,magFilter:ut,depthBuffer:!1}),n=f();let d=f(),h=f();const v=new Te({uniforms:{tPrev:{value:null},tFrame:{value:null},uDecay:{value:.9},uAdd:{value:0}},vertexShader:ci,fragmentShader:`
      uniform sampler2D tPrev, tFrame; uniform float uDecay, uAdd; varying vec2 vUv;
      void main() {
        // The small subtraction lets old light reach zero; half floats can
        // otherwise stall a hair above it.
        vec3 p = max(texture2D(tPrev, vUv).rgb * uDecay - 0.0004, 0.0);
        vec3 f = texture2D(tFrame, vUv).rgb;
        gl_FragColor = vec4(mix(max(p, f), p + f, uAdd), 1.0);
      }`,blending:pt,depthTest:!1,depthWrite:!1}),b=new ct;b.add(new it(new Ot(2,2),v));const l=new ni(t),c=new xt({uniforms:{tTrail:{value:null},uBg:{value:new Ve},uExposure:{value:1},uInk:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform sampler2D tTrail; uniform vec3 uBg; uniform float uExposure, uInk; varying vec2 vUv;
      void main() {
        vec3 L = texture2D(tTrail, vUv).rgb * uExposure;
        vec3 night = uBg + (1.0 - exp(-L));
        vec3 paper = uBg * exp(-L);
        gl_FragColor = vec4(mix(night, paper, uInk), 1.0);
      }`}),x=new Ue(new ue(256,256),.8,.5,.04);l.addPass(c),l.addPass(x),l.addPass(new li);let S=null,T=1,M=1,_=1;const y=new vt;function F(){for(const m of[n,d,h])t.setRenderTarget(m),t.setClearColor(0,0),t.clear();t.setRenderTarget(null)}function E(){S&&(T=Math.max(M/S.Lx,_/S.Ly),y.set(2*T/M,2*T/_,-S.Lx*T/M,-S.Ly*T/_))}function k(){M=Math.max(1,r.clientWidth),_=Math.max(1,r.clientHeight);const m=Math.max(.5,Math.min(2,window.devicePixelRatio||1,Math.sqrt(e/(M*_))));t.setPixelRatio(m),t.setSize(M,_,!1);const L=Math.floor(M*m),P=Math.floor(_*m);for(const q of[n,d,h])q.setSize(L,P);l.setPixelRatio(m),l.setSize(M,_),F(),E()}const g=new ResizeObserver(k);g.observe(r),k();function w(m,L){if(L<=m.cap)return m;i.remove(m.mesh),m.g.dispose(),m.mat.dispose();const P=Je(Math.ceil(L*1.25));return i.add(P.mesh),P}function K(m){S=m,s=w(s,m.n),a=w(a,m.n),E(),F()}function V(m,L){return{x:(m-M/2)/T+S.Lx/2,y:(_/2-L)/T+S.Ly/2}}function H(m,L,P){const q=S.n,C=m.pos.array,U=m.vel.array;for(let N=0;N<q;N++)C[2*N]=L.x[N],C[2*N+1]=L.y[N],U[2*N]=L.vx[N],U[2*N+1]=L.vy[N];P(m.col.array),m.pos.needsUpdate=m.vel.needsUpdate=m.col.needsUpdate=!0,m.g.instanceCount=q}function Y(m,{st:L,params:P,divLog:q}){const C=Ze[P.theme==="paper"?"paper":"night"],U=S.n,N=S.kind,W=S.rank;let D=P.colorBy;D==="divergence"&&!q&&(D="kind");const Q=Math.max(1,P.speed*1.5),z=P.nudge;for(let j=0,B=0;j<U;j++,B+=4){if(D==="heading")bt(C.cycle,Math.atan2(L.hy[j],L.hx[j])/de+.5,m,B);else if(D==="order")Ye(C.ramp,L.lo[j]*L.lo[j],m,B);else if(D==="speed")Ye(C.ramp,Math.hypot(L.vx[j],L.vy[j])/Q,m,B);else if(D==="divergence")Ye(C.div,(q[j]-z)/-z,m,B);else{const ee=C.kinds[N[j]%C.kinds.length];m[B]=ee[0],m[B+1]=ee[1],m[B+2]=ee[2]}if(m[B+3]=1,P.showLeaders&&P.leaders>0&&W[j]<P.leaders){const ee=C.lead;m[B]+=(ee[0]-m[B])*.65,m[B+1]+=(ee[1]-m[B+1])*.65,m[B+2]+=(ee[2]-m[B+2])*.65,m[B+3]=2.2}}}function te({st:m,twin:L,params:P,steps:q,divLog:C}){if(!S)return;const U=P.theme==="paper"?1:0,N=Ze[U?"paper":"night"],W=P.size/T;for(const Q of[s,a]){const z=Q.mat.uniforms;z.uView.value.copy(y),z.uRad.value=W,z.uStreak.value=O*q,z.uInk.value=U}if(H(s,m,Q=>Y(Q,{st:m,params:P,divLog:C})),L&&P.ghost){const Q=N.ghost;H(a,L,z=>{for(let j=0,B=0;j<S.n;j++,B+=4)z[B]=Q[0],z[B+1]=Q[1],z[B+2]=Q[2],z[B+3]=.55}),a.mesh.visible=!0}else a.mesh.visible=!1;t.setRenderTarget(n),t.setClearColor(0,0),t.clear(),t.render(i,o),v.uniforms.tPrev.value=d.texture,v.uniforms.tFrame.value=n.texture,v.uniforms.uDecay.value=Math.pow(P.trail,q),v.uniforms.uAdd.value=P.blend==="add"?1:0,t.setRenderTarget(h),t.render(b,o),[d,h]=[h,d];const D=c.uniforms;D.tTrail.value=d.texture,D.uBg.value.set(N.bg),D.uExposure.value=P.glow*(U?2.4:1),D.uInk.value=U,x.enabled=!U&&P.bloom>0,x.strength=P.bloom,x.radius=P.bloomRadius,t.setRenderTarget(null),l.render()}function ne(){g.disconnect();for(const m of[n,d,h])m.dispose();l.dispose(),t.dispose(),t.forceContextLoss()}return{setWorld:K,draw:te,toWorld:V,clearTrails:F,dispose:ne,renderer:t}}const et={length:60,hold:5,high:1,low:.4};function mi(r){const{length:e,hold:t,high:o,low:i}=et,s=(r%e+e)%e;if(s<t)return o;const a=(s-t)/(e-t);return i+(o-i)*(1+Math.cos(2*Math.PI*a))/2}const pi={peak:.5,rise:.1,fall:.9};function gi(r,e,t){const{peak:o,rise:i,fall:s}=pi;if(!(t>=0)||t>=i+s)return r;const a=Math.max(o,r);if(t<i)return e+(a-e)*(t/i);const f=(t-i)/s;return a+(r-a)*f*f*(3-2*f)}function vi(r,e,t){const o=e*t,i=new Int16Array(o),s=new Int16Array(o),a=new Float32Array(o);for(const f of[!0,!1]){const n=l=>r[l]>0===f,d=new Float32Array(o).fill(1/0),h=new Int16Array(o).fill(-1),v=new Int16Array(o).fill(-1);for(let l=0;l<o;l++)n(l)&&(d[l]=0,h[l]=l%e,v[l]=l/e|0);const b=(l,c,x,S,T)=>{const M=l+S,_=c+T;if(M<0||_<0||M>=e||_>=t)return;const y=_*e+M;if(h[y]<0)return;const F=Math.hypot(l-h[y],c-v[y]);F<d[x]&&(d[x]=F,h[x]=h[y],v[x]=v[y])};for(let l=0;l<t;l++){for(let c=0;c<e;c++){const x=l*e+c;b(c,l,x,-1,0),b(c,l,x,0,-1),b(c,l,x,-1,-1),b(c,l,x,1,-1)}for(let c=e-1;c>=0;c--)b(c,l,l*e+c,1,0)}for(let l=t-1;l>=0;l--){for(let c=e-1;c>=0;c--){const x=l*e+c;b(c,l,x,1,0),b(c,l,x,0,1),b(c,l,x,1,1),b(c,l,x,-1,1)}for(let c=0;c<e;c++)b(c,l,l*e+c,-1,0)}for(let l=0;l<o;l++)n(l)||(i[l]=h[l]<0?l%e:h[l],s[l]=h[l]<0?l/e|0:v[l],a[l]=f?Math.min(d[l],1e4):-d[l])}return{sd:a,qx:i,qy:s}}function xi(r,e,t,o,i){return{...vi(r,e,t),mask:r,W:e,H:t,left:o,top:i}}function bi(r,e,t,o,i=1.5,s=.5){const{sd:a,qx:f,qy:n,mask:d,W:h,H:v,left:b,top:l}=r,{scale:c,cx:x,cy:S,Lx:T,Ly:M}=o;let _=0;for(let y=0;y<t;y++){const F=(e.x[y]-T/2)*c+x-b,E=S-(e.y[y]-M/2)*c-l;if(F<0||E<0||F>=h||E>=v)continue;const k=(E|0)*h+(F|0);if(a[k]>i+1.5)continue;const g=d[k]>0,w=f[k]+.5,K=n[k]+.5;let V=g?w-F:F-w,H=g?K-E:E-K;const Y=Math.hypot(V,H);Y<1e-6?(V=0,H=-1):(V/=Y,H/=Y);let te=V,ne=H;const m=F|0,L=E|0;if(m>0&&L>0&&m<h-1&&L<v-1){let D=a[k+1]-a[k-1],Q=a[k+h]-a[k-h];const z=Math.hypot(D,Q);z>.5&&(D/=z,Q/=z,D*V+Q*H>.3&&(te=D,ne=Q))}let P,q;if(g)P=w+te*i,q=K+ne*i;else{const D=a[k]-.5;if(D>=i)continue;P=F+te*(i-D),q=E+ne*(i-D)}e.x[y]=(b+P-x)/c+T/2,e.y[y]=(S-(l+q))/c+M/2;const C=te,U=-ne,N=e.vx[y]*C+e.vy[y]*U;N<0&&(e.vx[y]-=(1+s)*N*C,e.vy[y]-=(1+s)*N*U);const W=Math.hypot(e.vx[y],e.vy[y]);W>1e-9&&(e.hx[y]=e.vx[y]/W,e.hy[y]=e.vy[y]/W),_++}return _}function yi(r,e,t,o,i=3){const{sd:s,mask:a,W:f,H:n}=r,d=[],h=[];for(let b=0;b<f*n;b++){if(a[b]>0||t[rt(r,t,b)]<0)continue;const l=s[b]-.5,c=(l<=i?1:Math.max(0,1-(l-i)))*(1-e[b]);c>.01&&(d.push(b),h.push(c))}const v=()=>new Float32Array(o*3);return{letters:o,ids:t,rim:Int32Array.from(d),alpha:Float32Array.from(h),c:v(),d:v()}}function rt(r,e,t){return r.mask[t]>0?t:r.qy[t]*r.W+r.qx[t]}function Mi(r,e,t,o,i,s,a=16){const{sd:f,W:n,H:d,left:h,top:v}=e,{scale:b,cx:l,cy:c,Lx:x,Ly:S}=i,{ids:T,d:M}=r,_=[0,0,0];for(let y=0;y<o;y++){const F=(t.x[y]-x/2)*b+l-h,E=c-(t.y[y]-S/2)*b-v;if(F<0||E<0||F>=n||E>=d)continue;const k=(E|0)*n+(F|0);if(f[k]>=a)continue;const g=T[rt(e,T,k)];if(g<0)continue;const w=f[k]<=0?1:1-f[k]/a;s(y,_),M[3*g]+=w*_[0],M[3*g+1]+=w*_[1],M[3*g+2]+=w*_[2]}}function wi(r,e,{halfLife:t=1.5,gain:o=.001,dt:i=1/60}={}){const s=Math.pow(.5,e*i/t),{c:a,d:f}=r;for(let n=0;n<a.length;n++)a[n]=a[n]*s+f[n]*o,f[n]=0}function Ti(r,e,t,o,i=0){const{ids:s,rim:a,alpha:f,c:n,letters:d}=r,h=new Uint8ClampedArray(d*3);for(let v=0;v<d;v++){const b=n[3*v],l=n[3*v+1],c=n[3*v+2],x=Math.max(b,l,c),S=x>i?(x-i)/x:0,T=M=>Math.round(255*o*(1-Math.exp(-M*S)));h[3*v]=T(b),h[3*v+1]=T(l),h[3*v+2]=T(c)}for(let v=0;v<a.length;v++){const b=a[v],l=s[rt(e,s,b)],c=4*b;t[c]=h[3*l],t[c+1]=h[3*l+1],t[c+2]=h[3*l+2],t[c+3]=Math.round(255*f[v])}}function _i(r,{cssW:e,cssH:t,pt:o=22,family:i='"Inter Variable", system-ui, sans-serif',weight:s=800,tracking:a=.3,pad:f=28}){let n=o*4/3;const d=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),h=g=>{d.font=`${s} ${g}px ${i}`;let w=0;for(const K of r)w+=d.measureText(K).width+g*a;return w-g*a},v=h(n);v>e*.86&&(n*=e*.86/v);const b=h(n),l=Math.ceil(b+2*f),c=Math.ceil(n*1.2+2*f);d.canvas.width=l,d.canvas.height=c,d.font=`${s} ${n}px ${i}`,d.textBaseline="middle",d.fillStyle="#fff";let x=f,S=0;const T=[];for(const g of r){const w=d.measureText(g).width;d.fillText(g,x,c/2),g.trim()&&T.push([x-n*a/2,x+w+n*a/2,S++]),x+=w+n*a}const M=d.getImageData(0,0,l,c).data,_=new Uint8Array(l*c),y=new Float32Array(l*c),F=new Int8Array(l*c).fill(-1);for(let g=0;g<l*c;g++)if(_[g]=M[4*g+3]>127?1:0,y[g]=M[4*g+3]/255,_[g]){const w=g%l+.5;for(const[K,V,H]of T)if(w>=K&&w<V){F[g]=H;break}}const E=Math.round(e/2-l/2),k=Math.round(t/2-c/2);return{mask:_,cover:y,ids:F,letters:S,W:l,H:c,left:E,top:k,px:n}}const Si="SEEKING ALIGNMENT",tt={...Qt,count:5e3,density:2,species:5,align:1,noise:.12,speed:6,propel:1,colorBy:"heading",trail:.92,size:2.5,pointer:"stir"};function Ci(r,e){return Math.round(Math.min(6e3,Math.max(1200,tt.count*(r*e)/(1440*900))))}function Ai(){return"night"}function Ri(r){const e=r.querySelector("canvas"),t=Math.max(1,e.clientWidth),o=Math.max(1,e.clientHeight),i={...tt,count:Ci(t,o),theme:Ai()},s=new URLSearchParams(location.search).get("seed")||qt(),a=di(e,{maxPixels:45e5}),f=Xt(i,s,Math.max(.3,Math.min(4,t/o))),n=Jt(f,i);a.setWorld(f);let d=0,h=tt.noise,v=null,b=-1e9,l=h;const c={active:!1,down:!1,x:0,y:0,vx:0,vy:0,lastT:0},x=[],S=(u,A,R,ie)=>{u.addEventListener(A,R,ie),x.push(()=>u.removeEventListener(A,R,ie))};let T=null,M=!0,_="",y=0,F=null,E=22,k=1.5,g=.1,w=1.5,K=.001,V=3,H=1.2,Y=null,te=null,ne=0;const m=(u,A)=>fi("night",n.hx[u],n.hy[u],A,0);let L=!1;document.fonts?.load('800 30px "Inter Variable"').then(()=>{L=!0,_=""},()=>{L=!0});function P(){const u=e.clientWidth,A=e.clientHeight,R=`${u}x${A}:${L}:${E}:${V}`;if(R===_||u<2||A<2)return;_=R;const ie=a.toWorld(0,0);F={scale:1/(a.toWorld(1,0).x-ie.x),cx:u/2,cy:A/2,Lx:f.Lx,Ly:f.Ly};const I=_i(Si,{cssW:u,cssH:A,pt:E});T={...xi(I.mask,I.W,I.H,I.left,I.top),px:I.px},Y=yi(T,I.cover,I.ids,I.letters,V),U.width=I.W,U.height=I.H,Object.assign(U.style,{left:`${I.left}px`,top:`${I.top}px`,width:`${I.W}px`,height:`${I.H}px`}),te=U.getContext("2d").createImageData(I.W,I.H),D()}function q(u){u&&P();for(let A=0;A<u;A++)i.align=v??mi(d*O),i.noise=gi(h,l,(d-b)*O),Zt(f,i,d),ti(f,n,i,d,c),M&&T&&(y=bi(T,n,f.n,F,k),g>0&&Y&&Mi(Y,T,n,f.n,F,m)),d++}S(e,"pointermove",u=>{if(u.pointerType!=="mouse")return;const A=a.toWorld(u.offsetX,u.offsetY);if(c.active&&u.timeStamp>c.lastT){const R=Math.max(8,u.timeStamp-c.lastT)/1e3;c.vx+=((A.x-c.x)/R-c.vx)*.4,c.vy+=((A.y-c.y)/R-c.vy)*.4}c.x=A.x,c.y=A.y,c.lastT=u.timeStamp,c.active=!0}),S(e,"pointerleave",()=>{c.active=!1}),S(e,"click",()=>{l=i.noise,b=d});const C=document.createElement("pre");C.style.cssText="position:fixed;left:10px;bottom:10px;z-index:50;margin:0;padding:8px 10px;font:11px/1.5 ui-monospace,monospace;color:#e8e5df;background:rgba(21,21,26,.88);border-radius:6px;pointer-events:auto;user-select:text;display:none",document.body.append(C),x.push(()=>C.remove());const U=document.createElement("canvas");U.style.cssText="position:absolute;pointer-events:none;mix-blend-mode:screen",r.append(U),x.push(()=>U.remove());function N(u){if(!Y||!te)return;if(!M||g<=0){U.style.display="none";return}U.style.display="block",wi(Y,u,{halfLife:w,gain:K,dt:O}),Ti(Y,T,te.data,g,H),U.getContext("2d").putImageData(te,0,0);let A=0;for(let R=0;R<Y.c.length;R++)A=Math.max(A,Y.c[R]);ne=A}const W=document.createElement("canvas");W.style.cssText="position:absolute;pointer-events:none;opacity:.35;display:none",r.append(W),x.push(()=>W.remove());function D(){if(!T)return;const{W:u,H:A,left:R,top:ie,sd:Se}=T;W.width=u,W.height=A,Object.assign(W.style,{left:`${R}px`,top:`${ie}px`,width:`${u}px`,height:`${A}px`});const I=W.getContext("2d"),ve=I.createImageData(u,A);for(let he=0;he<u*A;he++)Se[he]<=0&&Se[he]>-1.5&&(ve.data[4*he]=255,ve.data[4*he+1]=80,ve.data[4*he+2]=80,ve.data[4*he+3]=255);I.putImageData(ve,0,0)}S(window,"keydown",u=>{u.shiftKey&&(u.key==="D"||u.key==="d")&&(u.target instanceof Element&&u.target.closest("input, textarea, select, [contenteditable]")||(C.style.display=C.style.display==="none"?"block":"none",W.style.display=C.style.display==="none"||!M?"none":"block"))});let Q=60,z=0,j=0;function B(u){if(C.style.display==="none"||u-j<250)return;j=u;let A=0,R=0;for(let I=0;I<f.n;I++)A+=n.hx[I],R+=n.hy[I];const ie=d*O,Se=ie%et.length;C.textContent=[`seed ${s}   replay: /?seed=${s}`,`${f.n} particles · box ${f.Lx.toFixed(1)} × ${f.Ly.toFixed(1)}`,`${z.toFixed(2)} ms a step · ${Math.round(Q)} fps · t ${ie.toFixed(0)} s`,`alignment ${i.align.toFixed(2)} ${v===null?`(cycle ${Se.toFixed(0)} of ${et.length} s)`:"(pinned)"}`,`noise ${i.noise.toFixed(3)} (normal ${h})`,`speed ${i.speed} · own kind only ${i.ownKind?"on":"off"} · theme ${i.theme}`,`field aligned ${(Math.hypot(A,R)/f.n).toFixed(2)}  (0 every which way, 1 one heading)`,`letters ${M?`on, ${E} pt = ${T?T.px.toFixed(0):"?"} px (outline in red), margin ${k} px, ${y} particles on an edge`:"off"}`,`charge ${g} bright, ${V} px rim, shows above ${H}, ${w} s half-life, gain ${K} · brightest letter ${ne.toFixed(2)}`,"console: landing.alignment = 0.5 · = null resumes the cycle · landing.letters = false · landing.letterSize = 24 · landing.letterMargin = 3","         landing.charge = 0.3 (0 off) · landing.chargeFloor = 1.5 · landing.outline = 4 · landing.chargeHalfLife = 3 · landing.chargeGain = 0.002"].join(`
`)}const ee={get alignment(){return i.align},set alignment(u){v=u==null?null:Number(u)},get noise(){return h},set noise(u){h=Number(u)},get speed(){return i.speed},set speed(u){i.speed=Number(u)},get ownKind(){return i.ownKind},set ownKind(u){i.ownKind=!!u},get seed(){return s},get letters(){return M},get charge(){return g},set charge(u){g=Math.max(0,Math.min(1,Number(u)))},get chargeFloor(){return H},set chargeFloor(u){H=Math.max(0,Number(u))},get outline(){return V},set outline(u){V=Math.max(.5,Number(u))},get chargeHalfLife(){return w},set chargeHalfLife(u){w=Math.max(.05,Number(u))},get chargeGain(){return K},set chargeGain(u){K=Math.max(0,Number(u))},get letterSize(){return E},set letterSize(u){E=Number(u)},get letterMargin(){return k},set letterMargin(u){k=Number(u)},set letters(u){M=!!u,C.style.display!=="none"&&(W.style.display=M?"block":"none")}};if(window.landing=ee,x.push(()=>{window.landing===ee&&delete window.landing}),matchMedia("(prefers-reduced-motion: reduce)").matches){for(let u=0;u<180;u++)q(1),a.draw({st:n,twin:null,params:i,steps:1,divLog:null}),N(1);return()=>{x.forEach(u=>u()),a.dispose()}}let ce=0,_e=0,Le=0,Be=!0;function Ie(u){ce=requestAnimationFrame(Ie);const A=Le?Math.min(100,u-Le):1e3/60;Le=u,Q+=(1e3/Math.max(1,A)-Q)*.05,_e+=A/1e3/O;let R=Math.floor(_e);_e-=R,R>2&&(R=2,_e=0);const ie=performance.now();q(R),R&&(z+=((performance.now()-ie)/R-z)*.1),c.vx*=.85,c.vy*=.85,a.draw({st:n,twin:null,params:i,steps:R,divLog:null}),R&&N(R),B(u)}const Ge=new IntersectionObserver(([u])=>{Be=u.isIntersecting,Be&&!ce&&(Le=0,ce=requestAnimationFrame(Ie)),!Be&&ce&&(cancelAnimationFrame(ce),ce=0)});return Ge.observe(r),x.push(()=>Ge.disconnect()),ce=requestAnimationFrame(Ie),()=>{cancelAnimationFrame(ce),ce=0,x.forEach(u=>u()),a.dispose()}}export{Ri as mount};
