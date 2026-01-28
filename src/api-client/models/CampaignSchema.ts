/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CampaignChannel } from './CampaignChannel';
import type { CampaignStatus } from './CampaignStatus';
export type CampaignSchema = {
    id: number;
    name: string;
    channel: CampaignChannel;
    status: CampaignStatus;
    total_recipients: number;
    sent_count?: number;
    failed_count?: number;
    created_at: string;
    sent_at?: (string | null);
};

