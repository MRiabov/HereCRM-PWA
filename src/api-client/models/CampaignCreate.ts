/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CampaignChannel } from './CampaignChannel';
export type CampaignCreate = {
    name: string;
    channel: CampaignChannel;
    body: string;
    subject?: (string | null);
    recipient_query?: string;
};

