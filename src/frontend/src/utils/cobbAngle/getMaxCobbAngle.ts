const ANGLE_NAMES: (keyof AnglesType)[] = ["pt", "mt", "tl"];

export default function getMaxCobbAngle(
  anglesObject: AnglesType
): { max: keyof AnglesType | null; value: number | null } {
  // Safely extract numeric angles; use -Infinity for missing/non-numeric
  const angles = ANGLE_NAMES.map((name) => {
    const val = anglesObject?.[name]?.angle;
    return typeof val === "number" && !isNaN(val) ? val : Number.NEGATIVE_INFINITY;
  });

  const maxVal = Math.max(...angles);
  if (maxVal === Number.NEGATIVE_INFINITY) {
    // No valid angles found
    return { max: null, value: null };
  }

  const index = angles.indexOf(maxVal);
  return {
    max: ANGLE_NAMES[index],
    value: maxVal,
  };
}
