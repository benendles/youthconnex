import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding YouthConnex database...");

  // Clear existing data
  await prisma.application.deleteMany();
  await prisma.opportunity.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash("password123", 12);

  // ── Users / Employers ──────────────────────────────────────────
  const [gov, agriNorth, btpDouala, techYde, ngoHealth, agriWest,
         btpNW, eduFarNorth, fishSW, exportSouth, smeHub, ngoAdamawa] =
    await Promise.all([
      prisma.user.create({ data: { name: "Ministère de l'Emploi et de la Formation Professionnelle", email: "minefop@gov.cm",      password, role: "GOVERNMENT", region: "Centre",    city: "Yaoundé"    }}),
      prisma.user.create({ data: { name: "Coopérative Agricole du Nord (CANO)",                        email: "cano@north.cm",        password, role: "EMPLOYER",    region: "North",     city: "Garoua"     }}),
      prisma.user.create({ data: { name: "BTP Littoral SARL",                                          email: "btp@littoral.cm",      password, role: "EMPLOYER",    region: "Littoral",  city: "Douala"     }}),
      prisma.user.create({ data: { name: "TechYaoundé Hub",                                            email: "tech@yaounde.cm",      password, role: "EMPLOYER",    region: "Centre",    city: "Yaoundé"    }}),
      prisma.user.create({ data: { name: "Croix Rouge Cameroun",                                       email: "crc@health.cm",        password, role: "EMPLOYER",    region: "Centre",    city: "Yaoundé"    }}),
      prisma.user.create({ data: { name: "Union des Coopératives Agricoles de l'Ouest (UCAO)",         email: "ucao@west.cm",         password, role: "EMPLOYER",    region: "West",      city: "Bafoussam"  }}),
      prisma.user.create({ data: { name: "Northwest Construction Group",                               email: "nwcg@northwest.cm",    password, role: "EMPLOYER",    region: "Northwest", city: "Bamenda"    }}),
      prisma.user.create({ data: { name: "Délégation Régionale de l'Éducation — Extrême-Nord",        email: "educ@farnorth.cm",     password, role: "GOVERNMENT", region: "Far North", city: "Maroua"     }}),
      prisma.user.create({ data: { name: "Coopérative de Pêche du Littoral Sud-Ouest",                email: "fish@southwest.cm",    password, role: "EMPLOYER",    region: "Southwest", city: "Limbe"      }}),
      prisma.user.create({ data: { name: "Société d'Export Cacao-Bois du Sud",                        email: "export@south.cm",      password, role: "EMPLOYER",    region: "South",     city: "Ebolowa"    }}),
      prisma.user.create({ data: { name: "SME Innovation Hub Bamenda",                                 email: "smehub@bamenda.cm",    password, role: "EMPLOYER",    region: "Northwest", city: "Bamenda"    }}),
      prisma.user.create({ data: { name: "ONG Développement Adamawa",                                  email: "ong@adamawa.cm",       password, role: "EMPLOYER",    region: "Adamawa",   city: "Ngaoundéré" }}),
    ]);

  await prisma.user.create({ data: { name: "Jean-Paul Mbarga", email: "youth@example.cm", password, role: "YOUTH", region: "Centre", city: "Yaoundé" }});

  // ── Opportunities ───────────────────────────────────────────────
  const ops = [

    // ── CENTRE REGION ──────────────────────────────────────
    {
      title: "Réhabilitation de la Route Périphérique de Yaoundé — Tranche 3",
      description: "Le Ministère des Travaux Publics recrute 250 jeunes manœuvres et techniciens pour la réhabilitation de la route périphérique de Yaoundé, tronçon Nkolbisson–Mfou. Durée : 4 mois. Rémunération au barème officiel SMIG. Priorité aux jeunes de 18 à 35 ans résidant dans les arrondissements traversés. Fournir : CNI, extrait de naissance, casier judiciaire. Travaux compris : débroussaillage, pose de pavés, drainage, signalisation.",
      sector: "CONSTRUCTION", type: "STATE_PROJECT", region: "Centre", city: "Yaoundé",
      latitude: 3.848, longitude: 11.502, slots: 250,
      deadline: new Date("2026-08-30"), isStateFunded: true,
      contactEmail: "mintp.centre@gov.cm", contactPhone: "+237 222 231 100",
      employerId: gov.id,
    },
    {
      title: "Développeur Web Full-Stack — TechYaoundé Hub",
      description: "TechYaoundé Hub recherche 3 développeurs web full-stack pour rejoindre son équipe produit. Stack : React, Node.js, PostgreSQL. Missions : développement de fonctionnalités, revue de code, intégration API. Conditions : CDI, salaire entre 150 000 et 250 000 FCFA selon expérience, télétravail partiel possible. Profil : BTS ou Licence en informatique, au moins 1 an d'expérience ou projet personnel solide. Candidature : CV + portfolio ou lien GitHub.",
      sector: "TECHNOLOGY", type: "JOB", region: "Centre", city: "Yaoundé",
      latitude: 3.862, longitude: 11.521, slots: 3,
      deadline: new Date("2026-07-15"), isStateFunded: false,
      contactEmail: "jobs@techyaounde.cm", contactPhone: "+237 699 112 233",
      employerId: techYde.id,
    },
    {
      title: "Stage en Cybersécurité — TechYaoundé Hub",
      description: "Stage de 6 mois en cybersécurité au sein du TechYaoundé Hub. Missions : audit de sécurité des applications web, configuration de pare-feu, rédaction de rapports de vulnérabilité. Formation interne assurée. Indemnité de stage : 60 000 FCFA/mois. Profil recherché : étudiant en L3 ou Master en réseaux/sécurité informatique. Possibilité de conversion en CDI à l'issue du stage.",
      sector: "TECHNOLOGY", type: "INTERNSHIP", region: "Centre", city: "Yaoundé",
      latitude: 3.855, longitude: 11.515, slots: 2,
      deadline: new Date("2026-07-31"), isStateFunded: false,
      contactEmail: "stages@techyaounde.cm", contactPhone: "+237 699 112 234",
      employerId: techYde.id,
    },
    {
      title: "Agent de Santé Communautaire — Campagne de Vaccination Yaoundé",
      description: "La Croix Rouge Cameroun recrute 60 agents de santé communautaires pour la campagne de vaccination contre la rougeole et la méningite dans les quartiers périphériques de Yaoundé (Nkolbisson, Biyem-Assi, Mendong, Nsam). Formation de 3 jours assurée. Contrat de 2 mois renouvelable. Indemnité journalière : 3 500 FCFA + transport. Pièces à fournir : CNI, diplôme (BEPC minimum).",
      sector: "HEALTH", type: "JOB", region: "Centre", city: "Yaoundé",
      latitude: 3.840, longitude: 11.490, slots: 60,
      deadline: new Date("2026-07-20"), isStateFunded: false,
      contactEmail: "recrutement@crc.cm", contactPhone: "+237 222 222 344",
      employerId: ngoHealth.id,
    },
    {
      title: "Enseignant Vacataire — Collèges Publics d'Arrondissement",
      description: "Le MINEDUB recrute des enseignants vacataires pour les collèges publics des arrondissements de Yaoundé I à VII. Matières recherchées : Mathématiques, Physique-Chimie, Français, Anglais, SVT, Histoire-Géo. Vacation payée à 2 000 FCFA/heure. Conditions : Licence dans la matière enseignée, casier judiciaire vierge. Dossier à déposer à la délégation régionale.",
      sector: "EDUCATION", type: "JOB", region: "Centre", city: "Yaoundé",
      latitude: 3.868, longitude: 11.508, slots: 40,
      deadline: new Date("2026-08-10"), isStateFunded: true,
      contactEmail: "dr.minesec.centre@gov.cm", contactPhone: "+237 222 225 500",
      employerId: gov.id,
    },

    // ── LITTORAL REGION ─────────────────────────────────────
    {
      title: "Maçons et Aides-Maçons — Projet Logements Sociaux Douala",
      description: "BTP Littoral SARL recrute 40 maçons qualifiés et 30 aides-maçons pour la construction de 120 logements sociaux à Douala-Bonabéri. Durée du chantier : 8 mois. Rémunération : maçons qualifiés 180 000 FCFA/mois, aides-maçons 90 000 FCFA/mois. EPI fournis. Transport chantier assuré. Expérience : minimum 1 an pour les maçons. Débutants acceptés pour les postes d'aide. Se présenter avec CNI au siège BTP Littoral, Rue Bebey Eyidi, Akwa.",
      sector: "CONSTRUCTION", type: "JOB", region: "Littoral", city: "Douala",
      latitude: 4.051, longitude: 9.768, slots: 70,
      deadline: new Date("2026-07-25"), isStateFunded: false,
      contactEmail: "chantier@btplittoral.cm", contactPhone: "+237 233 401 256",
      employerId: btpDouala.id,
    },
    {
      title: "Électricien Bâtiment — Chantier Port de Kribi Extension",
      description: "BTP Littoral SARL recherche 12 électriciens bâtiment pour les travaux d'électrification du nouveau terminal du Port de Kribi. Contrat : 6 mois. Salaire : 200 000 à 280 000 FCFA selon qualification. Certificat d'aptitude professionnelle (CAP) en électricité exigé. Travaux en hauteur, respect strict des normes sécurité. Logement de chantier possible.",
      sector: "CONSTRUCTION", type: "JOB", region: "Littoral", city: "Douala",
      latitude: 4.060, longitude: 9.780, slots: 12,
      deadline: new Date("2026-07-10"), isStateFunded: false,
      contactEmail: "rh@btplittoral.cm", contactPhone: "+237 233 401 257",
      employerId: btpDouala.id,
    },
    {
      title: "Opérateur de Saisie et Archivage — Direction Régionale des Impôts",
      description: "La Direction Régionale des Impôts du Littoral recrute 15 opérateurs de saisie pour la numérisation et l'archivage de dossiers fiscaux. CDD 12 mois renouvelable. Salaire : 80 000 FCFA/mois. Profil : BTS en secrétariat, comptabilité ou informatique de gestion. Bonne maîtrise de Word et Excel. Discrétion et rigueur indispensables.",
      sector: "SERVICES", type: "JOB", region: "Littoral", city: "Douala",
      latitude: 4.045, longitude: 9.760, slots: 15,
      deadline: new Date("2026-08-05"), isStateFunded: true,
      contactEmail: "drgi.littoral@impots.cm", contactPhone: "+237 233 423 100",
      employerId: gov.id,
    },
    {
      title: "Livreur à Moto — Startup Logistique Douala",
      description: "Startup de livraison express à Douala recrute 25 livreurs à moto pour couvrir les zones d'Akwa, Bonanjo, Makepe et Kotto. Rémunération à la commission : 40% du montant de chaque livraison + prime de fidélité mensuelle. Moto personnelle obligatoire (cylindrée 100 ou 125cc). Permis A exigé. Smartphone indispensable pour l'application de suivi. Horaires flexibles : 7h–22h selon disponibilité.",
      sector: "SERVICES", type: "JOB", region: "Littoral", city: "Douala",
      latitude: 4.057, longitude: 9.774, slots: 25,
      deadline: new Date("2026-07-30"), isStateFunded: false,
      contactEmail: "recrutement@delivercm.com", contactPhone: "+237 656 900 001",
      employerId: btpDouala.id,
    },

    // ── NORTH REGION ───────────────────────────────────────
    {
      title: "Travailleurs Saisonniers — Récolte du Coton Garoua",
      description: "La Coopérative Agricole du Nord (CANO) recrute 120 travailleurs saisonniers pour la récolte du coton dans les périmètres de Garoua, Pitoa et Lagdo. Durée : 6 semaines (septembre–octobre 2026). Rémunération : 2 500 FCFA/jour. Hébergement sur site, repas du midi inclus. Pas de qualification requise. Priorité aux jeunes de la région Nord. Se présenter à la CANO, route de Pitoa, Garoua.",
      sector: "AGRICULTURE", type: "JOB", region: "North", city: "Garoua",
      latitude: 9.302, longitude: 13.394, slots: 120,
      deadline: new Date("2026-08-20"), isStateFunded: false,
      contactEmail: "cano@north.cm", contactPhone: "+237 699 430 110",
      employerId: agriNorth.id,
    },
    {
      title: "Coopérative Rizicole — Plaine de la Bénoué",
      description: "La CANO ouvre son adhésion annuelle pour la coopérative rizicole de la plaine de la Bénoué. Les coopérateurs reçoivent : parcelle irriguée de 0,5 ha, semences certifiées, engrais subventionné, formation en riziculture moderne et accès au marché collectif de vente. Apport initial : 15 000 FCFA (frais d'adhésion). Revenu moyen estimé : 350 000 FCFA par cycle de culture.",
      sector: "AGRICULTURE", type: "COOPERATIVE", region: "North", city: "Garoua",
      latitude: 9.290, longitude: 13.370, slots: 50,
      deadline: new Date("2026-07-31"), isStateFunded: false,
      contactEmail: "coop.riz@cano.cm", contactPhone: "+237 699 430 111",
      employerId: agriNorth.id,
    },
    {
      title: "Technicien en Irrigation — Projet PDRI Bénoué",
      description: "Le Projet de Développement Rural Intégré (PDRI) de la Bénoué recrute 8 techniciens en irrigation pour la maintenance des canaux et équipements d'arrosage. Contrat : 24 mois. Salaire : 120 000 FCFA/mois + prime de terrain. Formation continue assurée. Profil : Diplôme en génie rural, hydraulique agricole ou équivalent. Permis de conduire souhaité.",
      sector: "AGRICULTURE", type: "JOB", region: "North", city: "Garoua",
      latitude: 9.315, longitude: 13.410, slots: 8,
      deadline: new Date("2026-08-01"), isStateFunded: true,
      contactEmail: "pdrri@benoue.gov.cm", contactPhone: "+237 699 430 112",
      employerId: gov.id,
    },

    // ── FAR NORTH REGION ────────────────────────────────────
    {
      title: "Maîtres d'École Communautaires — Villages Extrême-Nord",
      description: "La Délégation Régionale de l'Éducation de l'Extrême-Nord recrute 100 maîtres d'école communautaires pour les villages sans école publique dans les arrondissements de Mora, Kaélé et Yagoua. Durée : 12 mois. Allocation mensuelle : 45 000 FCFA. Fourniture de matériel pédagogique. Condition : BEPC ou équivalent, résider dans ou près du village d'affectation. Ce programme est cofinancé par UNICEF.",
      sector: "EDUCATION", type: "STATE_PROJECT", region: "Far North", city: "Maroua",
      latitude: 10.591, longitude: 14.317, slots: 100,
      deadline: new Date("2026-07-31"), isStateFunded: true,
      contactEmail: "educ@farnorth.cm", contactPhone: "+237 222 291 800",
      employerId: eduFarNorth.id,
    },
    {
      title: "Agent de Suivi Nutritionnel — Programme WFP Extrême-Nord",
      description: "Dans le cadre du programme d'alimentation scolaire du PAM, la Croix Rouge Cameroun recrute 35 agents de suivi nutritionnel pour les écoles primaires de l'Extrême-Nord. Missions : distribution de repas, pesée des enfants, rapportage mensuel. Contrat 6 mois. Indemnité : 55 000 FCFA/mois + frais de terrain. Profil : infirmier(e), assistant(e) médico-social(e), ou BEPC avec expérience communautaire.",
      sector: "HEALTH", type: "JOB", region: "Far North", city: "Maroua",
      latitude: 10.600, longitude: 14.325, slots: 35,
      deadline: new Date("2026-07-25"), isStateFunded: true,
      contactEmail: "nutrition@crc.cm", contactPhone: "+237 222 291 900",
      employerId: ngoHealth.id,
    },
    {
      title: "Maraîchers Coopérateurs — Périmètre Irrigué de Kaélé",
      description: "La coopérative maraîchère de Kaélé recrute de nouveaux membres pour son périmètre irrigué. Cultures pratiquées : oignon, tomate, chou, poivron. Chaque coopérateur dispose d'une parcelle de 500 m². Formation en techniques de maraîchage intensif incluse. Débouchés assurés via le marché de Kaélé et Maroua. Adhésion : 10 000 FCFA. Revenus estimés : 200 000 à 400 000 FCFA/an.",
      sector: "AGRICULTURE", type: "COOPERATIVE", region: "Far North", city: "Maroua",
      latitude: 10.100, longitude: 14.450, slots: 40,
      deadline: new Date("2026-08-15"), isStateFunded: false,
      contactEmail: "maraicher.kaele@agri.cm", contactPhone: "+237 699 291 001",
      employerId: agriNorth.id,
    },

    // ── NORTHWEST REGION ────────────────────────────────────
    {
      title: "Chargé de Communication Digitale — SME Hub Bamenda",
      description: "Le SME Innovation Hub Bamenda recrute un chargé de communication digitale pour accompagner ses entreprises membres. Missions : création de contenu (photos, vidéos, textes), gestion des réseaux sociaux, campagnes publicitaires en ligne, formation des entrepreneurs. CDI, salaire : 130 000 FCFA. Profil : BTS communication ou équivalent, maîtrise de Canva, Meta Business Suite, TikTok. Portfolio requis.",
      sector: "TECHNOLOGY", type: "JOB", region: "Northwest", city: "Bamenda",
      latitude: 5.960, longitude: 10.146, slots: 1,
      deadline: new Date("2026-07-20"), isStateFunded: false,
      contactEmail: "hr@smebamenda.cm", contactPhone: "+237 677 810 001",
      employerId: smeHub.id,
    },
    {
      title: "Menuisier Ébéniste — Atelier Artisanal Bamenda",
      description: "Atelier d'ébénisterie et de mobilier artisanal à Bamenda recherche 4 menuisiers ébénistes qualifiés. Fabrication de meubles sur mesure, portes et fenêtres en bois local (iroko, sapelli). Salaire : 110 000 à 150 000 FCFA selon compétence. Diplôme de menuiserie ou 3 ans d'expérience requis. Travail du lundi au samedi, 7h30–17h30. Possibilité de logement sur place.",
      sector: "INFORMAL", type: "JOB", region: "Northwest", city: "Bamenda",
      latitude: 5.952, longitude: 10.155, slots: 4,
      deadline: new Date("2026-08-01"), isStateFunded: false,
      contactEmail: "atelier.bamenda@artisan.cm", contactPhone: "+237 677 810 002",
      employerId: btpNW.id,
    },
    {
      title: "Construction École Primaire — Commune de Ndop",
      description: "Northwest Construction Group est retenu pour la construction de 3 salles de classe dans la commune de Ndop, financée par le FEICOM. Recrute : 2 chefs de chantier, 8 maçons qualifiés, 15 manœuvres. Durée chantier : 5 mois. Salaires : chef de chantier 200 000 FCFA, maçon qualifié 160 000 FCFA, manœuvre 75 000 FCFA. CNI et références chantiers requises.",
      sector: "CONSTRUCTION", type: "JOB", region: "Northwest", city: "Bamenda",
      latitude: 5.970, longitude: 10.160, slots: 25,
      deadline: new Date("2026-07-28"), isStateFunded: true,
      contactEmail: "rh@nwcg.cm", contactPhone: "+237 677 810 003",
      employerId: btpNW.id,
    },

    // ── WEST REGION ─────────────────────────────────────────
    {
      title: "Coopérative Caféière — Terres Hautes de Bafoussam",
      description: "L'UCAO ouvre son programme d'intégration pour la saison caféière 2026-2027. Les jeunes agriculteurs intégrant la coopérative bénéficient : d'une parcelle de caféiers Arabica en zone fraîche, d'intrants subventionnés à 60%, d'une formation en post-récolte (tri, fermentation, séchage), d'un accès au label café d'altitude et d'un prix garanti au-dessus du marché. Apport : 20 000 FCFA. Revenus estimés : 500 000 à 800 000 FCFA par saison.",
      sector: "AGRICULTURE", type: "COOPERATIVE", region: "West", city: "Bafoussam",
      latitude: 5.476, longitude: 10.418, slots: 35,
      deadline: new Date("2026-08-31"), isStateFunded: false,
      contactEmail: "adhesion@ucao.cm", contactPhone: "+237 699 510 001",
      employerId: agriWest.id,
    },
    {
      title: "Technicien Agronome de Terrain — Programme UCAO",
      description: "L'UCAO recrute 5 techniciens agronomes de terrain pour encadrer ses 600 coopérateurs dans les arrondissements de Bafoussam I, II et III, Mbouda et Foumban. Missions : visites hebdomadaires, diagnostic phytosanitaire, organisation des collectes. CDD 18 mois, renouvelable. Salaire : 140 000 FCFA + indemnité moto (20 000 FCFA). Moto personnelle exigée. BTS ou Licence en agronomie.",
      sector: "AGRICULTURE", type: "JOB", region: "West", city: "Bafoussam",
      latitude: 5.490, longitude: 10.425, slots: 5,
      deadline: new Date("2026-07-15"), isStateFunded: false,
      contactEmail: "agro@ucao.cm", contactPhone: "+237 699 510 002",
      employerId: agriWest.id,
    },
    {
      title: "Tisserand — Réseau Artisanat Foumban",
      description: "Le groupement artisanal de Foumban recrute des tisserands pour intégrer son réseau de production de kaba nga et tissus traditionnels Bamoun. Production à la commande pour marchés locaux et exportation vers la diaspora. Formation disponible pour les débutants (3 semaines). Rémunération à la pièce. Atelier fourni, matières premières à crédit. Idéal pour jeunes de Foumban et environs cherchant un revenu stable.",
      sector: "INFORMAL", type: "PARTNERSHIP", region: "West", city: "Bafoussam",
      latitude: 5.727, longitude: 10.904, slots: 20,
      deadline: null, isStateFunded: false,
      contactEmail: "artisanat.foumban@west.cm", contactPhone: "+237 699 510 003",
      employerId: agriWest.id,
    },

    // ── SOUTHWEST REGION ────────────────────────────────────
    {
      title: "Pêcheurs Coopérateurs — Coopérative de Pêche de Limbe",
      description: "La Coopérative de Pêche du Littoral Sud-Ouest recrute 30 pêcheurs artisanaux à Limbe et Idenau. Accès à des pirogues motorisées de la coopérative, formation en sécurité maritime, carburant subventionné, accès au marché aux poissons sous criée. Partage de la recette : 60% pêcheur, 30% maintenance pirogue, 10% coopérative. Permis de pêche artisanal fourni par la coopérative.",
      sector: "AGRICULTURE", type: "COOPERATIVE", region: "Southwest", city: "Limbe",
      latitude: 4.017, longitude: 9.200, slots: 30,
      deadline: new Date("2026-08-20"), isStateFunded: false,
      contactEmail: "peche@southwest.cm", contactPhone: "+237 677 920 001",
      employerId: fishSW.id,
    },
    {
      title: "Infirmier(e) de Campagne — ONG Santé Rurale Kumba",
      description: "La Croix Rouge Cameroun recrute 10 infirmiers ou infirmières pour des missions de santé en zones rurales autour de Kumba (Muyuka, Ekona, Muea). Missions : consultations de base, suivi des femmes enceintes, sensibilisation VIH/sida, distribution de moustiquaires. Contrat 6 mois. Indemnité : 90 000 FCFA/mois + kit médical + logement sur site. Diplôme d'état infirmier requis.",
      sector: "HEALTH", type: "JOB", region: "Southwest", city: "Kumba",
      latitude: 4.636, longitude: 9.447, slots: 10,
      deadline: new Date("2026-07-31"), isStateFunded: false,
      contactEmail: "sante.rurale@crc.cm", contactPhone: "+237 222 921 001",
      employerId: ngoHealth.id,
    },
    {
      title: "Plantation d'Hévéa — CDC Dibombari Buea",
      description: "La CDC (Cameroon Development Corporation) recrute des journaliers et ouvriers permanents pour ses plantations d'hévéa de Dibombari et Tiko. Postes disponibles : saigneurs de latex (180 000 FCFA/mois), assistants plantation (90 000 FCFA/mois). Formation de saignée assurée sur 2 semaines. Hébergement en cité ouvrière possible. Avantages sociaux (CNPS, soins de santé).",
      sector: "AGRICULTURE", type: "JOB", region: "Southwest", city: "Buea",
      latitude: 4.153, longitude: 9.241, slots: 60,
      deadline: new Date("2026-08-10"), isStateFunded: false,
      contactEmail: "rh@cdc.cm", contactPhone: "+237 233 322 100",
      employerId: fishSW.id,
    },

    // ── ADAMAWA REGION ──────────────────────────────────────
    {
      title: "Éleveurs Coopérateurs — Groupement Bovin de Ngaoundéré",
      description: "L'ONG Développement Adamawa appuie la création d'un groupement d'éleveurs bovins autour de Ngaoundéré. Les membres bénéficient : suivi vétérinaire à tarif réduit, formation en gestion de troupeau et alimentation, accès aux marchés à bétail de Ngaoundéré et Meiganga, microfinance pour l'acquisition de géniteurs améliorés. Frais d'adhésion : 25 000 FCFA. Programme cofinancé FIDA.",
      sector: "AGRICULTURE", type: "COOPERATIVE", region: "Adamawa", city: "Ngaoundéré",
      latitude: 7.317, longitude: 13.583, slots: 40,
      deadline: new Date("2026-08-25"), isStateFunded: true,
      contactEmail: "elevage@ong-adamawa.cm", contactPhone: "+237 699 710 001",
      employerId: ngoAdamawa.id,
    },
    {
      title: "Relais Communautaire Santé — Vaccination Rougeole Adamawa",
      description: "Recrutement de 50 relais communautaires pour la campagne de vaccination supplémentaire contre la rougeole dans 5 districts de santé d'Adamawa : Ngaoundéré Urban, Ngaoundal, Tibati, Meiganga, Banyo. Durée : 3 semaines. Indemnité journalière : 4 000 FCFA. Formation d'un jour assurée. Condition : connaître sa communauté, savoir lire et écrire en français ou en langue locale.",
      sector: "HEALTH", type: "STATE_PROJECT", region: "Adamawa", city: "Ngaoundéré",
      latitude: 7.320, longitude: 13.595, slots: 50,
      deadline: new Date("2026-07-18"), isStateFunded: true,
      contactEmail: "vaccination@minsante-adamawa.cm", contactPhone: "+237 222 151 200",
      employerId: ngoHealth.id,
    },

    // ── EAST REGION ─────────────────────────────────────────
    {
      title: "Garde Forestier Communautaire — Forêt de Dja et Boumba",
      description: "Le MINFOF recrute 30 gardes forestiers communautaires pour surveiller et protéger la forêt de Dja et Boumba (patrimoine mondial UNESCO). Missions : patrouilles, relevé GPS des coupes illégales, sensibilisation des communautés riveraines, rapport mensuel. Contrat 12 mois. Allocation : 70 000 FCFA/mois + équipement (bottes, imperméable, lampe frontale). Condition : résider dans la zone, maîtriser les sentiers forestiers.",
      sector: "AGRICULTURE", type: "STATE_PROJECT", region: "East", city: "Bertoua",
      latitude: 4.575, longitude: 13.687, slots: 30,
      deadline: new Date("2026-08-05"), isStateFunded: true,
      contactEmail: "forets@minfof-est.gov.cm", contactPhone: "+237 222 241 300",
      employerId: gov.id,
    },
    {
      title: "Technicien Informatique — Hôpitaux Régionaux de l'Est",
      description: "Recrutement de 4 techniciens en maintenance informatique pour les hôpitaux de district de Bertoua, Batouri, Abong-Mbang et Yokadouma. Missions : installation et maintenance de postes, gestion des réseaux locaux, formation du personnel soignant, support au logiciel de gestion hospitalière SIGIPES. CDD 12 mois. Salaire : 110 000 FCFA/mois. Diplôme BTS informatique ou maintenance réseau exigé.",
      sector: "TECHNOLOGY", type: "JOB", region: "East", city: "Bertoua",
      latitude: 4.580, longitude: 13.700, slots: 4,
      deadline: new Date("2026-07-31"), isStateFunded: true,
      contactEmail: "drsp-est@sante.gov.cm", contactPhone: "+237 222 241 400",
      employerId: gov.id,
    },
    {
      title: "Ouvriers Scierie — Exploitation Forestière Yokadouma",
      description: "Société d'exploitation forestière à Yokadouma recrute 20 ouvriers pour les opérations de scierie et de séchage du bois. Postes : opérateurs de scie circulaire, empileurs, conducteurs de chariot élévateur (avec permis CACES). Salaire : 95 000 à 140 000 FCFA selon le poste. Hébergement sur site. Formation pratique assurée. CNI + visite médicale requises.",
      sector: "INFORMAL", type: "JOB", region: "East", city: "Bertoua",
      latitude: 3.520, longitude: 15.050, slots: 20,
      deadline: new Date("2026-08-15"), isStateFunded: false,
      contactEmail: "rh@scierie-yokadouma.cm", contactPhone: "+237 699 241 001",
      employerId: exportSouth.id,
    },

    // ── SOUTH REGION ─────────────────────────────────────────
    {
      title: "Cacao : Travailleurs Saisonniers — Récolte Principale Ebolowa",
      description: "La Société d'Export Cacao-Bois du Sud recrute 80 travailleurs pour la récolte principale de cacao dans les bassins de production d'Ebolowa, Ambam et Sangmélima. Période : octobre–décembre 2026. Rémunération : 3 000 FCFA/jour. Hébergement sur plantation. Repas midi fourni. Pas de qualification requise. Priorité aux jeunes du Sud. Transport assuré depuis Ebolowa.",
      sector: "AGRICULTURE", type: "JOB", region: "South", city: "Ebolowa",
      latitude: 2.900, longitude: 11.150, slots: 80,
      deadline: new Date("2026-09-01"), isStateFunded: false,
      contactEmail: "plantation@exportsud.cm", contactPhone: "+237 699 620 001",
      employerId: exportSouth.id,
    },
    {
      title: "Guide Écotouristique — Parc National du Campo-Ma'an",
      description: "L'ONG Conservation Sud recrute 8 guides écotouristiques bilingues (français/anglais) pour le parc national de Campo-Ma'an et ses campements de chimpanzés. Formation de 2 semaines en guidage, identification des espèces et secourisme. CDI à partir de 120 000 FCFA/mois + pourboires. Licence tourisme ou passion pour la nature avec connaissances du milieu forestier. Résider à Campo ou Kribi.",
      sector: "SERVICES", type: "JOB", region: "South", city: "Ebolowa",
      latitude: 2.940, longitude: 9.907, slots: 8,
      deadline: new Date("2026-08-20"), isStateFunded: false,
      contactEmail: "ecoguides@conservation-sud.cm", contactPhone: "+237 699 620 002",
      employerId: exportSouth.id,
    },
  ];

  for (const op of ops) {
    await prisma.opportunity.create({ data: op as never });
  }

  console.log(`✅ Seeded ${ops.length} opportunities across all 10 regions.`);
  console.log("👤 Test login: youth@example.cm / password123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
