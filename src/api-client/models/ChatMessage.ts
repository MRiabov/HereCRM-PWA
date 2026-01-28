/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChatMessageMetadataSchema } from './ChatMessageMetadataSchema';
import type { MessageRole } from './MessageRole';
export type ChatMessage = {
    id?: (number | null);
    role: MessageRole;
    content: string;
    timestamp: string;
    is_outbound: boolean;
    is_executed?: boolean;
    metadata?: (ChatMessageMetadataSchema | null);
};

