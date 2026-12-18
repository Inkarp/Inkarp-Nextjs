// Product pages whose key figures show as the 360° stage (TurnStats), by
// slug: the drawn model to load and, for a family of products drawn from one
// file, which of them. A page not listed keeps the plain stats bar: Brookfield
// DV360 (its picture is the software's logo, nothing to draw) and the
// LabStation-i size configuration page (no key figures). Software pages are
// drawn from their pictures: the screens they run on (software.js), the
// spectrometer in the NMReady-CONNECT diagram, and the SeparSys system read
// off its flow diagram. Each model is loaded only on its own page.

const advion = () => import("./models/advion");
const brookfield = () => import("./models/brookfield");
const bruker = () => import("./models/bruker");
const bwb = () => import("./models/bwb");
const carousel12Plus = () => import("./models/carousel12Plus");
const heiFlow = () => import("./models/heiFlow");
const heiPlate = () => import("./models/heiPlate");
const heiTorque = () => import("./models/heiTorque");
const heiVac = () => import("./models/heiVac");
const heiVap = () => import("./models/heiVap");
const heiVapIndustrial = () => import("./models/heiVapIndustrial");
const jeiotech = () => import("./models/jeiotech");
const kubota = () => import("./models/kubota");
const fom = () => import("./models/fom");
const mettler = () => import("./models/mettler");
const nanosurf = () => import("./models/nanosurf");
const photon = () => import("./models/photon");
const mya4 = () => import("./models/mya4");
const platformShaker = () => import("./models/platformShaker");
const radleys = () => import("./models/radleys");
const reactorReady = () => import("./models/reactorReady");
const reax = () => import("./models/reax");
const waters = () => import("./models/waters");
const zeiss = () => import("./models/zeiss");
const ultrasonicBaths = () => import("./models/ultrasonicBaths");
const thermofisher = () => import("./models/thermofisher");
const singles = () => import("./models/singles");
const rotachrom = () => import("./models/rotachrom");
const reichert = () => import("./models/reichert");
const labstation = () => import("./models/labstation");
const labomatic = () => import("./models/labomatic");
const hohsen = () => import("./models/hohsen");
const hitachi = () => import("./models/hitachi");
const genevac = () => import("./models/genevac");
const gea = () => import("./models/gea");
const daralyo = () => import("./models/daralyo");
const buchi = () => import("./models/buchi");
const affinite = () => import("./models/affinite");
const sonics = () => import("./models/sonics");
const rotzmeier = () => import("./models/rotzmeier");
const polyscience = () => import("./models/polyscience");
const maccor = () => import("./models/maccor");
const implen = () => import("./models/implen");
const chemspeed = () => import("./models/chemspeed");
const thalesnano = () => import("./models/thalesnano");
const sartorius = () => import("./models/sartorius");
const proscientific = () => import("./models/proscientific");
const nanalysis = () => import("./models/nanalysis");
const luzchem = () => import("./models/luzchem");
const ecom = () => import("./models/ecom");
const software = () => import("./models/software");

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
  "ava-lab-control-software": [software, "ava"],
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
  // JeioTech
  "acid-corrosive-cabinet-storage": [jeiotech, "acidCabinet"],
  "autoclave": [jeiotech, "autoclave"],
  "cold-trap-bath-circulator": [jeiotech, "coldTrap"],
  "shaker-compact": [jeiotech, "shakerCompact"],
  "desiccators-cubic-models-storage": [jeiotech, "cubicDesiccator"],
  "dry-cabinet-auto-desiccator-storage": [jeiotech, "dryCabinet"],
  "shaker-dual-action": [jeiotech, "shakerDual"],
  "filtering-storage-cabinet-storage": [jeiotech, "filteringCabinet"],
  "fire-safety-storage-cabinet-type-30-storage": [jeiotech, "fireCabinet30"],
  "fire-safety-storage-cabinet-type-90-storage": [jeiotech, "fireCabinet90"],
  "forced-convection-ovens-advanced-of4-v": [jeiotech, "ovenForced"],
  "forced-convection-ovens-large-general": [jeiotech, "ovenLarge"],
  "forced-convection-ovens-program-of4-p": [jeiotech, "ovenForced"],
  "forced-convection-ovens-program-of3-p": [jeiotech, "ovenLarge"],
  "forced-convection-ovens-standard-of4-s": [jeiotech, "ovenForced"],
  "funnel-shaker": [jeiotech, "funnelShaker"],
  "gas-cylinder-cabinet-storage": [jeiotech, "gasCabinet"],
  "shaker-general": [jeiotech, "shakerGeneral"],
  "heating-bath-general-circulator": [jeiotech, "heatingBath"],
  "heating-bath-visible-circulator": [jeiotech, "visibleBath"],
  "heating-bath-circulator-general": [jeiotech, "circulator"],
  "heating-bath-circulator-program": [jeiotech, "circulatorProgram"],
  "heating-bath-agitator-circulator": [jeiotech, "agitatorBath"],
  "heating-shaker": [jeiotech, "heatingShaker"],
  "incubated-shakers-floor": [jeiotech, "floorShaker"],
  "incubated-shaker-multi-stackable": [jeiotech, "multiStackShaker"],
  "incubated-shaker-stackable": [jeiotech, "stackableShaker"],
  "incubated-shakers-tabletop": [jeiotech, "tabletopShaker"],
  "microplate-shaker": [jeiotech, "microplateShaker"],
  "multipurpose-cabinet-window-type-storage": [jeiotech, "multipurposeCabinet"],
  "natural-convection-oven-advanced-on4-v": [jeiotech, "ovenNatural"],
  "natural-convection-oven-standard-on4-s": [jeiotech, "ovenNaturalWindow"],
  "pharmaceutical-stability-test-chamber-th4-ich": [jeiotech, "stabilityChamber"],
  "plant-growth-chambers": [jeiotech, "plantChamber"],
  "shakers-program": [jeiotech, "shakerProgram"],
  "refrigerated-heating-bath-circulator-general": [jeiotech, "refrigeratedCirculator"],
  "refrigerated-heating-bath-circulator-program": [jeiotech, "refrigeratedCirculator"],
  "rocking-shaker": [jeiotech, "rockingShaker"],
  "shaking-heating-bath-bs2-circulator": [jeiotech, "shakingBath"],
  "temperature-humidity-chamber-th3-e": [jeiotech, "chamberBasic"],
  "temperature-humidity-chamber-tabletop-type-th3-ke": [jeiotech, "chamberTable"],
  "temperature-humidity-chamber-tabletop-type-th3-me": [jeiotech, "chamberTable"],
  "temperature-humidity-chamber-tabletop-type-th3-pe": [jeiotech, "chamberTable"],
  "temperature-humidity-chamber-low-temp-th-g": [jeiotech, "chamberLowT"],
  "temperature-humidity-chambers-low-temperature-th-kh": [jeiotech, "chamberLowT"],
  "vacuum-desiccators-cubic-storage": [jeiotech, "vacuumDesiccator"],
  "vacuum-desiccators-cylindrical-storage": [jeiotech, "cylinderDesiccator"],
  "vacuum-desiccators-round-storage": [jeiotech, "roundDesiccator"],
  "vacuum-ovens-ov4-s": [jeiotech, "ovenVacuum"],
  "vacuum-ovens": [jeiotech, "ovenVacuum"],
  "waving-shaker": [jeiotech, "rockingShaker"],
  // METTLER TOLEDO
  "analytical-balance-la204": [mettler, "analyticalLA"],
  "analytical-balance-ma204": [mettler, "analyticalMA"],
  "analytical-balance-mr204": [mettler, "analyticalMR"],
  "analytical-balance-mx204": [mettler, "analyticalMX"],
  "analytical-balance-mx205du": [mettler, "analyticalMX"],
  "balance-xpr2u": [mettler, "micro"],
  "balance-xpr3": [mettler, "micro"],
  "balance-xpr205due": [mettler, "xprDue"],
  "cond-meter-sevendirect-sd30-kit": [mettler, "sevenDirect"],
  "ninefocus-nf3000-kit": [mettler, "nineFocus"],
  "coulometric-kf-titrator-base-eva-c1": [mettler, "evaC1"],
  "density-meter-excellence-d4": [mettler, "density"],
  "refractometer-excellence-r4": [mettler, "refractometer"],
  "cond-meter-fp30-std-kit": [mettler, "fiveEasyCond"],
  "ph-meter-fp20-bio-kit": [mettler, "fiveEasyPh"],
  "halogen-moisture-analyzer-hc103-230v": [mettler, "moistureHC"],
  "halogen-moisture-analyzer-he53-230v": [mettler, "moistureHE"],
  "halogen-moisture-analyzer-hs153": [mettler, "moistureHS"],
  "halogen-moisture-analyzer-hx204": [mettler, "moistureHS"],
  "handheld-density-meter-densito": [mettler, "densito"],
  "handheld-refractometer-mybrix": [mettler, "myBrix"],
  "melting-point-system-mp30": [mettler, "meltingPoint"],
  "melting-point-system-mp80": [mettler, "meltingPoint"],
  "ninefocus-nf2000-kit": [mettler, "nineFocus"],
  "ph-meter-sevendirect-sd20-kit": [mettler, "sevenDirect"],
  "ninefocus-nf2300-kit": [mettler, "nineFocusDual"],
  "ph-cond-meter-sevendirect-sd23-kit": [mettler, "sevenDirectDual"],
  "ph-ion-meter-sevendirect-sd50-kit": [mettler, "sevenDirect"],
  "precision-balance-la2002": [mettler, "precisionRound"],
  "precision-balance-ma503": [mettler, "analyticalMA"],
  "precision-balance-ma1002": [mettler, "precisionSquare"],
  "precision-balance-ma6002": [mettler, "precisionSquare"],
  "spectrophotometer-easy-uv": [mettler, "easyUv"],
  "titrator-easyplus-easy-kf-v": [mettler, "easyKf"],
  "titrator-easyplus-easy-ph": [mettler, "easyPh"],
  "titrator-easyplus-easy-pro": [mettler, "easyPro"],
  "titrator-excellence-t5": [mettler, "t5"],
  "volumetric-kf-titrator-eva-v1": [mettler, "evaV1"],
  // FOM Technologies
  "fom-alphar2r-roll-to-roll-slot-die-coating-systems": [fom, "alphaR2R"],
  "fom-alphar2r-sheet-based-slot-die-coating-systems": [fom, "alphaR2R"],
  "fom-alphasc-sheet-based-slot-die-coating-systems": [fom, "alphaSC"],
  "fom-arcrc-roll-to-roll-slot-die-coating-systems": [fom, "arcRC"],
  "fom-compact-modulor2r-roll-to-roll-slot-die-coating-systems": [fom, "compactModulo"],
  "fom-modulor2r-roll-to-roll-slot-die-coating-systems": [fom, "modulo"],
  "fom-nanorc-roll-to-roll-slot-die-coating-systems": [fom, "nanoRC"],
  "fom-omegar2r-roll-to-roll-slot-die-coating-systems": [fom, "omega"],
  "fom-omicronr2r-roll-to-roll-slot-die-coating-systems": [fom, "omicron"],
  "fom-photonr2r-roll-to-roll-slot-die-coating-systems": [fom, "photon"],
  "fom-scalarsc-sheet-based-slot-die-coating-systems": [fom, "scalarSC"],
  "fom-sd-25-slot-die-coating-heads-peek-series": [fom, "peek25"],
  "fom-sd-25-slot-die-coating-heads-steel-series": [fom, "steel25"],
  "fom-sd-50-slot-die-coating-heads-peek-series": [fom, "peek50"],
  "fom-sd-50-slot-die-coating-heads-steel-series": [fom, "steel50"],
  "fom-sd-100-slot-die-coating-heads-peek-series": [fom, "peek100"],
  "fom-sd-100-slot-die-coating-heads-steel-series": [fom, "steel100"],
  "fom-sd-200-slot-die-coating-heads-peek-series": [fom, "peek200"],
  "fom-sd-200-slot-die-coating-heads-steel-series": [fom, "steel200"],
  "fom-sd-300-slot-die-coating-heads-steel-series": [fom, "sd300"],
  "fom-sd-500-slot-die-coating-heads-steel-series": [fom, "sd500"],
  "fom-vectorsc-sheet-based-slot-die-coating-systems": [fom, "vectorSC"],
  // ZEISS
  "axio-imager-2-upright-microscope": [zeiss, "imager2"],
  "axio-observer-inverted-microscope": [zeiss, "observer"],
  "axio-zoom-v16-microscope": [zeiss, "zoomV16"],
  "axiolab-5-upright-microscope": [zeiss, "axiolab5"],
  "axioscan-7-automated-microscope": [zeiss, "axioscan"],
  "axioscope-5-upright-microscope": [zeiss, "axioscope5"],
  "axiovert-5-digital-inverted-microscope": [zeiss, "axiovert5digital"],
  "axiovert-5-inverted-microscope": [zeiss, "axiovert5"],
  "axiovert-7-inverted-microscope": [zeiss, "axiovert7"],
  "celldiscoverer-7-automated-microscope": [zeiss, "celldiscoverer"],
  "primostar-1-upright-microscope": [zeiss, "primostar1"],
  "primostar-3-upright-microscope": [zeiss, "primostar3"],
  "primovert-inverted-microscope": [zeiss, "primovert"],
  "smart-zoom-5-microscope": [zeiss, "smartZoom"],
  "stemi-355-stereo-microscope": [zeiss, "stemi355"],
  "stemi-508-stereo-microscope": [zeiss, "stemi508"],
  "stereo-discovery-v8-microscope": [zeiss, "discoveryV8"],
  "stereo-discovery-v12-microscope": [zeiss, "discoveryV12"],
  "stereo-discovery-v20-microscope": [zeiss, "discoveryV20"],
  // AMETEK Brookfield (DV360 Software has no instrument to draw)
  "cap2000-plus-viscometer": [brookfield, "cap2000"],
  "computrac-max-4000xl-moisture-analyzer": [brookfield, "max4000"],
  "computrac-max-5000xl-moisture-analyzer": [brookfield, "max5000"],
  "computrac-vapor-pro-xl-moisture-analyzer": [brookfield, "vaporPro"],
  "ctx-texture-analyzer": [brookfield, "ctx"],
  "dial-reading-viscometer": [brookfield, "dial"],
  "dv2plus-viscometer": [brookfield, "dv2plus"],
  "dvnext-cone-plate-rheometer": [brookfield, "dvnextCone"],
  "dvnext-rheometer": [brookfield, "dvnext"],
  "dvnext-rheometer-with-gel-timer-functionality": [brookfield, "dvnext"],
  "dvplus-viscometer": [brookfield, "dvplus"],
  "ku-3-viscometer": [brookfield, "ku3"],
  "pft-powder-flow-tester": [brookfield, "pft"],
  "pvs-rheometer": [brookfield, "pvs"],
  "rso-rheometer": [brookfield, "rso"],
  "rsx-coaxial-cylinder-rheometer": [brookfield, "rsxCoaxial"],
  "rsx-cone-plate-rheometer": [brookfield, "rsxCone"],
  "rsx-sst-rheometer": [brookfield, "rsxSst"],
  // KUBOTA
  "benchtop-centrifuge-model-s300t": [kubota, "s300t"],
  "benchtop-centrifuge-model-s500t": [kubota, "s500t"],
  "benchtop-centrifuge-model-s700t": [kubota, "s700t"],
  "benchtop-centrifuge-plate-spin-3": [kubota, "plateSpin"],
  "benchtop-high-speed-refrigerated-centrifuge-model-m500tr": [kubota, "m500tr"],
  "benchtop-refrigerated-centrifuge-model-s300tr": [kubota, "s300tr"],
  "benchtop-refrigerated-centrifuge-model-s700tr": [kubota, "s700tr"],
  "floor-standing-refrigerated-centrifuge-s500fr": [kubota, "s500fr"],
  "floor-standing-refrigerated-centrifuge-s700fr": [kubota, "s700fr"],
  "high-capacity-refrigerated-centrifuge-model-8730": [kubota, "highCapacity8730"],
  "high-speed-refrigerated-centrifuge-model-6000": [kubota, "highSpeed6000"],
  "high-speed-refrigerated-centrifuge-model-7000": [kubota, "highSpeed7000"],
  "hybrid-high-speed-refrigerated-centrifuge-model-6200": [kubota, "hybrid6200"],
  "large-capacity-refrigerated-centrifuge-model-9925": [kubota, "large9925"],
  "large-capacity-refrigerated-centrifuge-model-9945": [kubota, "large9925"],
  "tabletop-micro-centrifuge-model-3300": [kubota, "micro3300"],
  "tabletop-micro-refrigerated-centrifuge-model-3520": [kubota, "micro3520"],
  "tabletop-refrigerated-centrifuge-model-5500": [kubota, "tabletop5500"],
  // Bruker
  "alpha-ii-compact-ft-ir-spectrometer": [bruker, "alpha"],
  "beam-process-ft-nir-spectrometer": [bruker, "beam"],
  "bravo-handheld-raman-spectrometer": [bruker, "bravo"],
  "hyperion-ft-ir-microscope": [bruker, "hyperion"],
  "invenio-ft-ir-research-spectrometer": [bruker, "invenio"],
  "lumos-ii-ft-ir-microscope": [bruker, "lumos"],
  "matrix-f-ii-ft-nir-process-spectrometer": [bruker, "matrixF"],
  "matrix-mf-ft-ir-process-reaction-monitoring": [bruker, "matrixMF"],
  "mobile-ir-ii-ft-ir-spectrometer": [bruker, "mobileIr"],
  "mpa-iii-ft-nir-spectrometer": [bruker, "mpa"],
  "omega-5-ft-ir-gas-analyzer": [bruker, "omega5"],
  "ramanwalk-raman-microscope": [bruker, "ramanwalk"],
  "senterra-ii-raman-microscope": [bruker, "senterra"],
  "tango-ii-ft-nir-spectrometer": [bruker, "tango"],
  "tg-ftir-thermogravimetric-analysis-ft-ir-research-spectrometers": [bruker, "tgFtir"],
  "vertex-80-80v-ft-ir-research-spectrometer": [bruker, "vertex"],
  // Advion Interchim Scientific
  "autosampler-puriflash-as-1": [advion, "as1"],
  "avant-u-hplc": [advion, "avant"],
  "evaporator-purivap-6": [advion, "purivap"],
  "expression-cms": [advion, "expression"],
  "plate-express": [advion, "plateExpress"],
  "puriflash-5-030": [advion, "pf5030"],
  "puriflash-5-050": [advion, "pf5050"],
  "puriflash-5-250": [advion, "pf5250"],
  "puriflash-5-400-uv": [advion, "pf5400"],
  "puriflash-xs-530": [advion, "xs530"],
  "puriflash-xs-vap": [advion, "xsVap"],
  "solation-icp-ms": [advion, "solation"],
  "triversa-nanomate": [advion, "nanomate"],
  // Waters
  "acquity-premier-system": [waters, "premier"],
  "acquity-uplc-h-class-plus-system": [waters, "hClass"],
  "acquity-uplc-i-class-plus-system": [waters, "iClass"],
  "acquity-uplc-m-class-system": [waters, "mClass"],
  "alliance-hplc-system": [waters, "alliance"],
  "alliance-is-hplc-system": [waters, "allianceIs"],
  "arc-hplc-system": [waters, "arc"],
  "xevo-g3-qtof": [waters, "g3"],
  "xevo-tq-s-cronos": [waters, "cronos"],
  "xevo-tq-s-micro": [waters, "micro"],
  "xevo-tq-xs": [waters, "tqxs"],
  // Nanosurf
  "alphacen-300": [nanosurf, "alphacen"],
  "coreafm": [nanosurf, "coreAfm"],
  "driveafm": [nanosurf, "driveAfm"],
  "flex-mount-afm": [nanosurf, "flexMount"],
  "flexafm": [nanosurf, "flexAfm"],
  "industrial-solution": [nanosurf, "industrial"],
  "lensafm": [nanosurf, "lensAfm"],
  "naniteafm": [nanosurf, "naniteAfm"],
  "naioafm": [nanosurf, "naioAfm"],
  "naiostm": [nanosurf, "naioStm"],
  // BWB Technologies
  "bwb-bio-av-flame-photometer": [bwb, "bioAv"],
  "bwb-bio-flame-photometer": [bwb, "bio"],
  "bwb-flash-flame-photometer": [bwb, "flash"],
  "bwb-li-flame-photometer": [bwb, "li"],
  "bwb-nuclear-flame-photometer": [bwb, "nuclear"],
  "bwb-soil-flame-photometer": [bwb, "soil"],
  "bwb-sugar-flame-photometer": [bwb, "sugar"],
  "bwb-synfuels-flame-photometer": [bwb, "synfuels"],
  "bwb-xp-flame-photometer": [bwb, "xp"],
  "bwb-xp-plus-flame-photometer": [bwb, "xpPlus"],
  // Photon etc.
  "clair": [photon, "clair"],
  "grand-eos": [photon, "grandEos"],
  "ima": [photon, "ima"],
  "ir-vivo": [photon, "irVivo"],
  "l-eos": [photon, "leos"],
  "lightir": [photon, "lightIr"],
  "lima": [photon, "lima"],
  "rima": [photon, "rima"],
  "zephir-1-7": [photon, "zephir17"],
  "zephir-2-5": [photon, "zephir25"],
  // PRO Scientific
  "bio-gen-pro200-homogenizer": [proscientific, "bioGen"],
  "multi-prep-rapid-homogenizer": [proscientific, "multiPrep"],
  "pro25d-digital-homogenizer": [proscientific, "pro25d"],
  "pro250-homogenizer": [proscientific, "pro250"],
  "pro400ds-digital-benchtop-homogenizer": [proscientific, "pro400ds"],
  "pro400dsel-digital-benchtop-homogenizer": [proscientific, "pro400dsel"],
  "pro400pc-programmable-benchtop-homogenizer": [proscientific, "pro400pc"],
  "pro400pcel-programmable-benchtop-homogenizer": [proscientific, "pro400pcel"],
  // Nanalysis (Experiment Designer and Remote Access are drawn as the screens they show)
  "60teach": [nanalysis, "teach"],
  "autosample-60": [nanalysis, "autosample"],
  "nanalysis-60-benchtop-nmr-spectrometer": [nanalysis, "nmr60"],
  "nanalysis-100-benchtop-nmr-spectrometer": [nanalysis, "nmr100"],
  "nmready-connect": [nanalysis, "connect"],
  "experiment-designer": [software, "designer"],
  "remote-access": [software, "remote"],
  // Sartorius
  "arium-advance-edi-lab-water-purification-system": [sartorius, "advanceEdi"],
  "arium-advance-ro-lab-water-purification-system": [sartorius, "advanceRo"],
  "arium-comfort-1-lab-water-purification-system": [sartorius, "comfort1"],
  "arium-comfort-2-lab-water-purification-system": [sartorius, "comfort2"],
  "arium-mini-plus-lab-water-purification-system": [sartorius, "miniPlus"],
  "arium-pro-lab-water-purification-system": [sartorius, "pro"],
  "arium-smart-station": [sartorius, "smartStation"],
  // Luzchem
  "photoreactor-xl": [luzchem, "photoreactorXl"],
  "laser-flash-photolysis": [luzchem, "lfp"],
  "led-illuminator": [luzchem, "led"],
  "lzc-photoreactor": [luzchem, "lzc"],
  "solar-simulators-300-800-nm": [luzchem, "solar"],
  "well-plate-illuminator": [luzchem, "wellPlate"],
  "xenon-illuminator": [luzchem, "xenon"],
  // ThalesNano
  "h-cube-advance": [thalesnano, "hCubeAdvance"],
  "h-cube-mini-plus": [thalesnano, "hCubeMini"],
  "h-genie-ii-hydrogen-gas-generator": [thalesnano, "hGenie2"],
  "h-genie-lite-hydrogen-gas-generator": [thalesnano, "hGenieLite"],
  "phoenix-h-genie-platform-flow-reactor": [thalesnano, "platform"],
  "phoenix-ii-flow-reactor": [thalesnano, "phoenix2"],
  "photocube-plus": [thalesnano, "photocube"],
  // ECOM (SeparSys is read off its flow diagram)
  "separchrom-dac-pc01-hplc-columns-with-axial-compression": [ecom, "pc01"],
  "separchrom-dac-pc02-mplc-columns-for-preparative-chromatography": [ecom, "pc02"],
  "separchrom-pc04-non-metal-columns-for-preparative-chromatography": [ecom, "pc04"],
  "separchrom-pc06-mplc-and-lplc-columns-for-preparative-chromatography": [ecom, "pc06"],
  "separchrom-pc08-hplc-columns-for-preparative-chromatography": [ecom, "pc08"],
  "separpress-columns-for-preparative-chromatography": [ecom, "separpress"],
  "separsys-hp-400-800-fp-300-ds-plc-industrial-systems": [ecom, "separsys"],
  // Rotzmeier
  "accessories": [rotzmeier, "accessories"],
  "safety-barrels-for-in-plant-use": [rotzmeier, "barrels"],
  "safety-canisters-for-in-plant-use": [rotzmeier, "canisters"],
  "safety-cans-for-in-plant-use": [rotzmeier, "cans"],
  "safety-funnels": [rotzmeier, "funnels"],
  "transportation-containers-with-un-approval": [rotzmeier, "transport"],
  // Maccor
  "model-4200": [maccor, "m4200"],
  "model-4300": [maccor, "m4300"],
  "model-4304": [maccor, "m4304"],
  "model-4400": [maccor, "m4400"],
  "series-4000": [maccor, "s4000"],
  "series-4600": [maccor, "s4600"],
  // PolyScience
  "benchtop-chiller": [polyscience, "benchtop"],
  "digital-general-purpose-water-baths": [polyscience, "waterBath"],
  "durachill-portable-chiller": [polyscience, "durachill"],
  "heated-circulating-baths": [polyscience, "heated"],
  "refrigerated-heated-circulating-bath": [polyscience, "refrigerated"],
  "viscosity-water-baths-17-l": [polyscience, "viscosity"],
  // Implen
  "implen-od600": [implen, "od600"],
  "nanophotometer-c40": [implen, "c40"],
  "nanophotometer-n30-touch": [implen, "n30"],
  "nanophotometer-n60-n50": [implen, "n60"],
  "nanophotometer-n120": [implen, "n120"],
  "nanophotometer-np80": [implen, "np80"],
  // Sonics & Materials
  "vc-50-ultrasonic-probe-sonicator": [sonics, "vc50"],
  "vcx-130-ultrasonic-probe-sonicator": [sonics, "vcx130"],
  "vcx-500-ultrasonic-probe-sonicator": [sonics, "vcx500"],
  "vcx-750-ultrasonic-probe-sonicator": [sonics, "vcx750"],
  "vcx-1500-ultrasonic-probe-sonicator": [sonics, "vcx1500"],
  "vcx-2000-ultrasonic-probe-sonicator": [sonics, "vcx2000"],
  // Chemspeed
  "crystal-powder-dose": [chemspeed, "crystal"],
  "flex-autoplant": [chemspeed, "autoplant"],
  "flex-isynth": [chemspeed, "isynth"],
  "flex-quechers": [chemspeed, "quechers"],
  "swing-sp": [chemspeed, "swing"],
  // RotaChrom
  "continuous-cpc": [rotachrom, "continuous"],
  "cpc-modeler": [rotachrom, "modeler"],
  "gmp-rcpc": [rotachrom, "gmp"],
  "icpc-industrial": [rotachrom, "icpc"],
  // GEA
  "gea-pandaplus-table-top-homogenizer": [gea, "panda"],
  "homogenizers-plug-and-play-pharma-skid": [gea, "pharmaSkid"],
  "gea-xstream-lab-homogenizer": [gea, "xstream"],
  "homogenizers-ariete-series": [gea, "ariete"],
  "pilot-plant-homogenizer": [gea, "pilot"],
  // SP Genevac
  "genevac-ez-2-4-0-bionic-centrifugal-evaporator": [genevac, "bionic"],
  "genevac-ez-2-4-0-series-centrifugal-evaporator": [genevac, "ez2"],
  "genevac-ht-series-3i-centrifugal-evaporator": [genevac, "ht3i"],
  "genevac-mivac-2-centrifugal-evaporator": [genevac, "mivac"],
  "genevac-rocket-synergy-2-benchtop-evaporator": [genevac, "rocket"],
  // Hitachi
  "nexta-dsc600-dsc200-differential-scanning-calorimeters": [hitachi, "dsc"],
  "nexta-sta200-sta200rv-sta300-simultaneous-thermal-analyzers": [hitachi, "sta"],
  "nexta-dma200-dynamic-mechanical-analyzer": [hitachi, "dma"],
  "tma7100-tma7300-thermomechanical-analyzers": [hitachi, "tma"],
  // Affinité Instruments (Affilabs.core is drawn as its two displays)
  "p4pro-and-affipump-surface-plasmon-resonance": [affinite, "p4pro"],
  "p4spr-surface-plasmon-resonance": [affinite, "p4spr"],
  "affilabs-core-software": [software, "affilabs"],
  // Hohsen
  "automatic-coin-cell-crimper": [hohsen, "automatic"],
  "manual-coin-cell-crimper": [hohsen, "manual"],
  "mixing-machine": [hohsen, "mixer"],
  // BÜCHI
  "freeze-dryer-lyovapor-l-210": [buchi, "l210"],
  "freeze-dryer-lyovapor-l-250": [buchi, "l250"],
  "kjel-line": [buchi, "kjel"],
  // LabStation-i (the size configuration page has no key figures)
  "labstation-i-glovebox-and-accessories": [labstation, "glovebox"],
  "labstation-i-solvent-purification-system-sps": [labstation, "sps"],
  // Dara Lyo
  "lyolab-mini-pilot-freeze-dryers": [daralyo, "mini"],
  "dara-lyo-lyolab-pilot-freeze-dryers": [daralyo, "pilot"],
  "triepic-pilot-freeze-dryers": [daralyo, "triepic"],
  // Reichert
  "reichert-2spr-surface-plasmon-resonance": [reichert, "spr2"],
  "reichert-3spr-surface-plasmon-resonance": [reichert, "spr3"],
  "reichert-4spr-surface-plasmon-resonance": [reichert, "spr4"],
  // Thermo Fisher Scientific
  "falling-ball-viscometers": [thermofisher, "fallingBall"],
  "rotational-viscometers": [thermofisher, "rotational"],
  // Labomatic
  "industrial-liquid-chromatography": [labomatic, "industrial"],
  "liquid-handling": [labomatic, "liquidHandling"],
  // BANDELIN and Inkarp ultrasonic baths
  "sonorex-digitec-dt-ultrasonic-baths": [ultrasonicBaths, "digitec"],
  "sonorex-super-rk-255-h-ultrasonic-baths": [ultrasonicBaths, "superRk"],
  "ultrasonic-bath": [ultrasonicBaths, "inkarpBath"],
  "ultrasonic-cleaner": [ultrasonicBaths, "inkarpCleaner"],
  // SBT Instruments, Robot-Coupe, LUMICKS, NenoVision
  "bactobox-bacteria-enumeration-system": [singles, "bactobox"],
  "blixer-2": [singles, "blixer"],
  "c-trap-optical-tweezers-systems": [singles, "ctrap"],
  "litescope-afm": [singles, "litescope"],
};

export const hasTurnModel = (slug) => Object.hasOwn(TURN_MODELS, slug);

/** Load and build a page's model: { parts, bounds, footprint, shadow }. */
export async function loadTurnModel(slug) {
  const [load, variant] = TURN_MODELS[slug] ?? [];
  if (!load) return null;
  const { default: build } = await load();
  return build(variant);
}
