/**
 * Shree Hanuman Mart — Lead & click log for Google Sheets.
 *
 * Paste this whole file into: Google Sheet → Extensions → Apps Script.
 * Then run `setup` once, and deploy as a Web app (see docs/lead-analytics/SETUP.md).
 *
 * The website sends two kinds of rows:
 *   lead  — when a visitor submits a form (name, area, items …)
 *   click — when a visitor taps Call, WhatsApp or Get a quote (no personal data)
 */

// ---- Settings -------------------------------------------------------------
// Email for new-lead alerts. Leave empty ("") to turn alerts off.
var NOTIFY_EMAIL = "";
var TIMEZONE = "Asia/Kolkata";
// ---------------------------------------------------------------------------

var LEADS = "Leads";
var CLICKS = "Clicks";
var FOLLOWUP = "Follow-up";
var SUMMARY = "Summary";

var LEAD_HEADERS = [
  "Time", "Reference", "Form", "Name", "Phone", "Items", "Area", "Quantity", "Details",
  "Page", "Context", "Source", "Medium", "Campaign", "Landing page", "Device",
  "Status", "Final amount ₹", "Notes",
  // Added Dec 2026 — always at the end, so the columns above never shift.
  "Job type", "Job size", "When"
];
var CLICK_HEADERS = ["Time", "Action", "Page", "Button", "Source", "Medium", "Campaign", "Landing page", "Device"];
var STATUSES = ["New", "Called", "Quoted", "Won", "Lost"];

/** Receives rows from the website. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var now = new Date();

    if (data.type === "lead") {
      var leads = sheet_(LEADS, LEAD_HEADERS);
      leads.appendRow([
        now, clean_(data.reference, 40), clean_(data.kind, 20), clean_(data.name, 80), phone_(data.phone), clean_(data.items, 200),
        clean_(data.area, 150), clean_(data.quantity, 80), clean_(data.details, 600), clean_(data.page, 200),
        clean_(data.context, 120), clean_(data.source, 60), clean_(data.medium, 60), clean_(data.campaign, 80),
        clean_(data.landing, 200), clean_(data.device, 20), "New", null, "",
        clean_(data.jobType, 60), clean_(data.jobSize, 80), clean_(data.when, 40)
      ]);
      notify_(data);
    } else if (data.type === "click") {
      var clicks = sheet_(CLICKS, CLICK_HEADERS);
      clicks.appendRow([
        now, clean_(data.action, 20), clean_(data.page, 200), clean_(data.placement, 60), clean_(data.source, 60),
        clean_(data.medium, 60), clean_(data.campaign, 80), clean_(data.landing, 200), clean_(data.device, 20)
      ]);
    }
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error");
  } finally {
    lock.releaseLock();
  }
}

/** Opening the web-app URL in a browser shows this — handy to test the deployment. */
function doGet() {
  return ContentService.createTextOutput("Shree Hanuman Mart lead log is running.");
}

/** Run once from the editor: creates the tabs, the Status dropdown and the Summary tab. */
function setup() {
  var ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone(TIMEZONE);
  var leads = sheet_(LEADS, LEAD_HEADERS);
  sheet_(CLICKS, CLICK_HEADERS);

  // Older sheets (before the Phone column): insert it after Name.
  if (leads.getRange(1, 5).getValue() !== "Phone") {
    leads.insertColumnAfter(4);
    leads.getRange(1, 5).setValue("Phone");
  }
  leads.getRange("E2:E").setNumberFormat("@");

  // Older sheets (before Job type / Job size / When): add the headers after Notes.
  for (var c = 20; c <= LEAD_HEADERS.length; c++) {
    if (leads.getRange(1, c).getValue() !== LEAD_HEADERS[c - 1]) {
      leads.getRange(1, c).setValue(LEAD_HEADERS[c - 1]).setFontWeight("bold").setBackground("#17362a").setFontColor("#ffffff");
    }
  }

  // Status dropdown and money format on the Leads tab
  var rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build();
  leads.getRange("Q2:Q").setDataValidation(rule);
  leads.getRange("R2:R").setNumberFormat("₹#,##0");
  leads.getRange("A2:A").setNumberFormat("dd mmm yyyy, h:mm am/pm");
  ss.getSheetByName(CLICKS).getRange("A2:A").setNumberFormat("dd mmm yyyy, h:mm am/pm");

  buildFollowUp_(ss);
  buildSummary_(ss);
}

/**
 * Optional daily follow-up email (Apps Script → Triggers → Add Trigger →
 * sendDailyFollowupDigest → Time-driven → Day timer → 9am to 10am).
 * Sends 1-click WhatsApp follow-up links for New/Called/Quoted leads older than 24h.
 */
function sendDailyFollowupDigest() {
  if (!NOTIFY_EMAIL) return;
  var ss = SpreadsheetApp.getActive();
  var leads = ss.getSheetByName(LEADS);
  if (!leads || leads.getLastRow() < 2) return;

  var rows = leads.getRange(2, 1, leads.getLastRow() - 1, LEAD_HEADERS.length).getValues();
  var now = Date.now();
  var pending = [];

  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    var time = r[0];
    var ref = clean_(r[1], 40);
    var name = clean_(r[3], 80);
    var phone = String(r[4] || "").replace(/\D/g, "").slice(-10);
    var items = clean_(r[5], 120);
    var area = clean_(r[6], 100);
    var status = clean_(r[16], 20);

    if (!ref || !phone || (status !== "New" && status !== "Called" && status !== "Quoted")) continue;
    var ageHours = time instanceof Date ? Math.floor((now - time.getTime()) / 3600000) : 0;
    if (ageHours < 24) continue;

    var waText =
      "Namaste " + (name ? name + " ji" : "ji") +
      ", Shree Hanuman Mart se baat kar rahe hain. Aapki " +
      (items || "scrap") + " enquiry" + (area ? " (" + area + ")" : "") +
      " Ref: " + ref + " ke baare mein follow-up kar rahe the — kab pickup ya site visit plan karein?";
    var waLink = "https://wa.me/91" + phone + "?text=" + encodeURIComponent(waText);

    pending.push(
      "- [" + status + " | " + ageHours + "h] " + (name || "Customer") +
      " (" + phone + ") — " + (items || "Scrap") + (area ? " — " + area : "") +
      "\n  WhatsApp Follow-up: " + waLink
    );
  }

  if (pending.length === 0) return;

  var subject = "Shree Hanuman Mart: " + pending.length + " pending lead follow-up(s) today";
  var body = [
    "Namaste! Niche diye gaye leads 24+ ghante se open hain (New / Called / Quoted).",
    "Sirf WhatsApp link pe tap karke follow-up bhej dein:",
    "",
    pending.join("\n\n"),
    "",
    "Google Sheet: " + ss.getUrl(),
  ].join("\n");

  MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
}

// ---- helpers --------------------------------------------------------------

function sheet_(name, headers) {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold").setBackground("#17362a").setFontColor("#ffffff");
    sh.setFrozenRows(1);
  }
  return sh;
}

/** Trim, cap length, and stop spreadsheet formula injection (=, +, -, @). */
function clean_(value, max) {
  var s = value === undefined || value === null ? "" : String(value);
  s = s.replace(/[\r\n\t]+/g, " ").trim().slice(0, max || 200);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

/** Phone as plain text with a leading apostrophe so Sheets keeps it as typed. */
function phone_(value) {
  var s = clean_(value, 20).replace(/^'/, "");
  return s ? "'" + s : "";
}

function notify_(d) {
  if (!NOTIFY_EMAIL) return;
  var phone10 = String(d.phone || "").replace(/\D/g, "").slice(-10);
  var waReply = phone10
    ? "https://wa.me/91" + phone10 + "?text=" + encodeURIComponent(
        "Namaste " + (clean_(d.name, 60) ? clean_(d.name, 60) + " ji" : "ji") +
        ", Shree Hanuman Mart se. Aapki enquiry (Ref: " + clean_(d.reference, 40) + ") mili — details check karke quote share kar rahe hain."
      )
    : "";
  var subject = "New lead " + clean_(d.reference, 40) + " — " + clean_(d.items, 80) + " — " + clean_(d.area, 80);
  var body = [
    "Name: " + clean_(d.name, 80),
    "Mobile: " + clean_(d.phone, 20),
    "Items: " + clean_(d.items, 200),
    "Area: " + clean_(d.area, 150),
    "Quantity: " + clean_(d.quantity, 80),
    "Details: " + clean_(d.details, 600),
    "Page: " + clean_(d.page, 200),
    "Source: " + clean_(d.source, 60),
    "",
    waReply ? "1-Click WhatsApp Reply: " + waReply : "",
    "Reply on WhatsApp — the customer's message carries the same reference.",
    SpreadsheetApp.getActive().getUrl()
  ].filter(Boolean).join("\n");
  MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
}

function buildFollowUp_(ss) {
  var sh = ss.getSheetByName(FOLLOWUP) || ss.insertSheet(FOLLOWUP, 1);
  sh.clear();
  var headers = ["Time", "Reference", "Name", "Phone", "Items", "Area", "Status", "Pending Age", "WhatsApp Follow-up"];
  sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold").setBackground("#17362a").setFontColor("#ffffff");
  sh.setFrozenRows(1);

  sh.getRange("A2").setFormula(
    '=IFERROR(QUERY(Leads!A2:V,"select A, B, D, E, F, G, Q where B is not null and (Q=\'New\' or Q=\'Called\' or Q=\'Quoted\') order by A asc",0),"No pending follow-ups")'
  );
  sh.getRange("A2:A").setNumberFormat("dd mmm yyyy, h:mm am/pm");
  sh.getRange("H2").setFormula(
    '=ARRAYFORMULA(IF(NOT(ISNUMBER(A2:A)),"",IF((NOW()-A2:A)*24>=48,"OVERDUE ("&ROUND((NOW()-A2:A)*24,0)&"h)",IF((NOW()-A2:A)*24>=24,"DUE ("&ROUND((NOW()-A2:A)*24,0)&"h)","Today ("&ROUND((NOW()-A2:A)*24,0)&"h)"))))'
  );
  sh.getRange("I2").setFormula(
    '=ARRAYFORMULA(IF(E2:E="","",HYPERLINK("https://wa.me/91"&RIGHT(REGEXREPLACE(E2:E,"\\D",""),10)&"?text="&ENCODEURL("Namaste "&IF(D2:D="","ji",D2:D&" ji")&", Shree Hanuman Mart se baat kar rahe hain. Aapki "&IF(F2:F="","scrap",F2:F)&" enquiry"&IF(G2:G="",""," ("&G2:G&")")&" Ref: "&B2:B&" ke baare mein follow-up kar rahe the — kab pickup ya site visit plan karein?"),"Open WhatsApp")))'
  );
  sh.setColumnWidths(1, 9, 145);
  sh.setColumnWidth(5, 190);
  sh.setColumnWidth(9, 160);
}

function buildSummary_(ss) {
  var sh = ss.getSheetByName(SUMMARY) || ss.insertSheet(SUMMARY, 0);
  sh.clear();
  var month = 'EOMONTH(TODAY(),-1)+1';
  var cells = [
    ["THIS MONTH", ""],
    ["Leads", "=COUNTIFS(Leads!A:A,\">=\"&" + month + ")"],
    ["Won", "=COUNTIFS(Leads!A:A,\">=\"&" + month + ",Leads!Q:Q,\"Won\")"],
    ["Revenue ₹ (won)", "=SUMIFS(Leads!R:R,Leads!A:A,\">=\"&" + month + ",Leads!Q:Q,\"Won\")"],
    ["Win rate", "=IFERROR(B3/B2,0)"],
    ["Call clicks", "=COUNTIFS(Clicks!A:A,\">=\"&" + month + ",Clicks!B:B,\"call\")"],
    ["WhatsApp clicks", "=COUNTIFS(Clicks!A:A,\">=\"&" + month + ",Clicks!B:B,\"whatsapp\")"],
    ["Get-a-quote clicks", "=COUNTIFS(Clicks!A:A,\">=\"&" + month + ",Clicks!B:B,\"quote\")"],
    ["TODAY", ""],
    ["Leads today", "=COUNTIFS(Leads!A:A,\">=\"&TODAY())"],
    ["Clicks today", "=COUNTIFS(Clicks!A:A,\">=\"&TODAY())"],
    ["Open follow-ups", "=COUNTIFS(Leads!Q:Q,\"New\")+COUNTIFS(Leads!Q:Q,\"Called\")+COUNTIFS(Leads!Q:Q,\"Quoted\")"]
  ];
  sh.getRange(1, 1, cells.length, 2).setValues(cells);
  sh.getRange("B5").setNumberFormat("0%");
  sh.getRange("B4").setNumberFormat("₹#,##0");
  sh.getRange("A1").setFontWeight("bold");
  sh.getRange("A9").setFontWeight("bold");

  // All-time tables (QUERY spills automatically; N(R) ensures sum works even when Final amount is blank)
  var leadData = "{Leads!A2:Q,ARRAYFORMULA(N(Leads!R2:R))}";
  sh.getRange("D1").setValue("LEADS BY SOURCE (all time)").setFontWeight("bold");
  sh.getRange("D2").setFormula("=IFERROR(QUERY(" + leadData + ",\"select Col12, count(Col2), sum(Col18) where Col2 is not null and Col2 <> '' group by Col12 order by sum(Col18) desc, count(Col2) desc label Col12 'Source', count(Col2) 'Leads', sum(Col18) 'Revenue ₹'\",0),\"No leads yet\")");
  sh.getRange("F2:F").setNumberFormat("₹#,##0");

  sh.getRange("H1").setValue("PROFIT BY AREA (all time)").setFontWeight("bold");
  sh.getRange("H2").setFormula("=IFERROR(QUERY(" + leadData + ",\"select Col7, count(Col2), sum(Col18) where Col2 is not null and Col2 <> '' group by Col7 order by sum(Col18) desc, count(Col2) desc label Col7 'Area', count(Col2) 'Leads', sum(Col18) 'Revenue ₹'\",0),\"No leads yet\")");
  sh.getRange("J2:J").setNumberFormat("₹#,##0");

  sh.getRange("L1").setValue("PROFIT BY ITEM (all time)").setFontWeight("bold");
  sh.getRange("L2").setFormula("=IFERROR(QUERY(" + leadData + ",\"select Col6, count(Col2), sum(Col18) where Col2 is not null and Col2 <> '' group by Col6 order by sum(Col18) desc, count(Col2) desc label Col6 'Items', count(Col2) 'Leads', sum(Col18) 'Revenue ₹'\",0),\"No leads yet\")");
  sh.getRange("N2:N").setNumberFormat("₹#,##0");

  sh.getRange("P1").setValue("CLICKS BY SOURCE").setFontWeight("bold");
  sh.getRange("P2").setFormula("=IFERROR(QUERY(Clicks!A2:I,\"select E, count(A) where A is not null group by E pivot B\",0),\"No clicks yet\")");

  sh.getRange("D25").setValue("TOP PAGES (leads)").setFontWeight("bold");
  sh.getRange("D26").setFormula("=IFERROR(QUERY(" + leadData + ",\"select Col10, count(Col2), sum(Col18) where Col2 is not null and Col2 <> '' group by Col10 order by count(Col2) desc limit 15 label Col10 'Page', count(Col2) 'Leads', sum(Col18) 'Revenue ₹'\",0),\"No leads yet\")");
  sh.getRange("F26:F").setNumberFormat("₹#,##0");

  sh.getRange("H25").setValue("TOP PAGES (clicks)").setFontWeight("bold");
  sh.getRange("H26").setFormula("=IFERROR(QUERY(Clicks!A2:I,\"select C, count(A) where A is not null group by C order by count(A) desc limit 15 label C 'Page', count(A) 'Clicks'\",0),\"No clicks yet\")");
  sh.setColumnWidth(1, 170);
}
