// Station names for the maps and signs, where the full titles don't fit.
const short = {
  bcgx: "BCG X", emc: "EMC", ta: "Northwestern TA", shattemuc: "Shattemuc", sensify: "Sensify", outlier: "Outlier",
  imn: "IMN Law", "robotic-arm": "Robotic Arm", gauntlet: "Gauntlet",
};
export const stationName = (item) => short[item.id] || item.title || item.company;
