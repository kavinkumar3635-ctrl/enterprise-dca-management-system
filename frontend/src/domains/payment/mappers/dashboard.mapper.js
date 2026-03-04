import { DashboardResponseDTO } from "../../../dto/DashboardResponseDTO";

export const mapDashboardResponse = (raw) => {
  return new DashboardResponseDTO({
    stats: raw.stats,
    agingBuckets: raw.agingBuckets,
    recoveryByDca: raw.recoveryByDca,
    recoveryTrend: raw.recoveryTrend
  });
};
