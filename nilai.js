const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Masukkan nilai (0-100): ", (input) => {
  const nilai = Number(input);
  let grade;

  if (nilai >= 85 && nilai <= 100) {
    grade = "A";
  } else if (nilai >= 70) {
    grade = "B";
  } else if (nilai >= 55) {
    grade = "C";
  } else if (nilai >= 40) {
    grade = "D";
  } else if (nilai >= 0) {
    grade = "E";
  } else {
    grade = "Nilai tidak valid!";
  }

  console.log("Nilai huruf kamu adalah:", grade);
  readline.close();
});

