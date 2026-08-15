(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=(()=>{let e=(e,t,n)=>Math.min(n,Math.max(t,e)),t=e=>2**Math.ceil(Math.log2(Math.max(1,e))),n=(e,t)=>typeof e==`function`?e(t):e,r=(e={},t={})=>{let n={...e,...t,shape:t.shape?{...e.shape||{},...t.shape}:e.shape,optics:t.optics?{...e.optics||{},...t.optics}:e.optics,style:t.style?{...e.style||{},...t.style}:e.style,surface:t.surface?{...e.surface||{},...t.surface}:e.surface,motion:t.motion?{...e.motion||{},...t.motion}:e.motion};for(let e of[`shape`,`optics`,`style`,`surface`,`motion`])n[e]===void 0&&delete n[e];for(let r of[`layers`,`content`])Object.prototype.hasOwnProperty.call(t,r)?n[r]=t[r]:Object.prototype.hasOwnProperty.call(e,r)?n[r]=e[r]:delete n[r];return n},i=Object.freeze({clear:{shape:{radius:.34,radiusMax:242,bevel:.205,irregularity:1.1},optics:{ior:1.47,refraction:1.08,roughness:.018,depth:48},style:{tint:[.82,.94,1],tintStrength:.32,matte:.015},surface:{texture:.82,scale:1,grain:.72,rear:.82},interaction:1,motion:{mode:`group`,coupling:.78,parallax:6.2,tilt:4.8,lift:9,scale:.006,press:.014,inertia:.13,layerSeparation:3.2}},frosted:{shape:{radius:.3,radiusMax:220,bevel:.19,irregularity:1.25},optics:{ior:1.46,refraction:1.02,roughness:.075,depth:62},style:{tint:[.72,.88,1],tintStrength:.44,matte:.32},surface:{texture:.72,scale:.92,grain:.86,rear:.78},interaction:.86,motion:{mode:`group`,coupling:.76,parallax:5.2,tilt:4.1,lift:7,scale:.005,press:.012,inertia:.115,layerSeparation:2.8}},panel:{shape:{radius:.12,radiusMax:58,bevel:.13,irregularity:.72},optics:{ior:1.455,refraction:.78,roughness:.046,depth:54},style:{tint:[.7,.86,.96],tintStrength:.38,matte:.18},surface:{texture:.58,scale:1.2,grain:.62,rear:.7},interaction:.42,motion:{mode:`group`,coupling:.72,parallax:4.4,tilt:3.25,lift:6,scale:.004,press:.01,inertia:.09,layerSeparation:2.4}},control:{shape:{radius:.5,radiusMax:999,bevel:.22,irregularity:.48},optics:{ior:1.47,refraction:1.12,roughness:.028,depth:38},style:{tint:[.78,.92,1],tintStrength:.46,matte:.055},surface:{texture:.48,scale:1.1,grain:.5,rear:.6},interaction:1.18,motion:{mode:`surface`,coupling:.68,parallax:7.4,tilt:5.6,lift:11,scale:.008,press:.018,inertia:.17,layerSeparation:3.8}},dense:{shape:{radius:.31,radiusMax:220,bevel:.2,irregularity:1.05},optics:{ior:1.49,refraction:1.3,roughness:.055,depth:108},style:{tint:[.66,.84,.98],tintStrength:.68,matte:.24},surface:{texture:.82,scale:.84,grain:.74,rear:.92},interaction:.96,motion:{mode:`surface`,coupling:.7,parallax:6.8,tilt:5.1,lift:12,scale:.007,press:.015,inertia:.12,layerSeparation:4.2}},line:{shape:{radius:.5,radiusMax:999,bevel:.32,irregularity:.26},optics:{ior:1.47,refraction:1.18,roughness:.022,depth:24},style:{tint:[.72,.9,1],tintStrength:.42,matte:.025},surface:{texture:.32,scale:1.4,grain:.34,rear:.38},interaction:.72,motion:{mode:`surface`,coupling:.62,parallax:4.8,tilt:3.8,lift:5,scale:.004,press:.012,inertia:.16,layerSeparation:2.6}}}),a=(e=1,t=1)=>{let n=document.createElement(`canvas`);return n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t)),n},o=(e,{crossOrigin:t}={})=>new Promise((n,r)=>{if(e instanceof HTMLImageElement){e.complete&&e.naturalWidth?n(e):(e.addEventListener(`load`,()=>n(e),{once:!0}),e.addEventListener(`error`,r,{once:!0}));return}let i=new Image;t&&(i.crossOrigin=t),i.decoding=`async`,i.addEventListener(`load`,()=>n(i),{once:!0}),i.addEventListener(`error`,r,{once:!0}),i.src=e}),s=()=>`#version 300 es
    precision highp float;

    uniform sampler2D u_background;
    uniform sampler2D u_scene;
    uniform sampler2D u_fieldAtlas;
    uniform sampler2D u_colorAtlas;
    uniform sampler2D u_shapeAtlas;
    uniform vec2 u_resolution;
    uniform vec2 u_imageSize;
    uniform float u_dpr;
    uniform float u_time;
    uniform float u_textureStrength;
    uniform int u_activeElement;
    uniform vec4 u_rect;
    uniform vec4 u_state;
    uniform vec4 u_shape;
    uniform vec4 u_optics;
    uniform vec4 u_style;
    uniform vec4 u_styleExtra;
    uniform vec4 u_surface;
    uniform vec4 u_contentScreen;
    uniform vec4 u_contentAtlasRect;
    uniform vec4 u_shapeAtlasRect;
    uniform vec4 u_contentOpts;

    out vec4 outColor;

    vec3 srgbToLinear(vec3 color) {
      vec3 low = color / 12.92;
      vec3 high = pow((color + 0.055) / 1.055, vec3(2.4));
      return mix(low, high, step(vec3(0.04045), color));
    }

    vec3 linearToSrgb(vec3 color) {
      color = max(color, vec3(0.0));
      vec3 low = color * 12.92;
      vec3 high = 1.055 * pow(color, vec3(1.0 / 2.4)) - 0.055;
      return mix(low, high, step(vec3(0.0031308), color));
    }

    float sdRoundRect(vec2 p, vec4 rect, float radius) {
      vec2 halfSize = rect.zw * 0.5;
      vec2 center = rect.xy + halfSize;
      vec2 q = abs(p - center) - halfSize + vec2(radius);
      return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - radius;
    }

    vec2 coverUv(vec2 screenUv) {
      float screenAspect = u_resolution.x / u_resolution.y;
      float imageAspect = u_imageSize.x / u_imageSize.y;
      vec2 uv = screenUv;

      if (screenAspect > imageAspect) {
        float visibleHeight = imageAspect / screenAspect;
        uv.y = (uv.y - 0.5) * visibleHeight + 0.5;
      } else {
        float visibleWidth = screenAspect / imageAspect;
        uv.x = (uv.x - 0.5) * visibleWidth + 0.5;
      }

      return clamp(uv, 0.001, 0.999);
    }

    vec3 sampleBackground(vec2 pixel) {
      vec2 screenUv = clamp(pixel / u_resolution, 0.0, 1.0);
      return texture(u_background, coverUv(screenUv)).rgb;
    }

    vec3 sampleBackgroundLod(vec2 pixel, float lod) {
      vec2 screenUv = clamp(pixel / u_resolution, 0.0, 1.0);
      return textureLod(u_background, coverUv(screenUv), lod).rgb;
    }

    vec3 sampleScene(vec2 pixel) {
      vec2 uv = clamp(pixel / u_resolution, 0.0, 1.0);
      uv.y = 1.0 - uv.y;
      return texture(u_scene, uv).rgb;
    }

    vec4 sampleAtlas(
      sampler2D atlas,
      vec2 pixel,
      vec4 screenRect,
      vec4 atlasRect
    ) {
      vec2 local = (pixel - screenRect.xy) / max(screenRect.zw, vec2(1.0));
      float inside = step(0.0, local.x) * step(0.0, local.y)
        * step(local.x, 1.0) * step(local.y, 1.0);
      vec2 uv = atlasRect.xy + clamp(local, 0.0, 1.0) * atlasRect.zw;
      return texture(atlas, uv) * inside;
    }

    vec2 tiltLensPoint(vec2 p, vec4 rect, vec4 state, float interaction) {
      float hover = state.x;
      vec2 pointer = state.zw;
      vec2 center = rect.xy + rect.zw * 0.5;
      vec2 halfSize = max(rect.zw * 0.5, vec2(1.0));
      vec2 local = p - center;
      vec2 normalized = local / halfSize;
      vec2 compression = vec2(1.0)
        + abs(pointer) * hover * interaction * vec2(0.046, 0.04);
      float perspective = 1.0
        + hover * interaction * 0.058 * dot(pointer, normalized);
      return center + local * compression / max(perspective, 0.86);
    }

    float materialNoise(vec2 p, float seed) {
      vec2 q = p / u_dpr;
      float low = sin(q.x * 0.012 + seed * 1.73)
        + sin(q.y * 0.009 - seed * 2.17)
        + sin((q.x + q.y) * 0.0055 + seed * 4.31);
      float cross = sin((q.x - q.y) * 0.0037 - seed * 3.13);
      return low * 0.27 + cross * 0.19;
    }

    vec2 microSurfaceSlope(vec2 p, float seed, float scale) {
      vec2 q = p / u_dpr * max(scale, 0.08);
      float diagonalA = (q.x + q.y) * 0.041 + seed * 2.7;
      float diagonalB = (q.x - q.y) * 0.033 - seed * 1.9;
      return vec2(
        cos(q.x * 0.057 + seed) * 0.012
          + cos(diagonalA) * 0.009
          + cos(diagonalB) * 0.006,
        -sin(q.y * 0.052 - seed * 1.3) * 0.012
          + cos(diagonalA) * 0.009
          - cos(diagonalB) * 0.006
      );
    }

    float lensDistance(
      vec2 screenP,
      vec4 rect,
      vec4 state,
      vec4 shape,
      vec4 shapeAtlasRect,
      vec4 contentOpts
    ) {
      float interaction = contentOpts.w;
      vec2 p = tiltLensPoint(screenP, rect, state, interaction);
      float distanceToShape;
      if (shape.x < 0.0) {
        float encodedDistance = sampleAtlas(
          u_shapeAtlas,
          p,
          rect,
          shapeAtlasRect
        ).r;
        distanceToShape = (0.5 - encodedDistance)
          * 2.0 * shape.y * u_dpr;
      } else {
        float radius = min(min(rect.z, rect.w) * shape.x, shape.y * u_dpr);
        distanceToShape = sdRoundRect(p, rect, radius);
      }
      float variation = materialNoise(p, contentOpts.z)
        * shape.w * u_dpr;
      return distanceToShape + variation;
    }

    float glassProfile(float distanceToShape, float bevel) {
      float t = clamp(-distanceToShape / max(bevel, 1.0), 0.0, 1.0);
      return sqrt(max(t * (2.0 - t), 0.0));
    }

    float surfaceHeight(
      vec2 screenP,
      vec4 rect,
      vec4 state,
      vec4 shape,
      vec4 optics,
      vec4 shapeAtlasRect,
      vec4 contentScreen,
      vec4 contentAtlasRect,
      vec4 contentOpts
    ) {
      vec2 lensP = tiltLensPoint(screenP, rect, state, contentOpts.w);
      float distanceToShape = lensDistance(
        screenP, rect, state, shape, shapeAtlasRect, contentOpts
      );
      float bevel = shape.x < 0.0
        ? min(min(rect.z, rect.w) * shape.z, 176.0 * u_dpr)
        : min(rect.z * shape.z, 176.0 * u_dpr);
      float shapeProfile = glassProfile(distanceToShape, bevel);
      if (shape.x < 0.0) {
        shapeProfile = sampleAtlas(
          u_shapeAtlas,
          lensP,
          rect,
          shapeAtlasRect
        ).g;
      }
      float frontHeight = shapeProfile * optics.w * u_dpr;
      float roundedField = sampleAtlas(
        u_fieldAtlas,
        lensP,
        contentScreen,
        contentAtlasRect
      ).g;
      float smoothGroove = roundedField * roundedField
        * (3.0 - 2.0 * roundedField);
      return frontHeight - smoothGroove * contentOpts.x * u_dpr;
    }

    vec3 renderLens(
      vec3 scene,
      vec2 p,
      vec4 rect,
      vec4 state,
      vec4 shape,
      vec4 optics,
      vec4 style,
      vec4 surface,
      vec4 shapeAtlasRect,
      vec4 contentScreen,
      vec4 contentAtlasRect,
      vec4 contentOpts
    ) {
      float hover = state.x;
      float pressed = state.y;
      vec2 pointer = state.zw;
      float interaction = contentOpts.w;
      vec2 lensP = tiltLensPoint(p, rect, state, interaction);
      float distanceFront = lensDistance(
        p, rect, state, shape, shapeAtlasRect, contentOpts
      );
      float front = 1.0 - smoothstep(
        -2.0 * u_dpr,
        2.8 * u_dpr,
        distanceFront
      );

      float bevel = shape.x < 0.0
        ? min(min(rect.z, rect.w) * shape.z, 176.0 * u_dpr)
        : min(rect.z * shape.z, 176.0 * u_dpr);
      float inner = smoothstep(0.0, bevel, -distanceFront);
      float edgeZone = front * (1.0 - inner);

      vec2 shadowOffset = vec2(
        pointer.x * 8.5 * hover * interaction * u_dpr,
        (13.0 + pointer.y * 3.4 * hover * interaction
          + hover * 4.0 - pressed * 5.0) * u_dpr
      );
      float shadowDistance = lensDistance(
        p - shadowOffset,
        rect,
        state,
        shape,
        shapeAtlasRect,
        contentOpts
      );
      float shadowSigma = (22.0 + min(optics.w, 240.0) * 0.18) * u_dpr;
      float shadowRange = shadowSigma * 4.2;
      float outsideShadowDistance = max(shadowDistance, 0.0);
      float normalizedShadowDistance = outsideShadowDistance
        / max(shadowSigma, 1.0);
      float softShadow = exp(
        -0.5 * normalizedShadowDistance * normalizedShadowDistance
      );
      softShadow *= 1.0 - smoothstep(
        shadowSigma * 3.4,
        shadowRange,
        outsideShadowDistance
      );
      softShadow *= (1.0 - front) * (0.36 + hover * 0.07);
      float shadowDensity = 1.0 - exp(-max(optics.w, 0.0) / 42.0);
      scene *= 1.0 - softShadow * (0.13 + shadowDensity * 0.29);
      if (front < 0.0001) return scene;

      float epsilon = max(1.5, 1.55 * u_dpr);
      float heightLeft = surfaceHeight(
        p - vec2(epsilon, 0.0), rect, state, shape, optics,
        shapeAtlasRect, contentScreen, contentAtlasRect, contentOpts
      );
      float heightRight = surfaceHeight(
        p + vec2(epsilon, 0.0), rect, state, shape, optics,
        shapeAtlasRect, contentScreen, contentAtlasRect, contentOpts
      );
      float heightTop = surfaceHeight(
        p - vec2(0.0, epsilon), rect, state, shape, optics,
        shapeAtlasRect, contentScreen, contentAtlasRect, contentOpts
      );
      float heightBottom = surfaceHeight(
        p + vec2(0.0, epsilon), rect, state, shape, optics,
        shapeAtlasRect, contentScreen, contentAtlasRect, contentOpts
      );
      vec2 surfaceGradient = vec2(
        heightRight - heightLeft,
        heightBottom - heightTop
      ) / (2.0 * epsilon);

      float seed = contentOpts.z;
      float textureAmount = max(surface.x * u_textureStrength, 0.0);
      float localThickness = clamp(
        (heightLeft + heightRight + heightTop + heightBottom)
          / max(4.0 * optics.w * u_dpr, 1.0),
        0.0,
        1.0
      );
      vec3 normal = normalize(vec3(-surfaceGradient, 1.0));
      normal.xy += microSurfaceSlope(lensP, seed, surface.y)
        * textureAmount * 1.5 * (0.22 + inner * 0.78);
      normal.xy += pointer * hover * interaction * edgeZone * 0.058;
      normal = normalize(normal);

      vec2 rearDomain = p / u_dpr;
      vec2 rearSlope = vec2(
        cos(rearDomain.x * 0.008 + seed * 2.3) * 0.024
          + cos((rearDomain.x + rearDomain.y) * 0.004 - seed) * 0.014,
        -sin(rearDomain.y * 0.01 - seed * 1.7) * 0.023
          + sin((rearDomain.x - rearDomain.y) * 0.0035 + seed) * 0.013
      ) * (0.72 + shape.w * 0.18) * textureAmount * surface.w;
      vec2 rearWarp = rearSlope * optics.w * optics.y
        * 1.7 * u_dpr * front * (0.24 + localThickness * 0.76);

      vec3 viewRay = vec3(0.0, 0.0, -1.0);
      vec3 internalRay = refract(viewRay, normal, 1.0 / optics.x);
      float thicknessPixels = max(optics.w * u_dpr * localThickness, 0.0);
      float transmissionCosine = max(abs(internalRay.z), 0.18);
      float opticalPathPixels = thicknessPixels / transmissionCosine;
      float opticalPath = opticalPathPixels / max(52.0 * u_dpr, 1.0);
      vec2 refraction = internalRay.xy * opticalPathPixels * optics.y;
      refraction += pointer * vec2(-5.1, -4.1)
        * hover * interaction * edgeZone * optics.y * u_dpr;
      float depthScale = clamp(optics.w / 52.0, 0.15, 5.0);
      float maximumOffset = min(rect.z, rect.w) * clamp(
        mix(0.075, 0.13, localThickness) * sqrt(depthScale),
        0.035,
        0.32
      );
      float refractionLength = length(refraction);
      refraction *= min(1.0, maximumOffset / max(refractionLength, 0.001));

      float dispersion = 0.012 + (optics.x - 1.0) * 0.014;
      vec3 direct = sampleScene(p + rearWarp);
      float red = sampleScene(
        p + rearWarp + refraction * (1.0 + dispersion)
      ).r;
      float green = sampleScene(p + rearWarp + refraction).g;
      float blue = sampleScene(
        p + rearWarp + refraction * (1.0 - dispersion * 0.82)
      ).b;
      vec3 refracted = vec3(red, green, blue);
      float curvedArea = smoothstep(
        0.012,
        0.64,
        length(surfaceGradient)
      );
      float textureRefraction = clamp(textureAmount * 0.09, 0.0, 0.26)
        * inner;
      refracted = mix(
        direct,
        refracted,
        max(max(curvedArea, edgeZone * 0.86), textureRefraction)
      );

      float surfaceRoughness = clamp(
        optics.z + textureAmount * surface.z * 0.012,
        0.0,
        0.68
      );
      float surfaceScatter = smoothstep(0.018, 0.62, surfaceRoughness)
        * mix(0.11, 0.36, sqrt(localThickness));
      float volumeScatter = 1.0 - exp(
        -style.w * (2.15 + textureAmount * surface.z * 0.08)
          * opticalPath
      );
      float scatterMix = clamp(
        surfaceScatter + volumeScatter * (1.0 - surfaceScatter),
        0.0,
        0.86
      );
      if (scatterMix > 0.001) {
        float scatterRadius = (
          0.8
          + surfaceRoughness * 19.0
          + sqrt(max(opticalPath, 0.0)) * style.w * 33.0
        ) * u_dpr;
        vec2 scatterAxis = normalize(vec2(0.86, 0.52) + rearSlope * 2.4);
        vec2 blurA = scatterAxis * scatterRadius;
        vec2 blurB = vec2(-scatterAxis.y, scatterAxis.x) * scatterRadius;
        vec2 scatterCenter = p + rearWarp + refraction;
        vec3 roughSample = sampleScene(scatterCenter) * 0.36;
        roughSample += sampleScene(scatterCenter + blurA) * 0.16;
        roughSample += sampleScene(scatterCenter - blurA) * 0.16;
        roughSample += sampleScene(scatterCenter + blurB) * 0.16;
        roughSample += sampleScene(scatterCenter - blurB) * 0.16;
        refracted = mix(refracted, roughSample, scatterMix);
      }

      vec3 incident = vec3(0.0, 0.0, -1.0);
      vec3 reflectedRay = reflect(incident, normal);
      vec3 reflectedEnvironment = sampleScene(
        p - reflectedRay.xy * (42.0 + edgeZone * 24.0) * u_dpr
      );
      reflectedEnvironment = mix(
        reflectedEnvironment,
        vec3(0.96, 0.985, 1.0),
        0.12
      );

      float f0 = pow((optics.x - 1.0) / (optics.x + 1.0), 2.0);
      float fresnel = f0 + (1.0 - f0)
        * pow(clamp(1.0 - normal.z, 0.0, 1.0), 5.0);
      vec3 glass = mix(
        refracted,
        reflectedEnvironment,
        clamp(fresnel, 0.0, 0.62)
      );

      vec4 contentField = sampleAtlas(
        u_fieldAtlas,
        lensP,
        contentScreen,
        contentAtlasRect
      );
      vec4 contentColor = sampleAtlas(
        u_colorAtlas,
        lensP,
        contentScreen,
        contentAtlasRect
      );
      float pigmentMask = smoothstep(0.2, 0.82, contentField.r)
        * contentColor.a;
      float pigmentDensity = max(contentOpts.y, 0.0);
      float grooveVolume = smoothstep(0.08, 0.96, contentField.g);
      glass *= 1.0 - grooveVolume * front * 0.018;

      float tintStrength = clamp(u_styleExtra.x, 0.0, 4.0);
      vec3 absorption = vec3(0.016, 0.013, 0.011)
        + (vec3(1.0) - clamp(style.rgb, 0.0, 1.0))
          * 0.095 * tintStrength;
      vec3 transmission = exp(-absorption * opticalPath);
      glass *= transmission;

      float densityVariation = 1.0 + materialNoise(
        lensP * (0.54 + surface.y * 0.08),
        seed + 4.7
      ) * textureAmount * 0.045;
      float mattePath = opticalPath * max(densityVariation, 0.72);
      float matteScatter = 1.0 - exp(-style.w * 2.15 * mattePath);
      vec3 scatteringColor = mix(
        vec3(0.78, 0.865, 0.92),
        style.rgb,
        clamp(0.08 + tintStrength * 0.12, 0.08, 0.56)
      );
      glass = mix(
        glass,
        scatteringColor,
        matteScatter * (0.11 + style.w * 0.13)
      );
      float frostedLuma = dot(glass, vec3(0.2126, 0.7152, 0.0722));
      glass = mix(
        glass,
        vec3(frostedLuma),
        matteScatter * (0.055 + style.w * 0.075)
      );
      float frostGrain = fract(sin(dot(
        floor(p / max(u_dpr * 1.35, 1.0)),
        vec2(12.9898, 78.233)
      ) + seed * 17.17) * 43758.5453) - 0.5;
      glass += frostGrain * sqrt(localThickness) * (
        sqrt(matteScatter) * style.w * 0.012
          + surfaceRoughness * textureAmount * surface.z * 0.0045
      );

      // Pigment lies inside the engraved floor: volume frost changes the light
      // above it, but must not repeatedly desaturate the deposited color itself.
      float engravingDepth = clamp(contentOpts.x / 18.0, 0.0, 1.6);
      float pigmentCoverage = 1.0 - exp(
        -pigmentMask * pigmentDensity * (4.4 + engravingDepth * 0.9)
      );
      vec3 pigment = srgbToLinear(contentColor.rgb);
      pigment *= mix(vec3(1.0), transmission, 0.1 + engravingDepth * 0.07);
      glass = mix(glass, pigment, pigmentCoverage * front);

      vec3 lightDirection = normalize(vec3(
        -0.5 + pointer.x * hover * interaction * 0.42,
        -0.72 + pointer.y * hover * interaction * 0.32,
        1.0
      ));
      vec3 halfDirection = normalize(lightDirection + vec3(0.0, 0.0, 1.0));
      float specPower = mix(132.0, 44.0, surfaceRoughness);
      float tightSpecular = pow(
        max(dot(normal, halfDirection), 0.0),
        specPower
      );
      float broadSpecular = pow(
        max(dot(normal, halfDirection), 0.0),
        mix(34.0, 16.0, surfaceRoughness)
      ) * (edgeZone + curvedArea * 0.24);

      vec2 pointerPosition = rect.xy + rect.zw
        * (pointer * 0.49 + vec2(0.5, 0.22));
      float cursorGlint = exp(
        -length((p - pointerPosition) / max(rect.z, rect.w)) * 18.0
      ) * hover;
      glass += vec3(1.0, 0.995, 0.98)
        * tightSpecular * (0.54 + hover * 0.5)
        * (1.0 - surfaceRoughness * 0.62);
      glass += vec3(0.84, 0.94, 1.0)
        * broadSpecular * 0.08 * (1.0 - surfaceRoughness * 0.46);
      glass += vec3(0.97, 0.99, 1.0) * cursorGlint * 0.075;

      float silhouette = 1.0 - smoothstep(
        0.0,
        4.2 * u_dpr,
        abs(distanceFront)
      );
      float causticBand = smoothstep(
        5.0 * u_dpr,
        16.0 * u_dpr,
        -distanceFront
      ) * (1.0 - smoothstep(
        22.0 * u_dpr,
        54.0 * u_dpr,
        -distanceFront
      ));
      float lightFacing = clamp(dot(normal, lightDirection), 0.0, 1.0);
      float transmittedEnergy = dot(
        transmission,
        vec3(0.2126, 0.7152, 0.0722)
      );
      float causticFocus = clamp(
        length(surfaceGradient) * opticalPath * 0.22,
        0.0,
        1.0
      );
      glass += vec3(0.98, 1.0, 1.0)
        * silhouette * (0.015 + lightFacing * 0.07);
      glass += vec3(0.82, 0.94, 1.0)
        * causticBand
        * (0.012 + causticFocus * 0.055)
        * transmittedEnergy
        * (1.0 - matteScatter * 0.55)
        * (0.88 + 0.12 * sin(u_time * 0.42 + seed));

      return mix(scene, glass, front);
    }

    void main() {
      vec2 p = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y);
      vec2 centered = p / u_resolution - 0.5;
      vec3 scene;
      if (u_activeElement == -1) {
        scene = srgbToLinear(sampleBackground(p));
        float luminance = dot(scene, vec3(0.2126, 0.7152, 0.0722));
        scene = mix(vec3(luminance), scene, 0.95);
        scene *= 1.01 - dot(centered, centered) * 0.12;
      } else {
        scene = sampleScene(p);
        if (u_activeElement >= 0) {
          scene = renderLens(
            scene,
            p,
            u_rect,
            u_state,
            u_shape,
            u_optics,
            u_style,
            u_surface,
            u_shapeAtlasRect,
            u_contentScreen,
            u_contentAtlasRect,
            u_contentOpts
          );
        }
      }

      if (u_activeElement == -2) {
        scene = linearToSrgb(scene);
      }
      outColor = vec4(clamp(scene, 0.0, 1.0), 1.0);
    }
  `;class c{constructor({canvas:t,background:n,dprCap:r=1.6,fpsCap:a=0,root:o=document,crossOrigin:s,presets:c={}}={}){if(this.root=o,this.canvas=typeof t==`string`?o.querySelector(t):t,!this.canvas)throw Error(`OpticalGlass: canvas not found`);this.backgroundSource=n,this.crossOrigin=s,this.dprCap=r,this.fpsCap=e(Number(a)||0,0,120),this.textureStrength=1,this.elements=[],this.presets={...i,...c},this.mountControllers=new Set,this.menuControllers=new Set,this.deviceTiltControllers=new Set,this.deviceTilt={x:0,y:0,amount:0,targetX:0,targetY:0,targetAmount:0},this.running=!1,this.initialized=!1,this.destroyed=!1,this.startPromise=null,this.programDirty=!0,this.atlasDirty=!0,this.lastDpr=1,this.raf=0,this.lastRenderTimestamp=0,this.atlasRefreshTimer=0,this.sceneTextures=[],this.sceneFramebuffers=[],this.linearBackgroundTexture=null,this.linearBackgroundFramebuffer=null,this.backgroundDirty=!0,this.renderTargetSize=[0,0],this.reducedMotionQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`),this.metrics={fps:0,frameTime:0,opticalPasses:0,shadedPixels:0,precision:`rgba8`,lastTimestamp:0,sampleTime:0,sampleFrames:0},this.gl=this.canvas.getContext(`webgl2`,{alpha:!1,antialias:!0,depth:!1,premultipliedAlpha:!1,powerPreference:`high-performance`})}definePreset(e,t){if(!e||!t)throw Error(`OpticalGlass: invalid preset`);let n=this._resolveSpecification(t);return delete n.preset,delete n.target,this.presets[e]=n,this}_resolveSpecification(e={}){let t=(Array.isArray(e.preset)?e.preset:String(e.preset||``).split(/[\s,]+/).filter(Boolean)).reduce((e,t)=>{let n=this.presets[t];if(!n)throw Error(`OpticalGlass: unknown preset "${t}"`);return r(e,n)},{});return r(t,e)}add(e){if(this.destroyed)throw Error(`OpticalGlass: scene is destroyed`);e=this._resolveSpecification(e);let t=typeof e.target==`string`?this.root.querySelector(e.target):e.target;if(!t)throw Error(`OpticalGlass: element target not found`);let n={target:t,shape:{radius:.34,radiusMax:242,bevel:.205,irregularity:1.25,rounding:5.5,...e.shape||{}},optics:{ior:1.47,refraction:1,roughness:.015,depth:48,...e.optics||{}},style:{tint:[.82,.94,1],tintStrength:.35,matte:0,...e.style||{}},surface:{texture:1,scale:1,grain:1,rear:1,...e.surface||{}},motion:{enabled:e.content?.type===`live`,mode:`surface`,coupling:.7,parallax:6,tilt:4.6,lift:8,scale:.006,press:.014,inertia:.13,layerSeparation:3.2,contentDepth:1.35,...e.motion||{}},layers:Array.isArray(e.layers)&&e.layers.length?e.layers.map(e=>this._cloneLayer(e)):[{}],content:e.content||null,layer:e.layer??0,seed:e.seed??this.elements.length*2.41+1.37,interaction:e.interaction??1,state:{hover:0,hoverTarget:0,pressed:0,pressedTarget:0,pointerX:0,pointerY:-.65,pointerTargetX:0,pointerTargetY:-.65},runtime:{contentScreen:[0,0,1,1],contentAtlas:[0,0,1,1],shapeAtlas:[0,0,1,1],shapeRange:1,grooveDepth:0,fillOpacity:0,image:null,motionStyle:null,motionFrame:``,motionParent:null,motionDepth:0,composedState:null},listeners:[]};return n.runtime.hadMountedClass=t.classList.contains(`liquid-glass-mounted`),t.classList.add(`liquid-glass-mounted`),this._syncLiveMotion(n),this.elements.push(n),this.elements.sort((e,t)=>e.layer-t.layer),this._refreshMotionHierarchy(),this._bindInteraction(n),this.resizeObserver?.observe(t),this.atlasDirty=!0,this.initialized&&n.content?.type===`image`&&o(n.content.source,{crossOrigin:n.content.crossOrigin??this.crossOrigin}).then(e=>{this.destroyed||(n.runtime.image=e,this.atlasDirty=!0)}),n}addAll(e,t={},n=this.root){return(typeof e==`string`?[...n.querySelectorAll(e)]:[...e]).map((e,n)=>this.add({...typeof t==`function`?t({target:e,index:n}):t,target:e}))}async start(){if(this.destroyed)throw Error(`OpticalGlass: scene is destroyed`);if(this.running)return this;if(this.startPromise)return this.startPromise;if(!this.gl)return document.documentElement.classList.add(`webgl-unavailable`),this;if(this.initialized)return this.running=!0,this.metrics.lastTimestamp=0,this.raf=requestAnimationFrame(e=>this._render(e)),this;this.startPromise=this._initializeScene();try{return await this.startPromise}finally{this.startPromise=null}}async _initializeScene(){let[e]=await Promise.all([o(this.backgroundSource,{crossOrigin:this.crossOrigin}),document.fonts?.ready||Promise.resolve(),...this.elements.filter(e=>e.content?.type===`image`).map(async e=>{e.runtime.image=await o(e.content.source,{crossOrigin:e.content.crossOrigin??this.crossOrigin})})]);return this.backgroundImage=e,this._initializeGl(),this._uploadBackground(),this.initialized=!0,this.running=!0,this.resizeObserver=new ResizeObserver(()=>{this._scheduleAtlasRefresh()}),this.resizeObserver.observe(this.canvas),this.elements.forEach(e=>this.resizeObserver.observe(e.target)),this.raf=requestAnimationFrame(e=>this._render(e)),this}stop(){return this.running?(this.running=!1,cancelAnimationFrame(this.raf),this):this}refresh(){window.clearTimeout(this.atlasRefreshTimer),this.atlasDirty=!0}_scheduleAtlasRefresh(e=96){window.clearTimeout(this.atlasRefreshTimer),this.atlasRefreshTimer=window.setTimeout(()=>{this.atlasDirty=!0},e)}getMetrics(){return{...this.metrics}}setTextureStrength(t){return this.textureStrength=e(Number(t)||0,0,3),this}setDeviceTilt(t=0,n=0,r=1){return this.deviceTilt.targetX=e(Number(t)||0,-1,1),this.deviceTilt.targetY=e(Number(n)||0,-1,1),this.deviceTilt.targetAmount=e(Number(r)||0,0,1),this}clearDeviceTilt(){return this.deviceTilt.targetX=0,this.deviceTilt.targetY=0,this.deviceTilt.targetAmount=0,this}enableDeviceTilt({requestOnFirstInteraction:t=!0,maxAngle:n=28}={}){let r=window.DeviceOrientationEvent,i=!1,a=null,o=this.canvas.parentElement||document.body,s=t=>{if(!Number.isFinite(t.beta)||!Number.isFinite(t.gamma))return;a||={beta:t.beta,gamma:t.gamma};let r=e((t.gamma-a.gamma)/n,-1,1),i=e((t.beta-a.beta)/n,-1,1),o=Number(screen.orientation?.angle)||0;if(Math.abs(o)===90){let e=r;r=o>0?i:-i,i=o>0?-e:e}else Math.abs(o)===180&&(r*=-1,i*=-1);this.setDeviceTilt(r,i,1)},c=()=>i||!r?!1:(window.addEventListener(`deviceorientation`,s,{passive:!0}),i=!0,!0),l=async()=>{if(!r)return`unsupported`;try{if(typeof r.requestPermission==`function`){let e=await r.requestPermission();if(e!==`granted`)return e}return c(),`granted`}catch(e){return e?.name||`denied`}},u=()=>void l();r&&(typeof r.requestPermission==`function`&&t?o.addEventListener(`pointerdown`,u,{once:!0,capture:!0}):c());let d={get active(){return i},get supported(){return!!r},request:l,calibrate:()=>{a=null},disable:()=>{o.removeEventListener(`pointerdown`,u,!0),i&&window.removeEventListener(`deviceorientation`,s),i=!1,this.clearDeviceTilt(),this.deviceTiltControllers.delete(d)}};return this.deviceTiltControllers.add(d),d}updateContent(e,t={}){let n=this._resolveElement(e);if(!n?.content)throw Error(`OpticalGlass: element content not found`);let r=n.content.source;return n.content={...n.content,...t},this._scheduleAtlasRefresh(0),this.initialized&&n.content.type===`image`&&n.content.source!==r&&(n.runtime.image=null,o(n.content.source,{crossOrigin:n.content.crossOrigin??this.crossOrigin}).then(e=>{this.destroyed||(n.runtime.image=e,this.atlasDirty=!0)})),n.content}update(e,t={}){let n=this._resolveElement(e);if(!n)throw Error(`OpticalGlass: element not found`);let r=this._resolveSpecification(t),i=n.content?.source,a=n.layer;r.shape&&(n.shape={...n.shape,...r.shape}),r.optics&&(n.optics={...n.optics,...r.optics}),r.style&&(n.style={...n.style,...r.style}),r.surface&&(n.surface={...n.surface,...r.surface}),r.motion&&(n.motion={...n.motion,...r.motion}),Object.prototype.hasOwnProperty.call(r,`content`)&&(n.content=r.content,this._scheduleAtlasRefresh(0)),Array.isArray(r.layers)&&r.layers.length&&(n.layers=r.layers.map(e=>this._cloneLayer(e))),this._syncLiveMotion(n);for(let e of[`layer`,`seed`,`interaction`])r[e]!==void 0&&(n[e]=r[e]);return n.layer!==a&&this.elements.sort((e,t)=>e.layer-t.layer),r.shape&&n.shape.mask&&(this.atlasDirty=!0),this.initialized&&n.content?.type===`image`&&n.content.source!==i&&(n.runtime.image=null,o(n.content.source,{crossOrigin:n.content.crossOrigin??this.crossOrigin}).then(e=>{this.destroyed||(n.runtime.image=e,this.atlasDirty=!0)})),n}remove(e){let t=this._resolveElement(e);return t?(t.listeners.forEach(([e,n])=>{t.target.removeEventListener(e,n)}),t.listeners=[],this._releaseLiveMotion(t),this.resizeObserver?.unobserve(t.target),t.runtime.hadMountedClass||t.target.classList.remove(`liquid-glass-mounted`),this.elements.splice(this.elements.indexOf(t),1),this._refreshMotionHierarchy(),this.atlasDirty=!0,!0):!1}_declarativeSpecification(t){let n=t.dataset,i={};if(n.glassOptions)try{i=JSON.parse(n.glassOptions)}catch(e){throw Error(`OpticalGlass: invalid data-glass-options: ${e.message}`)}let a=String(n.opticalGlass||n.liquidGlass||`clear`).trim()||`clear`,o=r(i,{target:t,preset:a,content:{type:`live`,source:t}}),s={pill:{radius:.5,radiusMax:999,bevel:.22},pebble:{radius:.36,radiusMax:260,bevel:.21},soft:{radius:.2,radiusMax:110,bevel:.16},square:{radius:.075,radiusMax:34,bevel:.11},line:{radius:.5,radiusMax:999,bevel:.34}};s[n.glassShape]&&(o=r(o,{shape:s[n.glassShape]}));for(let[e,[t,i]]of Object.entries({glassRadius:[`shape`,`radius`],glassRadiusMax:[`shape`,`radiusMax`],glassBevel:[`shape`,`bevel`],glassIrregularity:[`shape`,`irregularity`],glassRounding:[`shape`,`rounding`],glassIor:[`optics`,`ior`],glassRefraction:[`optics`,`refraction`],glassRoughness:[`optics`,`roughness`],glassDepth:[`optics`,`depth`],glassMatte:[`style`,`matte`],glassTintStrength:[`style`,`tintStrength`],glassTexture:[`surface`,`texture`],glassTextureScale:[`surface`,`scale`],glassGrain:[`surface`,`grain`],glassRear:[`surface`,`rear`],glassParallax:[`motion`,`parallax`],glassTilt:[`motion`,`tilt`],glassLift:[`motion`,`lift`],glassMotionCoupling:[`motion`,`coupling`],glassMotionScale:[`motion`,`scale`],glassMotionInertia:[`motion`,`inertia`],glassLayerSeparation:[`motion`,`layerSeparation`],glassContentDepth:[`motion`,`contentDepth`]})){if(n[e]===void 0)continue;let a=Number(n[e]);Number.isFinite(a)&&(o=r(o,{[t]:{[i]:a}}))}n.glassMotion!==void 0&&(o=r(o,{motion:{enabled:!/^(?:false|0|off|no)$/i.test(n.glassMotion.trim())}})),[`group`,`surface`].includes(n.glassMotionMode)&&(o=r(o,{motion:{mode:n.glassMotionMode}}));for(let[e,t]of[[`glassLayer`,`layer`],[`glassSeed`,`seed`],[`glassInteraction`,`interaction`]]){if(n[e]===void 0)continue;let r=Number(n[e]);Number.isFinite(r)&&(o[t]=r)}if(n.glassTint){let e=n.glassTint.trim(),t=e.match(/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i),i=t?t.slice(1).map(e=>parseInt(e,16)/255):e.split(/[\s,]+/).map(Number).slice(0,3);i.length===3&&i.every(Number.isFinite)&&(o=r(o,{style:{tint:i}}))}let c=e(Math.round(Number(n.glassLayers)||1),1,16);if(c>1){let e=(c-1)*.5;o.layers=Array.from({length:c},(t,n)=>({offset:[(n-e)*1.4,(e-n)*1.1],scale:1-Math.abs(n-e)*.003,content:n===c-1}))}return o}mount(e=this.root,{selector:t=`[data-optical-glass], [data-liquid-glass]`,observe:n=!0,specification:i}={}){let a=typeof e==`string`?this.root.querySelector(e):e;if(!a)throw Error(`OpticalGlass: mount root not found`);let o=new Map,s=new Set,c=(e,t)=>typeof i==`function`?i({target:e,index:t}):i||{},l=(e,n=o.size)=>{if(!(e instanceof Element)||!e.matches(t))return null;let i=r(this._declarativeSpecification(e),c(e,n)),a=o.get(e)||this._resolveElement(e);return a?this.update(a,i):(a=this.add(i),s.add(a)),o.set(e,a),a},u=(e=a)=>(e instanceof Element&&l(e),e.querySelectorAll?.(t).forEach(e=>l(e)),p),d=e=>{let t=o.get(e);t&&(s.has(t)&&this.remove(t),s.delete(t),o.delete(e))},f=n?new MutationObserver(e=>{e.forEach(e=>{if(e.type===`attributes`){if(!e.attributeName.startsWith(`data-glass`)&&e.attributeName!==`data-optical-glass`&&e.attributeName!==`data-liquid-glass`)return;e.target.matches(t)?l(e.target):d(e.target);return}e.addedNodes.forEach(e=>u(e)),e.removedNodes.forEach(e=>{e instanceof Element&&[...o.keys()].forEach(t=>{(e===t||e.contains(t))&&!a.contains(t)&&d(t)})})})}):null,p={get elements(){return[...o.values()]},refresh:()=>u(a),disconnect:()=>f?.disconnect(),destroy:()=>{f?.disconnect(),[...o.keys()].forEach(d),this.mountControllers.delete(p)}};return u(a),f?.observe(a,{subtree:!0,childList:!0,attributes:!0}),this.mountControllers.add(p),p}_ensureMenuStyles(e=document){if(e.getElementById(`optical-glass-menu-styles`))return;let t=e.createElement(`style`);t.id=`optical-glass-menu-styles`,t.textContent=`
        .optical-glass-menu {
          --optical-menu-duration: 360ms;
          visibility: hidden;
          opacity: 0;
          pointer-events: none;
          transition:
            opacity calc(var(--optical-menu-duration) * .72) ease,
            transform var(--optical-menu-duration) cubic-bezier(.18,.9,.22,1),
            visibility 0s linear var(--optical-menu-duration);
        }
        .optical-glass-menu.is-open {
          visibility: visible;
          opacity: 1;
          pointer-events: auto;
          transform: none;
          transition-delay: 0s;
        }
        .optical-glass-menu[data-optical-menu-mode="popover"] {
          transform: translateY(16px) scale(.94) rotateX(-7deg);
          transform-origin: 72% 0%;
        }
        .optical-glass-menu[data-optical-menu-mode="drawer"] {
          transform: translateX(42px) scale(.985) rotateY(-4deg);
          transform-origin: 100% 50%;
        }
        .optical-glass-menu[data-optical-menu-mode="orbit"] {
          transform: scale(.72) rotate(-9deg);
          transform-origin: 50% 50%;
        }
        .optical-glass-menu[data-optical-menu-mode="orbit"] > * {
          opacity: 0;
          transform: translateY(12px) scale(.72);
          transition:
            opacity 180ms ease,
            transform 340ms cubic-bezier(.18,.9,.22,1);
          transition-delay: 0ms;
        }
        .optical-glass-menu[data-optical-menu-mode="orbit"].is-open > * {
          opacity: 1;
          transform: none;
          transition-delay: calc(var(--optical-menu-index, 0) * 34ms);
        }
        @media (prefers-reduced-motion: reduce) {
          .optical-glass-menu,
          .optical-glass-menu[data-optical-menu-mode="orbit"] > * {
            transition-duration: 1ms;
          }
        }
      `,e.head.append(t)}createMenu({trigger:e,panel:t,mode:n=`popover`,open:r=!1,closeOnOutside:i=!0,closeOnEscape:a=!0,popupType:o,focusOnOpen:s=!1,glass:c={preset:`panel`,layer:8}}={}){let l=typeof e==`string`?this.root.querySelector(e):e,u=typeof t==`string`?this.root.querySelector(t):t;if(!l||!u)throw Error(`OpticalGlass: menu elements not found`);let d=l.ownerDocument;this._ensureMenuStyles(d);let f=[`popover`,`drawer`,`orbit`].includes(n)?n:`popover`,p=!1,m=0,h=u.id||`optical-glass-menu-${this.menuControllers.size+1}`;u.id=h,u.classList.add(`optical-glass-menu`),u.dataset.opticalMenuMode=f;let g=o||(u.getAttribute(`role`)===`menu`?`menu`:`dialog`),_=!u.hasAttribute(`role`)&&[`menu`,`listbox`,`tree`,`grid`,`dialog`].includes(g);_&&[`menu`,`listbox`,`tree`,`grid`,`dialog`].includes(g)&&u.setAttribute(`role`,g);let v=[],y=[...u.children],b=y.map(e=>({child:e,value:e.style.getPropertyValue(`--optical-menu-index`),priority:e.style.getPropertyPriority(`--optical-menu-index`)}));y.forEach((e,t)=>{e.style.setProperty(`--optical-menu-index`,String(t)),g===`menu`&&e.matches(`button, a`)&&!e.hasAttribute(`role`)&&(e.setAttribute(`role`,`menuitem`),v.push(e))}),l.setAttribute(`aria-controls`,h),l.setAttribute(`aria-haspopup`,g);let x=c!==!1&&!this._resolveElement(u)?this.add({target:u,content:{type:`live`,source:u},...c}):null,S=(e,{restoreFocus:t=!1}={})=>(p=!!e,window.clearTimeout(m),p&&(u.hidden=!1,u.offsetWidth),u.classList.toggle(`is-open`,p),u.setAttribute(`aria-hidden`,String(!p)),u.inert=!p,l.setAttribute(`aria-expanded`,String(p)),p&&s&&window.requestAnimationFrame(()=>{u.querySelector(`[autofocus], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])`)?.focus({preventScroll:!0})}),!p&&t&&u.contains(d.activeElement)&&l.focus({preventScroll:!0}),p||(m=window.setTimeout(()=>{p||(u.hidden=!0)},380)),p),C=()=>S(!p),w=e=>{if(!p||!i)return;let t=e.composedPath();!t.includes(u)&&!t.includes(l)&&S(!1)},T=e=>{p&&a&&e.key===`Escape`&&S(!1,{restoreFocus:!0})};l.addEventListener(`click`,C),d.addEventListener(`pointerdown`,w,!0),d.addEventListener(`keydown`,T);let E={get open(){return p},get mode(){return f},show:()=>S(!0),hide:e=>S(!1,e),toggle:()=>S(!p),setMode:e=>[`popover`,`drawer`,`orbit`].includes(e)?(f=e,u.dataset.opticalMenuMode=f,f):f,destroy:()=>{l.removeEventListener(`click`,C),d.removeEventListener(`pointerdown`,w,!0),d.removeEventListener(`keydown`,T),window.clearTimeout(m),u.hidden=!1,u.classList.remove(`optical-glass-menu`,`is-open`),u.removeAttribute(`aria-hidden`),u.removeAttribute(`inert`),_&&u.removeAttribute(`role`),v.forEach(e=>e.removeAttribute(`role`)),b.forEach(({child:e,value:t,priority:n})=>{t?e.style.setProperty(`--optical-menu-index`,t,n):e.style.removeProperty(`--optical-menu-index`)}),l.removeAttribute(`aria-controls`),l.removeAttribute(`aria-haspopup`),l.removeAttribute(`aria-expanded`),x&&this.remove(x),this.menuControllers.delete(E)}};return S(r),r||(window.clearTimeout(m),u.hidden=!0),this.menuControllers.add(E),E}createPopover(e={}){return this.createMenu({...e,mode:`popover`})}createDrawer(e={}){return this.createMenu({...e,mode:`drawer`,popupType:e.popupType||`dialog`})}createOrbitMenu(e={}){return this.createMenu({...e,mode:`orbit`})}_resolveElement(e){return this.elements.includes(e)?e:e instanceof Element?this.elements.find(t=>t.target===e)||null:typeof e==`string`&&this.elements.find(t=>t.target.matches(e))||null}_cloneLayer(e={}){return{...e,offset:Array.isArray(e.offset)?[...e.offset]:e.offset,scale:Array.isArray(e.scale)?[...e.scale]:e.scale,shape:e.shape?{...e.shape}:e.shape,optics:e.optics?{...e.optics}:e.optics,style:e.style?{...e.style,tint:Array.isArray(e.style.tint)?[...e.style.tint]:e.style.tint}:e.style,surface:e.surface?{...e.surface}:e.surface,motion:e.motion?{...e.motion}:e.motion}}addLayer(t,n={},r){let i=this._resolveElement(t);if(!i)throw Error(`OpticalGlass: layered element not found`);let a=this._cloneLayer(n),o=Number.isInteger(r)?e(r,0,i.layers.length):i.layers.length;return i.layers.splice(o,0,a),a}updateLayer(e,t,n={}){let r=this._resolveElement(e),i=r?.layers[t];if(!i)throw Error(`OpticalGlass: layer not found`);return r.layers[t]={...i,...n,shape:n.shape?{...i.shape||{},...n.shape}:i.shape,optics:n.optics?{...i.optics||{},...n.optics}:i.optics,style:n.style?{...i.style||{},...n.style}:i.style,surface:n.surface?{...i.surface||{},...n.surface}:i.surface,motion:n.motion?{...i.motion||{},...n.motion}:i.motion},r.layers[t]}removeLayer(e,t){let n=this._resolveElement(e);return!n||n.layers.length<=1||!n.layers[t]?!1:(n.layers.splice(t,1),!0)}setLayers(e,t=[{}]){let n=this._resolveElement(e);if(!n)throw Error(`OpticalGlass: layered element not found`);if(!Array.isArray(t)||t.length===0)throw Error(`OpticalGlass: at least one layer is required`);return n.layers=t.map(e=>this._cloneLayer(e)),n.layers}destroy(){if(this.destroyed)return this;this.stop(),window.clearTimeout(this.atlasRefreshTimer),this.mountControllers.forEach(e=>e.disconnect()),this.mountControllers.clear(),[...this.menuControllers].forEach(e=>e.destroy()),[...this.deviceTiltControllers].forEach(e=>e.disable()),this.resizeObserver?.disconnect(),this.elements.forEach(e=>{e.listeners.forEach(([t,n])=>{e.target.removeEventListener(t,n)}),e.listeners=[],this._releaseLiveMotion(e)});let e=this.gl;return e&&([this.backgroundTexture,this.fieldTexture,this.colorTexture,this.shapeTexture,this.linearBackgroundTexture,...this.sceneTextures].filter(Boolean).forEach(t=>e.deleteTexture(t)),[this.linearBackgroundFramebuffer,...this.sceneFramebuffers].filter(Boolean).forEach(t=>e.deleteFramebuffer(t)),this.program&&e.deleteProgram(this.program),this.positionBuffer&&e.deleteBuffer(this.positionBuffer)),this.sceneTextures=[],this.sceneFramebuffers=[],this.destroyed=!0,this.initialized=!1,this}_initializeGl(){let e=this.gl,t=e.getExtension(`EXT_color_buffer_float`)&&e.getExtension(`OES_texture_float_linear`);this.renderTargetFormat=t?e.RGBA16F:e.RGBA8,this.renderTargetType=t?e.HALF_FLOAT:e.UNSIGNED_BYTE,this.metrics.precision=t?`rgba16f`:`rgba8`,this.positionBuffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.positionBuffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),this.backgroundTexture=this._createTexture(),this.fieldTexture=this._createTexture(),this.colorTexture=this._createTexture(),this.shapeTexture=this._createTexture(),this._uploadEmptyAtlases()}_createTexture(){let e=this.gl,t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}_ensureRenderTargets(e,t){let n=this.gl;if(this.renderTargetSize[0]===e&&this.renderTargetSize[1]===t&&this.sceneTextures.length===2&&this.linearBackgroundTexture&&this.linearBackgroundFramebuffer)return;this.sceneTextures.forEach(e=>n.deleteTexture(e)),this.sceneFramebuffers.forEach(e=>n.deleteFramebuffer(e)),this.linearBackgroundTexture&&n.deleteTexture(this.linearBackgroundTexture),this.linearBackgroundFramebuffer&&n.deleteFramebuffer(this.linearBackgroundFramebuffer),this.sceneTextures=[],this.sceneFramebuffers=[],this.linearBackgroundTexture=null,this.linearBackgroundFramebuffer=null;let r=()=>{let r=this._createTexture();n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,this.renderTargetFormat,e,t,0,n.RGBA,this.renderTargetType,null);let i=n.createFramebuffer();if(n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw Error(`OpticalGlass: layered framebuffer is incomplete`);return{texture:r,framebuffer:i}};for(let e=0;e<2;e+=1){let e=r();this.sceneTextures.push(e.texture),this.sceneFramebuffers.push(e.framebuffer)}let i=r();this.linearBackgroundTexture=i.texture,this.linearBackgroundFramebuffer=i.framebuffer,n.bindFramebuffer(n.FRAMEBUFFER,null),this.renderTargetSize=[e,t],this.backgroundDirty=!0}_uploadEmptyAtlases(){let e=this.gl,t=new Uint8Array([0,0,0,0]);for(let n of[this.fieldTexture,this.colorTexture,this.shapeTexture])e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,t)}_uploadBackground(){let e=this.gl;e.bindTexture(e.TEXTURE_2D,this.backgroundTexture),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,this.backgroundImage),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.generateMipmap(e.TEXTURE_2D),this.backgroundDirty=!0}_compileShader(e,t){let n=this.gl,r=n.createShader(e);if(n.shaderSource(r,t),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(r)||`OpticalGlass shader compilation failed`);return r}_buildProgram(){let e=this.gl;this.program&&e.deleteProgram(this.program);let t=e.createProgram(),n=this._compileShader(e.VERTEX_SHADER,`#version 300 es
    in vec2 a_position;

    void main() {
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `),r=this._compileShader(e.FRAGMENT_SHADER,s());if(e.attachShader(t,n),e.attachShader(t,r),e.linkProgram(t),e.deleteShader(n),e.deleteShader(r),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)||`OpticalGlass program link failed`);this.program=t,this.uniforms={background:e.getUniformLocation(t,`u_background`),scene:e.getUniformLocation(t,`u_scene`),fieldAtlas:e.getUniformLocation(t,`u_fieldAtlas`),colorAtlas:e.getUniformLocation(t,`u_colorAtlas`),shapeAtlas:e.getUniformLocation(t,`u_shapeAtlas`),resolution:e.getUniformLocation(t,`u_resolution`),imageSize:e.getUniformLocation(t,`u_imageSize`),dpr:e.getUniformLocation(t,`u_dpr`),time:e.getUniformLocation(t,`u_time`),textureStrength:e.getUniformLocation(t,`u_textureStrength`),activeElement:e.getUniformLocation(t,`u_activeElement`),element:{rect:e.getUniformLocation(t,`u_rect`),state:e.getUniformLocation(t,`u_state`),shape:e.getUniformLocation(t,`u_shape`),optics:e.getUniformLocation(t,`u_optics`),style:e.getUniformLocation(t,`u_style`),styleExtra:e.getUniformLocation(t,`u_styleExtra`),surface:e.getUniformLocation(t,`u_surface`),contentScreen:e.getUniformLocation(t,`u_contentScreen`),contentAtlas:e.getUniformLocation(t,`u_contentAtlasRect`),shapeAtlas:e.getUniformLocation(t,`u_shapeAtlasRect`),contentOpts:e.getUniformLocation(t,`u_contentOpts`)}},e.useProgram(t);let i=e.getAttribLocation(t,`a_position`);e.bindBuffer(e.ARRAY_BUFFER,this.positionBuffer),e.enableVertexAttribArray(i),e.vertexAttribPointer(i,2,e.FLOAT,!1,0,0),e.uniform1i(this.uniforms.background,0),e.uniform1i(this.uniforms.fieldAtlas,1),e.uniform1i(this.uniforms.colorAtlas,2),e.uniform1i(this.uniforms.shapeAtlas,3),e.uniform1i(this.uniforms.scene,4),this.programDirty=!1}_resize(){let e=Math.min(window.devicePixelRatio||1,this.dprCap),t=Math.max(1,Math.round(this.canvas.clientWidth*e)),n=Math.max(1,Math.round(this.canvas.clientHeight*e));return(this.canvas.width!==t||this.canvas.height!==n)&&(this.canvas.width=t,this.canvas.height=n,this.gl.viewport(0,0,t,n),this.atlasDirty=!0),this._ensureRenderTargets(t,n),this.lastDpr=e,e}_toCanvasRect(e,t=this.canvas.getBoundingClientRect()){return{left:e.left-t.left,top:e.top-t.top,width:e.width,height:e.height}}_refreshMotionHierarchy(){let e=new Map(this.elements.map(e=>[e.target,e]));this.elements.forEach(t=>{let n=t.target.parentElement,r=null;for(;n&&!r;)r=e.get(n)||null,n=n.parentElement;t.runtime.motionParent=r});let t=(e,n=new Set)=>!e.runtime.motionParent||n.has(e)?0:(n.add(e),1+t(e.runtime.motionParent,n));this.elements.forEach(e=>{e.runtime.motionDepth=t(e)})}_ensureLiveMotionStyles(e=document){if(e.getElementById(`optical-glass-live-motion-styles`))return;let t=e.createElement(`style`);t.id=`optical-glass-live-motion-styles`,t.textContent=`
        .liquid-glass-live-motion {
          transform-style: preserve-3d;
          backface-visibility: hidden;
        }
        .liquid-glass-live-motion > :where(:not(.liquid-glass-mounted)) {
          translate: 0 0 var(--optical-content-depth, -1.35px);
          transform-style: preserve-3d;
          backface-visibility: hidden;
        }
      `,e.head.append(t)}_syncLiveMotion(e){if(e.content?.type!==`live`||e.motion?.enabled===!1){this._releaseLiveMotion(e);return}if(e.runtime.motionStyle)return;this._ensureLiveMotionStyles(e.target.ownerDocument);let t=Object.fromEntries([`translate`,`rotate`,`scale`,`transform-style`,`transform-origin`,`will-change`,`--optical-content-depth`].map(t=>[t,{value:e.target.style.getPropertyValue(t),priority:e.target.style.getPropertyPriority(t)}]));e.runtime.motionStyle={hadClass:e.target.classList.contains(`liquid-glass-live-motion`),values:t},e.target.classList.add(`liquid-glass-live-motion`),e.target.style.setProperty(`transform-style`,`preserve-3d`),e.target.style.setProperty(`transform-origin`,`50% 50%`),e.target.style.setProperty(`will-change`,`translate, rotate, scale`),e.runtime.motionFrame=``}_releaseLiveMotion(e){let t=e.runtime.motionStyle;if(t){for(let[n,r]of Object.entries(t.values))r.value?e.target.style.setProperty(n,r.value,r.priority):e.target.style.removeProperty(n);t.hadClass||e.target.classList.remove(`liquid-glass-live-motion`),e.runtime.motionStyle=null,e.runtime.motionFrame=``}}_applyLiveMotion(t,n=!1){if(!t.runtime.motionStyle)return;let r=t.runtime.composedState||t.state,i=t.motion,a=Math.max(0,Number(t.interaction)||0),o=t.runtime.motionParent?e(Number(i.coupling)||.7,0,1)**+Math.min(t.runtime.motionDepth,3):1,s=Math.sqrt(e((Number(t.optics.depth)||48)/52,.25,6)),c=n?0:r.hover,l=n?0:r.pressed,u=r.pointerX,d=r.pointerY,f=Math.max(1e-4,Math.hypot(u,d)),p=c*a*o,m=Math.max(0,Number(i.parallax)||0)*s,h=u*p*m,g=d*p*m*.72,_=p*Math.max(0,Number(i.lift)||0)*s-l*Math.max(0,Number(i.lift)||0)*.38,v=-d/f,y=u/f,b=f*p*Math.max(0,Number(i.tilt)||0),x=Math.max(.92,1+p*(Number(i.scale)||0)*s-l*Math.max(0,Number(i.press)||0)),S=-Math.max(0,Number(i.contentDepth)||0)*e(.72+s*.34,.8,1.8),C=[h,g,_,v,y,b,x,S].map(e=>e.toFixed(3)).join(`|`);C!==t.runtime.motionFrame&&(t.target.style.setProperty(`translate`,`${h.toFixed(3)}px ${g.toFixed(3)}px ${_.toFixed(3)}px`),t.target.style.setProperty(`rotate`,`${v.toFixed(4)} ${y.toFixed(4)} 0 ${b.toFixed(3)}deg`),t.target.style.setProperty(`scale`,x.toFixed(5)),t.target.style.setProperty(`--optical-content-depth`,`${S.toFixed(3)}px`),t.runtime.motionFrame=C)}_bindInteraction(t){let n=(e,n)=>{t.target.addEventListener(e,n),t.listeners.push([e,n])},r=n=>{let r=t.target.getBoundingClientRect();t.state.pointerTargetX=e((n.clientX-r.left)/r.width*2-1,-1,1),t.state.pointerTargetY=e((n.clientY-r.top)/r.height*2-1,-1,1),t.target.style.setProperty(`--label-x`,`${(-t.state.pointerTargetX*10).toFixed(1)}px`),t.target.style.setProperty(`--label-y`,`${(-t.state.pointerTargetY*7.2).toFixed(1)}px`)};n(`pointerenter`,e=>{t.state.hoverTarget=1,r(e)}),n(`pointermove`,r),n(`pointerdown`,()=>{t.state.pressedTarget=1,t.target.classList.add(`is-pressed`)}),n(`pointerup`,()=>{t.state.pressedTarget=0,t.target.classList.remove(`is-pressed`)}),n(`pointercancel`,()=>this._resetInteraction(t)),n(`pointerleave`,()=>this._resetInteraction(t)),n(`focusin`,()=>{t.state.hoverTarget<.1&&(t.state.pointerTargetX=0,t.state.pointerTargetY=0),t.state.hoverTarget=Math.max(t.state.hoverTarget,.58)}),n(`focusout`,e=>{(!e.relatedTarget||!t.target.contains(e.relatedTarget))&&this._resetInteraction(t,!1)}),n(`keydown`,e=>{e.target!==t.target||![`Enter`,` `].includes(e.key)||(t.state.pressedTarget=1,t.target.classList.add(`is-pressed`))}),n(`keyup`,e=>{e.target!==t.target||![`Enter`,` `].includes(e.key)||(t.state.pressedTarget=0,t.target.classList.remove(`is-pressed`))})}_resetInteraction(e,t=!0){let n=t&&e.target.matches(`:focus-within`);e.state.hoverTarget=n?.58:0,e.state.pressedTarget=0,e.state.pointerTargetX=0,e.state.pointerTargetY=n?0:-.65,e.target.style.setProperty(`--label-x`,`0px`),e.target.style.setProperty(`--label-y`,`0px`),e.target.classList.remove(`is-pressed`)}_renderContent(e,t,r){let i=e.content;if(!i)return null;let o={element:e,target:e.target,rect:t,dpr:r},s=i.type||`text`;if(s===`live`)return null;if(s===`text`){let s=i.source?e.target.querySelector(i.source):e.target.querySelector(`.glass-button__label`),c=getComputedStyle(s||e.target),l=String(n(i.text,o)??s?.textContent?.trim()??e.target.textContent.trim()),u=Number(n(i.fontSize,o))||Number.parseFloat(c.fontSize)||64,d=u*r,f=i.fontFamily||c.fontFamily||`sans-serif`,p=i.fontWeight||c.fontWeight||700,m=i.letterSpacing??Number.parseFloat(c.letterSpacing)??-u*.035,h=i.wordSpacing??Number.parseFloat(c.wordSpacing)??u*.06,g=a().getContext(`2d`);g.font=`${p} ${d}px ${f}`,`letterSpacing`in g&&(g.letterSpacing=`${m*r}px`),`wordSpacing`in g&&(g.wordSpacing=`${h*r}px`);let _=g.measureText(l),v=Math.ceil(d*(i.paddingEm??.28)),y=Math.ceil(_.width+v*2),b=Math.ceil(d*1.34+v*2),x=a(y,b),S=x.getContext(`2d`);S.font=`${p} ${d}px ${f}`,`letterSpacing`in S&&(S.letterSpacing=`${m*r}px`),`wordSpacing`in S&&(S.wordSpacing=`${h*r}px`),S.textAlign=`center`,S.textBaseline=`middle`,S.fillStyle=`white`,S.fillText(l,y*.5,b*.5);let C=a(y,b),w=C.getContext(`2d`);w.font=`${p} ${d}px ${f}`,`letterSpacing`in w&&(w.letterSpacing=`${m*r}px`),`wordSpacing`in w&&(w.wordSpacing=`${h*r}px`),w.textAlign=`center`,w.textBaseline=`middle`,w.fillStyle=i.color||c.color||`#080b0e`,w.fillText(l,y*.5,b*.5);let T=n(i.offset,o)||[0,0],E=(t.left+t.width*.5+T[0])*r,D=(t.top+t.height*.5+T[1])*r;return e.runtime.grooveDepth=u*(i.depthEm??.095),e.runtime.fillOpacity=i.fillOpacity??1,{mask:x,color:C,blur:d*(i.roundingEm??.12),screenRect:[E-y*.5,D-b*.5,y,b]}}if(s===`image`){let s=e.runtime.image;if(!s)return null;let c=Number(n(i.width,o))||t.width*.48,l=Number(n(i.height,o))||c*(s.naturalHeight/s.naturalWidth),u=Math.ceil(c*r),d=Math.ceil(l*r),f=a(u,d);f.getContext(`2d`).drawImage(s,0,0,u,d);let p=a(u,d);p.getContext(`2d`).drawImage(s,0,0,u,d);let m=n(i.offset,o)||[0,0],h=(t.left+t.width*.5+m[0])*r,g=(t.top+t.height*.5+m[1])*r;return e.runtime.grooveDepth=Number(i.depth)||7,e.runtime.fillOpacity=i.fillOpacity??1,{mask:f,color:p,blur:(i.rounding??8)*r,screenRect:[h-u*.5,g-d*.5,u,d]}}if(s===`custom`&&typeof i.draw==`function`){let s=Number(n(i.width,o))||t.width,c=Number(n(i.height,o))||t.height,l=Math.ceil(s*r),u=Math.ceil(c*r),d=a(l,u),f=a(l,u);i.draw({maskContext:d.getContext(`2d`),colorContext:f.getContext(`2d`),width:l,height:u,dpr:r,target:e.target});let p=n(i.offset,o)||[0,0],m=(t.left+t.width*.5+p[0])*r,h=(t.top+t.height*.5+p[1])*r;return e.runtime.grooveDepth=Number(i.depth)||7,e.runtime.fillOpacity=i.fillOpacity??1,{mask:d,color:f,blur:(i.rounding??8)*r,screenRect:[m-l*.5,h-u*.5,l,u]}}return null}_createFieldCanvas(t,n){let r=t.width,i=t.height,o=a(r,i).getContext(`2d`);o.filter=`blur(${Math.max(1,n)}px)`,o.drawImage(t,0,0),o.filter=`none`;let s=t.getContext(`2d`).getImageData(0,0,r,i),c=o.getImageData(0,0,r,i),l=a(r,i),u=l.getContext(`2d`),d=u.createImageData(r,i);for(let t=0;t<d.data.length;t+=4)d.data[t]=s.data[t+3],d.data[t+1]=e(c.data[t+3]*1.22,0,255),d.data[t+2]=0,d.data[t+3]=255;return u.putImageData(d,0,0),l}_roundShapeMask(t,n){let r=e(Number(n)||0,0,Math.min(t.width,t.height)*.12);if(r<.5)return t;let i=a(t.width,t.height).getContext(`2d`);i.filter=`blur(${r}px)`,i.drawImage(t,0,0),i.filter=`none`;let o=i.getImageData(0,0,t.width,t.height),s=a(t.width,t.height),c=s.getContext(`2d`),l=c.createImageData(t.width,t.height);for(let t=0;t<l.data.length;t+=4){let n=o.data[t+3]/255,r=e((n-.36)/.28,0,1),i=r*r*(3-2*r);l.data[t]=255,l.data[t+1]=255,l.data[t+2]=255,l.data[t+3]=Math.round(i*255)}return c.putImageData(l,0,0),s}_renderShape(e,t,n){let r=e.shape.mask,i=typeof r==`function`?r:r?.draw;if(typeof i!=`function`)return null;let o=Math.max(2,Math.ceil(t.width*n)),s=Math.max(2,Math.ceil(t.height*n)),c=a(o,s);i({context:c.getContext(`2d`),width:o,height:s,dpr:n,target:e.target,element:e});let l=this._roundShapeMask(c,(e.shape.rounding??5.5)*n),u=Math.min(Math.min(o,s)*e.shape.bevel,176*n),d=Math.max(84*n,u*1.18);return e.runtime.shapeRange=d/n,{field:this._createSignedDistanceCanvas(l,d,u),width:o,height:s}}_chamferDistance(e,t,n,r){let i=t*n,a=new Float32Array(i),o=t+n+1,s=Math.SQRT2;for(let t=0;t<i;t+=1){let n=e[t]>=128;a[t]=n===r?0:o}for(let e=0;e<n;e+=1)for(let n=0;n<t;n+=1){let r=e*t+n,i=a[r];n>0&&(i=Math.min(i,a[r-1]+1)),e>0&&(i=Math.min(i,a[r-t]+1)),n>0&&e>0&&(i=Math.min(i,a[r-t-1]+s)),n+1<t&&e>0&&(i=Math.min(i,a[r-t+1]+s)),a[r]=i}for(let e=n-1;e>=0;--e)for(let r=t-1;r>=0;--r){let i=e*t+r,o=a[i];r+1<t&&(o=Math.min(o,a[i+1]+1)),e+1<n&&(o=Math.min(o,a[i+t]+1)),r+1<t&&e+1<n&&(o=Math.min(o,a[i+t+1]+s)),r>0&&e+1<n&&(o=Math.min(o,a[i+t-1]+s)),a[i]=o}return a}_createSignedDistanceCanvas(t,n,r){let i=t.width,o=t.height,s=t.getContext(`2d`).getImageData(0,0,i,o),c=new Uint8ClampedArray(i*o);for(let e=0;e<c.length;e+=1)c[e]=s.data[e*4+3];let l=this._chamferDistance(c,i,o,!0),u=this._chamferDistance(c,i,o,!1),d=new Float32Array(c.length),f=a(i,o),p=f.getContext(`2d`),m=p.createImageData(i,o);for(let t=0;t<c.length;t+=1){let n=c[t]>=128?-u[t]:l[t];n+=.5-c[t]/255,d[t]=n;let i=e(-n/Math.max(r,1),0,1),a=Math.sqrt(Math.max(i*(2-i),0)),o=Math.round(a*255),s=t*4;m.data[s]=o,m.data[s+1]=o,m.data[s+2]=o,m.data[s+3]=255}p.putImageData(m,0,0);let h=a(i,o).getContext(`2d`);h.filter=`blur(${e(r*.46,8,48)}px)`,h.drawImage(f,0,0),h.filter=`none`;let g=h.getImageData(0,0,i,o).data,_=a(i,o),v=_.getContext(`2d`),y=v.createImageData(i,o);for(let t=0;t<c.length;t+=1){let r=d[t],i=e(.5-r/(n*2),0,1),a=t*4,o=e(.5-r*.5,0,1),s=m.data[a]/255,c=g[a]/255,l=(s*.02+c*.98)*o;y.data[a]=Math.round(i*255),y.data[a+1]=Math.round(l*255),y.data[a+2]=m.data[a],y.data[a+3]=255}return v.putImageData(y,0,0),_}_packAtlas(e){if(!e.length)return null;let n=this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE),r=e.reduce((e,t)=>e+t.width*t.height,0),i=Math.max(...e.map(e=>e.width+4)),a=t(Math.max(i,Math.sqrt(r)*1.25));a=Math.min(a,n);let o=t=>{let n=2,r=2,i=0,a=[];for(let o of e)n+o.width+2>t&&(n=2,r+=i+4,i=0),a.push({item:o,x:n,y:r}),n+=o.width+4,i=Math.max(i,o.height);return{placements:a,height:r+i+2}},s=o(a);for(;s.height>n&&a<n;)a=Math.min(n,a*2),s=o(a);let c=Math.min(n,t(s.height));return{width:a,height:c,...s}}_rebuildAtlas(e){let t=this.canvas.getBoundingClientRect(),n=this.elements.map(n=>{let r=this._toCanvasRect(n.target.getBoundingClientRect(),t),i=this._renderContent(n,r,e);if(!i)return n.runtime.contentScreen=[0,0,1,1],n.runtime.contentAtlas=[0,0,1,1],n.runtime.grooveDepth=0,n.runtime.fillOpacity=0,null;let a=this._createFieldCanvas(i.mask,i.blur);return{element:n,field:a,color:i.color,width:a.width,height:a.height,screenRect:i.screenRect}}).filter(Boolean),r=this.gl;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);let i=this._packAtlas(n);if(i){let e=a(i.width,i.height),t=a(i.width,i.height),n=e.getContext(`2d`),o=t.getContext(`2d`);for(let e of i.placements){let{item:t,x:r,y:a}=e;n.drawImage(t.field,r,a),o.drawImage(t.color,r,a),t.element.runtime.contentScreen=t.screenRect,t.element.runtime.contentAtlas=[r/i.width,a/i.height,t.width/i.width,t.height/i.height]}r.bindTexture(r.TEXTURE_2D,this.fieldTexture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e),r.bindTexture(r.TEXTURE_2D,this.colorTexture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t)}else{let e=new Uint8Array([0,0,0,0]);for(let t of[this.fieldTexture,this.colorTexture])r.bindTexture(r.TEXTURE_2D,t),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,e)}let o=this.elements.map(n=>{let r=this._toCanvasRect(n.target.getBoundingClientRect(),t),i=this._renderShape(n,r,e);return i?{element:n,...i}:(n.runtime.shapeAtlas=[0,0,1,1],n.runtime.shapeRange=1,null)}).filter(Boolean),s=this._packAtlas(o);if(s){let e=a(s.width,s.height),t=e.getContext(`2d`);for(let e of s.placements){let{item:n,x:r,y:i}=e;t.drawImage(n.field,r,i),n.element.runtime.shapeAtlas=[r/s.width,i/s.height,n.width/s.width,n.height/s.height]}r.bindTexture(r.TEXTURE_2D,this.shapeTexture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)}else r.bindTexture(r.TEXTURE_2D,this.shapeTexture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,0]));this.atlasDirty=!1}_updateElementState(e,t){let n=e.state;n.hover+=(n.hoverTarget-n.hover)*t,n.pressed+=(n.pressedTarget-n.pressed)*t,n.pointerX+=(n.pointerTargetX-n.pointerX)*t,n.pointerY+=(n.pointerTargetY-n.pointerY)*t}_updateDeviceTilt(e){let t=this.deviceTilt;t.x+=(t.targetX-t.x)*e,t.y+=(t.targetY-t.y)*e,t.amount+=(t.targetAmount-t.amount)*e}_composeElementState(t,n=!1){let r=t.state,i=(t.motion||{}).mode===`group`&&!t.runtime.motionParent,a=n||!i?0:this.deviceTilt.amount,o=r.hover,s=(1-o)*a,c=o+s,l=.92+(Math.sin(t.seed*2.17)*.5+.5)*.16,u=Math.sin(t.seed*1.31+.7)*.1,d=this.deviceTilt.x*l+this.deviceTilt.y*u,f=this.deviceTilt.y*(2-l)-this.deviceTilt.x*u,p=c>1e-4?(r.pointerX*o+d*s)/c:r.pointerX,m=c>1e-4?(r.pointerY*o+f*s)/c:r.pointerY,h={hover:e(c,0,1),pressed:r.pressed,pointerX:e(p,-1,1),pointerY:e(m,-1,1)};return t.runtime.composedState=h,h}_setElementUniforms(e,t,n,r={},i=0,a=this._toCanvasRect(e.target.getBoundingClientRect())){let o=this.gl,s=Array.isArray(r.offset)?r.offset:[0,0],c=r.scale??1,l=Array.isArray(c)?c:[c,c],u=e.runtime.composedState||e.state,d=r.motion||{},f=(e.layers.length-1)*.5,p=e.layers.length>1?(i-f)/Math.max(f,1):0,m=Math.max(0,Number(e.interaction)||0),h=Number(d.separation??e.motion?.layerSeparation)||0,g=Math.max(0,Number(d.response??1+p*.12)||0),_=u.pointerX*u.hover*m*h*p,v=u.pointerY*u.hover*m*h*p*.72,y=1+u.hover*m*p*.0024,b={left:a.left+(s[0]||0)+_+a.width*(1-l[0]*y)*.5,top:a.top+(s[1]||0)+v+a.height*(1-l[1]*y)*.5,width:a.width*l[0]*y,height:a.height*l[1]*y},x={...e.shape,...r.shape||{}},S={...e.optics,...r.optics||{}},C={...e.style,...r.style||{}},w={...e.surface,...r.surface||{}};o.uniform4f(t.rect,b.left*n,b.top*n,b.width*n,b.height*n),o.uniform4f(t.state,u.hover,u.pressed,u.pointerX*g,u.pointerY*g),o.uniform4f(t.shape,x.mask?-1:x.radius,x.mask?e.runtime.shapeRange:x.radiusMax,x.bevel,x.irregularity),o.uniform4f(t.optics,S.ior,S.refraction,S.roughness,S.depth);let T=Array.isArray(C.tint)?C.tint:[.82,.94,1];o.uniform4f(t.style,T[0],T[1],T[2],C.matte),o.uniform4f(t.styleExtra,C.tintStrength??.35,0,0,0),o.uniform4f(t.surface,w.texture,w.scale,w.grain,w.rear);let E=b.width/Math.max(a.width,1),D=b.height/Math.max(a.height,1),O=[b.left*n+(e.runtime.contentScreen[0]-a.left*n)*E,b.top*n+(e.runtime.contentScreen[1]-a.top*n)*D,e.runtime.contentScreen[2]*E,e.runtime.contentScreen[3]*D];o.uniform4fv(t.contentScreen,O),o.uniform4fv(t.contentAtlas,e.runtime.contentAtlas),o.uniform4fv(t.shapeAtlas,e.runtime.shapeAtlas);let k=r.content??(e.layers.length===1||i===e.layers.length-1);return o.uniform4f(t.contentOpts,k?e.runtime.grooveDepth:0,k?e.runtime.fillOpacity:0,r.seed??e.seed+i*.83,r.interaction??e.interaction),{rect:b,optics:S}}_scissorLayer(t,n,r){let i=this.gl,a=(22+Math.min(n.depth,240)*.18)*4.2+34,o=Math.max(96,a)*r,s=Math.floor(t.left*r-o),c=Math.ceil((t.left+t.width)*r+o),l=Math.floor(t.top*r-o),u=Math.ceil((t.top+t.height)*r+o),d=e(s,0,this.canvas.width),f=e(this.canvas.height-u,0,this.canvas.height),p=e(c,0,this.canvas.width)-d,m=e(this.canvas.height-l,0,this.canvas.height)-f;return p<=0||m<=0?null:(i.scissor(d,f,p,m),{x:d,y:f,width:p,height:m,pixels:p*m})}_render(t){if(!this.running)return;if(this.fpsCap>0&&this.lastRenderTimestamp>0&&t-this.lastRenderTimestamp<1e3/this.fpsCap-.5){this.raf=requestAnimationFrame(e=>this._render(e));return}this.lastRenderTimestamp=t;let n=this.gl;if(this.metrics.lastTimestamp>0){let e=Math.min(t-this.metrics.lastTimestamp,100);this.metrics.sampleTime+=e,this.metrics.sampleFrames+=1,this.metrics.sampleTime>=500&&(this.metrics.frameTime=this.metrics.sampleTime/this.metrics.sampleFrames,this.metrics.fps=1e3/this.metrics.frameTime,this.metrics.sampleTime=0,this.metrics.sampleFrames=0)}this.metrics.lastTimestamp=t;let r=this._resize();this.programDirty&&this._buildProgram(),this.atlasDirty&&this._rebuildAtlas(r),n.useProgram(this.program),n.bindBuffer(n.ARRAY_BUFFER,this.positionBuffer),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.backgroundTexture),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,this.fieldTexture),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,this.colorTexture),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,this.shapeTexture),n.uniform2f(this.uniforms.resolution,this.canvas.width,this.canvas.height),n.uniform2f(this.uniforms.imageSize,this.backgroundImage.naturalWidth,this.backgroundImage.naturalHeight),n.uniform1f(this.uniforms.dpr,r),n.uniform1f(this.uniforms.time,t*.001),n.uniform1f(this.uniforms.textureStrength,this.textureStrength);let i=this.reducedMotionQuery.matches;this._updateDeviceTilt(i?1:.075),this.elements.forEach(t=>{let n=i?1:e(Number(t.motion?.inertia)||.13,.025,1);this._updateElementState(t,n),this._composeElementState(t,i),this._applyLiveMotion(t,i)}),this.backgroundDirty&&=(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,this.linearBackgroundFramebuffer),n.uniform1i(this.uniforms.activeElement,-1),n.drawArrays(n.TRIANGLES,0,3),!1),n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,this.linearBackgroundFramebuffer),this.sceneFramebuffers.forEach(e=>{n.bindFramebuffer(n.DRAW_FRAMEBUFFER,e),n.blitFramebuffer(0,0,this.canvas.width,this.canvas.height,0,0,this.canvas.width,this.canvas.height,n.COLOR_BUFFER_BIT,n.NEAREST)});let a=this.linearBackgroundTexture,o=this.linearBackgroundFramebuffer,s=0,c=0,l=null,u=0,d=this.canvas.getBoundingClientRect();this.elements.forEach((e,t)=>{let i=this._toCanvasRect(e.target.getBoundingClientRect(),d);i.width<.5||i.height<.5||e.layers.forEach((t,d)=>{let f=c%2;n.uniform1i(this.uniforms.activeElement,0);let p=this._setElementUniforms(e,this.uniforms.element,r,t,d,i);n.enable(n.SCISSOR_TEST);let m=this._scissorLayer(p.rect,p.optics,r);s+=1,m&&(n.disable(n.SCISSOR_TEST),l&&(n.bindFramebuffer(n.READ_FRAMEBUFFER,o),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,this.sceneFramebuffers[f]),n.blitFramebuffer(l.x,l.y,l.x+l.width,l.y+l.height,l.x,l.y,l.x+l.width,l.y+l.height,n.COLOR_BUFFER_BIT,n.NEAREST)),n.bindFramebuffer(n.FRAMEBUFFER,this.sceneFramebuffers[f]),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,a),n.enable(n.SCISSOR_TEST),n.scissor(m.x,m.y,m.width,m.height),n.drawArrays(n.TRIANGLES,0,3),u+=m.pixels,c+=1,l=m,a=this.sceneTextures[f],o=this.sceneFramebuffers[f])})}),n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,null),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,a),n.uniform1i(this.uniforms.activeElement,-2),n.drawArrays(n.TRIANGLES,0,3),this.metrics.opticalPasses=s,this.metrics.shadedPixels=u,this.raf=requestAnimationFrame(e=>this._render(e))}}return Object.freeze({create:e=>new c(e),presets:i,live:(e,t={})=>({type:`live`,source:e,...t}),text:(e,t={})=>({type:`text`,text:e,...t}),image:(e,t={})=>({type:`image`,source:e,...t}),custom:(e,t={})=>({type:`custom`,draw:e,...t}),shape:(e,t={})=>({...t,mask:{draw:e}}),path:(e,{viewBox:t=[0,0,100,100],padding:n=.06,fillRule:r=`nonzero`,...i}={})=>({...i,mask:{draw:({context:i,width:a,height:o})=>{let[s,c,l,u]=t,d=Math.min(a*(1-n*2)/l,o*(1-n*2)/u);i.save(),i.translate((a-l*d)*.5-s*d,(o-u*d)*.5-c*d),i.scale(d,d),i.fillStyle=`white`,i.fill(new Path2D(e),r),i.restore()}}}),bend:(e,{shape:t,optics:n,...r}={})=>({target:e,...r,shape:{radius:.5,radiusMax:999,bevel:.48,irregularity:.75,...t||{}},optics:{depth:24,refraction:1.25,...n||{}}})})})();typeof window<`u`&&(window.OpticalGlass=e,window.LiquidGlass||=e);export{e as t};