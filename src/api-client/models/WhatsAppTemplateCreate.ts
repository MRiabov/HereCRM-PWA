/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { WhatsAppTemplateCategory } from './WhatsAppTemplateCategory';
import type { WhatsAppTemplateComponentSchema_Input } from './WhatsAppTemplateComponentSchema_Input';
export type WhatsAppTemplateCreate = {
    name: string;
    category: WhatsAppTemplateCategory;
    components: Array<WhatsAppTemplateComponentSchema_Input>;
    language?: string;
};

