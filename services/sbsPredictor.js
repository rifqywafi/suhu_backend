exports.predictSBS = (temperature, humidity) => {
  let risk = "LOW";

  if (
    temperature < 20 ||
    temperature > 26 ||
    humidity < 30 ||
    humidity > 70
  ) {
    risk = "MEDIUM";
  }

  if (
    temperature < 18 ||
    temperature > 30 ||
    humidity < 20 ||
    humidity > 80
  ) {
    risk = "HIGH";
  }

  return risk;
};
