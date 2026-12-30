import type { IAuthorizationResponse } from './response';

export type GateResult = boolean | IAuthorizationResponse | null | undefined;
export type GateCallback = (user: any, ...args: any[]) => Promise<GateResult> | GateResult;
export type GateBeforeCallback = (user: any, ability: string, ...args: any[]) => Promise<GateResult> | GateResult;
export type GateAfterCallback = (
    user: any,
    ability: string,
    result: GateResult,
    ...args: any[]
) => Promise<GateResult> | GateResult;

/**
 * Interface defining the Authorization Gate contract.
 */
export interface IGate {
    has(ability: string | string[]): boolean;
    define(ability: string, callback: GateCallback): IGate;
    policy(modelClass: any, policyClass: any): IGate;
    before(callback: GateBeforeCallback): IGate;
    after(callback: GateAfterCallback): IGate;
    allows(ability: string, ...args: any[]): Promise<boolean>;
    denies(ability: string, ...args: any[]): Promise<boolean>;
    check(abilities: string | string[], ...args: any[]): Promise<boolean>;
    any(abilities: string[], ...args: any[]): Promise<boolean>;
    none(abilities: string[], ...args: any[]): Promise<boolean>;
    authorize(ability: string, ...args: any[]): Promise<IAuthorizationResponse>;
    inspect(ability: string, ...args: any[]): Promise<IAuthorizationResponse>;
    raw(ability: string, ...args: any[]): Promise<GateResult>;
    forUser(user: any): IGate;
    abilities(): Record<string, GateCallback>;
    policies(): Map<any, any>;
    getPolicyFor(modelOrClass: any): any;
}

export default IGate;
