import React from 'react';
import ReactDOM from 'react-dom/client';
import ChatToolCard from './components/ChatToolCard';
import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px', background: '#f8fafc', minHeight: '100vh' }}>
      <h1>Owner Tools Card Test</h1>
      <ChatToolCard tool="UpdateSettingsTool" data={{ someSetting: true }} onExecute={() => {}} />
      <ChatToolCard tool="ManageEmployeesTool" data={{}} onExecute={() => {}} />

      <h1>QuickBooks Card Test</h1>
      <ChatToolCard tool="ConnectQuickBooksTool" data={{}} onExecute={() => {}} />
      <ChatToolCard tool="GetSyncStatusTool" data={{ lastSync: '2023-10-27T10:00:00Z' }} onExecute={() => {}} />
    </div>
  </BrowserRouter>
);
