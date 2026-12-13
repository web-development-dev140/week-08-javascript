// Week 8 | The same decision works for any time allowance.
const cedarMinutes = 30;

function checkTrail(available) {
  const gap = Math.abs(available - cedarMinutes);
  const unit = gap === 1 ? " minute" : " minutes";
  if (available < cedarMinutes) {
    return "Cedar Loop is " + gap + unit + " over your limit.";
  }
  if (available === cedarMinutes) {
    return "Cedar Loop fits exactly.";
  }
  return "Cedar Loop fits with " + gap + unit + " to spare.";
}

const result = document.querySelector("#result");

const exampleMinutes = 45;
result.textContent = "With " + exampleMinutes + " minutes: " + checkTrail(exampleMinutes);

// Try 29, 30 and 31. How would you compare several trails?
