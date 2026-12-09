import { parseGovernanceStateVars } from "./parseGovernanceStateVars";

const A = "3Y24IXW57546PQAPQ2SXYEPEDNX4KC6Y";
const B = "6J2YA4S53FLCLXSGFYUBHQGJH4RCZQ5Y";

describe("parseGovernanceStateVars", () => {
  // USDC_2 import governance (5IO7MVGCGTE73H5WLOJH7PE4JH2T7QNM): a feed name with "_" used to crash the parser
  test("oracle feed names with underscores", () => {
    const { balances, paramsInfo } = parseGovernanceStateVars({
      [`balance_${A}`]: 40,
      [`balance_${B}`]: 8,
      [`choice_${A}_oracles`]: "JPQKPRI5FMTQRJF4ZZMYZYDQVRD55OTC/GBYTE_USD",
      [`choice_${B}_oracles`]: `${B}*P`,
      [`choice_${A}_min_price`]: 0.2,
      leader_oracles: "JPQKPRI5FMTQRJF4ZZMYZYDQVRD55OTC/GBYTE_USD",
      challenging_period_start_ts_oracles: 1796254349,
      "support_oracles_JPQKPRI5FMTQRJF4ZZMYZYDQVRD55OTC/GBYTE_USD": 40,
      [`support_oracles_JPQKPRI5FMTQRJF4ZZMYZYDQVRD55OTC/GBYTE_USD_${A}`]: 40,
      [`support_oracles_${B}*P`]: 8,
      [`support_oracles_${B}*P_${B}`]: 8,
      "support_min_price_0.2": 30,
      [`support_min_price_0.2_${A}`]: 30,
    }, "Obyte", "import");

    expect(balances).toEqual({ [A]: 40, [B]: 8 });
    expect(paramsInfo.oracles.leader).toBe("JPQKPRI5FMTQRJF4ZZMYZYDQVRD55OTC/GBYTE_USD");
    expect(paramsInfo.oracles.challenging_period_start_ts).toBe(1796254349);
    expect(paramsInfo.oracles.supports).toEqual({
      "JPQKPRI5FMTQRJF4ZZMYZYDQVRD55OTC/GBYTE_USD": [{ address: A, support: 40 }],
      [`${B}*P`]: [{ address: B, support: 8 }],
    });
    expect(paramsInfo.min_price.supports).toEqual({ "0.2": [{ address: A, support: 30 }] });
  });

  // ETH_2 import governance (EDF45IKFVT2SSOSU7CRSSHY5ZAEZ4QJW): long values are keyed by their sha256
  test("long oracle lists keyed by hash", () => {
    const oracles = "JPQKPRI5FMTQRJF4ZZMYZYDQVRD55OTC*ETH_USD JPQKPRI5FMTQRJF4ZZMYZYDQVRD55OTC/GBYTE_USD";
    const hash = "tRjLo4Xj2074EiLhj8zvOvxPqwIh92hL7UNvySWvONc=";
    const { paramsInfo } = parseGovernanceStateVars({
      [`choice_${A}_oracles`]: oracles,
      [`support_oracles_${hash}`]: 10030,
      [`support_oracles_${hash}_${A}`]: 10030,
    }, "Obyte", "import");

    expect(paramsInfo.oracles.supports).toEqual({ [oracles]: [{ address: A, support: 10030 }] });
  });

  test("export governance has no import-only params", () => {
    const { paramsInfo } = parseGovernanceStateVars({ [`choice_${A}_ratio`]: 1.5, [`support_ratio_1.5_${A}`]: 5 }, "Obyte", "export");
    expect(paramsInfo.oracles).toBeUndefined();
    expect(paramsInfo.ratio.choices).toEqual({ [A]: 1.5 });
    expect(paramsInfo.ratio.supports).toEqual({ "1.5": [{ address: A, support: 5 }] });
  });
});
