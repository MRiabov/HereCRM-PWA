import React from "react";
import AddJobCard from "./chat/cards/AddJobCard";
import AddLeadCard from "./chat/cards/AddLeadCard";
import EditCustomerCard from "./chat/cards/EditCustomerCard";
import AccessRestrictedCard from "./chat/cards/AccessRestrictedCard";
import AutorouteCard from "./chat/cards/AutorouteCard";
import FinishJobCard from "./chat/cards/FinishJobCard";
import ProfitabilityCard from "./chat/cards/ProfitabilityCard";
import QuoteReadyCard from "./chat/cards/QuoteReadyCard";
import ETASharingCard from "./chat/cards/ETASharingCard";
import UndoCard from "./chat/cards/UndoCard";
import HelpCard from "./chat/cards/HelpCard";
import RequestUpgradeCard from "./chat/cards/RequestUpgradeCard";
import AddRequestCard from "./chat/cards/AddRequestCard";
import ExportQueryCard from "./chat/cards/ExportQueryCard";
import ScheduleCard from "./chat/cards/ScheduleCard";
import AddExpenseCard from "./chat/cards/AddExpenseCard";
import CheckInCard from "./chat/cards/CheckInCard";
import StartJobCard from "./chat/cards/StartJobCard";
import AssignJobCard from "./chat/cards/AssignJobCard";
import LocateEmployeeCard from "./chat/cards/LocateEmployeeCard";
import DefaultToolCard from "./chat/cards/DefaultToolCard";
import SearchCard from "./chat/cards/SearchCard";
import SendStatusCard from "./chat/cards/SendStatusCard";
import BroadcastToolCard from "./chat/cards/BroadcastToolCard";
import ConvertRequestCard from "./chat/cards/ConvertRequestCard";
import CheckOutCard from "./chat/cards/CheckOutCard";
import GetPipelineCard from "./chat/cards/GetPipelineCard";
import LeaveBusinessCard from "./chat/cards/LeaveBusinessCard";
import SendInvoiceCard from "./chat/cards/SendInvoiceCard";
import UpdateCustomerStageCard from "./chat/cards/UpdateCustomerStageCard";

// New cards
import UpdateSettingsCard from "./chat/cards/UpdateSettingsCard";
import ManageServiceCard from "./chat/cards/ManageServiceCard";
import BillingStatusCard from "./chat/cards/BillingStatusCard";
import ManageEmployeesCard from "./chat/cards/ManageEmployeesCard";
import ExitDataManagementCard from "./chat/cards/ExitDataManagementCard";
import QuickBooksCard from "./chat/cards/QuickBooksCard";

const ChatToolCard = ({ tool, data, onExecute, isExecuted = false }) => {
	// Map tool names from rbac_tools.yaml to card components
	const cardMap = {
		AddJobTool: AddJobCard,
		ScheduleJobTool: AddJobCard, // Alias ScheduleJobTool to AddJobCard
		AccessRestricted: AccessRestrictedCard, // Persona disclaimer / restriction
		AutorouteTool: AutorouteCard,
		FinishJobTool: FinishJobCard,
		ProfitabilityTool: ProfitabilityCard, // Custom name as requested
		CreateQuoteTool: QuoteReadyCard,
		CheckETATool: ETASharingCard,
		UndoTool: UndoCard,
		ConvertRequestTool: ConvertRequestCard,
		HelpTool: HelpCard,
		RequestUpgradeTool: RequestUpgradeCard,
		ExportQueryTool: ExportQueryCard,
		ShowScheduleTool: ScheduleCard,

		// Employee Level
		AddLeadTool: AddLeadCard,
		EditCustomerTool: EditCustomerCard,
		AddRequestTool: AddRequestCard,
		SearchTool: SearchCard,
		SendStatusTool: SendStatusCard,
		LeaveBusinessTool: LeaveBusinessCard,
		AddExpenseTool: AddExpenseCard,
		CheckInTool: CheckInCard,
		CheckOutTool: CheckOutCard,
		StartJobTool: StartJobCard,

		// Manager Level
		LocateEmployeeTool: LocateEmployeeCard,
		AssignJobTool: AssignJobCard,
		GetPipelineTool: GetPipelineCard,
		UpdateCustomerStageTool: UpdateCustomerStageCard,
		// ConvertRequestTool removed from here as it is mapped above
		MassEmailTool: BroadcastToolCard,
		ExecuteBlastTool: BroadcastToolCard,
		SendInvoiceTool: SendInvoiceCard,

		// Owner Level
		UpdateSettingsTool: UpdateSettingsCard,
		GetWorkflowSettingsTool: UpdateSettingsCard,
		UpdateWorkflowSettingsTool: UpdateSettingsCard,

		AddServiceTool: ManageServiceCard,
		EditServiceTool: ManageServiceCard,
		DeleteServiceTool: ManageServiceCard,

		GetBillingStatusTool: BillingStatusCard,

		ManageEmployeesTool: ManageEmployeesCard,
		PromoteUserTool: ManageEmployeesCard,
		DismissUserTool: ManageEmployeesCard,

		ExitDataManagementTool: ExitDataManagementCard,

		ConnectQuickBooksTool: QuickBooksCard,
		DisconnectQuickBooksTool: QuickBooksCard,
		GetSyncStatusTool: QuickBooksCard,
	};

	const CardComponent = cardMap[tool];

	if (!CardComponent) {
		console.warn(`No UI card implemented for tool: ${tool}`);
		return null; // Fallback to standard text response
	}

	return (
		<div className="w-full animate-in fade-in slide-in-from-bottom-2 duration-300">
			<CardComponent
				tool={tool}
				data={data}
				onExecute={onExecute}
				isExecuted={isExecuted}
			/>
		</div>
	);
};

export default ChatToolCard;
