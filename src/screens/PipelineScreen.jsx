import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { useSettings } from "../context/SettingsContext";
import Header from "../components/Header";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import { formatPipelineStage } from "../utils/formatters";
import PipelineFunnel from "../components/PipelineFunnel";
import PipelineCustomerCard from "../components/PipelineCustomerCard";
import PipelineCustomerCardSkeleton from "../components/PipelineCustomerCardSkeleton";

const PipelineScreen = () => {
	const navigate = useNavigate();
	const { settings } = useSettings();
	const [stats, setStats] = useState(null);
	const [customers, setCustomers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [selectedStage, setSelectedStage] = useState(null);

	const fetchData = async () => {
		setLoading(true);
		setError(null);
		try {
			// If we already have stats, don't block UI for them, but maybe refresh?
			// For simplicity, fetch parallel.
			const promises = [
				api.listCustomers({
					limit: 50,
					pipeline_stage: selectedStage || undefined,
				}),
			];

			if (!stats) {
				promises.push(api.getPipelineStats());
			}

			const results = await Promise.all(promises);
			const customersData = results[0];

			// If we fetched stats (it was second promise)
			if (results.length > 1) {
				setStats(results[1]);
			}

			setCustomers(customersData);
		} catch (err) {
			console.error("Failed to fetch pipeline data:", err);
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchData();
	}, [selectedStage]);

	const handleStageClick = useCallback((stageKey) => {
		setSelectedStage((prev) => (prev === stageKey ? null : stageKey));
	}, []);

	const handleStatusChange = useCallback(async (customerId, newStage) => {
		try {
			await api.updateCustomer(customerId, { pipeline_stage: newStage });
			// Update local state to reflect change immediately
			setCustomers((prev) =>
				prev.map((c) =>
					c.id === customerId ? { ...c, pipeline_stage: newStage } : c,
				),
			);
		} catch (err) {
			console.error("Failed to update status:", err);
			alert("Failed to update status: " + err.message);
		}
	}, []);

	const handleViewProfile = useCallback(
		(customerId) => {
			navigate(`/clients/${customerId}`);
		},
		[navigate],
	);

	if (loading && !stats) {
		return (
			<div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
				<Header
					title="Sales Pipeline"
					subtitle="Conversion Metrics"
					icon="filter_alt"
				/>
				<div className="flex-1 flex items-center justify-center">
					<LoadingState message="Analyzing your sales funnel..." />
				</div>
			</div>
		);
	}

	if (error && !stats) {
		return (
			<div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
				<Header
					title="Sales Pipeline"
					subtitle="Conversion Metrics"
					icon="filter_alt"
				/>
				<div className="flex-1 flex items-center justify-center">
					<ErrorState message={error} onRetry={() => fetchData()} />
				</div>
			</div>
		);
	}

	return (
		<div className="flex flex-col h-full overflow-hidden">
			<Header
				title="Sales Pipeline"
				subtitle="Conversion Metrics"
				icon="filter_alt"
			/>

			<main className="flex-1 overflow-y-auto pb-24">
				<PipelineFunnel
					stats={stats}
					selectedStage={selectedStage}
					onStageSelect={handleStageClick}
					settings={settings}
				/>

				<section className="p-6">
					<div className="flex items-center justify-between mb-4">
						<div className="flex items-center gap-2">
							<h2 className="text-lg font-bold text-gray-900 dark:text-white">
								{selectedStage
									? `${formatPipelineStage(selectedStage)} Customers`
									: "All Customers"}
							</h2>
							<button
								onClick={() => navigate("/search")}
								className="flex items-center justify-center p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
								title="Show All Clients"
							>
								<span className="material-symbols-outlined text-gray-500 dark:text-gray-400">
									menu
								</span>
							</button>
						</div>
						<span className="text-xs font-bold bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-1 rounded-full">
							{customers.length} {selectedStage ? "Filtered" : "Total"}
						</span>
					</div>

					<div className="space-y-4">
						{loading ? (
							<>
								<PipelineCustomerCardSkeleton />
								<PipelineCustomerCardSkeleton />
								<PipelineCustomerCardSkeleton />
							</>
						) : customers.length === 0 ? (
							<div className="text-center py-8 text-gray-500">
								No customers found in this stage.
							</div>
						) : (
							customers.map((customer) => (
								<PipelineCustomerCard
									key={customer.id}
									customer={customer}
									onStatusChange={handleStatusChange}
									onViewProfile={handleViewProfile}
									settings={settings}
								/>
							))
						)}
					</div>
				</section>
			</main>
		</div>
	);
};

export default PipelineScreen;
