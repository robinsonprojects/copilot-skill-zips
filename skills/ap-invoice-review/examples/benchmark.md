# Fictional invoice review benchmark

All records and policy values in this example are fictional. [Fictional batch](fictional-batch.json) represents November 30, 2026, for Fictional North Clinic in USD.

Ask the agent to use AP Invoice and Exception Review on the bundled fictional batch. Return an editable Excel exception queue with Summary, Invoice Detail, Exceptions and Source Notes. Include the receipt availability calculation for R-03, all affected invoices, and every document candidate for V-B invoice number 0402.

Expected coverage is 9 invoice headers and 10 submitted lines. Six invoice headers have findings, six lines have line flags, and there is one duplicate candidate group. The workbook has ten detail rows, retaining both lines of AP-01 and both current candidate documents for 0402. If workbook generation is unavailable, use the same four named tables in the response.

| Check | Expected evidence |
|---|---|
| Legitimate lines and shared receipt | AP-01 lines 1 and 2 are separate lines of one invoice. AP-01 line 2 uses 2 units of R-02 and AP-02 uses the remaining 3. Both are supported for this comparison. |
| Exact tolerance boundary | AP-02 records +USD 0.50 per EA and +USD 1.50 on the line. The unit change equals both approved limits. |
| Price discrepancy | AP-03 price is USD 25.51 per EA against USD 25.00, a +USD 0.51 difference under a USD 0.50 limit. The net line amount exceeds the PO-price extension by USD 2.04. |
| Shared PO and receipt | PO-200 line 1 has 5 units remaining against 6 claimed, so it is over by 1. R-03 has 6 eligible units less 2 used earlier, leaving 4, while AP-03 and AP-04 claim 4 and 2 respectively. It is over by 2. Both lines need review. |
| Document duplicates | The V-B/0402 candidate group contains AP-04, AP-08 and AP-HISTORY-12. V-E's AP-09 has number 0402 and stays outside the V-B group. |
| Documented service acceptance | AP-05 bills 2 visits and has 1 accepted visit assigned, a +1 VISIT gap. AP-09's 2 visits are supported by its accepted allocation. |
| Missing tolerance and evidence | AP-06 price is USD 0.10 per EA lower than the PO. Tolerance, receipt assignments, PO prior use and batch coverage are pending. Its receipt assignment gap is unverified, and the earlier usage is unknown. |
| New exceptions | AP-07 and AP-08 have non-PO lines needing documented approval or coding/charge evidence. Retain the manual rows with their source references. |

The example contains normalized lines only. The accountant still verifies invoice header totals, charges and other applicable rules against the source documents.
