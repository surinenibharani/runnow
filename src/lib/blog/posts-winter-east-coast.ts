import type { BlogPost } from "./types";
import { SOURCES } from "./sources";

const AUTHOR = "B";

/**
 * East Coast winter after fall race season.
 * Live at 7:00 AM Eastern on publishedAt.
 */
export const winterEastCoastPosts: BlogPost[] = [
  {
    slug: "winter-east-coast-after-race-season",
    metaTitle: "East Coast Winter After Race Season: What Actually Helps",
    title:
      "After the Fall Races: What to Do on the East Coast So Next Season Still Works",
    excerpt:
      "Just finished a first 5K, a half, or a marathon — or coming back after time off? Keep the engine warm without an ice injury. Walk-run counts. Indoor miles count.",
    category: "Training",
    author: AUTHOR,
    publishedAt: "2026-11-16",
    readTime: "12 min",
    relatedSlugs: [
      "cold-weather-running-hub",
      "off-season-between-training-plans",
      "treadmill-indoor-winter-running",
      "importance-of-cross-training",
      "cross-training-swim-elliptical-aqua-jog",
      "bodyweight-strength-for-runners",
      "running-in-bad-weather",
      "night-running-safety",
      "weather-running-gear-tops-bottoms-shoes",
      "comeback-after-running-break",
    ],
    closingQuestion:
      "After your fall race, what did you actually keep through winter — and what did you wish you had started before the sidewalks froze?",
    howTo: {
      name: "How to train through an East Coast winter after race season",
      description:
        "Recover from the fall race, run outside only when the surface and wind chill are honest, and keep strength plus a little intensity for spring.",
      steps: [
        {
          name: "Downshift before you maintain",
          text: "Give a 5K a few easy days, a half an easier week or two, and a marathon longer. Walk, sleep, and eat. Do not start the next build the morning after the race.",
        },
        {
          name: "Run outside only on honest days",
          text: "Prefer a clear afternoon over a dark dawn. Use the feels-like temperature, dress so the first minutes are slightly cool, and judge pace by effort.",
        },
        {
          name: "Stay in when ice or wind chill wins",
          text: "Skip untreated ice, storms, and wind chills near the 30-minute frostbite range. Use the treadmill, bike, or elliptical instead of making the miles up later.",
        },
        {
          name: "Keep the work that transfers to spring",
          text: "Lift twice a week, keep one short dose of quicker running on a safe surface, and keep one longer easy effort so two-hour durability does not disappear.",
        },
      ],
    },
    sources: [
      SOURCES.mujikaPadillaDetraining2000a,
      SOURCES.mujikaPadillaDetraining2000b,
      SOURCES.zhengDetrainingVo2max2022,
      SOURCES.hicksonFrequency1981,
      SOURCES.hicksonDuration1982,
      SOURCES.spieringMinimalDose2021,
      SOURCES.crossTrainingTanaka1994,
      SOURCES.cycleRunCrossTrainingMutton1993,
      SOURCES.strengthTrainingRunningEconomyBlagrove2018,
      SOURCES.strengthTrainingRunningEconomyLlanos2024,
      SOURCES.exerciseInjuryPreventionLauersen2014,
      SOURCES.acsmColdInjury2006,
      SOURCES.acsmColdInjuryConsensus2021,
      SOURCES.nwsWindChill,
      SOURCES.cdcHypothermiaFrostbite,
      SOURCES.ahaColdWeatherHeart,
      SOURCES.ahaActiveInCold,
      SOURCES.exerciseInducedAsthma,
      SOURCES.rwColdWeatherClothing,
      SOURCES.physicalActivityGuidelinesUS,
      SOURCES.preParticipationScreening,
    ],
    faq: [
      {
        question: "Will I lose all my fitness if I barely run until March?",
        answer:
          "You lose some aerobic fitness if you stop, and more if the stop lasts the whole winter. Strength fades more slowly. A smaller plan — a little real effort, one longer easy session, two strength days — holds more than the couch, and it will not hold a marathon-length long run by itself. The ranges from the detraining reviews are in the optional notes at the bottom. You can skip them.",
      },
      {
        question: "How cold is too cold to run outside on the East Coast?",
        answer:
          "There is no single cutoff. Most cold-weather exercise is safe with the right clothes, wind plan, and dry layers. On the I-95 corridor the usual reason to skip the outdoor run is ice, not frostbite. A 34°F morning after rain is often more dangerous than a dry afternoon in the 20s. The wind-chill lines where exposed skin can freeze are in the optional notes at the bottom. You can skip them.",
      },
      {
        question: "Is the treadmill a real run in the off-season?",
        answer:
          "Yes for the heart and the legs, with one limit: the belt does not teach you to land on a cambered, dark, possibly icy sidewalk. Use it when the surface outside is a bad idea. Keep most treadmill days easy, and save any harder piece for the belt rather than a glazed road. Details are in the indoor winter guide.",
      },
      {
        question: "Should I keep doing speedwork after the goal race?",
        answer:
          "Not the week you finish, and not on ice. After the downshift, one short dose of quicker running — strides, or a few comfortably hard minutes on a clear path or treadmill — is enough to protect fitness. That is not a track workout in a nor'easter. Keep one longer easy session too. Very short work does not fully protect a two-hour effort. The studies behind that split are in the notes.",
      },
      {
        question: "I have a spring half or Boston. When does training start again?",
        answer:
          "Recover from the fall race first. A November marathon does not lead into a hard build the next Monday. Boston is Patriots' Day, the third Monday in April, so the serious build is a winter project — after the downshift, not instead of it. A spring 10K or half has more room. Open a plan when sleep, soreness, and motivation have caught up, and start earlier in the plan than ego suggests if the fall block emptied you.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "**Educational only — not medical advice.** Chest pain, pressure, fainting, sudden shortness of breath, wheezing that does not settle, confusion, or a fall that leaves focal bone pain need clinical care. People with heart disease, asthma, or another condition that changes how they handle cold should follow their own clinician's plan before treating a blog as clearance.",
          "Whether you just finished your first 5K, a half, or a marathon — or you're coming back after time off — the goal is the same: keep the engine warm without collecting an ice injury. Walk-run still counts. Indoor miles still count.",
          "Fall road racing on the East Coast runs from mid-October into November: Marine Corps, New York, the Philadelphia Marathon, half, and 8K, Atlantic City, and the other start lines people actually train for. Then the daylight shrinks, the freeze-thaw cycle starts, and a lot of good runners disappear until the first warm Saturday in March.",
          "Hibernating feels logical. It is also how April becomes a six-week panic. The useful winter is smaller than race season. It is picky about which days deserve shoes, and it is fine if some of those days are a walk.",
        ],
      },
      {
        id: "first-weeks",
        heading: "The first job is finishing the season you just ran",
        paragraphs: [
          "There is no rule of one rest day per mile raced. Stopping costs aerobic fitness. A reduced plan costs less than stopping. The week after a goal race is a downshift, then a maintenance winter — not a second peak, and not a couch until the forsythia. The numbers behind that are in the notes at the bottom.",
          "A 5K can be a few easy days. A half wants an easier week or two. A marathon wants longer. Sleep, eat, and walk. If something hurts in a way that is not ordinary soreness, treat that before you 'stay in shape.' The between-plans guide has the general shape; this post is what that shape looks like once the East Coast actually gets cold.",
        ],
        list: [
          "Let the goal race be over before you sign up for the next one out of adrenaline",
          "Keep blood moving with walks, an easy spin, or a short treadmill jog if legs allow",
          "Strength can wait a few days if tissues are angry; it should not wait until March",
          "Protect sleep the way you protected the long run ([sleep and recovery](/blog/sleep-recovery-for-runners))",
        ],
        cta: {
          text: "Off-season between training plans",
          href: "/blog/off-season-between-training-plans",
        },
      },
      {
        id: "east-coast",
        heading: "What East Coast winter actually threatens",
        paragraphs: [
          "From northern New England down the I-95 corridor, winter is not one climate. A January afternoon in Washington is a different sport from a January morning in Portland, Maine, or Burlington.",
          "The shared problems are the same: early dark, wind off the ocean or a river, and pavement that melts at lunch and freezes by dinner.",
          "Around the winter solstice, Boston through Washington has roughly nine to nine and a half hours of daylight, and sunset is mid-afternoon. The coldest, slickest hour is often near sunrise, after the overnight refreeze. The warmest part of a clear day is typically mid-afternoon.",
          "If you have a choice, that later window is usually the outdoor run. If your only window is dark, the night-running rules apply, and ice plus darkness is a reason to stay in.",
          "Use the feels-like temperature, not only the number on a bank sign. Frostbite needs the air itself below freezing. Above freezing, wind and wet clothes can still drop your core temperature. The chart values are in the optional notes at the bottom.",
          "On this coast, the injury that ends more winters is a fall. Black ice does not care that the sign says 34°F. Traction devices help on packed snow. They do not turn glare ice into a workout.",
          "If the sidewalk is a rink, the treadmill is the training decision. Layering, cotton, and shoe rules live in the [cold-weather hub](/blog/cold-weather-running-hub) and the [gear guide](/blog/weather-running-gear-tops-bottoms-shoes).",
        ],
      },
      {
        id: "decide",
        heading: "Quick decision guide",
        paragraphs: [
          "When the forecast is messy, use this before you debate the workout.",
        ],
        subsections: [
          {
            heading: "Pick one. Then stop negotiating.",
            table: {
              columns: ["If this is true", "Do this"],
              rows: [
                [
                  "Clear sidewalk and a reasonable wind chill",
                  "Outdoor easy run, or a walk-run",
                ],
                [
                  "Ice, a storm, or very low visibility",
                  "Treadmill, bike, or strength",
                ],
                ["You feel off or sick", "Rest"],
              ],
            },
          },
        ],
      },
      {
        id: "when-to-run",
        heading: "If you feel like running, here is when",
        paragraphs: [
          "Wanting the run is useful information. It is not a weather report. Go outside when the surface is honest, you can see it, and the wind chill is nowhere near frostbite territory for the time you will be out.",
        ],
        list: [
          "Prefer a clear afternoon over a dark dawn when both are available",
          "Read the forecast's 'feels like,' not only the air temperature, especially on the water",
          "Dress so the first few minutes feel a little cool — you will heat up",
          "Dress for air about 10–20°F warmer than it is. If the wind chill is colder, use that number instead",
          "Short easy run, or you stay cold: add about 10–15°F, which means wear more. Long run, or you heat up fast: add about 20°F. It is a coaching guess. The source is in the optional notes",
          "Skip cotton next to the skin. Once it is wet, it stays wet",
          "Cover ears, nose, fingers, and toes. Those are the parts that freeze. A light layer you can vent beats a parka you sweat through",
          "Run by effort. Cold, clothes, and cautious footing make summer pace feel harder. The talk test still works ([easy effort](/blog/easy-runs-effort-heart-rate))",
          "Change into dry clothes when you stop. That is when people get chilled",
          "Leave the alcohol for later. It can make you feel warmer than you are",
        ],
        closingParagraphs: [
          "A heavy outdoor outfit can still make sense down through the single digits above 0°F, with no skin showing. Colder than that band, indoors is the simpler call for most people. The wind-chill line where exposed skin freezes quickly is in the optional notes.",
          "If you cannot feel your fingers or toes, or the skin turns white, gray, or waxy, the run is over. If you have chest pain, pressure, lightheadedness, or a heartbeat that will not settle, stop and get help.",
          "Cold tightens blood vessels and can raise blood pressure. People with coronary disease often feel chest pain in the cold. A sudden hard effort — shoveling is the classic case — is a bad idea if your heart history is complicated.",
          "Cold, dry air can also irritate airways, especially with a cold face. Cover your mouth lightly if that helps, use the inhaler plan you already have, and do not negotiate with wheezing that is new or getting worse.",
        ],
        cta: {
          text: "Cold-weather running hub",
          href: "/blog/cold-weather-running-hub",
        },
      },
      {
        id: "stay-in",
        heading: "Stay in on these days",
        list: [
          "Ice storms, untreated sidewalks, or a route you cannot see well enough to trust",
          "Wind chill near the 30-minute frostbite range, unless you are fully covered and the session is short and planned",
          "Whiteout, heavy wet snow, or a nor'easter that soaks the kit you cannot change",
          "Night plus ice — visibility and footing fail together ([night safety](/blog/night-running-safety))",
          "You are sick with chest symptoms, fever, or dizziness. Fitness can wait a week. A bad decision in the cold cannot",
          "White, gray, or waxy skin, or numbness: treat that as frostbite and get out of the cold. Shivering plus confusion, fumbling hands, slurred speech, or drowsiness: treat that as hypothermia. A core temperature below 95°F is an emergency",
        ],
        paragraphs: [
          "Indoor miles count. The [treadmill guide](/blog/treadmill-indoor-winter-running) is the swap for a bad sidewalk, not a consolation prize.",
        ],
      },
      {
        id: "what-helps",
        heading: "What to do instead, if the point is next season",
        paragraphs: [
          "You don't need to train hard all winter. You just need to protect four things.",
          "Here's what actually moves the needle — and it's okay if some weeks are lighter. Do them through December, January, and February, and March is a build instead of a rescue. The studies are optional reading at the bottom.",
        ],
        subsections: [
          {
            heading: "1. Two real strength sessions a week",
            paragraphs: [
              "Two real strength sessions a week is the highest-return indoor work for most recreational runners — including beginners. Heavier lifting and plyometrics are the versions tied to easier running at the same pace, and to fewer overuse injuries. That is a help, not a promise you cannot get hurt, and it does not replace sensible mileage when you build again.",
              "Do the lifting indoors, on a floor that is not icy. Hips, single-leg strength, calves, and a hinge pattern cover most of what running asks. If bodyweight squats and lunges are still shaky, start there. If they are easy, add load. Plyometrics belong on a dry gym floor, not a frozen stoop. Two days is the right dose if you want next season's economy, not merely 'not weaker.'",
            ],
          },
          {
            heading: "2. Keep a little intensity, on a safe surface",
            paragraphs: [
              "A little intensity keeps the engine from fading. It does not have to be a full track session. Volume can drop. Easy-only, all winter, is the version that lets fitness slip.",
              "Once you have recovered from the race, one day a week with a few strides, or a short comfortably hard piece, on a treadmill or a clearly dry path. That is the intensity. It is not a track workout in the dark on untreated pavement. The lab sessions behind this were much harder, in young people. Do not copy them outdoors.",
            ],
          },
          {
            heading: "3. Keep one longer easy effort",
            paragraphs: [
              "Short and fierce protects the engine. It does not fully protect the ability to stay out for two hours. Once a week, keep a longer easy session: a conversational run when the route is clean, or 60–90 easy minutes on the bike or elliptical when it is not. Hiking counts on days the trail is dry and the footing is obvious. Icy singletrack is not the virtuous version of a long run.",
            ],
          },
          {
            heading: "4. Cross-train for the days running is the wrong tool",
            paragraphs: [
              "Cycling, the elliptical, swimming, and aqua jogging keep the heart working when impact is a bad idea. Some of that fitness carries back to running. None of it replaces running. Swimming carries the least. The fitter you are, the more the actual sport matters.",
              "Use the bike and the pool to replace the runs the weather stole. Keep at least a little running in the week when skin, lungs, and sidewalks allow, so spring is not your first landing in four months. Session ideas are in the [swim, elliptical, and aqua-jog guide](/blog/cross-training-swim-elliptical-aqua-jog).",
            ],
          },
        ],
        cta: {
          text: "Bodyweight strength for runners",
          href: "/blog/bodyweight-strength-for-runners",
        },
      },
      {
        id: "week",
        heading: "One winter week that is enough",
        paragraphs: [
          "This is a maintenance template, not a rigid plan. Move days when the weather turns. Missed sessions stay missed — no doubling up. It is also not medical clearance.",
        ],
        subsections: [
          {
            heading: "A maintenance week after the downshift",
            paragraphs: [
              "Use this after the easy post-race weeks, when you want to run again in the spring. Swap any run for a walk-run if that is what the day allows.",
            ],
            table: {
              caption: "What to aim for. Ice days use the right-hand column.",
              columns: ["Day", "Focus", "If the sidewalk is ice"],
              rows: [
                [
                  "Monday",
                  "Strength, 30–45 minutes",
                  "Still lift. You are indoors",
                ],
                [
                  "Tuesday",
                  "Easy run, 30–45 minutes, conversational",
                  "Treadmill, or an easy bike of similar effort",
                ],
                ["Wednesday", "Walk or full rest", "Rest"],
                [
                  "Thursday",
                  "Easy run with 4–6 short strides, or a few comfortably hard minutes",
                  "Do the quicker part on the treadmill, or skip it",
                ],
                ["Friday", "Strength again", "Still lift"],
                [
                  "Saturday",
                  "Longer easy effort, 60–90 minutes",
                  "Bike, elliptical, or aqua jog. Same easy effort",
                ],
                ["Sunday", "Off", "Off"],
              ],
            },
          },
        ],
        closingParagraphs: [
          "A winter that still includes moderate aerobic work most weeks, plus two strength days, has done the health job even if the long run moved to the trainer. If a spring race is the real goal, start the structured plan with enough weeks left. Do not invent the whole build in March. Coming back after a longer break has its own rules ([comeback guide](/blog/comeback-after-running-break)).",
        ],
      },
      {
        id: "enough",
        heading: "A smaller winter is not lost time",
        paragraphs: [
          "A smaller winter is not lost time. It is how next spring starts from a better place instead of a rescue mission. Keep the easy days easy, respect the ice, and show up in whatever form the day allows — run, walk-run, bike, or strength. That is enough.",
        ],
      },
      {
        id: "what-research-shows",
        heading: "Notes and references (optional deeper reading)",
        paragraphs: [
          "Optional. The plan above is enough. This is the research behind it, for anyone who wants the sources and the limits. The link list follows the questions.",
        ],
        subsections: [
          {
            heading: "What you lose if you stop",
            paragraphs: [
              "Mujika and Padilla’s two-part review in *Sports Medicine* (2000) is the standard map of detraining. In highly trained athletes, the studies they summarize show VO₂max falling about 4–14% with less than four weeks of too little training, and about 6–20% when the shortfall lasts longer. Blood volume and stroke volume drop quickly. Endurance performance drops with them. People who only recently got fit can lose those new gains more completely. Strength and muscle size decline more slowly, and often stay above an untrained baseline for a long time.",
              "A 2022 meta-analysis of 21 athlete studies (Zheng et al.) found a moderate VO₂max drop after about 30 days or less of training cessation (effect size about −0.62) and a large drop after longer cessation (about −1.42). The long-term pool was inconsistent across studies (I² about 76%), so that large number is an average, not a personal forecast. Doing some training during a long layoff blunted the loss compared with stopping outright. In the first 30 days, that partial-versus-complete difference was not clear. Stretching a total stop past 30–90 days did not clearly make VO₂max fall further. The useful reading: the first month off is the expensive month.",
              "Mujika and Padilla’s own maintenance advice is slightly stricter than the smallest Hickson dose below: negative effects can be limited if intensity stays up, frequency is cut only moderately, and volume is what you slash.",
            ],
          },
          {
            heading: "How little still holds fitness",
            paragraphs: [
              "Hickson and Rosenkoetter (1981) trained 12 young adults hard — about 40 minutes, six days a week — for 10 weeks, then cut them to four days or two days for 15 weeks without easing the intensity or the session length. VO₂max stayed at the trained level. Hickson and colleagues (1982) then cut session length to 26 or 13 minutes while keeping frequency and intensity. VO₂max and short endurance held. The two-hour-plus effort did not fully hold in the 13-minute group: the paper reports time to exhaustion falling about 10%, from 139 minutes to 123.",
              "Spiering, Mujika, Sharp, and Foulis (2021) reviewed the minimum dose that preserves performance. Endurance, in the populations studied, held for up to about 15 weeks when frequency dropped to two sessions a week, or when volume was cut by a third to two-thirds, if intensity stayed up. Lowering intensity is the change that let VO₂max fall. Strength in younger adults held for a long stretch with one hard session a week. Older adults often needed two sessions and two or three sets to hold muscle size. The authors are explicit that the data are not strong enough for a precise recipe in already-trained athletes, and the original aerobic sessions were near maximal. A January stride session is the translation. A near-max laboratory workout on an icy road is not.",
            ],
          },
          {
            heading: "Strength, and why the bike is only a bridge",
            paragraphs: [
              "Blagrove, Howatson, and Hayes (2018) and a 2024 meta-analysis by Llanos-Lagos and colleagues find that heavy strength work and plyometrics can improve running economy in middle- and long-distance runners. Earlier reviews of programs that were actually carried out often describe gains of a few percent, sometimes in the range of about 2–8%. That is not a guaranteed discount on your next race. Lauersen, Bertelsen, and Andersen (2014), across sports rather than in runners alone, found strength training reduced sports injuries to less than a third and could almost halve overuse injuries. It is not a force field, and it does not replace a sane return to mileage.",
              "Tanaka’s 1994 review: some of a VO₂max gain transfers among cycling, running, and swimming; swim training transfers the least; cross-training never beats training the sport you care about; specificity matters more the fitter you are. For everyone else it is useful for general fitness, rehab, and stretches of mental fatigue. Mutton and colleagues (1993): over five weeks, moderately fit runners who alternated hard running and cycling improved treadmill fitness and run times in line with a run-only group.",
              "The adult activity floor underneath a maintenance winter is the CDC guideline: at least 150 minutes a week of moderate aerobic work, plus muscle-strengthening on two days.",
            ],
          },
          {
            heading: "Cold, wind, and when to stay in",
            paragraphs: [
              "The National Weather Service wind-chill chart applies only at or below 50°F with wind above 3 mph. Their worked example: 0°F and a 15 mph wind is a −19°F wind chill, and exposed skin can freeze in about 30 minutes. Frostbite requires the air temperature itself to be below freezing. Wind cannot freeze skin when the thermometer is above 32°F.",
              "The American College of Sports Medicine position stand (Castellani et al., 2006), and the 2021 consensus that updated it, say exercise is reasonable in most cold environments if clothing, wind, and wet are managed. Frostbite risk on exposed skin is under 5% when the air is warmer than 5°F (−15°C). They want extra surveillance once wind chill falls to about −27°C. The 2006 paper prints that as −18°F; the 2021 statement prints −17°F. Same threshold, rounding. Exposed skin can freeze in 30 minutes or less in that band. People with asthma or cardiovascular disease can exercise in the cold and should be followed closely. Cold, dry air plus facial cooling is a known trigger for exercise-induced bronchospasm.",
              "The CDC lists adult hypothermia signs as shivering, exhaustion, confusion, fumbling hands, memory loss, slurred speech, and drowsiness. A temperature below 95°F is an emergency. Hypothermia can also happen above 40°F if you are wet from rain, sweat, or cold water and then get chilled. Numbness and white, gray, or waxy skin are frostbite signs, not the hypothermia list. Nose, ears, cheeks, chin, fingers, and toes are the sites the CDC tells you to cover.",
              "The American Heart Association’s cold-weather pages: cold constricts blood vessels and can raise blood pressure; people with coronary disease often get angina in the cold; 30°F with a 30 mph wind feels like about 15°F, which matches the weather-service chart; wet clothes make the loss faster; skip cotton against the skin; cover your head; hydrate; alcohol can make you feel warmer than you are. Their hard-effort warning is written around snow shoveling. The same physiology is why a sudden all-out run is a poor idea if your heart history is complicated.",
              "Runner’s World’s cold-clothing guide is the field manual for dressing 10–20°F warmer than the air. The finer split in their articles: add about 10–15°F for a short easy run, a smaller runner, or someone who stays cold (that means wear more), and about 20°F for a long run, a hard workout, or someone who overheats. Their clothing chart still describes an outdoor outfit down through the 0–9°F band, and says that colder than that is probably an indoor day. It does not include wind chill. Adjust before you add the degrees.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "too-cold-to-run-indoor-winter",
    metaTitle: "Too Cold to Run? Keep Form With Indoor Work",
    title:
      "When It's Too Cold to Run: Form, Weights, Yoga, the Bike, and the One Mild Day",
    excerpt:
      "A freeze week is not a disappeared week. How to keep stamina with one harder indoor piece and one longer easy effort, plus form, lifting, yoga — and a short run when the sidewalk is finally honest.",
    whyItMatters:
      "Stopping until March costs more stamina than a smaller indoor week. Two aerobic sessions — one a little harder, one longer and easy — hold more of the engine than easy spinning alone, then the rare mild day is a short run instead of a makeup exam.",
    category: "Training",
    author: AUTHOR,
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-06",
    readTime: "13 min",
    relatedSlugs: [
      "winter-east-coast-after-race-season",
      "treadmill-indoor-winter-running",
      "cycling-between-runs",
      "yoga-between-runs",
      "bodyweight-strength-for-runners",
      "dumbbell-strength-at-home-for-runners",
      "importance-of-cross-training",
      "cold-weather-running-hub",
      "comeback-after-running-break",
    ],
    closingQuestion:
      "On a week the sidewalk stays frozen, what actually gets done in your house — the bike, the weights, a yoga video, or a negotiated stare at the weather app?",
    howTo: {
      name: "How to train through a freezing week when you are mostly not running",
      description:
        "Keep two strength days, one easy bike or elliptical session, a short form-and-mobility block, and save outdoor running for a day the surface is actually safe.",
      steps: [
        {
          name: "Decide the outdoor run before you dress",
          text: "If the sidewalk is ice, or you cannot see the footing, stay in. A freeze week is allowed to contain almost no running.",
        },
        {
          name: "Lift twice",
          text: "Hips, single-leg strength, calves, and a hinge. Bodyweight is enough until the positions are steady. Add load when they are easy.",
        },
        {
          name: "Keep stamina with two different aerobic days",
          text: "One day is a short comfortably hard piece. The other is a longer easy ride or elliptical. Short hardness holds the engine. The longer easy day is what protects the ability to stay out.",
        },
        {
          name: "Spend ten minutes on running positions",
          text: "March tall, balance on one leg, bridge, squat, and do calf raises. That is how form survives a week off the road.",
        },
        {
          name: "Use a mild day as a short easy run",
          text: "Warm up indoors, keep it conversational, and do not stack the week's missed miles onto the one clear afternoon.",
        },
      ],
    },
    sources: [
      SOURCES.fleetFeetHuddleWinter,
      SOURCES.rwMollyHuddleForm2020,
      SOURCES.rwDesLindenDurability2026,
      SOURCES.shalaneFlanaganRoutineAbc2018,
      SOURCES.rwOffSeasonWinter2025,
      SOURCES.rwIndoorWorkoutsRunners,
      SOURCES.mujikaPadillaDetraining2000a,
      SOURCES.zhengDetrainingVo2max2022,
      SOURCES.hicksonFrequency1981,
      SOURCES.hicksonDuration1982,
      SOURCES.spieringMinimalDose2021,
      SOURCES.strengthTrainingRunningEconomyBlagrove2018,
      SOURCES.strengthTrainingRunningEconomyLlanos2024,
      SOURCES.crossTrainingTanaka1994,
      SOURCES.cycleRunCrossTrainingMutton1993,
      SOURCES.yogaFlexibilityBalancePolsgrove2016,
      SOURCES.physicalActivityGuidelinesUS,
      SOURCES.acsmColdInjuryConsensus2021,
    ],
    faq: [
      {
        question: "Will I lose my fitness if I barely run until the thaw?",
        answer:
          "Some aerobic fitness fades if running stops, and more of it fades if the stop lasts the whole winter. Strength hangs on longer. A week with two lift days, an easy bike, and a short form block holds more than the couch. It will not hold a marathon-length long run by itself. The outdoor post on East Coast winters has the study ranges if you want them.",
      },
      {
        question: "Does yoga count as a run?",
        answer:
          "No. A gentle yoga session can help range of motion, balance, and the mood of a dark week. It does not replace the heart work of an easy run or the load of a strength day. Use it beside those, not instead of both.",
      },
      {
        question: "Is an indoor bike as good as running?",
        answer:
          "It can keep a lot of the aerobic engine, especially if the effort matches the run you skipped. It does not teach your legs to land. Keep at least a little running — treadmill or a safe outdoor day — so spring is not your first landing in two months. The cycling guide has the research.",
      },
      {
        question: "How do I keep my running form if I am not running?",
        answer:
          "Ten to fifteen minutes of the positions running uses: tall marching, single-leg balance, a glute bridge, a squat or sit-to-stand, and calf raises. Molly Huddle has written that runners lose glute power when they only move in a tiny range, and that deadlifts and hip-mobility work are part of getting those positions back. Do that on the living-room floor. Do not do box jumps on a wet stoop.",
      },
      {
        question: "What keeps running stamina if I cannot get outside?",
        answer:
          "Two aerobic sessions a week, not a pile of random ten-minute spins. Make one of them a short comfortably hard piece — a few minutes a little breathless, with easy recovery — and make the other one longer and easy, about an hour on the bike or elliptical. Short hard work holds the engine. It does not fully hold the ability to stay out for a long run. The longer easy session is what protects that. Keep both easier than a race.",
      },
      {
        question: "A random Thursday is 45°F and dry. How hard should I run?",
        answer:
          "Easy, and shorter than your old long run if you have been inside for a couple of weeks. Warm up indoors first. Check bridges, shade, and the walk to the park for ice even when the street in the sun looks fine. One mild day is a gift. It is not a receipt for every run the freeze cancelled.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "**Educational only — not medical advice.** Chest pain, pressure, fainting, sudden shortness of breath, wheezing that will not settle, confusion, or a fall that leaves one bone spot hurting needs care, not another indoor circuit. If you have heart disease, asthma, or another condition that changes how you handle cold or new exercise, follow your clinician before you treat this as a plan.",
          "On the East Coast, and in a lot of other places, winter is not a season of hard runs in pretty snow. It is a season of freeze, a lunchtime melt, and a sidewalk that turns to glass by dinner. Some weeks the honest choice is to barely run at all.",
          "That week still needs a job. The job is not to copy a professional's mileage from a warm training camp. The job is to keep stamina until the season starts: one shorter session with a little controlled hardness, one longer easy session, the strength running stands on, and the positions your stride uses. Then the first mild afternoon is a run, not a reintroduction.",
          "Clothing, wind chill, and the full 'should I go outside' rules live in the [East Coast winter guide](/blog/winter-east-coast-after-race-season) and the [cold-weather hub](/blog/cold-weather-running-hub). This post is the indoor week, plus the sneak-out when the weather blinks.",
        ],
      },
      {
        id: "what-pros-do",
        heading: "What well-known runners actually do when winter is hostile",
        paragraphs: [
          "The useful pattern is not 'elites suffer more.' It is 'elites change the venue.'",
          "[Molly Huddle](https://www.fleetfeet.com/blog/how-pro-runner-molly-huddle-stays-motivated-to-train-through-winter), a two-time Olympian who has lived in Providence, spends the winter training in Arizona rather than forcing New England ice for every mile. In that same Fleet Feet piece she still treats cold muscles as a reason to move before she runs: about 10 to 15 minutes of strength and mobility before and after, because a cold muscle is easier to pull. She also likes a midday run when she is outside, because it is usually the warmest hour and a reason to see daylight. Separately, she has said she uses a treadmill when she cannot finish a run before dark, and that pool running, a spin bike, and an anti-gravity treadmill are her tools when she is hurt — not her everyday winter plan.",
          "In a 2020 [Runner's World piece on form](https://www.runnersworld.com/training/a32630591/molly-huddle-improve-your-running-form/), Huddle writes that a lot of running happens in a small range of motion, so the glutes never get asked to work from a deep hip position. Her home tools for that are hip-mobility drills and deadlifts. She also notices that a few weeks without hills leave her 'sitting' into her stride. For someone who cannot get to a hill, the indoor version of that idea is a hinge and a single-leg strength day, not a heroic stair sprint on an icy stoop.",
          "[Des Linden](https://www.runnersworld.com/training/a71462867/des-linden-fatigue-resistance-durability/) has described putting long work on a treadmill during a hard Michigan winter, including a session that reached 22 miles, while the bigger training block lived in warmer places. That is still running. It is an elite durability session. It is not the assignment for a beginner whose only safe option is the living room.",
          "[Shalane Flanagan](https://abcnews.com/GMA/Wellness/elite-boston-marathon-contender-shalane-flanagan-shares-morning/story?id=54423293) told ABC, during marathon training, that she lifted about three times a week and that the work was mostly bodyweight with a lot of core, plus a daily stretch. That is one champion's in-season gym, not proof that heavier lifting is useless. Reviews of strength programs in distance runners, including Blagrove and colleagues (2018) and a 2024 meta-analysis, tie heavier strength and plyometrics to small improvements in running economy. Beginners should learn the positions first. Winter is a good time to learn them, because you are not stacking a new squat pattern on top of a peak-mileage week.",
          "[Runner's World](https://www.runnersworld.com/training/a69633858/how-to-train-off-season/) put it plainly in a December 2025 off-season guide: if you run to stay in shape, you can step back and use other cardio. Strength at least twice a week is the piece they do not want you to drop. And the return, whenever it comes, is a rebuild. You do not restart at the mileage you had the week before the ice.",
        ],
      },
      {
        id: "form",
        heading: "Keep the shape of running without the miles",
        paragraphs: [
          "Running form is a skill. A month of only sitting teaches a different skill. You do not need a track. You need a clear patch of floor and about ten to fifteen minutes, most days you are not running.",
          "Do these in shoes or barefoot on a surface that is not slick. Stop if a joint pinches. Ordinary muscle effort is fine. Sharp pain is the session ending.",
        ],
        list: [
          "Tall march, 30–40 steps: lift a knee to hip height, stand on the other leg, keep the ribs stacked over the hips. This is posture, not a high-knee sprint",
          "Single-leg balance, 20–30 seconds each side. Hold a wall if you wobble. Eyes open first",
          "Glute bridge, 8–12 slow reps. Pause at the top. The point is the hip, not a jammed lower back",
          "Squat or sit-to-stand, 8–12 reps. A chair is legal. Knees track over the mid-foot",
          "Calf raise, 10–15 reps. Use a wall for balance. Lower slowly",
          "Dead bug or a short side plank if your back is happy. Core here means you can keep a tall trunk, not a six-minute plank contest",
        ],
        closingParagraphs: [
          "If you have a hallway and a ceiling that allows it, add a few walking lunges. Skip jumps, bounds, and fast feet until you have a dry, predictable floor and the basics feel boring. Plyometrics are useful later. They are a poor idea on a wet entryway.",
          "On a treadmill day, the same idea is simpler: a walk to start, then easy jogging, and four to six relaxed strides of about 15–20 seconds near the end if the legs feel ordinary. Strides are quick and smooth, not a race. The [treadmill guide](/blog/treadmill-indoor-winter-running) covers the belt itself.",
        ],
      },
      {
        id: "weights",
        heading: "Weights: two days, the muscles running actually uses",
        paragraphs: [
          "Two strength days a week is the dose that shows up again and again for runners who want next season to feel less fragile. The [CDC activity guideline](https://www.cdc.gov/physical-activity-basics/guidelines/adults.html) asks for muscle-strengthening on two days plus at least 150 minutes of moderate aerobic work. A freeze week can hit both without a single outdoor mile.",
          "Hips, one leg at a time, calves, and a hinge cover most of what the stride asks. If bodyweight squats and lunges are still shaky, stay there. The [bodyweight routine](/blog/bodyweight-strength-for-runners) is the start. If those are easy, add dumbbells. The [home dumbbell session](/blog/dumbbell-strength-at-home-for-runners) is the next step, not a personality transplant.",
          "Keep the sets small. Two or three sets of 6–12 controlled reps is plenty. Rest enough that the next set looks like the first. A lift you cannot stand up from cleanly was too heavy. Soreness that changes your walk the next day was too much for this week.",
          "Put lifting on days you are not also surprising your legs with a first outdoor run in three weeks. Upper-body and core can sit beside an easy bike day. Heavy legs and a brand-new outdoor run on the same afternoon is how a 'good weather gift' becomes a limp.",
        ],
      },
      {
        id: "bike",
        heading: "Indoor biking: match the effort, not the mileage",
        paragraphs: [
          "A bike, a stationary bike, or an elliptical is the clean swap when impact is the problem and your lungs are fine. [Runner's World](https://www.runnersworld.com/uk/training/cross-training/a46421774/runner-indoor-workouts/) tells runners to translate a cancelled run by time and intensity, not by distance. A 30-minute easy run becomes about 30 easy minutes on the bike. Heart rate or the talk test is the ruler. Bike pace is a different language.",
          "Tanaka's 1994 review is the ceiling on what you should expect. Some aerobic fitness transfers among cycling, running, and swimming. Cross-training does not beat training the sport you care about, and that gap gets wider the fitter you are. Swimming transfers the least. Mutton and colleagues, in 1993, found that moderately fit runners who mixed hard running and cycling improved about as much as a run-only group over five weeks. Useful. Not a license to retire your shoes until April.",
          "Keep most bike days conversational. One day a week can include a few comfortably harder minutes if you already know that effort and nothing hurts. A packed spin class that leaves you unable to walk downstairs is a different sport. It also steals the strength day.",
          "Cadence that feels smooth, a seat height that does not rock your hips, and shoes you can clip out of — or no clips at all — matter more than a virtual hill that says you are in the Alps. The longer research version is in [how cycling helps between runs](/blog/cycling-between-runs).",
        ],
        list: [
          "Easy day: 30–45 minutes, you could talk in full sentences",
          "Slightly longer day, instead of a long run: 50–70 easy minutes, still conversational. This keeps time-on-feet for the heart. It does not replace a two-hour run",
          "Short harder piece, optional: after a warm-up, 4–6 times 2 minutes a little breathless, with easy spinning between. Skip this the week you are also returning to outdoor running",
        ],
      },
      {
        id: "yoga",
        heading: "Yoga: mobility and a calmer week, not a secret workout",
        paragraphs: [
          "A short yoga session is a good third tool, especially when the bike and the weights are already on the calendar. Ten weeks of yoga improved flexibility and balance in college athletes in a small trial (Polsgrove, Eggleston, and Lockyer, 2016). That is range and balance. It is not a promise of a faster 5K.",
          "Use poses that look like running's missing ranges: a gentle hip opener, a calf stretch you can breathe in, a chest opener if you have been hunched at a desk, and a slow balance pose. Heat is optional. Forcing a split because a video is enthusiastic is how winter gains a hamstring story.",
          "Once a week, 20–40 minutes, is enough beside two lift days. Daily five-minute mobility is also enough if a full class makes you skip everything else. Hot yoga, power yoga, and a class that leaves you shaking are not the recovery version. Details and the calmer claims are in [yoga between runs](/blog/yoga-between-runs).",
        ],
      },
      {
        id: "stamina",
        heading: "The two sessions that keep running stamina",
        paragraphs: [
          "Form work and a gentle yoga class do not keep you able to run for a long time. Stamina needs the heart and the legs to practice staying at work. The reduced-training studies are old and they used young adults, but the pattern is consistent enough to plan a winter around.",
          "Hickson and Rosenkoetter (1981) trained people hard for 10 weeks, then cut them to four days or two days for 15 weeks without easing how hard each session was or how long it lasted. VO₂max stayed at the trained level. Hickson and colleagues (1982) then shortened the sessions. The engine and short endurance held. The long effort did not fully hold: time to exhaustion on their long test fell about 10 percent, from 139 minutes to 123, in the group cut to 13-minute sessions. Spiering, Mujika, Sharp, and Foulis (2021) reviewed the smallest dose that still preserves performance. In the people studied, endurance held for up to about 15 weeks when frequency dropped to two sessions a week, or when volume was cut by a third to two-thirds, as long as intensity stayed up. Dropping the intensity is the change that let VO₂max fall.",
          "Translate that without copying a laboratory max test. Through the off-season, until you start the real build, protect stamina with two different aerobic days. One is shorter and includes a little controlled hardness. One is longer and stays easy. Easy-only all winter is the version that lets the engine slip. Short-and-fierce only is the version that lets the long run slip. You want both, and you want them easier than a race.",
          "If a safe outdoor run or an easy treadmill jog is available, use it for one of the two days, usually the longer easy one. If the sidewalk is ice, both days can be the bike or the elliptical. Match minutes and effort, not miles. The [talk test](/blog/easy-runs-effort-heart-rate) still works indoors.",
        ],
        subsections: [
          {
            heading: "1. The engine keeper — once a week",
            paragraphs: [
              "About 40 minutes on a bike, elliptical, or treadmill. The hard minutes are 'comfortably hard': you can say a short sentence, and you would not want a long conversation. You should finish feeling worked, not wrecked. Skip this the week you are sick, and skip it the week your only outdoor run is your first landing after a long break.",
            ],
            list: [
              "10 minutes easy, until breathing is quiet",
              "5 times 3 minutes comfortably hard, with 2 minutes easy between",
              "8 minutes easy to finish",
              "On a treadmill, the hard minutes are a smooth faster jog, not a sprint, and only if the belt already feels familiar",
              "If 3 minutes is too much, use 6 times 90 seconds. Same idea. Stop the piece if form falls apart or a joint complains",
            ],
          },
          {
            heading: "2. The long easy — once a week",
            paragraphs: [
              "This is the session the short intervals do not replace. Stay conversational the entire time. If you cannot talk, you went too hard and you turned your stamina day into a second workout.",
            ],
            list: [
              "Bike or elliptical: 60–75 minutes easy. Add 10 minutes in a later month only if this already feels ordinary, not because a calendar says March is close",
              "Treadmill, if you have one: 40–60 minutes easy jog or walk-jog. Walk breaks are part of the session, not a failure",
              "Outdoor, only on an honest surface: 30–50 minutes easy, shorter if you have barely run in two weeks. This replaces the long indoor day. It does not get added on top of it",
              "A hike on a dry, obvious trail can stand in. Icy singletrack cannot",
            ],
          },
          {
            heading: "3. A small speed snack, only if the legs are already fine",
            paragraphs: [
              "Four to six smooth accelerations of about 20 seconds, with a full easy recovery between, at the end of an easy day. Quick feet, relaxed shoulders, not a race. Do them on the treadmill or on pavement you trust. Skip them on ice, and skip them in a week that already has the engine keeper plus a brand-new outdoor run.",
            ],
          },
          {
            heading: "How this changes from now until the season starts",
            paragraphs: [
              "December is for installing the two days. January is for repeating them. If the long easy ride feels boringly doable for a few weeks, add about 10 minutes to that day. Do not add a second hard day. In the month before a spring build, you can put the last 5–8 minutes of the long easy ride a notch quicker — still able to speak in short sentences — and leave it there. The real workouts wait until the plan starts and the sidewalks are a normal problem again.",
            ],
          },
        ],
      },
      {
        id: "week",
        heading: "One freeze week that is enough",
        paragraphs: [
          "Move the days when a clear afternoon shows up. Missed sessions stay missed. Do not do Tuesday's bike and Wednesday's lift on Thursday night because the week felt lazy. This is maintenance. It is not medical clearance.",
        ],
        subsections: [
          {
            heading: "A week with almost no outdoor running",
            table: {
              columns: ["Day", "Do this"],
              rows: [
                ["Monday", "Strength, 30–40 minutes. Hips, single-leg, calves, hinge"],
                ["Tuesday", "Easy bike or elliptical, 30–45 minutes, full sentences"],
                ["Wednesday", "Form drills, 10–15 minutes, plus a short yoga or mobility session"],
                ["Thursday", "Strength again, or upper body and core if the legs are still noisy"],
                ["Friday", "Engine keeper: 10 easy, then 5×3 minutes comfortably hard, then easy. Bike, elliptical, or a familiar treadmill"],
                ["Saturday", "Long easy: 60–75 minutes on the bike or elliptical. If the sidewalk is honest, a short easy run replaces this. It does not get stacked on top"],
                ["Sunday", "Walk, or a true rest day. A dark week can include a day with no workout"],
              ],
            },
          },
        ],
        closingParagraphs: [
          "If Friday's engine keeper and Saturday's outdoor run would land in the same week you are just getting back outside, make Friday easy and let Saturday be the only harder landing. One new stress at a time.",
          "If you only have three days, keep the engine keeper, the long easy, and one strength day. That is the stamina floor. The second lift, the form drills, and yoga are what you add when the week has room. Form drills can also live at the start of the lift.",
        ],
      },
      {
        id: "sneak",
        heading: "When a good-weather day shows up, sneak a run — don't collect a debt",
        paragraphs: [
          "A dry afternoon in the 40s, on pavement you can see, is the run. Take it. Then make it smaller than your enthusiasm.",
          "Warm up inside for 8–15 minutes first. March, bridge, and a few easy squats. Huddle's winter note is the right instinct: cold muscle is not ready for the first stride to be the fastest one. Step outside already a little warm, dressed so the first minutes feel slightly cool. You will heat up. The clothing details are in the [cold-weather hub](/blog/cold-weather-running-hub).",
          "On this coast, sun on one block does not mean the route is clear. Shade, bridges, brick, and the path that melted at noon are the places that refreeze. If you cannot trust the footing, the sneak-out becomes a walk or you turn around. Traction helps on packed snow. It does not civilize glare ice.",
          "Keep the run easy enough to talk. If you have not run in a couple of weeks, 20–40 minutes is a complete success, and some of that can be walking. If you have been getting a little treadmill time, you can go a bit longer, still easy. Strides only if the surface is boringly dry and the legs feel ordinary. No tempo, no hill repeats, no 'I should make up Monday through Friday.'",
          "The day after that run is not automatically a second peak. If the legs are simply tired, the next day can be the yoga or the easy bike already on the week. If a spot hurts in a way that sharpens as you go, stop and treat it as an injury question, not as rust. The [comeback guide](/blog/comeback-after-running-break) is the longer version of returning after a real break.",
          "Change into dry clothes when you stop. That is when people get chilled. Skip the idea that a cold-weather run requires a reward drink that makes you feel warmer than you are.",
        ],
        list: [
          "Honest surface, you can see it, wind is not in frostbite territory for the time you will be out",
          "Indoor warm-up, then an easy effort",
          "Shorter than the long run you remember from October",
          "One outdoor day. The rest of the week does not move onto it",
          "Home, dry clothes, and a normal evening. The mild day already counted",
        ],
      },
      {
        id: "skip",
        heading: "What to skip even when you are restless",
        list: [
          "Doubling up missed runs at the end of the week",
          "A first outdoor session that is also a workout",
          "Jumps and fast feet on a slick floor",
          "Cotton against the skin if you do go out. Once it is wet, it stays wet",
          "Copying a 22-mile treadmill day because a professional did it in a different life",
          "Training through fever, chest symptoms, or a day you feel distinctly unwell. Fitness can wait. A bad decision in the cold cannot",
        ],
        closingParagraphs: [
          "A freeze week that includes the engine keeper, the long easy, two lifts, and maybe one short run is a real off-season week. March will still ask you to build. It will not have to rebuild your stamina from a couch.",
        ],
        cta: {
          text: "See a plan that already includes easy and strength days",
          href: "/plan",
        },
      },
    ],
  },
];
