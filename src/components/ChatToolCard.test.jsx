import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

describe('Tool Card Consistency', () => {
    it('should have a frontend card for every backend tool defined in rbac_tools.yaml', () => {
        // Path to backend tools config
        // Note: In a real CI environment, this might need to be adjusted or the file mocked
        const rbacPath = path.resolve(__dirname, '../../../HereCRM/src/assets/rbac_tools.yaml');
        
        if (!fs.existsSync(rbacPath)) {
            console.warn('Could not find rbac_tools.yaml at ' + rbacPath + '. Skipping test.');
            return;
        }

        const rbacContent = fs.readFileSync(rbacPath, 'utf8');
        const rbacConfig = yaml.load(rbacContent);
        const backendTools = Object.keys(rbacConfig.tools);

        // Read ChatToolCard.jsx to get the cardMap
        const componentPath = path.resolve(__dirname, './ChatToolCard.jsx');
        const componentContent = fs.readFileSync(componentPath, 'utf8');

        // Extract the cardMap object using regex (simple but effective for this case)
        const cardMapMatch = componentContent.match(/const cardMap = \{([\s\S]*?)\};/);
        expect(cardMapMatch).not.toBeNull();
        
        const cardMapEntries = cardMapMatch[1];
        
        // Check each tool
        const missingTools = [];
        backendTools.forEach(tool => {
            // Check if the tool name exists as a key in the cardMap
            const toolRegex = new RegExp(`['"]${tool}['"]\\s*:`);
            if (!toolRegex.test(cardMapEntries)) {
                missingTools.push(tool);
            }
        });

        if (missingTools.length > 0) {
            throw new Error(`The following tools are missing UI cards in ChatToolCard.jsx:\n${missingTools.join('\n')}`);
        }
    });

    it('should import all components defined in cardMap', () => {
        const componentPath = path.resolve(__dirname, './ChatToolCard.jsx');
        const componentContent = fs.readFileSync(componentPath, 'utf8');
        
        const cardMapMatch = componentContent.match(/const cardMap = \{([\s\S]*?)\};/);
        const cardMapEntries = cardMapMatch[1];
        
        // Extract component names (values in the map)
        const componentNames = [...new Set(cardMapEntries.split(',').map(entry => {
            const parts = entry.split(':');
            return parts[1] ? parts[1].trim() : null;
        }).filter(name => name && !name.startsWith('//')))];

        componentNames.forEach(name => {
            // Check if there is an import statement for this component
            const importRegex = new RegExp(`import\\s+${name}\\s+from`);
            expect(componentContent).toMatch(importRegex);
        });
    });
});
