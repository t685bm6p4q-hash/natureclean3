/**
 * images.ts — Registre central des images Nature Clean Marseille
 * ==============================================================
 * Ce fichier ne contient QUE les données (paths Cloudinary).
 * Toute la logique d'optimisation est dans cloudinaryHelper.ts.
 *
 * ─── CONVENTION ───────────────────────────────────────────────────────────
 *
 * Constantes internes  → path brut Cloudinary  : "v1773.../image.jpg"
 * Export IMAGES        → URL optimisée 1 200 px : getOptimizedCldUrl(path)
 *
 * Pour une largeur différente dans un composant :
 *   getOptimizedCldUrl(IMAGES.hallMarbreAscenseurs, 200)   ← thumbnail
 *   cldSrcSet(IMAGES.heroHome, [400, 800, 1200])           ← srcSet hero
 *
 * ─── IMPORTS DANS LES COMPOSANTS ──────────────────────────────────────────
 *
 *   import { IMAGES, cldSrcSet, getOptimizedCldUrl } from '@/app/utils/images';
 */

import { getOptimizedCldUrl } from './cloudinaryHelper';

// Re-exports complets — les composants n'importent QUE depuis ces deux fichiers
export { getOptimizedCldUrl, cldResize, cldSrcSet } from './cloudinaryHelper';

// ─────────────────────────────────────────────────────────────
// PATHS BRUTS (privés) — jamais utilisés directement
// Format : "v{version}/{public_id}.{ext}"
// ─────────────────────────────────────────────────────────────

// ── LOGO ──
const P_logoNatureClean         = 'v1773953029/Capture_d_e%CC%81cran_2026-03-19_a%CC%80_21.43.35_zqhtvo.png';

// ── HERO ──
const P_heroHome                = 'v1773950694/nettoyage-vitres-marseille-cannes-allentours_-_01_qifmli.jpg';

// ── AMBIANCE ──
const P_vueMarseilleBasin       = 'v1773950699/nettoyage-sols-marseille-eco-responsable-nature_-_01_lnw8go.jpg';

// ── BUREAUX & OPEN SPACE ──
const P_openSpaceBureaux        = 'v1773950698/nettoyage-pro-marseille-entrepris-nature-ecolo-eco-cannes-nice_-_01_fnoiv2.jpg';
const P_grandOpenSpaceModerne   = 'v1773950696/nettoyage-bureaux-marseille-cannes-martigue-cassi-paca_-_01_apxy08.jpg';
const P_openSpaceIndustrielNuit = 'v1773950694/menage-nettoyage-bureaux-marseille-nice_-_01_dxwggu.jpg';

// ── COPROPRIETES ──
const P_hallMarbreAscenseurs    = 'v1773950698/nettoyage-sols-marseille-marbre-cassis-nice-cannes_-_01_ibvbr3.jpg';
const P_cageEscalier            = 'v1773950697/nettoyage-immeuble-marseille-nice-cannes-menage_-_01_dk5r8b.jpg';
const P_hallLuxeMarbre          = 'v1773950699/nettoyage-sols-marseille-natureclean-nice_-_01_tk7tqo.jpg';
const P_residenceModerne        = 'v1773950699/nettoyage-villa-cannes-maison_-_01_ueqfqb.jpg';
const P_hallCoproBoites         = 'v1773950695/nettoyage-copropriete-cannes-imeuble-entretient_-_01_wdumpe.jpg';
const P_hallClassiqueAscenseurs = 'v1773950696/nettoyage-immeuble-menage-imeuble-copro-nature-eco-responsablemarseille_-_01_simboh.jpg';
const P_parkingSouterrain       = 'v1773950698/nettoyage-sols-marseille-menage-copropriete_-_01_ik24eq.jpg';

// ── FIN DE CHANTIER (photos chantier 2026) ──
const P_chantierNatureClean     = 'v1791196415/chaniter-nettoyage-nature-clean_axooeq.jpg';
const P_remiseEtatAubagne       = 'v1791196415/remise-etat-appartement-aubagne_je48ok.jpg';
const P_finChantierIntervention = 'v1791196415/nettoyage-fin_-chaniter_q0bmcu.jpg';

const P_nettoyageFinChantier    = P_finChantierIntervention;
const P_finChantierAppartement  = P_remiseEtatAubagne;
const P_finChantierMaison       = P_chantierNatureClean;
const P_finChantierEquipe       = P_chantierNatureClean;
const P_finChantierMarseille    = P_finChantierIntervention;
const P_finChantierMarseille13  = P_finChantierIntervention;
const P_finChantierCassis       = P_remiseEtatAubagne;
const P_solsFinChantierBDR      = P_finChantierIntervention;
const P_cuisineLivraisonValentine = P_remiseEtatAubagne;
const P_remiseEtatCuisine       = P_finChantierIntervention;
const P_salleBainDesinfection   = P_remiseEtatAubagne;
const P_appartAvantChantier     = P_finChantierIntervention;
const P_cuisineApresTravaux     = P_remiseEtatAubagne;
const P_remiseEtatAppartMarseille = P_remiseEtatAubagne;

// ── COMMERCES ──
const P_entretienMagasin        = 'v1777394245/entretien-magasin-marseille-centre-propre_ctv9gu.jpg';
const P_vitrineBoutiqueLuxe     = 'v1773950699/nettoyage-commerces-cassis-marseille-nice-industriel_-_01_ughxnv.jpg';
const P_boutiqueVide            = 'v1773950696/nettoyage-commerce-marseille-cannes-menage-pro_-_01_gv5wml.jpg';
const P_nettoyageTerrassePro    = 'v1777394246/nettoyage-terrasse-professionnel-marseille-nature-clean_vgosk1.jpg';
const P_nettoyageMarseilleEco   = 'v1779380746/nettoyage-marseille-eco-nature-clean-marseille_t2xbhh.jpg';
const P_whatsappImage20260429   = 'v1779387123/nettoyage-sol-menage-marseille_mnq6rk.jpg';
const P_magasinBoutiquePACA     = 'v1779380746/nettoyage-magasin-boutique-marseille-paca_eviyct.jpg';
const P_jdSportMarseilleFloor   = 'v1779962471/nettoyage-sol-magasin-marseille.jpg_m3lnyq.jpg';
const P_magasinPretAPorterUrgence = 'v1792680440/93fa1c9f-d9ee-489c-b9a9-c0e71e3c4f44_mqmzqd.jpg';
const P_vitrinesBoutiqueCentreCommercialMarseille =
  'v1792860014/entreprise-propreté-commerces-paca-nature-clean_ngmqko.png';
const P_entretienEntreeBoutiqueCentreCommercialMarseille =
  'v1792860013/entretien-locaux-commerciaux-nature-clean-marseille._msi5py.jpg';
const P_nettoyageShowroomMarseille = 'v1795857642/nettoyage-_show_room-marseille_bsp8fd.jpg';
const P_locauxProBureauMarseille =
  'v1795857662/4b3ac277-57e9-4672-a8a0-ac93df6d2be7_qgrgpz.jpg';

// ── BUREAUX SPÉCIALISÉS ──
const P_entretienSalleReunionMarseille =
  'v1792860012/entreprise-entretien-salle-de-reunion-marseille._yxbmsw.jpg';
const P_cabinetMedical          = 'v1779962468/nettoyage-cabinet-medical-marseille.jpg_b9gt6a.jpg';
const P_entrepriseNettoyage13008 = 'v1777394245/entreprise-nettoyage-marseille-13008_ytpdye.jpg';
const P_hygieneLocauxSante      = 'v1777394245/hygiene-locaux-sante-nature-clean_pf4x5b.jpg';
const P_entrepriseBureauxMarseille = 'v1779357403/entreprise-nettoyage-bureaux-locaux-marseille_nwrpcd.jpg';

// ── ÉVÉNEMENTIEL ──
const P_salleEvenementielle     = 'v1777394245/nettoyage-evenementiel_-nature-clean-marseille_ocbeao.jpg';

// ── SOLS ──
const P_decapageSolEco          = 'v1777394244/decapage-sol-ecologique-commerce-marseille.-nature-clean_pgmuzc.jpg';
const P_solsBureauxPro          = 'v1779387123/nettoyage-sol-magasin-paca_lofuw8.jpg';

// ── VITRERIE ──
const P_nettoyageVitresPro      = 'v1777419398/nettoyege-vitres-marseille-nature-clean_o9zclc.jpg';
const P_vitrineCommercePro      = 'v1778546887/nettoyage-vitres-professionnel-marseille_gvljrn.jpg';
const P_facadeVitreeImmeuble    = 'v1773950694/nettoyage-vitres-marseille-cannes-allentours_-_01_qifmli.jpg';
const P_lavageVitrineBoutiqueRaclette =
  'v1793948413/05f438ec-cd28-41b6-a8bb-647637a44cb4_2_vnvbu0.jpg';
const P_vitrineLaValentineCelio = 'v1797592663/vitre-nature-clean_zzs0z0.jpg';
const P_tagVitrineAvantMarseille =
  'v1793948413/7ffb27b7-190c-41f8-a9ff-06524e507e76_aqdyvm.jpg';
const P_tagVitrineApresMarseille =
  'v1793948412/7e13a304-2b58-4dba-bb8a-d55a7651ed64_asajup.jpg';

// ── BLOG ──
const P_carnetBlog              = 'v1773950694/nettoyage-vitres-prope-marseille_-_01_jznc7i.jpg';
const P_degatDesEaux            = 'v1773950693/menage-appartement-marseille-nice-cannes_-_01_x1nuoi.jpg';
const P_appartClesComplete      = 'v1773950694/menage-immeuble-marseille_-_01_d9e5ch.jpg';
const P_normesChantier2025      = P_finChantierIntervention;

// ── GRAFFITIS ──
const P_nettoyageGraffitis          = 'v1775499955/nature-clean-nettoyage-professionnel-anti-graffiti_g8rivw.png';
const P_graffitiCarrefourAvant      = 'v1787685670/nettoyage-graffiti-carrefour-marseille-avant-nature-clean.jpg_lmuckm.jpg';
const P_effacementTagVitrine        = 'v1787685670/effacement-tag-vitrine-marseille-apres-nature-clean.jpg_meeuhi.jpg';

// ── GALERIE D'ART ──
const P_galerieArtMarseille         = 'v1789145831/nature-clean-nettoyage-galerie-art-marseille-4e_yrpcwp.jpg';
const P_espaceCulturelMarseille     = 'v1789145831/entretien-proprete-espace-culturel-marseille-nature-clean._xhzh4j.jpg';

// ═══════════════════════════════════════════════════════════════════
// REGISTRE CENTRAL — URLs optimisées via getOptimizedCldUrl()
//
// Chaque entrée = getOptimizedCldUrl(path, 1200) par défaut.
// f_auto,q_auto,w_1200,c_limit est automatiquement appliqué.
//
// Pour des tailles différentes dans un composant :
//   getOptimizedCldUrl(IMAGES.xxx, 200)      → vignette 200 px
//   getOptimizedCldUrl(IMAGES.xxx, 600)      → carte 600 px
//   cldSrcSet(IMAGES.xxx)                    → srcSet 600w + 1200w
// ═══════════════════════════════════════════════════════════════════

const O = (path: string, w = 1200) => getOptimizedCldUrl(path, w);

export const IMAGES = {
  // ── LOGO (144 px — 2× retina) ──
  logoNatureClean:        O(P_logoNatureClean, 144),

  // ── HERO ──
  heroHome:               O(P_heroHome),

  // ── AMBIANCE ──
  vueMarseilleBasin:      O(P_vueMarseilleBasin),

  // ── BUREAUX & OPEN SPACE ──
  openSpaceBureaux:       O(P_openSpaceBureaux),
  grandOpenSpaceModerne:  O(P_grandOpenSpaceModerne),
  openSpaceIndustrielNuit: O(P_openSpaceIndustrielNuit),

  // ── COPROPRIETES ──
  hallMarbreAscenseurs:   O(P_hallMarbreAscenseurs),
  cageEscalier:           O(P_cageEscalier),
  residenceModerne:       O(P_residenceModerne),
  hallCoproBoites:        O(P_hallCoproBoites),
  hallClassiqueAscenseurs: O(P_hallClassiqueAscenseurs),
  parkingSouterrain:      O(P_parkingSouterrain),

  // ── FIN DE CHANTIER ──
  nettoyageFinChantier:   O(P_nettoyageFinChantier),
  finChantierAppartement: O(P_finChantierAppartement),
  finChantierMaison:      O(P_finChantierMaison),
  finChantierEquipe:      O(P_finChantierEquipe),
  finChantierMarseille:   O(P_finChantierMarseille),
  finChantierMarseille13: O(P_finChantierMarseille13),
  finChantierCassis:      O(P_finChantierCassis),
  solsFinChantierBDR:     O(P_solsFinChantierBDR),
  cuisineLivraisonValentine: O(P_cuisineLivraisonValentine),
  remiseEtatCuisine:      O(P_remiseEtatCuisine),
  salleBainDesinfection:  O(P_salleBainDesinfection),
  appartAvantChantier:    O(P_appartAvantChantier),
  cuisineApresTravaux:    O(P_cuisineApresTravaux),
  remiseEtatAppartMarseille: O(P_remiseEtatAppartMarseille),

  // ── COMMERCES ──
  entretienMagasin:       O(P_entretienMagasin),
  vitrineBoutiqueLuxe:    O(P_vitrineBoutiqueLuxe),
  boutiqueVide:           O(P_boutiqueVide),
  nettoyageTerrassePro:   O(P_nettoyageTerrassePro),
  nettoyageMarseilleEco:  O(P_nettoyageMarseilleEco),
  whatsappCommerce:       O(P_whatsappImage20260429),
  magasinBoutiquePACA:    O(P_magasinBoutiquePACA),
  jdSportMarseilleFloor:  O(P_jdSportMarseilleFloor),
  magasinPretAPorterUrgence: O(P_magasinPretAPorterUrgence),
  vitrinesBoutiqueCentreCommercialMarseille: O(P_vitrinesBoutiqueCentreCommercialMarseille),
  entretienEntreeBoutiqueCentreCommercialMarseille: O(P_entretienEntreeBoutiqueCentreCommercialMarseille),
  nettoyageShowroomMarseille: O(P_nettoyageShowroomMarseille),
  locauxProBureauMarseille: O(P_locauxProBureauMarseille),

  // ── BUREAUX SPÉCIALISÉS ──
  cabinetMedical:         O(P_cabinetMedical),
  entretienSalleReunionMarseille: O(P_entretienSalleReunionMarseille),
  entrepriseNettoyage13008: O(P_entrepriseNettoyage13008),
  hygieneLocauxSante:     O(P_hygieneLocauxSante),
  entrepriseBureauxMarseille: O(P_entrepriseBureauxMarseille),

  // ── ÉQUIPE & DIRIGEANT (alias vers images existantes) ──
  equipeCamionnette:      O(P_openSpaceBureaux),
  equipe4Personnes:       O(P_hygieneLocauxSante),

  // ── ÉVÉNEMENTIEL ──
  salleEvenementielle:    O(P_salleEvenementielle),
  salleConference:        O(P_salleEvenementielle),
  clientEventWide:        O(P_salleEvenementielle),
  clientEventAngle:       O(P_salleEvenementielle),

  // ── SOLS ──
  decapageSolEco:         O(P_decapageSolEco),
  monobrosseAction:       O(P_parkingSouterrain),
  solMarbrePoli:          O(P_hallMarbreAscenseurs),
  hallMarbreSale:         O(P_hallLuxeMarbre),
  solsBureauxPro:         O(P_solsBureauxPro),

  // ── VITRERIE ──
  nettoyageVitresPro:     O(P_nettoyageVitresPro),
  facadeVitreeImmeuble:   O(P_facadeVitreeImmeuble),
  lavageVitrine:          O(P_vitrineCommercePro),
  lavageVitrineBoutiqueRaclette: O(P_lavageVitrineBoutiqueRaclette),
  vitrineLaValentineCelio: O(P_vitrineLaValentineCelio),
  tagVitrineAvantMarseille: O(P_tagVitrineAvantMarseille),
  tagVitrineApresMarseille: O(P_tagVitrineApresMarseille),
  laveurNacelle:          O(P_facadeVitreeImmeuble),

  // ── ECO / PRODUITS (alias) ──
  produitsEcoHero:        O(P_vueMarseilleBasin),
  produitsEcoBrosses:     O(P_boutiqueVide),
  sprayMicrofibre:        O(P_boutiqueVide),

  // ── FIN DE CHANTIER (alias ex-Unsplash) ──
  chantierBrut:           O(P_finChantierIntervention),
  appartVidePropre:       O(P_appartClesComplete),
  appartCarrelageBlanc:   O(P_hallLuxeMarbre),
  appartVideLumineux:     O(P_residenceModerne),

  // ── BLOG ──
  carnetBlog:             O(P_carnetBlog),
  degatDesEaux:           O(P_degatDesEaux),
  appartClesComplete:     O(P_appartClesComplete),
  normesChantier2025:     O(P_normesChantier2025),

  // ── GRAFFITIS ──
  nettoyageGraffitis:     O(P_nettoyageGraffitis),
  graffitiCarrefourAvant: O(P_graffitiCarrefourAvant),
  effacementTagVitrine:   O(P_effacementTagVitrine),

  // ── GALERIE D'ART ──
  galerieArtMarseille:    O(P_galerieArtMarseille),
  espaceCulturelMarseille: O(P_espaceCulturelMarseille),

  // ── DÉVIS / CONTACT (alias) ──
  poigneeMainDevis:       O(P_hygieneLocauxSante),
} as const;