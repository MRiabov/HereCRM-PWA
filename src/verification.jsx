import React from 'react';
import { createRoot } from 'react-dom/client';
import ChatToolCard from './components/ChatToolCard';

// Mock API for QuickBooks connect testing
import { api } from './services/api';
api.getQBConnectUrl = async () => ({ url: 'https://mock-qb-url.com' });

const VerificationApp = () => {
  return (
    <>
      <h2 className="text-xl font-bold text-gray-800 w-full text-left">QuickBooks Cards</h2>
      <ChatToolCard tool="ConnectQuickBooksTool" data={{}} />
      <ChatToolCard tool="DisconnectQuickBooksTool" data={{}} />
      <ChatToolCard tool="GetSyncStatusTool" data={{}} />

      <h2 className="text-xl font-bold text-gray-800 w-full text-left mt-8">Owner Tools Cards</h2>
      <ChatToolCard tool="UpdateSettingsTool" data={{}} />
      <ChatToolCard tool="ManageEmployeesTool" data={{}} />
      <ChatToolCard tool="ExitDataManagementTool" data={{}} />
      <ChatToolCard tool="PromoteUserTool" data={{}} />
      <ChatToolCard tool="DismissUserTool" data={{}} />
    </>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<VerificationApp />);
