// OctaStrand game kit: real sky and volumetric clouds in one call. Wraps @takram/three-clouds and @takram/three-atmosphere (MIT).
// Everything it needs is made on the graphics chip or carried inside this file, so it works where fetch is blocked.
import { HalfFloatType, Data3DTexture, RedFormat, NearestFilter, RepeatWrapping, Vector3, Matrix4, NoToneMapping } from 'three';
import { EffectComposer, RenderPass, EffectPass, NormalPass, ToneMappingEffect, ToneMappingMode, SMAAEffect } from 'postprocessing';
import { CloudsEffect, LocalWeather, CloudShape, CloudShapeDetail, Turbulence } from '@takram/three-clouds';
import { AerialPerspectiveEffect, PrecomputedTexturesGenerator, SunDirectionalLight, SkyLightProbe } from '@takram/three-atmosphere';
import { Ellipsoid, Geodetic } from '@takram/three-geospatial';
import noise from '../stbn.bin';
export { CloudsEffect, AerialPerspectiveEffect, PrecomputedTexturesGenerator, SunDirectionalLight, SkyLightProbe };
const rad = Math.PI / 180;
/** createSky(renderer, scene, camera, { sunHeight, sunTurn (degrees), coverage 0..1, quality: 'low'|'medium'|'high'|'ultra', exposure }) */
export async function createSky(renderer, scene, camera, o = {}) {
  const { sunHeight = 28, sunTurn = 40, coverage = 0.35, quality = 'low', exposure = 8 } = o;
  renderer.toneMapping = NoToneMapping; renderer.toneMappingExposure = exposure;
  const at = new Geodetic(35 * rad, 32 * rad, 60).toECEF(), world = Ellipsoid.WGS84.getNorthUpEastFrame(at), dir = new Vector3(), ecef = new Vector3();
  const gen = new PrecomputedTexturesGenerator(renderer, { type: HalfFloatType }), T = gen.textures; await gen.update();
  const stbn = new Data3DTexture(noise, 128, 128, 64); stbn.format = RedFormat; stbn.minFilter = stbn.magFilter = NearestFilter; stbn.wrapS = stbn.wrapT = stbn.wrapR = RepeatWrapping; stbn.needsUpdate = true;
  const composer = new EffectComposer(renderer, { frameBufferType: HalfFloatType }), normals = new NormalPass(scene, camera); composer.addPass(new RenderPass(scene, camera)); composer.addPass(normals);
  const clouds = new CloudsEffect(camera); clouds.qualityPreset = quality; clouds.coverage = coverage; Object.assign(clouds, T); clouds.localWeatherTexture = new LocalWeather(); clouds.shapeTexture = new CloudShape(); clouds.shapeDetailTexture = new CloudShapeDetail(); clouds.turbulenceTexture = new Turbulence(); clouds.stbnTexture = stbn; clouds.worldToECEFMatrix.copy(world);
  const air = new AerialPerspectiveEffect(camera, { sky: true, sunLight: false, skyLight: false }); Object.assign(air, T); air.normalBuffer = normals.texture; air.stbnTexture = stbn; air.worldToECEFMatrix.copy(world);
  const link = () => { air.overlay = clouds.atmosphereOverlay; air.shadow = clouds.atmosphereShadow; air.shadowLength = clouds.atmosphereShadowLength; }; clouds.events.addEventListener('change', link); link();
  const sun = new SunDirectionalLight({ distance: 200 }), probe = new SkyLightProbe(); sun.transmittanceTexture = T.transmittanceTexture; probe.irradianceTexture = T.irradianceTexture; for (const l of [sun, probe]) { l.worldToECEFMatrix.copy(world); scene.add(l); } scene.add(sun.target);
  composer.addPass(new EffectPass(camera, clouds, air)); composer.addPass(new EffectPass(camera, new ToneMappingEffect({ mode: ToneMappingMode.AGX }), new SMAAEffect()));
  const setSun = (height, turn) => { dir.set(Math.cos(height * rad) * Math.cos(turn * rad), Math.sin(height * rad), Math.cos(height * rad) * Math.sin(turn * rad)); ecef.copy(dir).transformDirection(world); for (const e of [clouds, air, sun, probe]) e.sunDirection.copy(ecef); sun.update(); probe.update(); }; setSun(sunHeight, sunTurn);
  return { composer, clouds, air, sun, probe, sunDirection: dir, setSun, setSize: (w, h) => composer.setSize(w, h), render: dt => { sun.target.position.copy(camera.position); sun.target.updateMatrixWorld(); sun.update(); composer.render(dt); }, dispose: () => { composer.dispose(); gen.dispose(); stbn.dispose(); scene.remove(sun, sun.target, probe); } };
}
