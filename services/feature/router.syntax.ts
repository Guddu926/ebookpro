import { camelCase } from './case';

export const routerSyntax = (feature: string): string[] => {
  const name = camelCase(feature);

  const ui = [
    `import express from 'express';`,
    `import { fetch${name} } from './${feature}.controller';`,
    ``,
    `const ${name}Router = express.Router();`,
    ``,
    `${name}Router.get('/', fetch${name});`,
    ``,
    `export default ${name}Router;`
  ];

  return ui;
};
