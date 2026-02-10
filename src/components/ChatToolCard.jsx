import React from "react";
import AccessRestrictedCard from "./chat/cards/AccessRestrictedCard";
import AddExpenseCard from "./chat/cards/AddExpenseCard";
import AddJobCard from "./chat/cards/AddJobCard";
import AddLeadCard from "./chat/cards/AddLeadCard";
import AddRequestCard from "./chat/cards/AddRequestCard";
import AssignJobCard from "./chat/cards/AssignJobCard";
import AutorouteCard from "./chat/cards/AutorouteCard";
import BillingStatusCard from "./chat/cards/BillingStatusCard";
import BroadcastToolCard from "./chat/cards/BroadcastToolCard";
import CheckInCard from "./chat/cards/CheckInCard";
import CheckOutCard from "./chat/cards/CheckOutCard";
import ConvertRequestCard from "./chat/cards/ConvertRequestCard";
import DefaultToolCard from "./chat/cards/DefaultToolCard";
import EditCustomerCard from "./chat/cards/EditCustomerCard";
import ETASharingCard from "./chat/cards/ETASharingCard";
import ExitDataManagementCard from "./chat/cards/ExitDataManagementCard";
import ExportQueryCard from "./chat/cards/ExportQueryCard";
import FinishJobCard from "./chat/cards/FinishJobCard";
import GetPipelineCard from "./chat/cards/GetPipelineCard";
import HelpCard from "./chat/cards/HelpCard";
import LeaveBusinessCard from "./chat/cards/LeaveBusinessCard";
import LocateEmployeeCard from "./chat/cards/LocateEmployeeCard";
import ManageEmployeesCard from "./chat/cards/ManageEmployeesCard";
import ManageServiceCard from "./chat/cards/ManageServiceCard";
import ProfitabilityCard from "./chat/cards/ProfitabilityCard";
import QuickBooksCard from "./chat/cards/QuickBooksCard";
import QuoteReadyCard from "./chat/cards/QuoteReadyCard";
import RequestUpgradeCard from "./chat/cards/RequestUpgradeCard";
import ScheduleCard from "./chat/cards/ScheduleCard";
import SearchCard from "./chat/cards/SearchCard";
import SendInvoiceCard from "./chat/cards/SendInvoiceCard";
import SendStatusCard from "./chat/cards/SendStatusCard";
import StartJobCard from "./chat/cards/StartJobCard";
import UndoCard from "./chat/cards/UndoCard";
import UpdateCustomerStageCard from "./chat/cards/UpdateCustomerStageCard";
import UpdateSettingsCard from "./chat/cards/UpdateSettingsCard";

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
		AddServiceTool: ManageServiceCard,
		EditServiceTool: ManageServiceCard,
		DeleteServiceTool: ManageServiceCard,
		GetBillingStatusTool: BillingStatusCard,
		ManageEmployeesTool: ManageEmployeesCard,
		ExitDataManagementTool: ExitDataManagementCard,
		GetWorkflowSettingsTool: UpdateSettingsCard,
		UpdateWorkflowSettingsTool: UpdateSettingsCard,
		ConnectQuickBooksTool: QuickBooksCard,
		DisconnectQuickBooksTool: QuickBooksCard,
		GetSyncStatusTool: QuickBooksCard,
		PromoteUserTool: ManageEmployeesCard,
		DismissUserTool: ManageEmployeesCard,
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
