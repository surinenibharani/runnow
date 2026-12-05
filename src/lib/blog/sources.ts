import type { BlogSource } from "./types";

/**
 * Reusable authoritative references for health-related posts.
 * Prefer durable landing pages (Mayo Clinic condition pages, NHS, ACOG,
 * PubMed permalinks) that are unlikely to move.
 */
export const SOURCES = {
  physicalActivityGuidelines: {
    label: "Physical activity guidelines for adults (UK)",
    href: "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/",
    publisher: "NHS",
  },
  physicalActivityGuidelinesUS: {
    label: "Physical activity guidelines for adults",
    href: "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html",
    publisher: "Centers for Disease Control and Prevention (CDC)",
  },
  preParticipationScreening: {
    label: "Exercise and chronic disease — when to check with your doctor",
    href: "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise-and-chronic-disease/art-20046049",
    publisher: "Mayo Clinic",
  },
  redS: {
    label: "2023 IOC consensus statement on Relative Energy Deficiency in Sport (REDs)",
    href: "https://doi.org/10.1136/bjsports-2023-106994",
    publisher: "British Journal of Sports Medicine",
  },
  femaleAthleteTriad: {
    label: "Relative Energy Deficiency in Sport (REDs) & the Female Athlete Triad",
    href: "https://orthoinfo.aaos.org/en/diseases--conditions/relative-energy-deficiency-in-sport-reds/",
    publisher: "OrthoInfo — American Academy of Orthopaedic Surgeons",
  },
  cadenceResearch: {
    label: "Effects of step-rate manipulation on joint mechanics during running (Heiderscheit et al., 2011)",
    href: "https://pubmed.ncbi.nlm.nih.gov/21131861/",
    publisher: "PubMed / Med Sci Sports Exerc",
  },
  menstrualCycleReview: {
    label: "The effects of menstrual cycle phase on exercise performance (McNulty et al., 2020)",
    href: "https://pubmed.ncbi.nlm.nih.gov/32661839/",
    publisher: "Sports Medicine",
  },
  menstrualCycleUmbrella2023: {
    label: "Umbrella review: menstrual cycle phase and strength performance (2023)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10076834/",
    publisher: "Frontiers in Sports and Active Living / PMC",
  },
  ironDeficiency: {
    label: "Iron deficiency anemia — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/iron-deficiency-anemia/symptoms-causes/syc-20355034",
    publisher: "Mayo Clinic",
  },
  hyponatremia: {
    label: "Hyponatremia (low blood sodium) — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/hyponatremia/symptoms-causes/syc-20373711",
    publisher: "Mayo Clinic",
  },
  shinSplints: {
    label: "Shin splints — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/shin-splints/symptoms-causes/syc-20354105",
    publisher: "Mayo Clinic",
  },
  patellofemoralPain: {
    label: "Patellofemoral pain syndrome (runner's knee)",
    href: "https://www.mayoclinic.org/diseases-conditions/patellofemoral-pain-syndrome/symptoms-causes/syc-20350792",
    publisher: "Mayo Clinic",
  },
  itBandSyndrome: {
    label: "Iliotibial (IT) band syndrome",
    href: "https://my.clevelandclinic.org/health/diseases/21967-iliotibial-band-syndrome",
    publisher: "Cleveland Clinic",
  },
  plantarFasciitis: {
    label: "Plantar fasciitis — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/plantar-fasciitis/symptoms-causes/syc-20354846",
    publisher: "Mayo Clinic",
  },
  stressFracture: {
    label: "Stress fractures — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/stress-fractures/symptoms-causes/syc-20354057",
    publisher: "Mayo Clinic",
  },
  achillesTendinitis: {
    label: "Achilles tendinitis — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/achilles-tendinitis/symptoms-causes/syc-20369020",
    publisher: "Mayo Clinic",
  },
  mortonsNeuroma: {
    label: "Morton's neuroma — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/mortons-neuroma/symptoms-causes/syc-20351935",
    publisher: "Mayo Clinic",
  },
  peaceAndLove: {
    label:
      "Soft-tissue injuries simply need PEACE & LOVE (Dubois & Esculier, 2019)",
    href: "https://pubmed.ncbi.nlm.nih.gov/31377722/",
    publisher: "British Journal of Sports Medicine / PubMed",
  },
  intermittentFasting: {
    label: "Intermittent fasting: what is it, and how does it work?",
    href: "https://www.hopkinsmedicine.org/health/wellness-and-prevention/intermittent-fasting-what-is-it-and-how-does-it-work",
    publisher: "Johns Hopkins Medicine",
  },
  weightLoss: {
    label: "Weight loss: 6 strategies for success",
    href: "https://www.mayoclinic.org/healthy-lifestyle/weight-loss/in-depth/weight-loss/art-20047752",
    publisher: "Mayo Clinic",
  },
  runningNutrition: {
    label: "Eating and exercise: 5 tips to maximize your workouts",
    href: "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise/art-20045506",
    publisher: "Mayo Clinic",
  },
  pregnancyExercise: {
    label: "Exercise during pregnancy",
    href: "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy",
    publisher: "American College of Obstetricians and Gynecologists",
  },
  diabetesExercise: {
    label: "Fitness and blood glucose",
    href: "https://diabetes.org/health-wellness/fitness",
    publisher: "American Diabetes Association",
  },
  exerciseInducedAsthma: {
    label: "Exercise-induced asthma — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/exercise-induced-asthma/symptoms-causes/syc-20372300",
    publisher: "Mayo Clinic",
  },
  osteoporosis: {
    label: "Osteoporosis — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/osteoporosis/symptoms-causes/syc-20351968",
    publisher: "Mayo Clinic",
  },
  exerciseWithOsteoporosis: {
    label: "Exercising with osteoporosis: Stay active the safe way",
    href: "https://www.mayoclinic.org/diseases-conditions/osteoporosis/in-depth/osteoporosis/art-20044989",
    publisher: "Mayo Clinic",
  },
  menopauseFitnessMayo: {
    label: "Women's Wellness: Fitness tips for menopause",
    href: "https://newsnetwork.mayoclinic.org/discussion/womens-wellness-fitness-tips-for-menopause/",
    publisher: "Mayo Clinic",
  },
  menopauseWeightliftingBoneMayo: {
    label:
      "Perimenopause, menopause and weightlifting — bone health (Mayo Clinic Healthcare)",
    href: "https://newsnetwork.mayoclinic.org/discussion/perimenopause-menopause-and-weightlifting-expert-explains-value-for-bone-health/",
    publisher: "Mayo Clinic",
  },
  strengthForRunners: {
    label: "Strength training: get stronger, leaner, healthier",
    href: "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/strength-training/art-20046670",
    publisher: "Mayo Clinic",
  },
  heartRateZones: {
    label: "Exercise intensity: how to measure it (target heart rate)",
    href: "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise-intensity/art-20046887",
    publisher: "Mayo Clinic",
  },
  heartDiseaseExercise: {
    label: "Exercise and chronic disease — when to check with your doctor",
    href: "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise-and-chronic-disease/art-20046049",
    publisher: "Mayo Clinic",
  },
  bloodPressureExercise: {
    label: "Exercise: A drug-free approach to lowering high blood pressure",
    href: "https://www.mayoclinic.org/diseases-conditions/high-blood-pressure/in-depth/high-blood-pressure/art-20045206",
    publisher: "Mayo Clinic",
  },
  restingHeartRateMayo: {
    label: "Heart rate: What's normal?",
    href: "https://www.mayoclinic.org/healthy-lifestyle/fitness/expert-answers/heart-rate/faq-20057979",
    publisher: "Mayo Clinic",
  },
  targetHeartRatesAHA: {
    label: "Target heart rates chart",
    href: "https://www.heart.org/en/healthy-living/exercise-and-physical-activity/fitness-basics/target-heart-rates",
    publisher: "American Heart Association",
  },
  vo2maxMayoQA: {
    label: "What does a VO₂ max have to do with overall fitness?",
    href: "https://newsnetwork.mayoclinic.org/discussion/mayo-clinic-qa-what-does-a-vo2-max-have-to-do-with-overall-fitness/",
    publisher: "Mayo Clinic News Network",
  },
  hrvMonitoringBuchheit2014: {
    label:
      "Monitoring training status with HR measures: do all roads lead to Rome? (Buchheit, 2014)",
    href: "https://pubmed.ncbi.nlm.nih.gov/24578692/",
    publisher: "PubMed / Sports Med",
  },
  hrvMobileAthletesReview2025: {
    label:
      "Monitoring training adaptation and recovery with HRV via mobile devices (narrative review)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12787763/",
    publisher: "PMC / Sensors",
  },
  hrvNocturnalRecreationalRunners2024: {
    label:
      "Morning versus nocturnal HR and HRV responses to intensified training in recreational runners (2024)",
    href: "https://doi.org/10.1186/s40798-024-00779-5",
    publisher: "Sports Medicine - Open",
  },
  bloodPressureChartMayo: {
    label: "Blood pressure chart: What your reading means",
    href: "https://www.mayoclinic.org/diseases-conditions/high-blood-pressure/in-depth/blood-pressure/art-20050982",
    publisher: "Mayo Clinic",
  },
  highBloodPressureMayo: {
    label: "High blood pressure (hypertension) — diagnosis & treatment",
    href: "https://www.mayoclinic.org/diseases-conditions/high-blood-pressure/diagnosis-treatment/drc-20373417",
    publisher: "Mayo Clinic",
  },
  ahaExerciseBloodPressure: {
    label: "Getting active to control high blood pressure",
    href: "https://www.heart.org/en/health-topics/high-blood-pressure/changes-you-can-make-to-manage-high-blood-pressure/getting-active-to-control-high-blood-pressure",
    publisher: "American Heart Association",
  },
  lactateThresholdNarrative2024: {
    label:
      "Polarized vs other training-intensity distributions on endurance performance — systematic review & meta-analysis (Silva Oliveira et al., 2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/38717713/",
    publisher: "PubMed / Sports Medicine",
  },
  polarizedTrainingMeta2024: {
    label:
      "Polarized vs other training-intensity distributions on endurance performance — systematic review & meta-analysis (Silva Oliveira et al., 2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/38717713/",
    publisher: "PubMed / Sports Medicine",
  },
  lactateFixedThresholdIndividual2023: {
    label:
      "Individual responses to continuous running at a fixed lactate threshold (2023)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10611166/",
    publisher: "PMC / Frontiers in Physiology",
  },
  faudeLactateThreshold2009: {
    label:
      "Lactate threshold concepts: how valid are they? (Faude, Kindermann & Meyer, 2009)",
    href: "https://pubmed.ncbi.nlm.nih.gov/19480095/",
    publisher: "PubMed / Sports Medicine",
  },
  inspiratoryMuscleTrainingMeta2013: {
    label:
      "Inspiratory muscle training in healthy humans: a meta-analysis of exercise performance (Illi et al., 2012/2013)",
    href: "https://pubmed.ncbi.nlm.nih.gov/22706912/",
    publisher: "PubMed / Sports Medicine",
  },
  diaphragmaticBreathingMayo: {
    label: "Decrease stress by using your breath",
    href: "https://www.mayoclinic.org/healthy-lifestyle/stress-management/in-depth/decrease-stress-by-using-your-breath/art-20247654",
    publisher: "Mayo Clinic",
  },
  altitudeSicknessCleveland: {
    label: "Altitude sickness — symptoms, causes & prevention",
    href: "https://my.clevelandclinic.org/health/diseases/15111-altitude-sickness",
    publisher: "Cleveland Clinic",
  },
  cdcHighAltitudeTravel: {
    label: "High-altitude travel and altitude illness (Yellow Book)",
    href: "https://wwwnc.cdc.gov/travel/yellowbook/2024/environmental-hazards-risks/high-altitude-travel-and-altitude-illness",
    publisher: "CDC / Travelers' Health",
  },
  mayoTravelHealth: {
    label: "How to stay healthy while traveling",
    href: "https://mcpress.mayoclinic.org/living-well/how-to-stay-healthy-while-traveling-tips-for-flights-cruises-and-road-trips/",
    publisher: "Mayo Clinic Press",
  },
  foamRollingBehm2015: {
    label:
      "The effects of self-myofascial release using a foam roller or roller massager on joint range of motion, muscle recovery, and performance — systematic review (Cheatham et al., 2015)",
    href: "https://pubmed.ncbi.nlm.nih.gov/26618062/",
    publisher: "PubMed / International Journal of Sports Physical Therapy",
  },
  strengthTrainingRunningEconomyBlagrove2018: {
    label:
      "Effects of strength training on the physiological determinants of middle- and long-distance running performance — systematic review (Blagrove, Howatson & Hayes, 2018)",
    href: "https://pubmed.ncbi.nlm.nih.gov/29249083/",
    publisher: "PubMed / Sports Medicine",
  },
  stretchingMayo: {
    label: "Stretching: Focus on flexibility",
    href: "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20047931",
    publisher: "Mayo Clinic",
  },
  staticStretchPerformanceKay2012: {
    label:
      "Effect of acute static stretch on maximal muscle performance — systematic review (Kay & Blazevich, 2012)",
    href: "https://pubmed.ncbi.nlm.nih.gov/21659901/",
    publisher: "PubMed / Medicine & Science in Sports & Exercise",
  },
  staticStretchMetaSimic2013: {
    label:
      "Does pre-exercise static stretching inhibit maximal muscular performance? Meta-analysis (Simic et al., 2013)",
    href: "https://pubmed.ncbi.nlm.nih.gov/22316148/",
    publisher: "PubMed / Scandinavian Journal of Medicine & Science in Sports",
  },
  acuteStretchReviewBehm2011: {
    label:
      "Acute effects of static and dynamic stretching on performance — review (Behm & Chaouachi, 2011)",
    href: "https://pubmed.ncbi.nlm.nih.gov/21373870/",
    publisher: "PubMed / European Journal of Applied Physiology",
  },
  passiveStretchForceFowles2000: {
    label:
      "Reduced strength after passive stretch of the human plantarflexors (Fowles et al., 2000)",
    href: "https://pubmed.ncbi.nlm.nih.gov/10904046/",
    publisher: "PubMed / Journal of Applied Physiology",
  },
  stretchingDomsCochrane2011: {
    label:
      "Stretching to prevent or reduce muscle soreness after exercise — Cochrane review (Herbert et al., 2011)",
    href: "https://pubmed.ncbi.nlm.nih.gov/21735398/",
    publisher: "Cochrane Database of Systematic Reviews / PubMed",
  },
  postExerciseStretchRecoveryAfonso2021: {
    label:
      "Post-exercise stretching and recovery of strength, ROM, and DOMS — systematic review & meta-analysis (Afonso et al., 2021)",
    href: "https://pubmed.ncbi.nlm.nih.gov/34025459/",
    publisher: "PubMed / Frontiers in Physiology",
  },
  postExerciseStretchZhang2025: {
    label:
      "Post-exercise stretching vs no stretching on lower-limb recovery and performance — meta-analysis (Zhang, Chen & Xing, 2025)",
    href: "https://pubmed.ncbi.nlm.nih.gov/41103301/",
    publisher: "PubMed / Frontiers in Physiology",
  },
  stretchIntensityEccentricRecoveryApostolopoulos2018: {
    label:
      "Different passive static stretching intensities and recovery from eccentric exercise — RCT (Apostolopoulos et al., 2018)",
    href: "https://pubmed.ncbi.nlm.nih.gov/29529387/",
    publisher: "PubMed / Applied Physiology, Nutrition, and Metabolism",
  },
  injuryPreventionExerciseLauersen2014: {
    label:
      "The effectiveness of exercise interventions to prevent sports injuries — meta-analysis (Lauersen et al., 2014)",
    href: "https://pubmed.ncbi.nlm.nih.gov/24100287/",
    publisher: "PubMed / British Journal of Sports Medicine",
  },
  heatSafety: {
    label: "Exercising safely in the summer heat",
    href: "https://communityhealth.mayoclinic.org/featured-stories/exercise-summer-heat",
    publisher: "Mayo Clinic",
  },
  sleepTips: {
    label: "Sleep tips: 6 steps to better sleep",
    href: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/sleep/art-20048379",
    publisher: "Mayo Clinic",
  },
  dehydration: {
    label: "Dehydration — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/dehydration/symptoms-causes/syc-20354086",
    publisher: "Mayo Clinic",
  },
  intervalTrainingVO2max2024: {
    label:
      "HIIT vs continuous training for aerobic performance (systematic review & meta-analysis, 2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/38904772/",
    publisher: "PubMed",
  },
  intervalTrainingVO2maxRunners2021: {
    label:
      "Interval training and VO₂max in well-trained endurance runners (systematic review, 2021)",
    href: "https://pubmed.ncbi.nlm.nih.gov/33605843/",
    publisher: "PubMed",
  },
  strengthTrainingRunningEconomy2016: {
    label:
      "Strength training improves running economy in trained runners (systematic review & meta-analysis, 2016)",
    href: "https://pubmed.ncbi.nlm.nih.gov/26694507/",
    publisher: "J Strength Cond Res / PubMed",
  },
  strengthTrainingRunningEconomyLlanos2024: {
    label:
      "Effect of strength training programs on middle- and long-distance runners’ economy — systematic review & meta-analysis (Llanos-Lagos et al., 2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/38165636/",
    publisher: "PubMed / Sports Medicine",
  },
  strengthTrainingRunnerPerformanceLlanos2024: {
    label:
      "Effect of strength training methods on middle- and long-distance runners’ athletic performance — systematic review & meta-analysis (Llanos-Lagos et al., 2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/38627351/",
    publisher: "PubMed / Sports Medicine",
  },
  strengthTrainingEnduranceUmbrella2025: {
    label:
      "Strength training and endurance performance determinants — umbrella review (Ramos-Campo et al., 2025)",
    href: "https://pubmed.ncbi.nlm.nih.gov/40153564/",
    publisher: "PubMed / Journal of Strength and Conditioning Research",
  },
  exerciseInjuryPreventionLauersen2014: {
    label:
      "Exercise interventions to prevent sports injuries — systematic review & meta-analysis (Lauersen, Bertelsen & Andersen, 2014)",
    href: "https://pubmed.ncbi.nlm.nih.gov/24100287/",
    publisher: "PubMed / British Journal of Sports Medicine",
  },
  acsmExercisePrescription2009: {
    label:
      "ACSM Position Stand: Quantity and quality of exercise for developing and maintaining fitness (Garber et al., 2011)",
    href: "https://pubmed.ncbi.nlm.nih.gov/21694556/",
    publisher: "PubMed / Medicine & Science in Sports & Exercise",
  },
  acsmGetp12: {
    label:
      "ACSM's Guidelines for Exercise Testing and Prescription, 12th edition (2025)",
    href: "https://acsm.org/education-resources/books/guidelines-exercise-testing-prescription/",
    publisher: "American College of Sports Medicine",
  },
  acsmExertionalHeat2023: {
    label:
      "ACSM expert consensus statement on exertional heat illness (Roberts et al., 2023)",
    href: "https://journals.lww.com/acsm-csmr/fulltext/2023/04000/acsm_expert_consensus_statement_on_exertional_heat.3.aspx",
    publisher: "Current Sports Medicine Reports / ACSM",
  },
  cdcLightningSafety: {
    label: "Lightning safety — when thunder roars, go indoors",
    href: "https://www.cdc.gov/lightning/safety/",
    publisher: "Centers for Disease Control and Prevention (CDC)",
  },
  exerciseAfterPregnancy: {
    label: "Exercise after pregnancy",
    href: "https://www.acog.org/womens-health/faqs/exercise-after-pregnancy",
    publisher: "American College of Obstetricians and Gynecologists",
  },
  anxietyDisorders: {
    label: "Anxiety disorders — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/anxiety/symptoms-causes/syc-20350961",
    publisher: "Mayo Clinic",
  },
  heatExhaustion: {
    label: "Heat exhaustion — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/heat-exhaustion/symptoms-causes/syc-20373250",
    publisher: "Mayo Clinic",
  },
  tendonAdaptationBohm2015: {
    label:
      "Human tendon adaptation to mechanical loading — systematic review & meta-analysis (Bohm, Mersmann & Arampatzis, 2015)",
    href: "https://doi.org/10.1186/s40798-015-0009-9",
    publisher: "Sports Medicine - Open",
  },
  tendonCollagenSynthesisMiller2005: {
    label:
      "Coordinated collagen and muscle protein synthesis after exercise (Miller et al., 2005)",
    href: "https://pubmed.ncbi.nlm.nih.gov/16002437/",
    publisher: "PubMed / Journal of Physiology",
  },
  boneStressWorkloadWarden2021: {
    label:
      "Preventing bone stress injuries in runners with optimal workload (Warden, Edwards & Willy, 2021)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8316280/",
    publisher: "Current Osteoporosis Reports / PMC",
  },
  boneStressExercisePrescription2022: {
    label:
      "Exercise prescription for stress fracture prevention — physiologic paradoxes (Hughes et al., 2022)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9679355/",
    publisher: "PMC",
  },
  runningInjuriesVanGent2007: {
    label:
      "Incidence and determinants of lower extremity running injuries in long distance runners — systematic review (van Gent et al., 2007)",
    href: "https://pubmed.ncbi.nlm.nih.gov/17473005/",
    publisher: "PubMed / British Journal of Sports Medicine",
  },
  runningInjuriesKakouris2021: {
    label:
      "Running-related musculoskeletal injuries — systematic review of incidence and prevalence (Kakouris, Yener & Fong, 2021)",
    href: "https://pubmed.ncbi.nlm.nih.gov/33862272/",
    publisher: "PubMed / Journal of Sport and Health Science",
  },
  rriRiskFactorsUmbrella2024: {
    label:
      "Risk factors for running-related injuries — umbrella systematic review (2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/38697289/",
    publisher: "PubMed / Journal of Sport and Health Science",
  },
  runningKneeOAAlentornGeli2017: {
    label:
      "Recreational vs competitive running and hip/knee osteoarthritis — systematic review & meta-analysis (Alentorn-Geli et al., 2017)",
    href: "https://pubmed.ncbi.nlm.nih.gov/28504066/",
    publisher: "PubMed / Journal of Orthopaedic & Sports Physical Therapy",
  },
  runningKneeOALo2017: {
    label:
      "History of running and symptomatic knee osteoarthritis — Osteoarthritis Initiative (Lo et al., 2017)",
    href: "https://pubmed.ncbi.nlm.nih.gov/27333572/",
    publisher: "PubMed / Arthritis Care & Research",
  },
  runningKneeOALo2018: {
    label:
      "Running does not increase symptoms or structural progression in people with knee OA — OAI data (Lo et al., 2018)",
    href: "https://pubmed.ncbi.nlm.nih.gov/29728929/",
    publisher: "PubMed / Clinical Rheumatology",
  },
  runningKneeOADhillon2023: {
    label:
      "Effects of running on development of knee osteoarthritis — updated systematic review (Dhillon et al., 2023)",
    href: "https://pubmed.ncbi.nlm.nih.gov/36875337/",
    publisher: "PubMed / Orthopaedic Journal of Sports Medicine",
  },
  longDistanceRunningKneeOAChakravarty2008: {
    label:
      "Long distance running and knee osteoarthritis — prospective study (Chakravarty et al., 2008)",
    href: "https://pubmed.ncbi.nlm.nih.gov/18692736/",
    publisher: "PubMed / American Journal of Preventive Medicine",
  },
  marathonWallRapoport2010: {
    label:
      "Metabolic factors limiting performance in marathon runners — hitting the wall (Rapoport, 2010)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2958805/",
    publisher: "PLOS Computational Biology / PMC",
  },
  carbsTrainingCompetitionBurke2011: {
    label:
      "Carbohydrates for training and competition (Burke et al., 2011)",
    href: "https://pubmed.ncbi.nlm.nih.gov/21660838/",
    publisher: "PubMed / Journal of Sports Sciences",
  },
  nutritionAthleticPerformanceACSM2016: {
    label:
      "Nutrition and Athletic Performance — joint position statement (Thomas, Erdman & Burke, 2016)",
    href: "https://pubmed.ncbi.nlm.nih.gov/26891166/",
    publisher:
      "Academy of Nutrition and Dietetics, Dietitians of Canada & ACSM / PubMed",
  },
  issnNutrientTiming2017: {
    label:
      "ISSN position stand: nutrient timing (Kerksick et al., 2017)",
    href: "https://pubmed.ncbi.nlm.nih.gov/28969491/",
    publisher: "PubMed / Journal of the International Society of Sports Nutrition",
  },
  eliteMarathonNutritionStellingwerff2013: {
    label:
      "Contemporary nutrition approaches to optimize elite marathon performance (Stellingwerff, 2013)",
    href: "https://pubmed.ncbi.nlm.nih.gov/23579229/",
    publisher: "PubMed / International Journal of Sport Nutrition and Exercise Metabolism",
  },
  acsmPhysicalActivityBoneHealth2004: {
    label:
      "ACSM Position Stand: Physical activity and bone health (Kohrt et al., 2004)",
    href: "https://pubmed.ncbi.nlm.nih.gov/15514517/",
    publisher: "PubMed / Medicine & Science in Sports & Exercise",
  },
  essaOsteoporosisExercise2017: {
    label:
      "ESSA position statement: exercise prescription for prevention and management of osteoporosis (Beck et al., 2017)",
    href: "https://pubmed.ncbi.nlm.nih.gov/28040262/",
    publisher: "PubMed / Journal of Science and Medicine in Sport",
  },
  resistanceTrainingBMDZhao2015: {
    label:
      "Resistance training modes and bone mineral density in postmenopausal women — meta-analysis (Zhao, Zhao & Xu, 2015)",
    href: "https://pubmed.ncbi.nlm.nih.gov/25603795/",
    publisher: "PubMed / Journal of Biomedical Research",
  },
  exerciseBMDPostmenopausalKemmler2023: {
    label:
      "Exercise training and bone mineral density in postmenopausal women — updated meta-analysis (Mohebbi et al., 2023)",
    href: "https://pubmed.ncbi.nlm.nih.gov/36749350/",
    publisher: "PubMed / Osteoporosis International",
  },
  resistanceTrainingBMDOptimal2025: {
    label:
      "Optimal resistance training parameters for improving BMD in postmenopausal women — systematic review & meta-analysis (2025)",
    href: "https://pubmed.ncbi.nlm.nih.gov/40420105/",
    publisher: "PubMed",
  },
  yogaFlexibilityBalancePolsgrove2016: {
    label:
      "Impact of 10 weeks of yoga on flexibility and balance of college athletes (Polsgrove, Eggleston & Lockyer, 2016)",
    href: "https://pubmed.ncbi.nlm.nih.gov/26865768/",
    publisher: "PubMed / International Journal of Yoga",
  },
  yogaFunctionalMovementAthletes2022: {
    label:
      "Yoga intervention, functional movement patterns, and mindfulness in collegiate athletes (Xu et al., 2022)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9690310/",
    publisher: "International Journal of Environmental Research and Public Health / PMC",
  },
  yogaAnxietyCramer2018: {
    label:
      "Yoga for anxiety — systematic review and meta-analysis of RCTs (Cramer et al., 2018)",
    href: "https://pubmed.ncbi.nlm.nih.gov/29697885/",
    publisher: "PubMed / Depression and Anxiety",
  },
  yogaTrackFieldAthletes2025: {
    label:
      "Effect of yoga on performance metrics and mental health of track and field athletes — systematic review (2025)",
    href: "https://pubmed.ncbi.nlm.nih.gov/41316576/",
    publisher: "PubMed",
  },
  exercisePreventionRRIWu2024: {
    label:
      "Exercise-based prevention programs and running-related injuries — systematic review & meta-analysis (Wu et al., 2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/38261240/",
    publisher: "PubMed / Sports Medicine",
  },
  cycleRunCrossTrainingMutton1993: {
    label:
      "Run vs combined cycle/run training on VO₂max and running performance (Mutton et al., 1993)",
    href: "https://pubmed.ncbi.nlm.nih.gov/8107548/",
    publisher: "PubMed / Medicine & Science in Sports & Exercise",
  },
  crossTrainingTanaka1994: {
    label:
      "Effects of cross-training — VO₂max transfer between cycling, running and swimming (Tanaka, 1994)",
    href: "https://pubmed.ncbi.nlm.nih.gov/7871294/",
    publisher: "PubMed / Sports Medicine",
  },
  cycleRunCrossTrainingMeta2026: {
    label:
      "Cross-training between running and cycling: VO₂max and running performance — systematic review & meta-analysis (Menges et al., 2026)",
    href: "https://pubmed.ncbi.nlm.nih.gov/42267259/",
    publisher: "PubMed / Frontiers in Sports and Active Living",
  },
  sleepDeprivationEnduranceLopes2023: {
    label:
      "How much does sleep deprivation impair endurance performance? — systematic review & meta-analysis (Lopes et al., 2023)",
    href: "https://pubmed.ncbi.nlm.nih.gov/36472094/",
    publisher: "PubMed / European Journal of Sport Science",
  },
  sleepDeprivationAthletesGong2024: {
    label:
      "Acute sleep deprivation and sporting performance in athletes — systematic review & meta-analysis (Gong et al., 2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/39006249/",
    publisher: "PubMed",
  },
  sleepLossPhysicalPerformanceCraven2022: {
    label:
      "Effects of acute sleep loss on physical performance — systematic & meta-analytical review (Craven et al., 2022)",
    href: "https://pubmed.ncbi.nlm.nih.gov/35708888/",
    publisher: "PubMed / Sports Medicine",
  },
  sleepExtensionAthletesMah2011: {
    label:
      "Sleep extension and athletic performance in collegiate basketball players (Mah et al., 2011)",
    href: "https://pubmed.ncbi.nlm.nih.gov/21731144/",
    publisher: "PubMed / Sleep",
  },
  sleepInjuryAdolescentMilewski2014: {
    label:
      "Chronic lack of sleep and sports injuries in adolescent athletes (Milewski et al., 2014)",
    href: "https://pubmed.ncbi.nlm.nih.gov/25028798/",
    publisher: "PubMed / Journal of Pediatric Orthopaedics",
  },
  sleepAthleticPerformanceWatson2017: {
    label: "Sleep and athletic performance — review (Watson, 2017)",
    href: "https://pubmed.ncbi.nlm.nih.gov/29135639/",
    publisher: "PubMed / Current Sports Medicine Reports",
  },
  sleepAthleteConsensusBJSM2021: {
    label:
      "Sleep and the athlete — narrative review and expert consensus recommendations (Walsh et al., 2021)",
    href: "https://bjsm.bmj.com/content/55/7/356",
    publisher: "British Journal of Sports Medicine",
  },
  sleepInterventionsAthletes2023: {
    label:
      "Impact of sleep interventions on athletic performance — systematic review (2023)",
    href: "https://pubmed.ncbi.nlm.nih.gov/37462808/",
    publisher: "PubMed",
  },
  sleepDeprivationSportsKong2025: {
    label:
      "Sleep deprivation, sports performance, and perceived exertion — systematic review & meta-analysis (Kong et al., 2025)",
    href: "https://www.frontiersin.org/journals/physiology/articles/10.3389/fphys.2025.1544286/full",
    publisher: "Frontiers in Physiology",
  },
  overreachingSleepMurphy2024: {
    label:
      "Does overreaching from endurance-based training impair sleep? — systematic review & meta-analysis (Murphy et al., 2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/38809828/",
    publisher: "PubMed / PLOS ONE",
  },
  overreachingSleepHausswirth2014: {
    label:
      "Disturbed sleep and increased illness in overreached endurance athletes (Hausswirth et al., 2014)",
    href: "https://pubmed.ncbi.nlm.nih.gov/24091995/",
    publisher: "PubMed / Medicine & Science in Sports & Exercise",
  },
  concurrentTrainingSexStatusHuiberts2024: {
    label:
      "Concurrent strength and endurance training — sex and training status meta-analysis (Huiberts, Wüst & van der Zwaard, 2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/37847373/",
    publisher: "PubMed / Sports Medicine",
  },
  taperingEnduranceWang2023: {
    label:
      "Effects of tapering on performance in endurance athletes — systematic review & meta-analysis (Wang et al., 2023)",
    href: "https://pubmed.ncbi.nlm.nih.gov/37163550/",
    publisher: "PubMed / PLOS ONE",
  },
  badmintonLungeLoadYu2020: {
    label:
      "Badminton movement and injury risk — lunges ~15% of play, impact ~2.5× body weight (Yu et al., 2020)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7648456/",
    publisher: "PMC / Sports",
  },
  giEnduranceNutritionStrategies2025: {
    label:
      "Nutritional strategies for minimizing gastrointestinal symptoms during endurance exercise — systematic review (2025)",
    href: "https://pubmed.ncbi.nlm.nih.gov/40650376/",
    publisher: "PubMed / Journal of the International Society of Sports Nutrition",
  },
  gutTrainingFeedingChallenge2023: {
    label:
      "Gut-training and feeding-challenge effects on gastrointestinal status in endurance exercise — systematic review (2023)",
    href: "https://pubmed.ncbi.nlm.nih.gov/37061651/",
    publisher: "PubMed",
  },
  returnExerciseCovid2022: {
    label:
      "Return to exercise post-COVID-19 infection — pragmatic approach (2022)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9170595/",
    publisher: "PMC / Journal of Science and Medicine in Sport",
  },
  ahaLongCovidExercise2025: {
    label:
      "Exercise intolerance and training in Long COVID — AHA scientific statement (2025)",
    href: "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001348",
    publisher: "American Heart Association / Circulation",
  },
  issnCaffeine2021: {
    label:
      "ISSN position stand: caffeine and exercise performance (2021)",
    href: "https://pubmed.ncbi.nlm.nih.gov/33388079/",
    publisher: "PubMed / Journal of the International Society of Sports Nutrition",
  },
  caffeineEnduranceRunningMeta2023: {
    label:
      "Caffeine intake and endurance running performance / time to exhaustion — systematic review & meta-analysis (2023)",
    href: "https://doi.org/10.3390/nu15010148",
    publisher: "Nutrients / MDPI",
  },
  alcoholSleepMayo: {
    label: "Alcohol and sleep — why drinking before bed backfires",
    href: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/alcohol/art-20044561",
    publisher: "Mayo Clinic",
  },
  hamstringStrainMayo: {
    label: "Hamstring injury — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/hamstring-injury/symptoms-causes/syc-20372985",
    publisher: "Mayo Clinic",
  },
  muscleStrainMayo: {
    label: "Muscle strains — diagnosis & treatment",
    href: "https://www.mayoclinic.org/diseases-conditions/muscle-strains/diagnosis-treatment/drc-20350823",
    publisher: "Mayo Clinic",
  },
  mayoMuscleCramps: {
    label: "Muscle cramp — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/muscle-cramp/symptoms-causes/syc-20350820",
    publisher: "Mayo Clinic",
  },
  mayoMuscleCrampTreatment: {
    label: "Muscle cramp — diagnosis & treatment",
    href: "https://www.mayoclinic.org/diseases-conditions/muscle-cramp/diagnosis-treatment/drc-20350822",
    publisher: "Mayo Clinic",
  },
  toenailFungusMayo: {
    label: "Nail fungus / toenail problems — overview",
    href: "https://www.mayoclinic.org/diseases-conditions/nail-fungus/symptoms-causes/syc-20352300",
    publisher: "Mayo Clinic",
  },
  marathonHeartAcuteLaily2026: {
    label:
      "Acute effects of marathon running on the heart — systematic review & meta-analysis (Laily et al., 2026)",
    href: "https://pubmed.ncbi.nlm.nih.gov/42299359/",
    publisher: "PubMed / BMJ Open Sport & Exercise Medicine",
  },
  marathonTroponinMetaLi2023: {
    label:
      "Marathon running and high-sensitivity cardiac troponin — systematic review & meta-analysis (Li et al., 2023)",
    href: "https://pubmed.ncbi.nlm.nih.gov/37248881/",
    publisher: "PubMed / Journal of Back and Musculoskeletal Rehabilitation",
  },
  bostonMarathonOrganStressMcKenna2025: {
    label:
      "Biomarkers of organ stress and injury following the Boston Marathon — sex & hydration (McKenna et al., 2025)",
    href: "https://pubmed.ncbi.nlm.nih.gov/41101781/",
    publisher: "PubMed / Journal of Applied Physiology",
  },
  marathonAkiBiomarkersMeta2025: {
    label:
      "Acute kidney injury biomarkers in marathon runners — systematic review & meta-analysis (Leucuța et al., 2025)",
    href: "https://pubmed.ncbi.nlm.nih.gov/41155766/",
    publisher: "PubMed / Medicina",
  },
  marathonEahReview2022: {
    label:
      "Exercise-associated hyponatremia in marathon runners — review (Klingert et al., 2022)",
    href: "https://pubmed.ncbi.nlm.nih.gov/36431252/",
    publisher: "PubMed / Journal of Clinical Medicine",
  },
  bostonEahAlmond2005: {
    label:
      "Hyponatremia among runners in the Boston Marathon (Almond et al., 2005)",
    href: "https://pubmed.ncbi.nlm.nih.gov/15814880/",
    publisher: "PubMed / New England Journal of Medicine",
  },
  vaporflyEconomyHoogkamer2018: {
    label:
      "Energetic cost of marathon racing shoes — prototype carbon-plate shoes (~4% savings) (Hoogkamer et al., 2018)",
    href: "https://pubmed.ncbi.nlm.nih.gov/29143929/",
    publisher: "PubMed / Sports Medicine",
  },
  carbonPlateBiomechanicsHoogkamer2019: {
    label:
      "Biomechanics of competitive male runners in three marathon racing shoes (Hoogkamer, Kipp & Kram, 2019)",
    href: "https://pubmed.ncbi.nlm.nih.gov/30460454/",
    publisher: "PubMed / Sports Medicine",
  },
  carbonPlateMetaFrontiers2025: {
    label:
      "Metabolic effects of carbon-plated running shoes — systematic review & meta-analysis (~2–3% lower demand) (2025)",
    href: "https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2025.1710224/full",
    publisher: "Frontiers in Sports and Active Living",
  },
  bendingStiffnessReview2021: {
    label:
      "Energetics and biomechanics of increased longitudinal bending stiffness — narrative review (2021)",
    href: "https://pubmed.ncbi.nlm.nih.gov/33830444/",
    publisher: "PubMed / Sports Medicine",
  },
  carbonPlateNavicularTenforde2023: {
    label:
      "Bone stress injuries in runners using carbon-fiber plate footwear — navicular case series (Tenforde et al., 2023)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10356879/",
    publisher: "PMC / Sports Medicine",
  },
  aftEversionFootwearScience2024: {
    label:
      "Injury- and performance-related biomechanics in advanced footwear technology vs minimalist shoes (2024)",
    href: "https://doi.org/10.1080/19424280.2024.2327317",
    publisher: "Footwear Science",
  },
  outsideSuperShoeInjuries: {
    label:
      "Bone stress injuries in runners using carbon-plated shoes — case series (Tenforde et al., 2023)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10356879/",
    publisher: "PMC / Sports Medicine",
  },
  runnersWorldWaShoeRules: {
    label: "World Athletics Book of Rules — athletic shoe regulations",
    href: "https://worldathletics.org/about-iaaf/documents/book-of-rules",
    publisher: "World Athletics",
  },
  runningWarehouseWhoSuperShoes: {
    label:
      "A comparison of the energetic cost of running in marathon racing shoes (Hoogkamer et al., 2018)",
    href: "https://pubmed.ncbi.nlm.nih.gov/29243931/",
    publisher: "PubMed / Sports Medicine",
  },
  wirecutterCasualSuperShoes: {
    label:
      "Effects of advanced footwear technology on running economy and endurance performance — systematic review & meta-analysis (2025)",
    href: "https://doi.org/10.1055/a-2637-7283",
    publisher: "International Journal of Sports Medicine",
  },
  mortonsShoeOrthoticsColo2020: {
    label:
      "Shoe modifications and orthotics for Civinini-Morton syndrome — state of the art (Colò et al., 2020)",
    href: "https://doi.org/10.23750/abm.v91i4-s.9713",
    publisher: "Acta Biomedica",
  },
  mortonsNonsurgicalMatthews2019: {
    label:
      "Non-surgical treatments for Morton's neuroma — systematic review (Matthews et al., 2019)",
    href: "https://pubmed.ncbi.nlm.nih.gov/31718949/",
    publisher: "PubMed / Foot and Ankle Surgery",
  },
  mortonsInjectionNeurolysisNeurectomyLu2021: {
    label:
      "Injection, neurolysis, or neurectomy for Morton's neuroma — meta-analysis (Lu et al., 2021)",
    href: "https://pubmed.ncbi.nlm.nih.gov/32056015/",
    publisher: "PubMed / Acta Neurochirurgica",
  },
  mortonsUltrasoundGuidedKlontzas2021: {
    label: "Ultrasound-guided treatment of Morton's neuroma (Klontzas et al., 2021)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8264811/",
    publisher: "Journal of Ultrasonography / PMC",
  },
  mortonsCustomInsolesOliveira2019: {
    label:
      "Customized insoles for Morton's neuroma — randomized double-blind trial (de Oliveira et al., 2019)",
    href: "https://doi.org/10.1177/0269215519873949",
    publisher: "Clinical Rehabilitation",
  },
  exerciseWeightLossOverview2020: {
    label:
      "Exercise training for weight loss in adults with overweight or obesity — overview of systematic reviews (Bellicha et al., 2020)",
    href: "https://doi.org/10.1111/obr.13256",
    publisher: "Obesity Reviews",
  },
  exerciseCardiometabolicOverweight2021: {
    label:
      "Comparative efficacy of 5 exercise types on cardiometabolic health in overweight adults — network meta-analysis (Luo et al., 2021)",
    href: "https://www.ahajournals.org/doi/10.1161/CIRCOUTCOMES.121.008243",
    publisher: "Circulation: Cardiovascular Quality and Outcomes",
  },
  intermittentFastingExerciseMeta2025: {
    label:
      "Intermittent fasting and calorie restriction on exercise performance — systematic review and meta-analysis (2025)",
    href: "https://pubmed.ncbi.nlm.nih.gov/40573103/",
    publisher: "PubMed / Nutrients",
  },
  adaStandardsPhysicalActivity2025: {
    label:
      "Standards of Care in Diabetes 2025 — physical activity recommendations",
    href: "https://diabetesjournals.org/care/article/48/Supplement_1/S86/157563/5-Facilitating-Positive-Health-Behaviors-and-Well",
    publisher: "Diabetes Care / American Diabetes Association",
  },
  ahaAccHypertensionGuideline2025: {
    label:
      "2025 AHA/ACC guideline for prevention and management of high blood pressure in adults",
    href: "https://doi.org/10.1161/cir.0000000000001356",
    publisher: "Circulation / AHA & ACC",
  },
  plantarFasciitisAthletesSystematicReview2017: {
    label:
      "Plantar fasciitis in athletes — diagnostic and treatment strategies, systematic review (Lareau et al., 2017)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5505577/",
    publisher: "PMC / Muscles, Ligaments and Tendons Journal",
  },
  plantarFasciitisSystematicReviews2021: {
    label:
      "Systematic review of systematic reviews on plantar fasciitis epidemiology, evaluation, and treatment (Rhim et al., 2021)",
    href: "https://doi.org/10.3390/life11121287",
    publisher: "Life (Basel)",
  },
  mtssTreatmentSystematicReview2013: {
    label:
      "Treatment of medial tibial stress syndrome — systematic review (Winters et al., 2013)",
    href: "https://pubmed.ncbi.nlm.nih.gov/23979968/",
    publisher: "PubMed / Sports Medicine",
  },
  mtssNoviceRunnersSystematicReview2020: {
    label:
      "Medial tibial stress syndrome in novice and recreational runners — systematic review (2020)",
    href: "https://pubmed.ncbi.nlm.nih.gov/33066291/",
    publisher: "PubMed",
  },
  patellofemoralPainBestPractice2024: {
    label:
      "Best practice guide for patellofemoral pain — systematic review synthesis (Collins et al., 2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/39401870/",
    publisher: "PubMed / British Journal of Sports Medicine",
  },
  patellofemoralPainAdjunctBJSM2024: {
    label:
      "Adjunct treatments with exercise for patellofemoral pain — systematic review and meta-analysis (2024)",
    href: "https://doi.org/10.1136/bjsports-2024-108145",
    publisher: "British Journal of Sports Medicine",
  },
  itbsConservativeRunnersSystematicReview2024: {
    label:
      "Conservative treatment for iliotibial band syndrome in runners — systematic review (2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/39247485/",
    publisher: "PubMed",
  },
  ironDeficiencyCollegiateAthletes2024: {
    label:
      "Global prevalence of iron deficiency in collegiate athletes — systematic review and meta-analysis (2024)",
    href: "https://doi.org/10.1002/pbc.31415",
    publisher: "Pediatric Blood & Cancer",
  },
  ironStatusPhysicalPerformance2023: {
    label:
      "Iron status and physical performance in athletes — systematic review (Solberg & Reikvam, 2023)",
    href: "https://doi.org/10.3390/life13102007",
    publisher: "Life (Basel)",
  },
  ironSupplementationAthletesMeta2024: {
    label:
      "Effects of oral iron supplementation on blood iron status in athletes — systematic review and meta-analysis (2024)",
    href: "https://doi.org/10.1007/s40279-024-01992-8",
    publisher: "Sports Medicine",
  },
  ironDeficiencyAthletesPrevention2024: {
    label: "Iron — fact sheet for health professionals",
    href: "https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/",
    publisher: "NIH Office of Dietary Supplements",
  },
  aclReturnToRunningScoping2018: {
    label:
      "Criteria for return to running after ACL reconstruction — scoping review (Rambaud et al., 2018)",
    href: "https://doi.org/10.1136/bjsports-2017-098602",
    publisher: "British Journal of Sports Medicine",
  },
  aspetarAclRehabGuideline2023: {
    label:
      "Aspetar clinical practice guideline on rehabilitation after anterior cruciate ligament reconstruction (Kotsifaki et al., 2023)",
    href: "https://doi.org/10.1136/bjsports-2022-106495",
    publisher: "British Journal of Sports Medicine",
  },
  aclReturnToSportSystematic2022: {
    label:
      "Return to sport after ACL reconstruction requires multifactorial readiness testing — systematic review (2022)",
    href: "https://doi.org/10.1016/j.arthro.2022.06.015",
    publisher: "Arthroscopy",
  },
  returnToSportAclReview2025: {
    label:
      "Return to sport following ACL reconstruction — narrative review (2025)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12446172/",
    publisher: "PMC",
  },
  acogPhysicalActivityPregnancy2020: {
    label:
      "Physical Activity and Exercise During Pregnancy and the Postpartum Period — ACOG Committee Opinion No. 804 (2020)",
    href: "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2020/04/physical-activity-and-exercise-during-pregnancy-and-the-postpartum-period",
    publisher: "ACOG",
  },
  hormonalContraceptiveStrengthAdaptations2024: {
    label:
      "Hormonal contraceptive use and skeletal muscle hypertrophy, power and strength adaptations to resistance training — systematic review and meta-analysis (2024)",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10798924/",
    publisher: "PMC",
  },
  combinedHormonalContraceptiveMusculoskeletalBJSM2023: {
    label:
      "Combined hormonal contraceptive use and musculoskeletal conditions or injuries — systematic review (BJSM, 2023)",
    href: "https://doi.org/10.1136/bjsports-2022-106519",
    publisher: "British Journal of Sports Medicine",
  },
  hormonalContraceptiveAthleticPerformance2020: {
    label:
      "The effects of oral contraceptives on exercise performance in women — systematic review and meta-analysis (Elliott-Sale et al., 2020)",
    href: "https://pubmed.ncbi.nlm.nih.gov/32378033/",
    publisher: "PubMed / Sports Medicine",
  },
  overtrainingSystematicReview2022: {
    label:
      "Overtraining syndrome symptoms and diagnosis in athletes: where is the research? — systematic review (Weakley et al., 2022)",
    href: "https://doi.org/10.1123/ijspp.2021-0448",
    publisher: "International Journal of Sports Physiology and Performance",
  },
  overtrainingScopingReview2021: {
    label:
      "Diagnosing overtraining syndrome — scoping review (2022)",
    href: "https://doi.org/10.1177/19417381211044739",
    publisher: "Sports Health",
  },
  overtrainingUnderstanding2024: {
    label: "Overtraining syndrome — symptoms, causes, and treatment",
    href: "https://my.clevelandclinic.org/health/diseases/overtraining-syndrome",
    publisher: "Cleveland Clinic",
  },
  ecssAcsmOvertrainingConsensus2012: {
    label:
      "Prevention, diagnosis and treatment of the overtraining syndrome — ECSS/ACSM joint consensus statement (2012)",
    href: "https://doi.org/10.1249/MSS.0b013e318279a10a",
    publisher: "Medicine & Science in Sports & Exercise",
  },
  exerciseRelatedTransientAbdominalPain2014: {
    label:
      "Exercise-related transient abdominal pain (ETAP) — review (Morton & Callister, 2015)",
    href: "https://doi.org/10.1007/s40279-014-0245-z",
    publisher: "Sports Medicine",
  },
  airPollutionPhysicalActivity2024: {
    label:
      "The trade-off between air pollution exposure and physical activity — review (2024)",
    href: "https://doi.org/10.1016/j.eehl.2024.01.012",
    publisher: "Eco-Environment & Health",
  },
  whoAirPollutionPersonalActions2024: {
    label:
      "Personal-level actions to reduce air pollution exposure — WHO European Region (2024)",
    href: "https://www.who.int/denmark/publications/m/item/personal-level-actions-to-reduce-air-pollution-exposure",
    publisher: "World Health Organization",
  },
  acsmAirQualityOutdoorExercise: {
    label: "Air quality and outdoor exercise — ACSM",
    href: "https://acsm.org/air-quality-and-outdoor-exercise/",
    publisher: "American College of Sports Medicine",
  },
  airPollutionSportsPerformance2025: {
    label:
      "Air pollution and its effects on sports and exercise performance — review (2025)",
    href: "https://doi.org/10.1249/JSR.0000000000001241",
    publisher: "Current Sports Medicine Reports",
  },
  sportsBraPhysicalActivityMeta2024: {
    label:
      "The impact of breasts and bras on physical activity amongst women and girls — systematic review and meta-analysis (2024)",
    href: "https://doi.org/10.53646/cdp9k364",
    publisher: "Journal of Women's Sports Medicine",
  },
  breastSupportBiomechanics2020: {
    label:
      "Biomechanics of breast support for active women (McGhee & Steele, 2020)",
    href: "https://doi.org/10.1249/JES.0000000000000221",
    publisher: "Exercise and Sport Sciences Reviews",
  },
  delayedOnsetMuscleSoreness: {
    label: "Delayed onset muscle soreness (DOMS)",
    href: "https://my.clevelandclinic.org/health/diseases/delayed-onset-muscle-soreness",
    publisher: "Cleveland Clinic",
  },
  ankleSprainMayo: {
    label: "Sprained ankle — diagnosis & treatment",
    href: "https://www.mayoclinic.org/diseases-conditions/sprained-ankle/diagnosis-treatment/drc-20353231",
    publisher: "Mayo Clinic",
  },
  piriformisCleveland: {
    label: "Piriformis syndrome",
    href: "https://my.clevelandclinic.org/health/diseases/23495-piriformis-syndrome",
    publisher: "Cleveland Clinic",
  },
  trochantericBursitisMayo: {
    label: "Trochanteric bursitis / hip bursitis — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/bursitis/symptoms-causes/syc-20353242",
    publisher: "Mayo Clinic",
  },
  creatineNIH: {
    label: "Creatine — dietary supplement fact sheet",
    href: "https://ods.od.nih.gov/factsheets/Creatine-HealthProfessional/",
    publisher: "NIH Office of Dietary Supplements",
  },
  postpartumReturnToRunGoom2019: {
    label:
      "Returning to running postnatal — guideline for medical, health and fitness professionals (Goom, Donnelly, and Brockwell, 2019)",
    href: "https://www.absolute.physio/wp-content/uploads/2019/09/returning-to-running-postnatal-guidelines.pdf",
    publisher: "Postnatal return-to-running guideline",
  },
  postpartumReturnToRunChristopher2024: {
    label:
      "Return-to-running readiness after childbirth — international Delphi consensus (Christopher et al., 2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/38148108/",
    publisher: "PubMed / British Journal of Sports Medicine",
  },
  postpartumReturnToRunDeering2024: {
    label:
      "Designing a postpartum return-to-running programme — international Delphi consensus (Deering et al., 2024)",
    href: "https://doi.org/10.1136/bjsports-2023-107490",
    publisher: "British Journal of Sports Medicine",
  },
  cdcHeatPrevention: {
    label: "Heat and your health — stay cool, hydrate, and know the symptoms",
    href: "https://www.cdc.gov/heat-health/about/index.html",
    publisher: "Centers for Disease Control and Prevention (CDC)",
  },
  cdcHypothermiaFrostbite: {
    label: "Prevent hypothermia and frostbite",
    href: "https://www.cdc.gov/winter-weather/prevention/index.html",
    publisher: "Centers for Disease Control and Prevention (CDC)",
  },
  mayoFrostbite: {
    label: "Frostbite — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/frostbite/symptoms-causes/syc-20372656",
    publisher: "Mayo Clinic",
  },
  mayoHypothermia: {
    label: "Hypothermia — symptoms & causes",
    href: "https://www.mayoclinic.org/diseases-conditions/hypothermia/symptoms-causes/syc-20352682",
    publisher: "Mayo Clinic",
  },
  nwsWindChill: {
    label: "Wind chill chart and cold weather safety",
    href: "https://www.weather.gov/safety/cold-wind-chill-chart",
    publisher: "National Weather Service",
  },
  clevelandJoggersNipple: {
    label: "Jogger's nipple — what it is and how to prevent it",
    href: "https://health.clevelandclinic.org/whats-joggers-nipple-and-how-can-you-avoid-it",
    publisher: "Cleveland Clinic",
  },
  rwBeginnerGear2025: {
    label: "The best running gear for beginners (2025 tester picks)",
    href: "https://www.runnersworld.com/beginner/g63250285/best-running-gear-for-beginners/",
    publisher: "Runner's World",
  },
  rwSummerGear2026: {
    label: "The best summer running gear of 2026",
    href: "https://www.runnersworld.com/gear/a26977933/summer-running-gear/",
    publisher: "Runner's World",
  },
  rwRunningShorts2026: {
    label: "The best running shorts of 2026",
    href: "https://www.runnersworld.com/gear/a22749888/running-shorts/",
    publisher: "Runner's World",
  },
  rwWinterShoes2025: {
    label: "The best winter running shoes of 2025",
    href: "https://www.runnersworld.com/gear/a20865467/best-winter-running-shoes/",
    publisher: "Runner's World",
  },
  outsideRunningShirts2026: {
    label: "The best running shirts for men (2026 lab and street tested)",
    href: "https://www.outsideonline.com/outdoor-gear/clothing-apparel/best-running-shirts-for-men/",
    publisher: "Outside",
  },
  fleetFeetSummer2026: {
    label: "Summer running guide — hot-weather gear",
    href: "https://www.fleetfeet.com/running-clothes-buyers-guide/best-summer-running-gear",
    publisher: "Fleet Feet",
  },
  irunfarRainJackets2026: {
    label: "Best running rain jackets of 2026",
    href: "https://www.irunfar.com/best-running-rain-jacket",
    publisher: "iRunFar",
  },
  irunfarTraction2026: {
    label: "Best winter running traction devices of 2026",
    href: "https://www.irunfar.com/best-winter-running-traction-devices",
    publisher: "iRunFar",
  },
  irunfarSportsBras2026: {
    label: "Best sports bras for running of 2026",
    href: "https://www.irunfar.com/best-sports-bra-for-running",
    publisher: "iRunFar",
  },
  nhsCouchTo5k: {
    label: "Get running with Couch to 5K",
    href: "https://www.nhs.uk/better-health/get-active/get-running-with-couch-to-5k/",
    publisher: "NHS",
  },
  higdonTrainingPrograms: {
    label: "Hal Higdon training programs",
    href: "https://www.halhigdon.com/training/",
    publisher: "Hal Higdon",
  },
  jackDanielsVdot: {
    label: "Jack Daniels VDOT training system",
    href: "https://www.vdoto2.com/",
    publisher: "VDOT O2 (Jack Daniels)",
  },
  mujikaPadillaDetraining2000a: {
    label:
      "Detraining: loss of training-induced adaptations. Part I, short term (Mujika & Padilla, 2000)",
    href: "https://pubmed.ncbi.nlm.nih.gov/10966148/",
    publisher: "PubMed / Sports Medicine",
  },
  mujikaPadillaDetraining2000b: {
    label:
      "Detraining: loss of training-induced adaptations. Part II, long term (Mujika & Padilla, 2000)",
    href: "https://pubmed.ncbi.nlm.nih.gov/10999420/",
    publisher: "PubMed / Sports Medicine",
  },
  zhengDetrainingVo2max2022: {
    label:
      "Short- and long-term detraining and VO₂max in athletes — systematic review & meta-analysis (Zheng et al., 2022)",
    href: "https://pubmed.ncbi.nlm.nih.gov/36017396/",
    publisher: "PubMed / BioMed Research International",
  },
  hicksonFrequency1981: {
    label:
      "Reduced training frequencies and maintenance of aerobic power (Hickson & Rosenkoetter, 1981)",
    href: "https://pubmed.ncbi.nlm.nih.gov/7219129/",
    publisher: "PubMed / Medicine & Science in Sports & Exercise",
  },
  hicksonDuration1982: {
    label:
      "Reduced training duration, aerobic power, and long-term endurance (Hickson et al., 1982)",
    href: "https://pubmed.ncbi.nlm.nih.gov/6214534/",
    publisher: "PubMed / Journal of Applied Physiology",
  },
  spieringMinimalDose2021: {
    label:
      "Minimal exercise dose to maintain endurance and strength (Spiering, Mujika, Sharp & Foulis, 2021)",
    href: "https://pubmed.ncbi.nlm.nih.gov/33629972/",
    publisher: "PubMed / Journal of Strength and Conditioning Research",
  },
  acsmColdInjury2006: {
    label:
      "ACSM position stand: prevention of cold injuries during exercise (Castellani et al., 2006)",
    href: "https://pubmed.ncbi.nlm.nih.gov/17095937/",
    publisher: "PubMed / Medicine & Science in Sports & Exercise",
  },
  acsmColdInjuryConsensus2021: {
    label:
      "ACSM expert consensus: injury prevention during cold-weather exercise (2021)",
    href: "https://journals.lww.com/acsm-csmr/fulltext/2021/11000/acsm_expert_consensus_statement__injury_prevention.11.aspx",
    publisher: "Current Sports Medicine Reports",
  },
  ahaColdWeatherHeart: {
    label: "Cold weather and cardiovascular disease",
    href: "https://www.heart.org/en/health-topics/consumer-healthcare/what-is-cardiovascular-disease/cold-weather-and-cardiovascular-disease",
    publisher: "American Heart Association",
  },
  ahaActiveInCold: {
    label: "How to stay active in cold weather",
    href: "https://www.heart.org/en/healthy-living/exercise-and-physical-activity/getting-active/how-to-stay-active-in-cold-weather",
    publisher: "American Heart Association",
  },
  rwColdWeatherClothing: {
    label: "What to wear for cold-weather training",
    href: "https://www.runnersworld.com/gear/a20858978/what-to-wear-for-cold-weather-training/",
    publisher: "Runner's World",
  },
  rwOffSeasonWinter2025: {
    label: "How to train through the off-season (Leicht, Runner's World, 2025)",
    href: "https://www.runnersworld.com/training/a69633858/how-to-train-off-season/",
    publisher: "Runner's World",
  },
  rwIndoorWorkoutsRunners: {
    label: "Indoor workouts for runners when the weather wins",
    href: "https://www.runnersworld.com/uk/training/cross-training/a46421774/runner-indoor-workouts/",
    publisher: "Runner's World",
  },
  rwDesLindenDurability2026: {
    label: "Des Linden on durability, including treadmill work in a Michigan winter (2026)",
    href: "https://www.runnersworld.com/training/a71462867/des-linden-fatigue-resistance-durability/",
    publisher: "Runner's World",
  },
  rwMollyHuddleForm2020: {
    label: "Molly Huddle on glutes, hip mobility, and the positions running actually uses (2020)",
    href: "https://www.runnersworld.com/training/a32630591/molly-huddle-improve-your-running-form/",
    publisher: "Runner's World",
  },
  fleetFeetHuddleWinter: {
    label: "How Molly Huddle stays motivated to train through winter",
    href: "https://www.fleetfeet.com/blog/how-pro-runner-molly-huddle-stays-motivated-to-train-through-winter",
    publisher: "Fleet Feet",
  },
  shalaneFlanaganRoutineAbc2018: {
    label: "Shalane Flanagan on strength, core work, and a daily stretch routine (2018)",
    href: "https://abcnews.com/GMA/Wellness/elite-boston-marathon-contender-shalane-flanagan-shares-morning/story?id=54423293",
    publisher: "ABC News",
  },
  clevelandRhabdomyolysis: {
    label: "Rhabdomyolysis: symptoms, causes, and treatments",
    href: "https://my.clevelandclinic.org/health/diseases/21184-rhabdomyolysis",
    publisher: "Cleveland Clinic",
  },
  clevelandCreatineKinase: {
    label: "Creatine kinase (CK) test",
    href: "https://my.clevelandclinic.org/health/diagnostics/22692-creatine-kinase-ck",
    publisher: "Cleveland Clinic",
  },
  wvuRhabdoAthletes2026: {
    label: "Rhabdomyolysis in athletes",
    href: "https://wvumedicine.org/news/article/wvu-medicine/expert-insights/news-of-note-rhabdomyolysis-in-athletes/",
    publisher: "WVU Medicine — Bethany Pellegrino, MD",
  },
  nbcRachelApaRhabdo: {
    label: "What to know about rhabdo after a New York City Marathon death",
    href: "https://www.nbcnews.com/health/health-news/rhabdomyolysis-symptoms-treatment-nyc-marathon-runner-death-what-know-rcna607262",
    publisher: "NBC News",
  },
  cbsRachelApaRhabdo: {
    label: "NYC marathoner and rhabdomyolysis, as described by her father",
    href: "https://www.cbsnews.com/news/nyc-marathon-runner-rhabdomyolysis-death-condition/",
    publisher: "CBS News",
  },
  usaTodayAnthonyEllis: {
    label: "Philadelphia Marathon runner dies; family cites rhabdomyolysis",
    href: "https://www.usatoday.com/story/sports/2026/12/01/philadelphia-marathon-runner-anthony-ellis-dies-rhabdomyolysis/93029692007/",
    publisher: "USA Today",
  },
  straitsTimesSpinRhabdo: {
    label: "When a workout becomes a medical emergency: spin class and rhabdomyolysis",
    href: "https://www.straitstimes.com/singapore/health/when-a-workout-becomes-a-medical-emergency-the-rise-of-rhabdomyolysis",
    publisher: "The Straits Times",
  },
  cbcRhabdoIncrease: {
    label: "Exercise-induced rhabdomyolysis after a first spin class",
    href: "https://www.cbc.ca/news/health/rhabdo-exercise-induced-illness-9.7155169",
    publisher: "CBC News",
  },
  athleticBusinessFrenshipRhabdo: {
    label: "High school football players treated for rhabdomyolysis symptoms",
    href: "https://www.athleticbusiness.com/operations/safety-security/article/16542118/studentathletes-hospitalized-with-rhabdo-symptoms-following-offseason-football-workout",
    publisher: "Athletic Business",
  },
  tuftsLacrosseRhabdoInvestigation: {
    label: "Tufts men's lacrosse offseason workout investigation",
    href: "https://www.usalacrosse.com/magazine/college/men/tufts-shares-summary-investigation-mens-lacrosse-offseason-workouts",
    publisher: "USA Lacrosse",
  },
  tuftsDailyRhabdoInvestigation: {
    label: "Investigation into the Tufts lacrosse rhabdomyolysis hospitalizations",
    href: "https://www.tuftsdaily.com/article/2025/02/investigation-into-lacrosse-rhabdo-hospitalizations-released-by-administration",
    publisher: "The Tufts Daily",
  },
  nejmSickleCellTraitRhabdo: {
    label: "Sickle cell trait, exertional rhabdomyolysis, and mortality among U.S. Army soldiers",
    href: "https://www.nejm.org/doi/full/10.1056/NEJMoa1516257",
    publisher: "New England Journal of Medicine",
  },
} satisfies Record<string, BlogSource>;
