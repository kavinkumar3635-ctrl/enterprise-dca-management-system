export class DashboardResponseDTO {
  constructor({ stats, agingBuckets, recoveryByDca, recoveryTrend }) {
    this.stats = stats;
    this.agingBuckets = agingBuckets;
    this.recoveryByDca = recoveryByDca;
    this.recoveryTrend = recoveryTrend;
  }
}
