type ExportRow = {
  company: string;
  role: string;
  date: string;
  status: string;
};

function csvCell(value: string) {
  // Quoting escapes CSV delimiters but doesn't stop spreadsheet formulas.
  const prefix = /^[\s\p{Cc}]*[=+\-@＝＋－＠]/u.test(value) ? "'" : "";
  return '"' + prefix + value.replaceAll('"', '""') + '"';
}

export function applicationsCsv(applications: readonly ExportRow[]) {
  const rows = applications.map(({ company, role, date, status }) =>
    [company, role, date, status].map(csvCell).join(",")
  );
  return ["Company,Role,Date applied,Status", ...rows].join("\r\n") + "\r\n";
}

export function downloadApplications(applications: readonly ExportRow[]) {
  // Include a UTF-8 signature for spreadsheet readers.
  const file = new Blob(["\uFEFF", applicationsCsv(applications)], {
    type: "text/csv;charset=utf-8",
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "applications.csv";
  link.click();
  // Allow the browser to start the download before releasing the file.
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
