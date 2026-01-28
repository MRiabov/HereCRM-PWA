/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MarketingTemplateSchema } from './MarketingTemplateSchema';
import type { MarketingTriggerSettingsSchema } from './MarketingTriggerSettingsSchema';
export type MarketingSettingsSchema = {
    triggers?: MarketingTriggerSettingsSchema;
    templates?: Record<string, MarketingTemplateSchema>;
};

