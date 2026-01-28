/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { WhatsAppTemplateCategory } from './WhatsAppTemplateCategory';
import type { WhatsAppTemplateComponentSchema } from './WhatsAppTemplateComponentSchema';
import type { WhatsAppTemplateStatus } from './WhatsAppTemplateStatus';
export type WhatsAppTemplateSchema = {
    id: number;
    name: string;
    language: string;
    category: WhatsAppTemplateCategory;
    status: WhatsAppTemplateStatus;
    components: Array<WhatsAppTemplateComponentSchema>;
    meta_template_id?: (string | null);
    rejection_reason?: (string | null);
};

