import React from 'react';
import AddJobCard from './chat/cards/AddJobCard';
import AccessRestrictedCard from './chat/cards/AccessRestrictedCard';
import AutorouteCard from './chat/cards/AutorouteCard';
import FinishJobCard from './chat/cards/FinishJobCard';
import ProfitabilityCard from './chat/cards/ProfitabilityCard';
import QuoteReadyCard from './chat/cards/QuoteReadyCard';
import ETASharingCard from './chat/cards/ETASharingCard';
import UndoCard from './chat/cards/UndoCard';
import HelpCard from './chat/cards/HelpCard';
import RequestUpgradeCard from './chat/cards/RequestUpgradeCard';
import ExportQueryCard from './chat/cards/ExportQueryCard';

const ChatToolCard = ({ tool, data, onExecute }) => {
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
            <CardComponent data={data} onExecute={onExecute} />
        </div>
    );
};

export default ChatToolCard;
