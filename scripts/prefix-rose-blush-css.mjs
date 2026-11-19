import fs from "node:fs";

const input = "src/TEMPLATE POZIVNICE/rose-blush/RoseBlush.css";
const output = "src/invitations/invitation6/rose-blush/RoseBlush.css";

let src = fs.readFileSync(input, "utf8");
src = src.replaceAll("--qb-", "--inv6-qb-");
src = src.replaceAll("@keyframes qb-", "@keyframes inv6-qb-");
src = src.replaceAll(".rose-blush", ".invitation6-rose-blush");
src = src.replaceAll(".qb-", ".inv6-qb-");
src = src.replace(
  /(^|[^\w-])qb-(card-in|frame-in|card-float|icon-float|sheen|flap|drift-\d)/gm,
  "$1inv6-qb-$2",
);

src = src
  .split(/\r?\n/)
  .map((line) => {
    if (
      /^\s*\.(invitation6-rose-blush|inv6-qb-)/.test(line) &&
      !line.includes(".invitation-6-route")
    ) {
      return line.replace(/^(\s*)\./, "$1.invitation-6-route .");
    }
    return line;
  })
  .join("\n");

src = src.replaceAll(
  ".invitation-6-route .invitation-6-route ",
  ".invitation-6-route ",
);

fs.writeFileSync(output, src);
console.log("wrote", output);
console.log("has 100vw:", src.includes("100vw"));
console.log("card-width 100%:", src.includes("--inv6-qb-card-width: 100%"));
console.log(
  "route count:",
  (src.match(/invitation-6-route/g) || []).length,
);
