import { camelCase } from "./case"
export const controllerSyntax = (feature: string) => {
    const ui = [
        `import ${camelCase(feature)}Model from './${feature}.model'`,
        `import { Request, Response } from 'express'`,
        `export const fetch${camelCase(feature)} = async (req: Request, res: Response) => {`, 
        ` \tres.status(200).json({message: "Hello"})`,
        `}`
    ]
    return ui;
}
