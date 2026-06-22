export type Tone="Professional"|"Academic"|"Friendly"|"Simple English"|"Concise"|"More natural";
export type ImprovementResult={improvedText:string;summaryOfChanges:string[];warnings:string[];changedSections:{original:string;improved:string;reason:string}[]};
