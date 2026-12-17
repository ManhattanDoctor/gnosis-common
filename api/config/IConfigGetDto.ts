import { IKeycloakSettings } from '@ts-core/openid-common';
import { IMaintenance } from './IMaintenance';

export interface IConfigGetDtoResponse {
    maintenance?: IMaintenance;
    keycloak: IKeycloakSettings;
}
