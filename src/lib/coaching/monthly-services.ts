/** The two programs with a monthly fee, reviewed by Erika before payment. */
export const MONTHLY_SERVICES = [
  "performance_coaching",
  "high_performance_coaching",
] as const;

export type MonthlyService = (typeof MONTHLY_SERVICES)[number];

export function isMonthlyService(value: unknown): value is MonthlyService {
  return MONTHLY_SERVICES.some((service) => service === value);
}
