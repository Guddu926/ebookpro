import { existsSync, mkdirSync, writeFileSync } from "fs";
import { modelSyntax } from "./model-syntax";
import logger from "node-color-log";
import path from "path";
import { controllerSyntax } from "./controller-syntax";
import { routerSyntax } from "./router.syntax";
import { endpointSetup } from "./endPoint";
const argArray = process.argv.slice(2);
const args = argArray.map((item)=>item.toLowerCase())
const feature = args.join("-");
const root = process.cwd();
const folder = path.join(root, "src", feature);

 
const featureService = ()=>{
    try {
    if (existsSync(folder)) {
        logger.error("Service already exists");
        process.exit(1); // Stop further execution
    }

    mkdirSync(folder);  // Ensures parent folders are created
    writeFileSync(path.join(folder, `${feature}.model.ts`), modelSyntax(feature).join("\n").toString() ); // Added empty content

    writeFileSync(path.join(folder, `${feature}.controller.ts`), controllerSyntax(feature).join("\n").toString()); // Added empty content
  
        // routes and service files
    writeFileSync(path.join(folder, `${feature}.routes.ts`), routerSyntax(feature).join("\n").toString()); // Added empty content

    writeFileSync(path.join(folder, `${feature}.interface.ts`), '// Interface'); // Added empty content
    
    writeFileSync(path.join(folder, `${feature}.service.ts`), '// Service' ); // Added empty content
    
   endpointSetup(feature)
    
    logger.success(`${feature} service created successfully.`);
} catch (err:any) {
    logger.error("Error creating service:", err);
}
}
featureService();
