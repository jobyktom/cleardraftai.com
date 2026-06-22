export type ScanInput={documentId?:string;text:string}; export type ScanSubmissionResult={scanId:string;status:"queued"|"complete"}; export type PlagiarismResult={similarity:number;matches:{title:string;url?:string;snippet:string}[];severity:"Low"|"Medium"|"High"}; export type AiRiskResult={likelihood:number;confidence:string;sections:{text:string;risk:"Low"|"Medium"|"High"}[]};
/**
 * The sole third-party integrity integration for this MVP. Keep credentials and
 * requests server-side; the browser talks only to WriteWise route handlers.
 */
export interface CopyleaksIntegrityProvider{submitOriginalityScan(input:ScanInput):Promise<ScanSubmissionResult>;getOriginalityResult(scanId:string):Promise<PlagiarismResult>;submitAiDetection(input:ScanInput):Promise<AiRiskResult>}
/** TODO: map Copyleaks authentication, scan submission and webhook polling to its current API contract. */
export class CopyleaksProviderStub implements CopyleaksIntegrityProvider{async submitOriginalityScan(){return{scanId:crypto.randomUUID(),status:"complete" as const}}async getOriginalityResult(){return{similarity:0,matches:[],severity:"Low" as const}}async submitAiDetection(){return{likelihood:0,confidence:"No live Copyleaks check has run.",sections:[]}}}
