import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface SpendingEntry {
    id: bigint;
    note: string;
    timestamp: Timestamp;
    category: string;
    amount: number;
}
export interface LifeAreaGoalPublic {
    targetScore: bigint;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    areaId: LifeAreaId;
    intention: string;
}
export interface BodyEntry {
    id: bigint;
    hrv?: number;
    sleepQuality: bigint;
    nutritionAwareness: bigint;
    energyLevel: bigint;
    timestamp: Timestamp;
    exerciseMinutes: bigint;
}
export interface SavingsGoalPublic {
    currentProgress: number;
    updatedAt: Timestamp;
    targetAmount: number;
}
export interface UserProfilePublic {
    id: UserId;
    name: string;
    createdAt: Timestamp;
    onboardingComplete: boolean;
    themePreference: string;
    onboardingAnswers?: OnboardingAnswers;
}
export type UserId = Principal;
export interface QuickLogEntry {
    id: bigint;
    text: string;
    timestamp: Timestamp;
    areaId: LifeAreaId;
}
export interface LifeAreaScorePublic {
    lastUpdated: Timestamp;
    score: bigint;
    areaId: LifeAreaId;
}
export interface AriaStatePublic {
    mood: AriaMood;
    lastWheelReadingAt?: Timestamp;
    updatedAt: Timestamp;
    communicationStyle: CommunicationStyle;
}
export interface OnboardingAnswers {
    usesWearable: boolean;
    oneThingToDelegate: string;
    goodWeekDescription: string;
    mostImbalancedArea: string;
    mostNeglectedAreas: Array<LifeAreaId>;
    thingsToStopForgetting: string;
    communicationStyle: CommunicationStyle;
}
export interface SubscriptionRecordPublic {
    id: bigint;
    active: boolean;
    monthlyAmount: number;
    name: string;
    createdAt: Timestamp;
    usageScore: bigint;
}
export interface LifeAreaHistoryEntry {
    score: bigint;
    timestamp: Timestamp;
    areaId: LifeAreaId;
}
export interface AriaInsight {
    id: bigint;
    insightType: InsightType;
    text: string;
    timestamp: Timestamp;
    areaId?: LifeAreaId;
}
export enum AriaMood {
    checkIn = "checkIn",
    growth = "growth",
    alert = "alert",
    heavy = "heavy",
    calm = "calm",
    restMode = "restMode",
    celebratory = "celebratory"
}
export enum CommunicationStyle {
    detailed = "detailed",
    minimal = "minimal",
    conversational = "conversational",
    brief = "brief"
}
export enum InsightType {
    compensation = "compensation",
    cascade = "cascade",
    seasonal = "seasonal",
    momentum = "momentum",
    hiddenDriver = "hiddenDriver"
}
export enum LifeAreaId {
    finance = "finance",
    friendship = "friendship",
    love = "love",
    mind = "mind",
    community = "community",
    adventure = "adventure",
    environment = "environment",
    career = "career",
    spirit = "spirit",
    creativity = "creativity",
    family = "family",
    health = "health"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAriaInsight(text: string, areaId: LifeAreaId | null, insightType: InsightType): Promise<bigint>;
    addQuickLog(areaId: LifeAreaId, text: string): Promise<bigint>;
    addSubscription(name: string, monthlyAmount: number): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    checkImbalanceAlerts(): Promise<Array<AriaInsight>>;
    completeOnboarding(answers: OnboardingAnswers): Promise<void>;
    deleteCallerData(): Promise<void>;
    exportCallerData(): Promise<{
        profile?: UserProfilePublic;
    }>;
    generateWeeklyWheelReading(previousScore: bigint): Promise<string>;
    getAriaInsights(areaId: LifeAreaId | null): Promise<Array<AriaInsight>>;
    getAriaState(): Promise<AriaStatePublic | null>;
    getBodyEntries(sinceNano: bigint): Promise<Array<BodyEntry>>;
    getCallerUserProfile(): Promise<UserProfilePublic | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCompensationPatterns(): Promise<Array<[LifeAreaId, LifeAreaId]>>;
    getHiddenDriver(): Promise<LifeAreaId | null>;
    getLifeAreaGoals(): Promise<Array<LifeAreaGoalPublic>>;
    getLifeAreaHistory(areaId: LifeAreaId | null, sinceNano: bigint): Promise<Array<LifeAreaHistoryEntry>>;
    getLifeAreaScores(): Promise<Array<LifeAreaScorePublic>>;
    getLifeScore(): Promise<bigint>;
    getMomentumAreas(): Promise<Array<LifeAreaId>>;
    getNeglectedAreas(): Promise<Array<LifeAreaId>>;
    getQuickLogs(areaId: LifeAreaId | null): Promise<Array<QuickLogEntry>>;
    getSavingsGoal(): Promise<SavingsGoalPublic | null>;
    getSpendingEntries(sinceNano: bigint): Promise<Array<SpendingEntry>>;
    getSubscriptions(): Promise<Array<SubscriptionRecordPublic>>;
    getTodaysBrief(): Promise<{
        whatToWatch: string;
        whatMatters: string;
        whatToRelease: string;
    }>;
    getUserProfile(user: UserId): Promise<UserProfilePublic | null>;
    isCallerAdmin(): Promise<boolean>;
    logBodyEntry(sleepQuality: bigint, energyLevel: bigint, exerciseMinutes: bigint, nutritionAwareness: bigint, hrv: number | null): Promise<bigint>;
    logSpending(amount: number, category: string, note: string): Promise<bigint>;
    recordAriaWheelReading(): Promise<void>;
    saveCallerUserProfile(name: string): Promise<void>;
    setAriaCommunicationStyle(style: CommunicationStyle): Promise<void>;
    setAriaMood(mood: AriaMood): Promise<void>;
    setLifeAreaGoal(areaId: LifeAreaId, targetScore: bigint, intention: string): Promise<void>;
    setThemePreference(theme: string): Promise<void>;
    updateLifeAreaScore(areaId: LifeAreaId, score: bigint): Promise<void>;
    updateSubscription(id: bigint, usageScore: bigint | null, active: boolean | null, monthlyAmount: number | null): Promise<void>;
    upsertSavingsGoal(targetAmount: number | null, progress: number | null): Promise<void>;
}
