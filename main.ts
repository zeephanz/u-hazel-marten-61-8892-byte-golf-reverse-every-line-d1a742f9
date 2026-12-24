import fs from "fs";
const name = fs.readdirSync("/input")[0];
let text = fs.readFileSync("/input/" + name, "utf8");
if (text && !text.endsWith("\n")) text += "\n";
fs.writeFileSync("/output/" + name.replace(".in", ".out"), text.split("\n").map(line => [...line].reverse().join("")).join("\n"));
