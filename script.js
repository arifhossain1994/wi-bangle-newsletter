// Bangla month names
const banglaMonths = [
  "বৈশাখ",
  "জ্যৈষ্ঠ",
  "আষাঢ়",
  "শ্রাবণ",
  "ভাদ্র",
  "আশ্বিন",
  "কার্তিক",
  "অগ্রহায়ণ",
  "পৌষ",
  "মাঘ",
  "ফাল্গুন",
  "চৈত্র",
];
const banglaNumbers = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
function convertToBanglaNumber(num) {
  return String(num)
    .split("")
    .map((digit) => banglaNumbers[parseInt(digit)])
    .join("");
}

function gregorianToBangla(date) {
  const gYear = date.getFullYear();
  const gMonth = date.getMonth() + 1;
  const gDay = date.getDate();

  // 1. Calculate the Bangla Year
  // April 14 is the start of the Bangla Year.
  // If the current date is before April 14, it's the previous Bangla year.
  let bYear = gYear - 593;

  const isLeapYear =
    (gYear % 4 === 0 && gYear % 100 !== 0) || gYear % 400 === 0;
  const gMonthDays = [
    31,
    isLeapYear ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  let daysSinceJanuary = 0;
  for (let i = 0; i < gMonth - 1; i++) {
    daysSinceJanuary += gMonthDays[i];
  }
  daysSinceJanuary += gDay;

  // 2. Define the start day for Pahela Baishakh (April 14th)
  // In a leap year, April 14 is the 105th day. In a normal year, it's the 104th.
  const bengaliNewYearDay = isLeapYear ? 105 : 104;

  if (daysSinceJanuary < bengaliNewYearDay) {
    bYear--;
    // If we are in the "prev" year section, we need the total days of the previous Gregorian year
    const prevYear = gYear - 1;
    const isPrevLeap =
      (prevYear % 4 === 0 && prevYear % 100 !== 0) || prevYear % 400 === 0;
    daysSinceJanuary += isPrevLeap ? 366 : 365;
  }

  let daysIntoYear = daysSinceJanuary - (bengaliNewYearDay - 1);

  // 3. Define Month Lengths (Bangladesh Standard)
  // Baishakh to Bhadra (first 5 months) = 31 days
  // Ashvin to Chaitra (next 7 months) = 30 days
  // Note: In leap years, Falgun (index 10) is 31 days.
  const bMonthDays = [31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 30, 30];

  if (isLeapYear) {
    bMonthDays[10] = 31; // Falgun becomes 31 days in a leap year
  }

  let bMonth = 0;
  while (daysIntoYear > bMonthDays[bMonth]) {
    daysIntoYear -= bMonthDays[bMonth];
    bMonth++;
  }

  let bDay = daysIntoYear;

  return { year: bYear, month: bMonth, day: bDay };
}

// Initialize page on load
document.addEventListener("DOMContentLoaded", function () {
  // Display today's date
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const today = new Date().toLocaleDateString("en-US", options);
  const todayElement = document.getElementById("today-date");
  if (todayElement) {
    todayElement.textContent = today;
  }

  // Display Bangla date
  const banglaDateElement = document.getElementById("bangla-date");
  if (banglaDateElement) {
    const banglaDate = gregorianToBangla(new Date());
    const banglaDateText = `${convertToBanglaNumber(banglaDate.day)} ${banglaMonths[banglaDate.month]} ${convertToBanglaNumber(banglaDate.year)}`;
    banglaDateElement.textContent = banglaDateText;
  }

  // Load current month content (only on index page)
  const currentMonthContent = document.getElementById("current-month-content");
  if (currentMonthContent && typeof currentMonthHTML !== "undefined") {
    currentMonthContent.innerHTML = currentMonthHTML;
  }

  // Active nav link
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", function (e) {
      document
        .querySelectorAll(".nav-link")
        .forEach((l) => l.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Form submission (if contact form exists)
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Thank you for your message! We will get back to you soon.");
      this.reset();
    });
  }
});
