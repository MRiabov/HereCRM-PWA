import React, { Suspense } from "react";

const AddJobCard = React.lazy(() => import("./chat/cards/AddJobCard"));
const AddLeadCard = React.lazy(() => import("./chat/cards/AddLeadCard"));
const EditCustomerCard = React.lazy(
	() => import("./chat/cards/EditCustomerCard"),
);
const AccessRestrictedCard = React.lazy(
	() => import("./chat/cards/AccessRestrictedCard"),
);
const AutorouteCard = React.lazy(() => import("./chat/cards/AutorouteCard"));
const FinishJobCard = React.lazy(() => import("./chat/cards/FinishJobCard"));
const ProfitabilityCard = React.lazy(
	() => import("./chat/cards/ProfitabilityCard"),
);
const QuoteReadyCard = React.lazy(() => import("./chat/cards/QuoteReadyCard"));
const ETASharingCard = React.lazy(() => import("./chat/cards/ETASharingCard"));
const UndoCard = React.lazy(() => import("./chat/cards/UndoCard"));
const HelpCard = React.lazy(() => import("./chat/cards/HelpCard"));
const RequestUpgradeCard = React.lazy(
	() => import("./chat/cards/RequestUpgradeCard"),
);
const AddRequestCard = React.lazy(() => import("./chat/cards/AddRequestCard"));
const ExportQueryCard = React.lazy(
	() => import("./chat/cards/ExportQueryCard"),
);
const ScheduleCard = React.lazy(() => import("./chat/cards/ScheduleCard"));
const AddExpenseCard = React.lazy(() => import("./chat/cards/AddExpenseCard"));
const CheckInCard = React.lazy(() => import("./chat/cards/CheckInCard"));
const StartJobCard = React.lazy(() => import("./chat/cards/StartJobCard"));
const AssignJobCard = React.lazy(() => import("./chat/cards/AssignJobCard"));
const LocateEmployeeCard = React.lazy(
	() => import("./chat/cards/LocateEmployeeCard"),
);
const DefaultToolCard = React.lazy(
	() => import("./chat/cards/DefaultToolCard"),
);
const SearchCard = React.lazy(() => import("./chat/cards/SearchCard"));
const SendStatusCard = React.lazy(() => import("./chat/cards/SendStatusCard"));
const BroadcastToolCard = React.lazy(
	() => import("./chat/cards/BroadcastToolCard"),
);
const ConvertRequestCard = React.lazy(
	() => import("./chat/cards/ConvertRequestCard"),
);
const CheckOutCard = React.lazy(() => import("./chat/cards/CheckOutCard"));
const GetPipelineCard = React.lazy(
	() => import("./chat/cards/GetPipelineCard"),
);
const LeaveBusinessCard = React.lazy(
	() => import("./chat/cards/LeaveBusinessCard"),
);
const SendInvoiceCard = React.lazy(
	() => import("./chat/cards/SendInvoiceCard"),
);
const UpdateCustomerStageCard = React.lazy(
	() => import("./chat/cards/UpdateCustomerStageCard"),
);

const CardSkeleton = () => (
	<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden w-full mt-2 h-40 animate-pulse">
		<div className="h-10 bg-slate-100 dark:bg-slate-800 border-b border-border-light dark:border-border-dark flex items-center px-4">
			<div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded"></div>
		</div>
		<div className="p-4 space-y-4">
			<div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-3/4"></div>
			<div className="h-16 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700"></div>
			<div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-full"></div>
		</div>
	</div>
);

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
		UpdateSettingsTool: DefaultToolCard,
		AddServiceTool: DefaultToolCard,
		EditServiceTool: DefaultToolCard,
		DeleteServiceTool: DefaultToolCard,
		GetBillingStatusTool: DefaultToolCard,
		ManageEmployeesTool: DefaultToolCard,
		ExitDataManagementTool: DefaultToolCard,
		GetWorkflowSettingsTool: DefaultToolCard,
		UpdateWorkflowSettingsTool: DefaultToolCard,
		ConnectQuickBooksTool: DefaultToolCard,
		DisconnectQuickBooksTool: DefaultToolCard,
		GetSyncStatusTool: DefaultToolCard,
		PromoteUserTool: DefaultToolCard,
		DismissUserTool: DefaultToolCard,
	};

	const CardComponent = cardMap[tool];

	if (!CardComponent) {
		console.warn(`No UI card implemented for tool: ${tool}`);
		return null; // Fallback to standard text response
	}

	return (
		<div className="w-full animate-in fade-in slide-in-from-bottom-2 duration-300">
			<Suspense fallback={<CardSkeleton />}>
				<CardComponent
					tool={tool}
					data={data}
					onExecute={onExecute}
					isExecuted={isExecuted}
				/>
			</Suspense>
		</div>
	);
};

export default ChatToolCard;
