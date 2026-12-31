import type { ArtifactSpec, EraNum } from '../../types';
import { ABADAN_REFINERY_VALVE_ARTIFACT } from './abadanRefineryValve';
import { ANTIKYTHERA_MECH_ARTIFACT } from './antikytheraMech';
import { APOLLO_LM_ARTIFACT } from './apolloLm';
import { ASHOKA_PILLAR_ARTIFACT } from './ashokaPillar';
import { ASWAN_TURBINE_ARTIFACT } from './aswanTurbine';
import { BAGHDAD_ASTROLABE_ARTIFACT } from './baghdadAstrolabe';
import { BERLIN_WALL_RELIC_ARTIFACT } from './berlinWallRelic';
import { BYZ_MOSAIC_ARTIFACT } from './byzMosaic';
import { CANAAN_OIL_LAMP_ARTIFACT } from './canaanOilLamp';
import { CARAVEL_QUADRANT_ARTIFACT } from './caravelQuadrant';
import { CARNATION_TRANSISTOR_ARTIFACT } from './carnationTransistor';
import { CAVITY_MAGNETRON_ARTIFACT } from './cavityMagnetron';
import { CHARKHA_WHEEL_ARTIFACT } from './charkhaWheel';
import { CHINA_RADIO_TELESCOPE_ARTIFACT } from './chinaRadioTelescope';
import { CHRONOMETER_H4_ARTIFACT } from './chronometerH4';
import { CONCORDE_MODEL_ARTIFACT } from './concordeModel';
import { CYRUS_CYLINDER_ARTIFACT } from './cyrusCylinder';
import { DAMMAM_WELLHEAD_ARTIFACT } from './dammamWellhead';
import { DEAD_SEA_JAR_ARTIFACT } from './deadSeaJar';
import { DRIP_EMITTER_ARTIFACT } from './dripEmitter';
import { EDO_WADOKEI_ARTIFACT } from './edoWadokei';
import { EDISON_BULB_ARTIFACT } from './edisonBulb';
import { FUZHOU_STEAM_GAUGE_ARTIFACT } from './fuzhouSteamGauge';
import { GALILEO_TELESCOPE_ARTIFACT } from './galileoTelescope';
import { GUTENBERG_PRESS_ARTIFACT } from './gutenbergPress';
import { HAN_SEISMOSCOPE_ARTIFACT } from './hanSeismoscope';
import { HEIAN_SCROLL_BOX_ARTIFACT } from './heianScrollBox';
import { HEJAZ_TELEGRAPH_ARTIFACT } from './hejazTelegraph';
import { HELLENIC_COIN_PRESS_ARTIFACT } from './hellenicCoinPress';
import { INCA_QUIPU_ARTIFACT } from './incaQuipu';
import { INDUS_SEAL_ARTIFACT } from './indusSeal';
import { ISFAHAN_TILE_ARTIFACT } from './isfahanTile';
import { JOSEON_CHEUGUGI_ARTIFACT } from './joseonCheugugi';
import { KOREA_WAFER_RIG_ARTIFACT } from './koreaWaferRig';
import { LEVANT_ALBARELLO_ARTIFACT } from './levantAlbarello';
import { MAGNA_CARTA_SEAL_ARTIFACT } from './magnaCartaSeal';
import { MEIJI_LOCO_ARTIFACT } from './meijiLoco';
import { METRIC_BAR_ARTIFACT } from './metricBar';
import { MONGOL_PAIZA_ARTIFACT } from './mongolPaiza';
import { MUGHAL_GLOBE_ARTIFACT } from './mughalGlobe';
import { MURAL_EASEL_ARTIFACT } from './muralEasel';
import { OLIVETTI_P101_ARTIFACT } from './olivettiP101';
import { OTTOMAN_COMPASS_ARTIFACT } from './ottomanCompass';
import { PHAISTOS_DISC_ARTIFACT } from './phaistosDisc';
import { PHARAOH_MASK_ARTIFACT } from './pharaohMask';
import { PIRAEUS_CRANE_ARTIFACT } from './piraeusCrane';
import { ROMAN_AQUILA_ARTIFACT } from './romanAquila';
import { ROMANOV_CLOCK_EGG_ARTIFACT } from './romanovClockEgg';
import { SHANG_DING_ARTIFACT } from './shangDing';
import { SHINKANSEN_0_ARTIFACT } from './shinkansen0';
import { SIEMENS_DYNAMO_ARTIFACT } from './siemensDynamo';
import { SONG_ARMILLARY_ARTIFACT } from './songArmillary';
import { SPUTNIK_1_ARTIFACT } from './sputnik1';
import { SURVEY_THEODOLITE_ARTIFACT } from './surveyTheodolite';
import { TURKISH_TYPEWRITER_ARTIFACT } from './turkishTypewriter';
import { UR_LYRE_ARTIFACT } from './urLyre';
import { ZHENGHE_SHIP_ARTIFACT } from './zhengheShip';

/**
 * Playable bespoke WebGL 3D artifacts — all live chapters are fully playable!
 */
export const PLAYABLE_ARTIFACTS: ArtifactSpec[] = [
  // Era 1
  PHARAOH_MASK_ARTIFACT,
  UR_LYRE_ARTIFACT,
  INDUS_SEAL_ARTIFACT,
  SHANG_DING_ARTIFACT,
  PHAISTOS_DISC_ARTIFACT,
  CANAAN_OIL_LAMP_ARTIFACT,
  // Era 2
  ROMAN_AQUILA_ARTIFACT,
  ANTIKYTHERA_MECH_ARTIFACT,
  CYRUS_CYLINDER_ARTIFACT,
  HAN_SEISMOSCOPE_ARTIFACT,
  ASHOKA_PILLAR_ARTIFACT,
  DEAD_SEA_JAR_ARTIFACT,
  // Era 3
  BAGHDAD_ASTROLABE_ARTIFACT,
  SONG_ARMILLARY_ARTIFACT,
  BYZ_MOSAIC_ARTIFACT,
  MONGOL_PAIZA_ARTIFACT,
  MAGNA_CARTA_SEAL_ARTIFACT,
  LEVANT_ALBARELLO_ARTIFACT,
  HEIAN_SCROLL_BOX_ARTIFACT,
  // Era 4
  ZHENGHE_SHIP_ARTIFACT,
  OTTOMAN_COMPASS_ARTIFACT,
  GALILEO_TELESCOPE_ARTIFACT,
  CARAVEL_QUADRANT_ARTIFACT,
  ISFAHAN_TILE_ARTIFACT,
  MUGHAL_GLOBE_ARTIFACT,
  INCA_QUIPU_ARTIFACT,
  GUTENBERG_PRESS_ARTIFACT,
  EDO_WADOKEI_ARTIFACT,
  JOSEON_CHEUGUGI_ARTIFACT,
  // Era 5
  MEIJI_LOCO_ARTIFACT,
  CHRONOMETER_H4_ARTIFACT,
  METRIC_BAR_ARTIFACT,
  EDISON_BULB_ARTIFACT,
  ROMANOV_CLOCK_EGG_ARTIFACT,
  HEJAZ_TELEGRAPH_ARTIFACT,
  FUZHOU_STEAM_GAUGE_ARTIFACT,
  SIEMENS_DYNAMO_ARTIFACT,
  HELLENIC_COIN_PRESS_ARTIFACT,
  // Era 6
  APOLLO_LM_ARTIFACT,
  CHARKHA_WHEEL_ARTIFACT,
  BERLIN_WALL_RELIC_ARTIFACT,
  SHINKANSEN_0_ARTIFACT,
  SPUTNIK_1_ARTIFACT,
  CHINA_RADIO_TELESCOPE_ARTIFACT,
  KOREA_WAFER_RIG_ARTIFACT,
  CAVITY_MAGNETRON_ARTIFACT,
  CONCORDE_MODEL_ARTIFACT,
  OLIVETTI_P101_ARTIFACT,
  CARNATION_TRANSISTOR_ARTIFACT,
  PIRAEUS_CRANE_ARTIFACT,
  TURKISH_TYPEWRITER_ARTIFACT,
  DRIP_EMITTER_ARTIFACT,
  ASWAN_TURBINE_ARTIFACT,
  ABADAN_REFINERY_VALVE_ARTIFACT,
  SURVEY_THEODOLITE_ARTIFACT,
  DAMMAM_WELLHEAD_ARTIFACT,
  MURAL_EASEL_ARTIFACT
];

export const ARTIFACT_MAP: Record<string, ArtifactSpec> = Object.fromEntries(
  PLAYABLE_ARTIFACTS.map((a) => [a.id, a])
);

export interface UpcomingArtifactMeta {
  id: string;
  polityId: string;
  chapterId?: string;
  era: EraNum;
  icon: string;
  name: string;
  eraLabel: string;
  batchLabel: string;
  teaser: string;
}

/**
 * Roadmap of upcoming 3D artifacts (kept empty as all live chapters have playable 3D pieces).
 */
export const UPCOMING_ARTIFACTS: UpcomingArtifactMeta[] = [];

export function getArtifact(id: string): ArtifactSpec | undefined {
  return ARTIFACT_MAP[id];
}
