function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "PASS" : "FAIL", label, ok ? "" : `ได้ ${JSON.stringify(actual)} ควรได้ ${JSON.stringify(expected)}`);
}

// A1. แปลงอุณหภูมิ
function celsiusToFahrenheit(c) {
  const f = (c * 9) / 5 + 32;
  return `${c}°C = ${f}°F`;
}

check("A1", celsiusToFahrenheit(30), "30°C = 86°F");
check("A1", celsiusToFahrenheit(0), "0°C = 32°F");
check("A1", celsiusToFahrenheit(100), "100°C = 212°F");