import { prisma } from "@/lib/prisma";
import { activitySummarySelect } from "@/lib/activity-fields";
import { buildAthleteProfile } from "@/lib/athlete-profile";
import { analyzePlanAlignment, parseCompletedIdsFromDb } from "@/lib/plan-alignment";
import { calculatePaceInsights } from "@/lib/pace-analysis";
import { calculateRecoveryReadiness, toStoredDateKey } from "@/lib/recovery-readiness";
import { calculateRunStreak, generateSuggestions } from "@/lib/run-analysis";
import {
  formatBestEffortsForDisplay,
  parseBestEffortsCache,
  selectBestEffortBaseline,
} from "@/lib/strava-best-efforts";
import { computeSyncedRunStats } from "@/lib/synced-run-stats";
import { getUserTrainingPlan } from "@/lib/teams";
import { buildTrainingPlanDisplay } from "@/lib/training-plan-display";
import { buildAdaptiveBrief, type AdaptiveBrief } from "@/lib/adaptive-brief";

function isRunActivity(type: string): boolean {
  const t = type.toLowerCase();
  return t.includes("run") || t === "trailrun" || t === "virtualrun";
}

/** Server-built coaching brief. The model never sees text supplied by the browser. */
export async function loadAdaptiveBriefForUser(
  userId: string
): Promise<AdaptiveBrief | null> {
  const [user, activities, stravaAccount, trainingPlan, wellnessRows] =
    await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          name: true,
          email: true,
          age: true,
          gender: true,
          weightKg: true,
          heightCm: true,
        },
      }),
      prisma.activity.findMany({
        where: { userId },
        orderBy: { startDate: "desc" },
        take: 200,
        select: activitySummarySelect,
      }),
      prisma.stravaAccount.findUnique({ where: { userId } }),
      getUserTrainingPlan(userId),
      prisma.dailyWellness.findMany({
        where: { userId },
        orderBy: { date: "desc" },
        take: 30,
      }),
    ]);

  if (!user) return null;

  const wellness = wellnessRows.map((row) => ({
    date: toStoredDateKey(row.date),
    sleepMinutes: row.sleepMinutes,
    restingHeartRate: row.restingHeartRate,
    source: row.source,
  }));
  const restingHeartRate =
    wellness.find((row) => row.restingHeartRate != null)?.restingHeartRate ??
    null;
  const athleteProfile = buildAthleteProfile(user, restingHeartRate);
  const streak = calculateRunStreak(activities);
  const alignment = trainingPlan
    ? analyzePlanAlignment({
        planId: trainingPlan.planId,
        currentWeek: trainingPlan.currentWeek,
        restDay: trainingPlan.restDay,
        longRunDay: trainingPlan.longRunDay,
        runDaysPerWeek: trainingPlan.runDaysPerWeek,
        completedIds: trainingPlan.completedIds,
        activities,
        age: trainingPlan.age,
        fitnessLevel: trainingPlan.fitnessLevel,
        goalRaceDate: trainingPlan.goalRaceDate,
      })
    : null;
  const recovery = calculateRecoveryReadiness(wellness, activities, user);
  const cachedBestEfforts = stravaAccount
    ? parseBestEffortsCache(stravaAccount.bestEffortsCache)
    : [];
  const syncedStats = computeSyncedRunStats(activities);
  const paceInsights = calculatePaceInsights(activities, athleteProfile, {
    bestEffortBaseline: selectBestEffortBaseline(cachedBestEfforts),
    athleteStats:
      syncedStats.recentRunCount > 0 || syncedStats.ytdRunCount > 0
        ? {
            recentRunMiles: syncedStats.recentRunMiles,
            recentRunCount: syncedStats.recentRunCount,
            ytdRunMiles: syncedStats.ytdRunMiles,
          }
        : undefined,
    bestEfforts: formatBestEffortsForDisplay(cachedBestEfforts),
  });
  const suggestions = generateSuggestions(user, activities, restingHeartRate, {
    recoveryScore: recovery.score,
    recoveryLabel: recovery.label,
    alignmentPercent: alignment?.alignmentPercent ?? null,
    hasTrainingPlan: !!trainingPlan,
  });
  const trainingPlanDisplay = trainingPlan
    ? buildTrainingPlanDisplay(
        {
          planId: trainingPlan.planId,
          currentWeek: trainingPlan.currentWeek,
          restDay: trainingPlan.restDay,
          longRunDay: trainingPlan.longRunDay,
          runDaysPerWeek: trainingPlan.runDaysPerWeek,
          age: trainingPlan.age,
          fitnessLevel: trainingPlan.fitnessLevel,
          goalRaceDate: trainingPlan.goalRaceDate,
          startedAt: trainingPlan.startedAt,
        },
        parseCompletedIdsFromDb(trainingPlan.completedIds)
      )
    : null;

  return buildAdaptiveBrief({
    hasTrainingPlan: !!trainingPlan,
    trainingPlan: trainingPlanDisplay,
    alignment,
    recovery,
    paceInsights,
    streak,
    suggestions,
    stravaConnected: !!stravaAccount,
    totalRuns: activities.filter((activity) => isRunActivity(activity.type))
      .length,
  });
}
