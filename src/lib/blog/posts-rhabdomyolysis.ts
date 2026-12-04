import type { BlogPost } from "./types";
import { SOURCES } from "./sources";

const AUTHOR = "B";

/**
 * Timely exertional rhabdomyolysis explainer.
 * Live at 7:00 AM Eastern on publishedAt.
 */
export const rhabdomyolysisPosts: BlogPost[] = [
  {
    slug: "rhabdomyolysis-exercise-runners",
    metaTitle: "Rhabdomyolysis: What It Is and How Runners Can Lower the Risk",
    title: "Rhabdomyolysis: Why Hard Workouts Are Sending More People to the Hospital",
    excerpt:
      "Recent marathon deaths and team-workout hospitalizations put rhabdomyolysis in the news. Here is what the muscle injury is, why reports are up, and how to lower the risk without treating soreness as an emergency or an emergency as soreness.",
    whyItMatters:
      "An unaccustomed all-out session can break muscle down fast enough to injure the kidneys. Potassium released from that muscle can disturb the heart rhythm. The warning signs are easy to mistake for ordinary soreness.",
    category: "Health",
    author: AUTHOR,
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    readTime: "9 min",
    relatedSlugs: [
      "hot-weather-running-hub",
      "hydration-electrolytes-running",
      "post-run-recovery",
      "comeback-after-running-break",
    ],
    closingQuestion:
      "Have you ever stayed in a class or on a long run after your legs had already stopped feeling like normal fatigue?",
    howTo: {
      name: "How runners can lower the risk of exertional rhabdomyolysis",
      description:
        "Build the specific workout, respect heat and illness, and get emergency care for dark urine or pain that keeps worsening. This is education, not a treatment plan.",
      steps: [
        {
          name: "Treat the first session as a rehearsal",
          text: "A first spin class, a marathon you have not built for, downhill running, or a heavy eccentric leg day is new stress even if you already train. Do not make the first one an all-out test.",
        },
        {
          name: "Keep one hard thing hard",
          text: "Do not stack a breakthrough long run, a hot day, poor sleep, and a stimulant drink. Skip the hard session when you are ill.",
        },
        {
          name: "Drink for the conditions",
          text: "Plan fluids before long or hot efforts. Do not cut water to make a weight class or a lighter race weight.",
          url: "/blog/hydration-electrolytes-running",
        },
        {
          name: "Stop the session when athletes are failing",
          text: "In a class or team workout, drop resistance, walk, or stop. Coaches should not spring an all-out test after a layoff.",
        },
        {
          name: "Go to an emergency department for red flags",
          text: "Dark tea- or cola-colored urine, severe or worsening pain and swelling, weakness, vomiting, confusion, or very little urine needs emergency care the same day. Do not wait it out at home.",
        },
      ],
    },
    sources: [
      SOURCES.clevelandRhabdomyolysis,
      SOURCES.clevelandCreatineKinase,
      SOURCES.wvuRhabdoAthletes2026,
      SOURCES.heatSafety,
      SOURCES.preParticipationScreening,
      SOURCES.nbcRachelApaRhabdo,
      SOURCES.cbsRachelApaRhabdo,
      SOURCES.usaTodayAnthonyEllis,
      SOURCES.straitsTimesSpinRhabdo,
      SOURCES.cbcRhabdoIncrease,
      SOURCES.athleticBusinessFrenshipRhabdo,
      SOURCES.tuftsLacrosseRhabdoInvestigation,
      SOURCES.tuftsDailyRhabdoInvestigation,
      SOURCES.nejmSickleCellTraitRhabdo,
    ],
    faq: [
      {
        question: "What is rhabdomyolysis?",
        answer:
          "Rhabdomyolysis, often called rhabdo, is a serious muscle injury. Muscle cells break apart and leak myoglobin, potassium, and enzymes such as creatine kinase into the blood. Those contents can injure the kidneys and, when potassium rises, disturb the heart rhythm. It is uncommon, and it can be life-threatening.",
      },
      {
        question: "How is rhabdomyolysis different from normal muscle soreness?",
        answer:
          "Ordinary delayed-onset soreness is stiff, peaks a day or two after a new workout, and eases. Rhabdomyolysis pain is often out of proportion, keeps worsening, and can come with swelling, weakness, nausea, confusion, or tea- or cola-colored urine. Symptoms often show up within one to three days.",
      },
      {
        question: "Can a fit runner get rhabdomyolysis?",
        answer:
          "Yes. Fitness in one sport does not protect muscles that have never done that session. A marathon you have not built for, a first spin class, heat plus dehydration, or a surprise all-out team workout can injure well-trained people.",
      },
      {
        question: "What should I do if my urine turns dark after a workout?",
        answer:
          "Go to an emergency department the same day and say what the workout was. Dark, brown, or red urine is not something to flush at home with extra water or ibuprofen and check in the morning. Hospital treatment starts with intravenous fluid and monitoring. Dialysis is added if the kidneys cannot keep up.",
      },
    ],
    sections: [
      {
        id: "medical-disclaimer",
        heading: "Medical disclaimer",
        paragraphs: [
          "Educational only — not medical advice. This is general education, not a diagnosis, a training plan, or emergency medical advice.",
          "Rhabdomyolysis can injure the kidneys, and potassium released from damaged muscle can disturb the heart rhythm. It can be life-threatening. Dark, brown, red, or tea-colored urine, severe or worsening muscle pain, tight swelling, weakness, confusion, vomiting, or very little urine after a hard effort needs emergency care. Go to an emergency department or call emergency services. Do not wait it out, and do not treat it at home with extra water or ibuprofen.",
          "People with kidney disease, sickle cell trait, a past episode, or who take medicines such as statins need advice from their own clinician before a race or a new hard block. The cases below come from news reports and from family or hospital statements. Several official investigations were still open when those reports were published. News descriptions are not autopsy reports.",
        ],
      },
      {
        id: "recent-cases",
        heading: "What showed up in the last few months",
        paragraphs: [
          "Three athletic clusters made the condition hard to miss in November 2026. They are not proof of one shared cause, and in more than one case the official investigation was still open.",
          "On November 1, Rachel Apa, 24, collapsed near mile 24 of the New York City Marathon, her first. Her father told reporters she had rhabdomyolysis. As of November 3, the New York City medical examiner had not issued a final cause of death, and the race organizer had not confirmed one ([NBC News](https://www.nbcnews.com/health/health-news/rhabdomyolysis-symptoms-treatment-nyc-marathon-runner-death-what-know-rcna607262), [CBS News](https://www.cbsnews.com/news/nyc-marathon-runner-rhabdomyolysis-death-condition/)).",
          "On November 22, Anthony Ellis, 25, collapsed at the end of the Philadelphia Marathon and died on November 24. His family said a sudden cardiac event was caused by rhabdomyolysis in his calves ([USA Today](https://www.usatoday.com/story/sports/2026/12/01/philadelphia-marathon-runner-anthony-ellis-dies-rhabdomyolysis/93029692007/)).",
          "The same month, Frenship Memorial High School in Lubbock, Texas, said JV and varsity football players were being evaluated for symptoms consistent with rhabdomyolysis after an offseason workout. Local physicians reported as many as six hospitalizations, including one intensive-care case. The district said the cause was not established, notified Child Protective Services, and made the workouts less rigorous ([Athletic Business](https://www.athleticbusiness.com/operations/safety-security/article/16542118/studentathletes-hospitalized-with-rhabdo-symptoms-following-offseason-football-workout)).",
        ],
      },
      {
        id: "why-more",
        heading: "Why the numbers look higher now",
        paragraphs: [
          "Those headlines sit on a longer rise, not a single bad weekend. Exercise is one cause, not the whole disease. The [Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/21184-rhabdomyolysis) lists crush injury among the most common causes, and also names medicines, heat, and unaccustomed hard exercise. What changed in public view is the exertional kind: a session far beyond what those muscles had trained for.",
          "National University Hospital in Singapore told The Straits Times it treated 16 rhabdomyolysis cases in 2023, 52 in 2024, and 90 in 2025. Staff there said the emergency question had become \"spin or marathon?\" In one hospital study cited in that report, about 84 percent of spin-related cases were people in their first class. At Khoo Teck Puat Hospital, about 40 percent of reviewed cases were linked to spinning. The same report said more than 80 percent of patients in these hospital series were under 50 ([The Straits Times](https://www.straitstimes.com/singapore/health/when-a-workout-becomes-a-medical-emergency-the-rise-of-rhabdomyolysis)).",
          "In eastern Newfoundland, emergency departments logged 20 rhabdomyolysis cases from October 2025 through April 2026, mostly women ages 19 to 30, against about 8 to 14 cases in a typical year for that area. CBC, describing a U.S. study of emergency visits from 2000 to 2019, reported roughly a tenfold rise from the first decade to the second. That study's common triggers were exercise without equipment, weightlifting, and football, mostly in men ages 16 to 35 ([CBC News](https://www.cbc.ca/news/health/rhabdo-exercise-induced-illness-9.7155169)). Canada does not track exercise-induced cases nationally, so these are local counts, not a national rate.",
        ],
        subsections: [
          {
            heading: "The workout is new, and it is all-out",
            paragraphs: [
              "The clearest risk is a session far past what those muscles have done, at the top of class intensity. A first spin class, a marathon you have not built for, a surprise burpee test, or a punishment workout after time off fits that pattern. A first marathon that followed a real build is a different exposure from deciding to race 26.2 miles next week. Spin combines long, repeated contractions, high resistance, and an instructor plus a soundtrack that makes stopping feel like quitting. Hospitals are seeing that in people who were already fit at other sports. Fitness in one activity does not protect untrained muscles in another.",
              "Bethany Pellegrino, MD, chief of nephrology at WVU Medicine's J.W. Ruby Memorial Hospital, put the everyday version simply: the biggest risk for most people is starting an activity they have not trained for. Heat and dehydration can do the same damage even in conditioned athletes ([WVU Medicine](https://wvumedicine.org/news/article/wvu-medicine/expert-insights/news-of-note-rhabdomyolysis-in-athletes/)).",
            ],
          },
          {
            heading: "Group sessions reward ignoring the stop signal",
            paragraphs: [
              "Offseason football and team \"hero\" workouts pile the same reps on everyone, including athletes coming back from a layoff. The September 16, 2024 Tufts men's lacrosse workout is the documented version: about 75 minutes led by someone investigators said had no credentials to design group exercise, with accounts of about 250 burpees. The review later found 24 of 61 participants diagnosed and 9 hospitalized ([The Tufts Daily](https://www.tuftsdaily.com/article/2025/02/investigation-into-lacrosse-rhabdo-hospitalizations-released-by-administration), [USA Lacrosse](https://www.usalacrosse.com/magazine/college/men/tufts-shares-summary-investigation-mens-lacrosse-offseason-workouts)). Texas high school players were hospitalized after an offseason workout in November 2026. The district has not said what that session included, so it is a cluster of the same illness, not proof of the same workout.",
            ],
          },
          {
            heading: "Heat, dehydration, and more testing",
            paragraphs: [
              "Damaged muscle releases myoglobin. Dehydration and heat leave the kidneys less able to handle that load, which is why a fit runner can still get into trouble on a warm marathon. See the [hot-weather running hub](/blog/hot-weather-running-hub) and [hydration for runners](/blog/hydration-electrolytes-running). Ibuprofen and similar painkillers do not treat this injury. Taken to push through pain, especially while dehydrated, they add stress to the kidneys.",
              "High-intensity classes also spread faster than base fitness. Emergency doctors order creatine kinase more often, so soreness that used to be sent home now gets a name. A few widely reported deaths plus local hospital counts will feel like a sudden wave even when part of the rise is recognition.",
              "A few medical factors raise the chance without being required. In U.S. Army research, sickle cell trait was associated with a higher risk of exertional rhabdomyolysis, on the order of the increase linked with smoking, and recent statin use was associated with a larger increase ([New England Journal of Medicine](https://www.nejm.org/doi/full/10.1056/NEJMoa1516257)). The [Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/21184-rhabdomyolysis) also lists statins, especially when someone has diabetes or liver disease, plus alcohol and other drugs. Illness and stimulant pre-workout products stack on top. Ordinary overreaching is still enough on its own.",
            ],
          },
        ],
      },
      {
        id: "what-it-is",
        heading: "What rhabdomyolysis is",
        paragraphs: [
          "Skeletal muscle is built to take some damage and rebuild. In rhabdomyolysis, muscle fibers break down and die. They release myoglobin, potassium, phosphate, and enzymes such as creatine kinase into the blood. The [Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/21184-rhabdomyolysis) describes rhabdomyolysis as uncommon and potentially life-threatening. Older estimates, including that page's figure of about 26,000 U.S. cases a year, put cases from all causes in the tens of thousands annually. Exertional cases appear more frequently recognized in emergency departments and high-intensity fitness settings.",
          "Myoglobin is toxic to the kidney tubules and can precipitate there, especially if you are dehydrated and urine is concentrated. That can cause acute kidney injury. Cleveland Clinic says acute kidney injury happens in up to half of rhabdomyolysis cases from all causes. Some people need dialysis. Many kidneys recover. Some do not recover on the same timetable, and dialysis can last longer than the hospital stay for the muscle injury. Potassium leaking out of muscle can disturb the heart rhythm. That is a different problem from a primary heart attack, and it is the link families and clinicians describe when a collapse is tied to muscle breakdown.",
          "A hard race commonly raises creatine kinase. Clinicians diagnose rhabdomyolysis when there is a large enzyme rise together with symptoms, dark urine, or evidence of kidney stress — not by the number alone. That number also does not say whether the kidneys will fail. Doctors use a blood creatine kinase test and often a urine test for myoglobin. Treatment in hospital is large volumes of intravenous fluid, plus monitoring of potassium and urine output. Most people with exertional rhabdomyolysis recover fully with prompt care, though lingering muscle weakness for weeks is common and return to training requires clinician clearance. That clearance can take weeks to months. Most people have one episode. A repeat episode, or an episode after a modest workout, is a reason to look for an underlying muscle condition. One episode does not mean you have a genetic disease.",
        ],
      },
      {
        id: "soreness",
        heading: "How it differs from ordinary soreness",
        paragraphs: [
          "Ordinary delayed-onset soreness peaks a day or two after a new workout, feels stiff, and eases. [Post-run recovery](/blog/post-run-recovery) is the right frame for that kind of ache: sleep, food, and an easier next day.",
          "Rhabdomyolysis pain is often out of proportion and keeps worsening. It can come with swelling or tightness, weakness (trouble lifting the arms or straightening the legs), nausea, confusion, very little urine, or urine that is tea-colored, cola-colored, brown, or red. The classic triad of severe muscle pain, weakness, and dark urine is present in only a minority of cases. Many people have only one or two of these signs, or mainly dark urine. The [Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/21184-rhabdomyolysis) says symptoms usually show up within one to three days, and some people barely notice muscle soreness. Dark urine without much soreness is still a reason to be checked the same day. Tight, severe swelling can also be compartment syndrome, which is its own emergency.",
        ],
      },
      {
        id: "lower-risk",
        heading: "How to lower the risk",
        paragraphs: [
          "You cannot make the risk zero. You can stop treating a brand-new, all-out session as the point of the workout. Coming back after time off belongs in [returning after a break](/blog/comeback-after-running-break), not in a hero workout.",
        ],
        list: [
          "Build the specific work. A marathon, a spin class, downhill running, or a heavy eccentric leg day is new stress even if you already run or lift. Add it over weeks. A first session is a rehearsal, not a test.",
          "Avoid a sudden large increase in downhill or eccentric loading, and do not race while you are still recovering from illness or a recent hard block.",
          "Keep one hard thing hard. Do not stack a breakthrough long run, a hot day, poor sleep, and a stimulant drink.",
          "Drink to thirst on ordinary days, and plan fluids before long or hot efforts. Do not cut water to make a weight class or a lighter race weight.",
          "Skip the hard session when you are ill, especially with a fever, vomiting, or a stomach bug.",
          "Leave alcohol and high-stimulant pre-workout products off the day of a maximal effort. Do not use ibuprofen or naproxen to push through unusual pain, especially if you are dehydrated.",
          "In a class or a team workout, you are allowed to drop resistance, walk, or stop. Feet locked into pedals and a coach yelling are not medical supervision.",
          "Coaches should not spring an all-out test, especially early in a season or after a layoff. Acclimatize, individualize, and stop the session when athletes are failing reps or looking unwell.",
          "If you have sickle cell trait, a prior episode, kidney disease, diabetes, liver disease, or you take a statin, ask your clinician before a race or a new high-intensity block.",
        ],
      },
      {
        id: "emergency",
        heading: "When to get emergency care",
        paragraphs: [
          "If urine turns dark, brown, or red, pain and swelling are severe or still rising, you cannot use the limb normally, you are vomiting, confused, or hardly urinating, go to an emergency department. Tell them what the workout was. Hospital care starts with intravenous fluid to dilute the muscle contents and protect the kidneys, and with checks of potassium. Waiting to see if severe symptoms are ordinary soreness gives that load more time to reach the kidneys. Not every delay ends in kidney failure. Early care is still what clinicians use to lower that risk. Some milder cases, especially in otherwise healthy people with prompt evaluation, can be managed as outpatients with close follow-up. When symptoms are concerning, emergency evaluation is the safer default.",
        ],
      },
      {
        id: "disclaimer-again",
        heading: "Medical disclaimer, again",
        paragraphs: [
          "Educational only — not medical advice. Nothing on this page diagnoses you, clears you to race, or replaces care from a physician.",
          "If you are in pain and unsure, get urgent care rather than matching your symptoms to this article.",
        ],
      },
    ],
  },
];
