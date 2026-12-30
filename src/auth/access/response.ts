/**
 * Interface representing an authorization decision response.
 */
export interface IAuthorizationResponse {
    allowed(): boolean;
    denied(): boolean;
    message(): string | null;
    code(): number | string | null;
    status(): number | null;
    withStatus(status: number): IAuthorizationResponse;
    asNotFound(): IAuthorizationResponse;
    authorize(): IAuthorizationResponse;
    toArray(): { allowed: boolean; message: string | null; code: number | string | null };
    toString(): string;
}

export default IAuthorizationResponse;
