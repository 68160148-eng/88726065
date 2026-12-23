const fullName = "Thanapon Thongin";
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 2;

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);

function getGrade(score) {
  if (typeof score !== "number" || Number.isNaN(score) || score < 0 || score > 100) {
    return "Invalid";
  }
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}

// ทดสอบอย่างน้อย 5 ค่าที่แตกต่างกัน
console.log(getGrade(95)); // A
console.log(getGrade(85)); // B
console.log(getGrade(65)); // C
console.log(getGrade(55)); // D
console.log(getGrade(40)); // F

// ตรวจตัวเองที่ค่าขอบ (ต้องได้ true ทุกบรรทัด)
console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "C+");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "D");
console.log(getGrade(59) === "F");

// วนซ้ำ array รายวิชา
for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}

// โจทย์ต่อยอด: ตรวจสอบรูปแบบอีเมลเบื้องต้น
function isValidEmail(email) {
  if (typeof email !== "string") return false;
  const trimmed = email.trim();
  const atIndex = trimmed.indexOf("@");
  const dotIndex = trimmed.lastIndexOf(".");
  return (
    atIndex > 0 &&
    dotIndex > atIndex + 1 &&
    dotIndex < trimmed.length - 1 &&
    !trimmed.includes(" ")
  );
}

console.log(isValidEmail("student@example.com")); // true
console.log(isValidEmail("invalid-email"));       // false
console.log(isValidEmail("user@domain"));          // false
console.log(isValidEmail("user name@site.com"));   // false