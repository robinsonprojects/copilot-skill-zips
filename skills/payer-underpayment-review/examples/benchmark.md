# Fictional payer worklist trial

All entities, claims, remittance versions, and rate exhibits in the [sample batch](fictional-batch.json) are fictional. Adjustment codes illustrate real remittance vocabulary. The sample treats expected pricing, benefits and applicable deductions explicitly at service-line grain in USD.

> Use Payer Underpayment Review with the bundled fictional-batch.json. Show the evidence and correct status for each claim line, keep the $5.00 threshold and October 31, 2026 cutoff, and explain what belongs in the candidate subtotal. Include the provider-level adjustment and give me a review worklist.

| Claim | What the reviewer should see |
| --- | --- |
| F-100 | Current replacement only. Expected allowed $120, actual allowed $100, expected payer paid $100, actual payer paid $80. Allowed and payer differences are both +$20 for this unit. Candidate contribution is $20 once. |
| F-101 | Expected payer $80 versus actual $78. Preserve +$2.00 within threshold. |
| F-102 | Expected allowed $100 − $10 patient liability − $50 documented COB reduction − $10 documented post-allowance reduction = $30. Actual $30 matches. |
| F-103 | Denial with unresolved pricing. Denial review, no candidate amount. |
| F-104 | Active zero-pay adjudication with expected payer obligation $60. Document the raw difference and route as zero-pay review. |
| F-105 | Reversed claim with no active replacement as of cutoff. Verify history and hold. |
| F-106 | Active paid adjudication but insufficient contract evidence. Expected payer and deltas unknown. |
| F-107 | Actual payer paid $110 versus expected $100. Potential overpayment with −$10 payer-paid difference. |
| F-108 | Payer payment matches $80. Actual allowed and patient liability exceed the supported expectations by $10 each. Component review. |
| F-109 | Supported $0 payer obligation when the documented $100 is patient liability. Matched zero. |

The batch evaluates 10 unique lines and shows one candidate at $20.00. The −$25.00 provider-level adjustment has its own evidence and stays outside the claim calculations. The additional +$2.00 and +$60.00 arithmetic differences and the −$10.00 potential overpayment do not enter the candidate subtotal.
