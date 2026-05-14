import React, { Suspense, lazy } from "react";

// Lazy load all card components to improve initial bundle size
const AddJobCard = lazy(() => import("./chat/cards/AddJobCard"));
const AddLeadCard = lazy(() => import("./chat/cards/AddLeadCard"));
const EditCustomerCard = lazy(() => import("./chat/cards/EditCustomerCard"));
const AccessRestrictedCard = lazy(() => import("./chat/cards/AccessRestrictedCard"));
const AutorouteCard = lazy(() => import("./chat/cards/AutorouteCard"));
const FinishJobCard = lazy(() => import("./chat/cards/FinishJobCard"));
const ProfitabilityCard = lazy(() => import("./chat/cards/ProfitabilityCard"));
const QuoteReadyCard = lazy(() => import("./chat/cards/QuoteReadyCard"));
const ETASharingCard = lazy(() => import("./chat/cards/ETASharingCard"));
const UndoCard = lazy(() => import("./chat/cards/UndoCard"));
const HelpCard = lazy(() => import("./chat/cards/HelpCard"));
const RequestUpgradeCard = lazy(() => import("./chat/cards/RequestUpgradeCard"));
const AddRequestCard = lazy(() => import("./chat/cards/AddRequestCard"));
const ExportQueryCard = lazy(() => import("./chat/cards/ExportQueryCard"));
const ScheduleCard = lazy(() => import("./chat/cards/ScheduleCard"));
const AddExpenseCard = lazy(() => import("./chat/cards/AddExpenseCard"));
const CheckInCard = lazy(() => import("./chat/cards/CheckInCard"));
const StartJobCard = lazy(() => import("./chat/cards/StartJobCard"));
const AssignJobCard = lazy(() => import("./chat/cards/AssignJobCard"));
const LocateEmployeeCard = lazy(() => import("./chat/cards/LocateEmployeeCard"));
const DefaultToolCard = lazy(() => import("./chat/cards/DefaultToolCard"));
const SearchCard = lazy(() => import("./chat/cards/SearchCard"));
const SendStatusCard = lazy(() => import("./chat/cards/SendStatusCard"));
const BroadcastToolCard = lazy(() => import("./chat/cards/BroadcastToolCard"));
const ConvertRequestCard = lazy(() => import("./chat/cards/ConvertRequestCard"));
const CheckOutCard = lazy(() => import("./chat/cards/CheckOutCard"));
const GetPipelineCard = lazy(() => import("./chat/cards/GetPipelineCard"));
const LeaveBusinessCard = lazy(() => import("./chat/cards/LeaveBusinessCard"));
const SendInvoiceCard = lazy(() => import("./chat/cards/SendInvoiceCard"));
const UpdateCustomerStageCard = lazy(() => import("./chat/cards/UpdateCustomerStageCard"));

const CardSkeleton = () => (
	<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark p-4 w-full h-32 animate-pulse flex flex-col gap-3">
		<div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
			<div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3"></div>
			<div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/6"></div>
		</div>
		<div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
		<div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
		<div className="mt-auto h-8 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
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
