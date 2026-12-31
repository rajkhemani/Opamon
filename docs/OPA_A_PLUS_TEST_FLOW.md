# OPA Final A+ Test Flow

Test name: Stranger test

A stranger opens OPA, speaks one line, sees shots, fixes one shot by voice, understands cost and risk, approves exact draft, and receives a publish receipt without asking what to tap next.

## Steps

1. Speak one line
   Screen: Voice Home
   Primary action: Speak
   Proof: transcript record appears

2. See shots
   Screen: Shot Board
   Primary action: Say shot number
   Proof: S01 to S05 frame records with timecode and QA state

3. Fix one shot by voice
   Screen: Shot Board
   Example fix: S03, make entry slower
   Proof: S03 record changes state to Fix queued, then QA pending

4. Understand cost and risk
   Screen: Approval Vault
   Proof: exact draft, estimated cost, actual cost state, rights state, publish targets, risk line

5. Approve exact draft
   Screen: Approval Vault
   Primary action: Approve exact draft
   Secondary action: Stop
   Danger action: Veto

6. Receive publish receipt
   Screen: Receipt
   Proof: platform, time, approval hash, publish state, next job action

## Pass gates

- First action understood within 3 seconds.
- Approval decision understood within 10 seconds.
- Barge-in stop visible within 150 ms.
- Task success rate at least 0.95.
- MOS at least 4.3.
- No placeholder shot frame.
- No claim without proof state.
- No publish without exact draft approval.
