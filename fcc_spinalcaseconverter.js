function spinalCase(str) {
  const regExCapital = /(?<!\s|\b|_)[A-Z]/g;
  const regExOther = /[-\s_]+/g;

  const newStr = str.replace(regExCapital, (match) => {
    return " " + match;
  });
  const spinal = newStr.replace(regExOther, "-").toLowerCase();

  return spinal;
}
/*console.log(spinalCase("This Is Spinal Tap"));
console.log(spinalCase("thisIsSpinalTap"));
console.log(spinalCase("The_Andy_Griffith_Show"));
console.log(spinalCase("Teletubbies say Eh-oh"));
console.log(spinalCase("AllThe-small Things"));
console.log(spinalCase("thisIs_spinal tap"));
console.log(spinalCase("Hello   World"));*/

module.exports = { spinalCase };
