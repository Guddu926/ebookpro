import { readFileSync, writeFileSync } from "fs"
import path from "path"
import { camelCase } from "./case";

export const endpointSetup = (feature: string)=>{
   const name = camelCase(feature)
   const root = process.cwd()
   const serverFile = path.join(root, "src", "index.ts")
   const contents = readFileSync(serverFile, "utf-8")
  const arr = contents.split("\n")

  const ui: string[] = []; // Correct array declaration with type annotation

for (let item of arr) {
  ui.push(item);    

  if (item === "// Routes \r") {
    ui.push(`import ${name}Router from "./${feature}/${feature}.routes"`);
  }
}
ui.push(`app.use("/${feature}", ${name}Router);`);
writeFileSync(path.join(serverFile), ui.join("\n").toString(), "utf-8");
return true
}
