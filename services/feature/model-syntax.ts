import { camelCase } from "./case";
export const modelSyntax = (feature: string)=>{
    const name = camelCase(feature); 
    return [
        `import { model, Schema } from "mongoose"\n`,
        `const schema = new Schema({\n`,
        `\n},{timestamps: true})\n`,
        `const ${name}Model = model("${name}", schema);\n`,
        `export default ${name}Model;`


    ]
}