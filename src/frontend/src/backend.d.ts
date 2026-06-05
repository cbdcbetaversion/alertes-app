import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Error_ = {
    __kind__: "FrontendOriginsNotConfigured";
    FrontendOriginsNotConfigured: null;
} | {
    __kind__: "MixedSsoSources";
    MixedSsoSources: {
        otherKeys: Array<string>;
        ssoKeys: Array<string>;
    };
} | {
    __kind__: "Stale";
    Stale: {
        ageNs: bigint;
    };
} | {
    __kind__: "MalformedCandid";
    MalformedCandid: null;
} | {
    __kind__: "AmbiguousAttribute";
    AmbiguousAttribute: {
        field: string;
        sources: Array<string>;
    };
} | {
    __kind__: "NoAttributes";
    NoAttributes: null;
} | {
    __kind__: "UnknownNonce";
    UnknownNonce: null;
} | {
    __kind__: "UntrustedSsoSource";
    UntrustedSsoSource: {
        domain: string;
    };
} | {
    __kind__: "MissingField";
    MissingField: string;
} | {
    __kind__: "FrontendOriginMismatch";
    FrontendOriginMismatch: {
        got: string;
        expected: Array<string>;
    };
};
export type Result = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: Error_;
};
export interface AlertLog {
    latitude: number;
    longitude: number;
    timestamp: bigint;
}
export interface T {
    theme: string;
    contactName: string;
    contactPhone: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAccessCode(code: string, plan: string, adminToken: string): Promise<boolean>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAboutContent(): Promise<string>;
    getAlertHistory(): Promise<Array<AlertLog>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getIntegrationConfig(): Promise<string>;
    getRatingDistribution(): Promise<Array<bigint>>;
    getRatingStats(): Promise<{
        votes: bigint;
        average: number;
    }>;
    getTracking(trackingId: string): Promise<{
        lat: number;
        lng: number;
        startedAt: bigint;
        active: boolean;
        opened: boolean;
        updatedAt: bigint;
    } | null>;
    getUserConfig(): Promise<T>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isTrackingOpened(trackingId: string): Promise<boolean>;
    logAlert(latitude: number, longitude: number): Promise<void>;
    markTrackingOpened(trackingId: string): Promise<void>;
    redeemCode(code: string): Promise<{
        ok: boolean;
        plan: string;
    }>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveUserConfig(contactName: string, contactPhone: string, theme: string): Promise<void>;
    startTracking(trackingId: string, lat: number, lng: number): Promise<void>;
    stopTracking(trackingId: string): Promise<void>;
    submitRating(score: bigint): Promise<void>;
    updateTracking(trackingId: string, lat: number, lng: number): Promise<void>;
}
