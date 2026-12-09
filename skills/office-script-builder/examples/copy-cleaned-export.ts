// Copy and clean the fictional WeeklyExport table into an unused worksheet.
type CellValue = string | number | boolean;

function main(workbook: ExcelScript.Workbook): number {
  const source = workbook.getTable("WeeklyExport");
  const destinationName = "Cleaned Export";
  if (!source) {
    throw new Error("The WeeklyExport table was not found.");
  }
  if (workbook.getWorksheet(destinationName)) {
    throw new Error("Cleaned Export already exists. Use a separate workbook copy or choose a new destination.");
  }

  const labels = ["Request ID", "Status", "Detail"];
  const headers = source.getHeaderRowRange().getValues()[0].map(value => String(value).trim());
  const positions = labels.map(label => {
    const matches = headers.filter(header => header === label);
    if (matches.length !== 1) {
      throw new Error("Expected exactly one source column named " + label + ".");
    }
    return headers.indexOf(label);
  });

  const output: CellValue[][] = [labels];
  if (source.getRowCount() > 0) {
    const dataRange = source.getRangeBetweenHeaderAndTotal();
    const values = dataRange.getValues();
    const valueTypes = dataRange.getValueTypes();
    for (let index = 0; index < values.length; index++) {
      const row = values[index];
      if (positions.some(position => valueTypes[index][position] === ExcelScript.RangeValueType.error)) {
        throw new Error("Selected source cell error in data row " + (index + 1) + ".");
      }
      const requestId = row[positions[0]];
      const status = row[positions[1]];
      const detail = row[positions[2]];
      if (typeof requestId !== "string" || typeof status !== "string") {
        throw new Error("Expected text ID and status in data row " + (index + 1) + ".");
      }
      output.push([literalText(requestId.trim()), literalText(cleanStatus(status)), literalText(detail)]);
    }
  }

  const destination = workbook.addWorksheet(destinationName);
  destination.getRangeByIndexes(0, 0, output.length, labels.length).setValues(output);
  return output.length - 1;
}

function cleanStatus(value: string): string {
  const trimmed = value.trim();
  if (trimmed.toLowerCase() === "open") {
    return "Open";
  }
  if (trimmed.toLowerCase() === "closed") {
    return "Closed";
  }
  return trimmed;
}

function literalText(value: CellValue): CellValue {
  if (typeof value !== "string" || value === "") {
    return value;
  }
  // Use Excel's literal text prefix for any textual value, including padded IDs.
  return "'" + value;
}
