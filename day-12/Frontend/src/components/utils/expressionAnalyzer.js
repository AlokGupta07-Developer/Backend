
export function analyzeExpression(blendshapes) {
  if (!blendshapes?.length) {
    return null;
  }

  const categories = blendshapes[0].categories;

  const getScore = (name) => {
    return categories.find(
      (item) => item.categoryName === name
    )?.score ?? 0;
  };

  const smile =
    (getScore("mouthSmileLeft") +
      getScore("mouthSmileRight")) / 2;

  const blink =
    (getScore("eyeBlinkLeft") +
      getScore("eyeBlinkRight")) / 2;

  const mouthOpen = getScore("jawOpen");

  const eyebrowUp = getScore("browInnerUp");

  return {
    smile: Number(smile.toFixed(2)),
    blink: Number(blink.toFixed(2)),
    mouthOpen: Number(mouthOpen.toFixed(2)),
    eyebrowUp: Number(eyebrowUp.toFixed(2)),

    movements: {
      smileDetected: smile > 0.6,
      eyesBlinking: blink > 0.6,
      mouthOpen: mouthOpen > 0.6,
      eyebrowRaised: eyebrowUp > 0.5
    }
  };
}
