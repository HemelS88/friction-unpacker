export async function fetchReflection({
  question,
  userInput,
  stepIndex,
  totalSteps,
  isExplore = false,
}) {
  const response = await fetch("/.netlify/functions/fetchReflection", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      question,
      userInput,
      stepIndex,
      totalSteps,
      isExplore,
    }),
  });

  if (!response.ok)
    throw new Error(`Netlify function error: ${response.status}`);

  const data = await response.json();
  return data.reflection;
}
