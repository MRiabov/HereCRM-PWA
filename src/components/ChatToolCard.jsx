import React from 'react';
import AddJobCard from './cards/AddJobCard';
import AccessRestrictedCard from './cards/AccessRestrictedCard';
import AutorouteCard from './cards/AutorouteCard';
import FinishJobCard from './cards/FinishJobCard';
import ProfitabilityCard from './cards/ProfitabilityCard';
import QuoteReadyCard from './cards/QuoteReadyCard';
import ETASharingCard from './cards/ETASharingCard';
import UndoCard from './cards/UndoCard';
import HelpCard from './cards/HelpCard';
import RequestUpgradeCard from './cards/RequestUpgradeCard';
import ExportQueryCard from './cards/ExportQueryCard';

const ChatToolCard = ({ tool, data }) => {
    // Map tool names from rbac_tools.yaml to card components
    const cardMap = {
        'AddJobTool': AddJobCard,
        'AccessRestricted': AccessRestrictedCard, // Persona disclaimer / restriction
        'AutorouteTool': AutorouteCard,
        'FinishJobTool': FinishJobCard,
        'ProfitabilityTool': ProfitabilityCard, // Custom name as requested
        'CreateQuoteTool': QuoteReadyCard,
        'CheckETATool': ETASharingCard,
        'UndoTool': UndoCard,
        'HelpTool': HelpCard,
        'RequestUpgradeTool': RequestUpgradeCard,
        'ExportQueryTool': ExportQueryCard,
    };

    const CardComponent = cardMap[tool];

    if (!CardComponent) {
        console.warn(`No UI card implemented for tool: ${tool}`);
        return null; // Fallback to standard text response
    }

    return (
        <div className="w-full animate-in fade-in slide-in-from-bottom-2 duration-300">
            <CardComponent data={data} />
        </div>
    );
};

export default ChatToolCard;
