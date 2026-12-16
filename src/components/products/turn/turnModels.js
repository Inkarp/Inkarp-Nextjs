// Product pages whose key figures show as the 360° stage (TurnStats), by
// slug: the drawn model to load and, for a family of products drawn from one
// file, which of them. A page not listed keeps the plain stats bar (the AVA
// lab control software has no instrument to draw, so it stays off this
// list). Each model is loaded only on its own page.

const carousel12Plus = () => import("./models/carousel12Plus");
const heiFlow = () => import("./models/heiFlow");
const heiPlate = () => import("./models/heiPlate");
const heiTorque = () => import("./models/heiTorque");
const heiVac = () => import("./models/heiVac");
const heiVap = () => import("./models/heiVap");
const heiVapIndustrial = () => import("./models/heiVapIndustrial");
const mya4 = () => import("./models/mya4");
const platformShaker = () => import("./models/platformShaker");
const radleys = () => import("./models/radleys");
const reactorReady = () => import("./models/reactorReady");
const reax = () => import("./models/reax");

export const TURN_MODELS = {
  // Heidolph
  "hei-vap-industrial-rotary-evaporator": [heiVapIndustrial, "industrial"],
  "hei-vap-industrial-basic-rotary-evaporator": [heiVapIndustrial, "basic"],
  "large-scale-hei-volume-distimatic-pro": [heiVapIndustrial, "distimatic"],
  "hei-mix-s-magnetic-stirrer": [heiPlate, "mixS"],
  "hei-plate-mix-20-l-magnetic-stirrer": [heiPlate, "mix20"],
  "hei-plate-mix-n-heat-core-magnetic-stirrer": [heiPlate, "core"],
  "hei-plate-mix-n-heat-core-plus-magnetic-stirrer": [heiPlate, "corePlus"],
  "hei-plate-mix-n-heat-core-ultimate-magnetic-stirrer": [heiPlate, "ultimate"],
  "hei-plate-mix-n-heat-core-expert-magnetic-stirrer": [heiPlate, "expert"],
  "hei-torque-core-with-rs232-overhead-stirrer": [heiTorque, "core"],
  "hei-torque-expert-100-overhead-stirrer": [heiTorque, "expert"],
  "hei-torque-expert-200-overhead-stirrer": [heiTorque, "expert"],
  "hei-torque-expert-400-overhead-stirrer": [heiTorque, "expert"],
  "hei-torque-ultimate-100-overhead-stirrer": [heiTorque, "ultimate"],
  "hei-torque-ultimate-200-overhead-stirrer": [heiTorque, "ultimate"],
  "hei-torque-ultimate-400-overhead-stirrer": [heiTorque, "ultimate"],
  "hei-flow-ultimate-600-single-channel-peristaltic-pump": [heiFlow, "ultimate"],
  "hei-flow-expert-600-single-channel-peristaltic-pump": [heiFlow, "expert"],
  "hei-flow-core-120-multi-channel-peristaltic-pump": [heiFlow, "core"],
  "hei-flow-expert-120-multi-channel-peristaltic-pump": [heiFlow, "expert"],
  "hei-flow-ultimate-120-multi-channel-peristaltic-pump": [heiFlow, "ultimate"],
  "hei-flow-core-600-single-channel-peristaltic-pump": [heiFlow, "core"],
  "hei-vap-core-rotary-evaporator": [heiVap, "core"],
  "hei-vap-expert-rotary-evaporator": [heiVap, "expert"],
  "hei-vap-ultimate-rotary-evaporator": [heiVap, "ultimate"],
  "hei-vap-expert-control-rotary-evaporator": [heiVap, "expert"],
  "hei-vap-ultimate-control-rotary-evaporator": [heiVap, "ultimate"],
  "reax-top-vortex-mixer": [reax, "top"],
  "reax-control-vortex-mixer": [reax, "control"],
  "multi-reax-vortex-mixer": [reax, "multi"],
  "titramax-101-vibrating-shaker": [platformShaker, "titramax101"],
  "titramax-100-vibrating-shaker": [platformShaker, "titramax100"],
  "titramax-1000-vibrating-shaker": [platformShaker, "titramax1000"],
  "rotamax-120-orbital-shaker": [platformShaker, "rotamax120"],
  "unimax-1010-orbital-shaker": [platformShaker, "unimax1010"],
  "promax-1020-orbital-shaker": [platformShaker, "promax1020"],
  "vibramax-100-orbital-shaker": [platformShaker, "vibramax100"],
  "hei-shake-orbital-expert-orbital-shaker": [platformShaker, "orbitalExpert"],
  "hei-shake-orbital-expert-2000-orbital-shaker": [platformShaker, "orbitalExpert2000"],
  "hei-shake-orbital-core-orbital-shaker": [platformShaker, "orbitalCore"],
  "hei-shake-orbital-core-2000-orbital-shaker": [platformShaker, "orbitalCore2000"],
  "hei-shake-wave-core-3d-shaker": [platformShaker, "waveCore"],
  "hei-shake-wave-core-2000-3d-shaker": [platformShaker, "waveCore2000"],
  "hei-shake-rock-core-rocking-shaker": [platformShaker, "rockCore"],
  "hei-shake-rock-core-2000-rocking-shaker": [platformShaker, "rockCore2000"],
  "duomax-1030-rocking-shaker": [platformShaker, "duomax1030"],
  "titramax-package-orbital-platform-shaker": [platformShaker, "titramaxPackage"],
  "hei-vac-valve-control-vacuum-pump": [heiVac, "valveControl"],
  "hei-vac-valve-tec-vacuum-pump": [heiVac, "valveTec"],
  "hei-vac-vario-station-rpm-regulated-vacuum-pump": [heiVac, "varioStation"],
  "hei-vac-vario-control-rpm-regulated-vacuum-pump": [heiVac, "varioControl"],
  // Radleys
  "mya-4-reaction-station": [mya4, "station"],
  "mya-4-control-options": [mya4, "control"],
  "mya-4-vessels-and-accessories": [mya4, "vessels"],
  "carousel-stirring-hotplates": [radleys, "stirringHotplate"],
  "findenser-super-air-condenser": [radleys, "findenser"],
  "heat-on-block-system": [radleys, "heatOn"],
  "cool-it-bowl-insulated-bowls": [radleys, "coolIt"],
  "starfish-work-station": [radleys, "starfish"],
  "reactor-ready-flex-lab-reactor": [reactorReady, "flex"],
  "reactor-ready-filter-lab-reactor": [reactorReady, "filter"],
  "reactor-ready-duo-lab-reactor": [reactorReady, "duo"],
  "reactor-ready-pilot-lab-reactor": [reactorReady, "pilot"],
  "custom-jacketed-reaction-systems": [reactorReady, "custom"],
  "reactor-ready-mini-lab-reactor": [reactorReady, "mini"],
  "carousel-12-plus-parallel-reaction-station": [carousel12Plus],
  "cooled-carousel-12-plus-parallel-reaction-station": [carousel12Plus, "cooled"],
  "carousel-work-up-parallel-reaction-station": [radleys, "carouselWorkUp"],
  "carousel-6-plus-parallel-reaction-station": [radleys, "carousel6"],
  "tornado-overhead-stirring-system": [radleys, "tornado"],
  "greenhouse-plus-parallel-synthesiser": [radleys, "greenhousePlus"],
  "greenhouse-blowdown-evaporator": [radleys, "greenhouseBlowdown"],
  "greenhouse-work-up-station": [radleys, "greenhouseWorkUp"],
  "storm-heating-cooling-work-station": [radleys, "storm"],
  "breeze-heating-cooling-work-station": [radleys, "breeze"],
};

export const hasTurnModel = (slug) => Object.hasOwn(TURN_MODELS, slug);

/** Load and build a page's model: { parts, bounds, footprint, shadow }. */
export async function loadTurnModel(slug) {
  const [load, variant] = TURN_MODELS[slug] ?? [];
  if (!load) return null;
  const { default: build } = await load();
  return build(variant);
}
