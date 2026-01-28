/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { WhatsAppTemplateCategory } from './WhatsAppTemplateCategory';
import type { WhatsAppTemplateComponentSchema } from './WhatsAppTemplateComponentSchema';
export type WhatsAppTemplateCreate = {
    name: string;
    category: WhatsAppTemplateCategory;
    components: Array<WhatsAppTemplateComponentSchema>;
    language?: string;
};

