import fs from "fs";
import { higgsfieldPromptPack, scoreProof } from "../lib/proof.js";
import { planFilmJob } from "../lib/live-studio.js";
const gates=JSON.parse(fs.readFileSync("proof/approval-gates.json","utf8"));
const empty=scoreProof({});
const promptDuration=higgsfieldPromptPack().reduce((a,x)=>a+x.duration,0);
const luxorDuration=planFilmJob({duration:30}).shots.reduce((a,x)=>a+x.duration,0);
const checks={
  emptyWinnerNull:empty.winner===null,
  promptDuration30:promptDuration===30,
  luxorDuration30:luxorDuration===30,
  winner:gates?.proof?.winner ?? null,
  breakClaim:gates?.approvals?.breakHiggsfieldClaim || null,
  luxorStatus:gates?.proof?.luxor9Status || null,
  higgsfieldStatus:gates?.proof?.higgsfieldStatus || null
};
checks.ok=checks.emptyWinnerNull&&checks.promptDuration30&&checks.luxorDuration30&&(checks.winner!==null||checks.breakClaim==="NOT_APPROVED");
console.log(JSON.stringify(checks,null,2));
process.exit(checks.ok?0:1);
