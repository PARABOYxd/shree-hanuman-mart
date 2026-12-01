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
var SUMMARY = "Summary";

var LEAD_HEADERS = [
  "Time", "Reference", "Form", "Name", "Items", "Area", "Quantity", "Details",
  "Page", "Context", "Source", "Medium", "Campaign", "Landing page", "Device",
  "Status", "Final amount ₹", "Notes"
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
        now, clean_(data.reference, 40), clean_(data.kind, 20), clean_(data.name, 80), clean_(data.items, 200),
        clean_(data.area, 150), clean_(data.quantity, 80), clean_(data.details, 600), clean_(data.page, 200),
        clean_(data.context, 120), clean_(data.source, 60), clean_(data.medium, 60), clean_(data.campaign, 80),
        clean_(data.landing, 200), clean_(data.device, 20), "New", "", ""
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

  // Status dropdown and money format on the Leads tab
  var rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build();
  leads.getRange("P2:P").setDataValidation(rule);
  leads.getRange("Q2:Q").setNumberFormat("₹#,##0");
  leads.getRange("A2:A").setNumberFormat("dd mmm yyyy, h:mm am/pm");
  ss.getSheetByName(CLICKS).getRange("A2:A").setNumberFormat("dd mmm yyyy, h:mm am/pm");

  buildSummary_(ss);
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

function notify_(d) {
  if (!NOTIFY_EMAIL) return;
  var subject = "New lead " + clean_(d.reference, 40) + " — " + clean_(d.items, 80) + " — " + clean_(d.area, 80);
  var body = [
    "Name: " + clean_(d.name, 80),
    "Items: " + clean_(d.items, 200),
    "Area: " + clean_(d.area, 150),
    "Quantity: " + clean_(d.quantity, 80),
    "Details: " + clean_(d.details, 600),
    "Page: " + clean_(d.page, 200),
    "Source: " + clean_(d.source, 60),
    "",
    "Reply on WhatsApp — the customer's message carries the same reference.",
    SpreadsheetApp.getActive().getUrl()
  ].join("\n");
  MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
}

function buildSummary_(ss) {
  var sh = ss.getSheetByName(SUMMARY) || ss.insertSheet(SUMMARY, 0);
  sh.clear();
  var month = 'EOMONTH(TODAY(),-1)+1';
  var cells = [
    ["THIS MONTH", ""],
    ["Leads", "=COUNTIFS(Leads!A:A,\">=\"&" + month + ")"],
    ["Won", "=COUNTIFS(Leads!A:A,\">=\"&" + month + ",Leads!P:P,\"Won\")"],
    ["Revenue ₹ (won)", "=SUMIFS(Leads!Q:Q,Leads!A:A,\">=\"&" + month + ",Leads!P:P,\"Won\")"],
    ["Win rate", "=IFERROR(B3/B2,0)"],
    ["Call clicks", "=COUNTIFS(Clicks!A:A,\">=\"&" + month + ",Clicks!B:B,\"call\")"],
    ["WhatsApp clicks", "=COUNTIFS(Clicks!A:A,\">=\"&" + month + ",Clicks!B:B,\"whatsapp\")"],
    ["Get-a-quote clicks", "=COUNTIFS(Clicks!A:A,\">=\"&" + month + ",Clicks!B:B,\"quote\")"],
    ["TODAY", ""],
    ["Leads today", "=COUNTIFS(Leads!A:A,\">=\"&TODAY())"],
    ["Clicks today", "=COUNTIFS(Clicks!A:A,\">=\"&TODAY())"]
  ];
  sh.getRange(1, 1, cells.length, 2).setValues(cells);
  sh.getRange("B5").setNumberFormat("0%");
  sh.getRange("B4").setNumberFormat("₹#,##0");
  sh.getRange("A1").setFontWeight("bold");
  sh.getRange("A9").setFontWeight("bold");

  // All-time tables (QUERY spills automatically)
  sh.getRange("D1").setValue("LEADS BY SOURCE (all time)").setFontWeight("bold");
  sh.getRange("D2").setFormula("=IFERROR(QUERY(Leads!A2:Q,\"select K, count(B), sum(Q) where B is not null group by K order by count(B) desc label K 'Source', count(B) 'Leads', sum(Q) 'Revenue ₹'\",0),\"No leads yet\")");
  sh.getRange("H1").setValue("LEADS BY AREA").setFontWeight("bold");
  sh.getRange("H2").setFormula("=IFERROR(QUERY(Leads!A2:Q,\"select F, count(B) where B is not null group by F order by count(B) desc label F 'Area', count(B) 'Leads'\",0),\"No leads yet\")");
  sh.getRange("K1").setValue("LEADS BY ITEM").setFontWeight("bold");
  sh.getRange("K2").setFormula("=IFERROR(QUERY(Leads!A2:Q,\"select E, count(B) where B is not null group by E order by count(B) desc label E 'Items', count(B) 'Leads'\",0),\"No leads yet\")");
  sh.getRange("N1").setValue("CLICKS BY SOURCE").setFontWeight("bold");
  sh.getRange("N2").setFormula("=IFERROR(QUERY(Clicks!A2:I,\"select E, count(A) where A is not null group by E pivot B\",0),\"No clicks yet\")");
  sh.getRange("D20").setValue("TOP PAGES (leads)").setFontWeight("bold");
  sh.getRange("D21").setFormula("=IFERROR(QUERY(Leads!A2:Q,\"select I, count(B) where B is not null group by I order by count(B) desc limit 15 label I 'Page', count(B) 'Leads'\",0),\"No leads yet\")");
  sh.getRange("H20").setValue("TOP PAGES (clicks)").setFontWeight("bold");
  sh.getRange("H21").setFormula("=IFERROR(QUERY(Clicks!A2:I,\"select C, count(A) where A is not null group by C order by count(A) desc limit 15 label C 'Page', count(A) 'Clicks'\",0),\"No clicks yet\")");
  sh.setColumnWidth(1, 170);
}
