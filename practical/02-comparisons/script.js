const output = document.querySelector("#output");
const runBtn = document.querySelector("#runBtn");

runBtn.addEventListener("click", () => {
  const results = [
    `5 > 4 = ${5 > 4}`,
    `"apple" > "pineapple" = ${"apple" > "pineapple"}`,
    `"2" > "12" = ${"2" > "12"}`,
    `undefined == null = ${undefined == null}`,
    `undefined === null = ${undefined === null}`,
    `null == "\\n0\\n" = ${null == "\n0\n"}`,
    `null === +"\\n0\\n" = ${null === +"\n0\n"}`
  ];

  output.textContent = results.join("\n");
});
