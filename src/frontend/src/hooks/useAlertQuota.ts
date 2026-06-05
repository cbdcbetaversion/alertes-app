import { useCallback, useState } from "react";
import type { backendInterface } from "../backend.d";
import { PLANS, getPlanByKey } from "../plans";

const ALERT_COUNT_KEY = "alertes_app_alert_count";
const PLAN_DETAILS_KEY = "alertes_app_plan_details";

const FREE_MAX_ALERTS = 3;
const FREE_MAX_CONTACTS = 1;

const DEMO_CODES = ["DEMO-ALERTES-2026"];

interface PlanDetails {
  planKey: string;
  activatedAt: string;
  maxAlerts: number;
  maxContacts: number;
}

function readCount(): number {
  const v = localStorage.getItem(ALERT_COUNT_KEY);
  return v ? Number.parseInt(v, 10) : 0;
}

function readPlanDetails(): PlanDetails | null {
  try {
    const v = localStorage.getItem(PLAN_DETAILS_KEY);
    if (!v) return null;
    return JSON.parse(v) as PlanDetails;
  } catch {
    return null;
  }
}

export function useAlertQuota() {
  const [alertsUsed, setAlertsUsed] = useState<number>(readCount);
  const [planDetails, setPlanDetails] = useState<PlanDetails | null>(
    readPlanDetails,
  );

  const maxAlerts = planDetails?.maxAlerts ?? FREE_MAX_ALERTS;
  const maxContacts = planDetails?.maxContacts ?? FREE_MAX_CONTACTS;
  const subscriptionActive = planDetails !== null;
  const planKey = planDetails?.planKey ?? "gratuit";

  const alertsRemaining =
    maxAlerts === -1 ? 999 : Math.max(0, maxAlerts - alertsUsed);
  const isLimitReached = maxAlerts !== -1 && alertsUsed >= maxAlerts;

  const consumeAlert = useCallback((): boolean => {
    if (planDetails !== null) {
      if (planDetails.maxAlerts === -1) return true;
      const current = readCount();
      if (current >= planDetails.maxAlerts) return false;
      const next = current + 1;
      localStorage.setItem(ALERT_COUNT_KEY, String(next));
      setAlertsUsed(next);
      return true;
    }
    const current = readCount();
    if (current >= FREE_MAX_ALERTS) return false;
    const next = current + 1;
    localStorage.setItem(ALERT_COUNT_KEY, String(next));
    setAlertsUsed(next);
    return true;
  }, [planDetails]);

  const activatePlan = useCallback(
    (pKey: string, pMaxAlerts: number, pMaxContacts: number) => {
      const details: PlanDetails = {
        planKey: pKey,
        activatedAt: new Date().toISOString(),
        maxAlerts: pMaxAlerts,
        maxContacts: pMaxContacts,
      };
      localStorage.setItem(PLAN_DETAILS_KEY, JSON.stringify(details));
      setPlanDetails(details);
    },
    [],
  );

  const validateCode = useCallback(
    async (
      code: string,
      actor: backendInterface | null,
    ): Promise<{ ok: boolean; plan: string }> => {
      // Demo code: client-side activation, works without backend
      if (DEMO_CODES.includes(code.toUpperCase())) {
        activatePlan("securite_plus", -1, -1);
        return { ok: true, plan: "securite_plus" };
      }
      if (!actor) return { ok: false, plan: "" };
      type QuotaActor = typeof actor & {
        redeemCode: (code: string) => Promise<{ ok: boolean; plan: string }>;
      };
      const result = await (actor as QuotaActor).redeemCode(code);
      if (result.ok) {
        const plan = getPlanByKey(result.plan);
        if (plan) {
          activatePlan(plan.key, plan.maxAlerts, plan.maxContacts);
        } else {
          activatePlan(result.plan, -1, -1);
        }
      }
      return result;
    },
    [activatePlan],
  );

  return {
    alertsUsed,
    alertsRemaining,
    isLimitReached,
    consumeAlert,
    subscriptionActive,
    activatePlan,
    validateCode,
    planKey,
    maxAlerts,
    maxContacts,
    activateSubscription: (pk: string) => {
      const plan = getPlanByKey(pk) ?? PLANS[0];
      activatePlan(plan.key, plan.maxAlerts, plan.maxContacts);
    },
  };
}
