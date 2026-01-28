/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UserRole } from './UserRole';
import type { WageConfigurationSchema } from './WageConfigurationSchema';
export type UserSchema = {
    id: number;
    name?: (string | null);
    email?: (string | null);
    phone_number?: (string | null);
    role: UserRole;
    current_latitude?: (number | null);
    current_longitude?: (number | null);
    location_updated_at?: (string | null);
    default_start_location_lat?: (number | null);
    default_start_location_lng?: (number | null);
    wage_config?: (WageConfigurationSchema | null);
};

