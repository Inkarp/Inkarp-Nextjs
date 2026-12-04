import fs from "node:fs/promises";
import { Workbook, SpreadsheetFile } from "@oai/artifact-tool";

const outDir = "outputs/appraisal_task_tracker";
await fs.mkdir(outDir, { recursive: true });
const wb = Workbook.create();
const dash = wb.worksheets.add("Dashboard");
const log = wb.worksheets.add("Task Log");
const ref = wb.worksheets.add("KPI Reference");
const monthly = wb.worksheets.add("Monthly Summary");
const font = "Arial";
const dark = "#111111", red = "#C8102E", pale = "#FDECEE", blue = "#233B50", gray = "#F2F2F2", green = "#E2F0D9", amber = "#FFF2CC";

const kpis = [
 ["1.1","Product & Blog Pages","Product & Principal Pages",0.07,"New product and principal pages live within 3 working days of final content."],
 ["1.2","Product & Blog Pages","Blog Pages",0.06,"Approved blogs live within 2 working days with meta tags, images and internal links."],
 ["1.3","Product & Blog Pages","Catalogues & Portfolio",0.04,"Catalogues and portfolio updated annually by the agreed month."],
 ["1.4","Product & Blog Pages","Content Accuracy",0.03,"Record and prevent live-page text, image, link or product-detail errors."],
 ["2.1","Email Designs","Monthly Volume",0.06,"Target 70 approved email designs each month."],
 ["2.2","Email Designs","On-Time Delivery",0.04,"Email designs ready before the planned send date."],
 ["2.3","Email Designs","Quality & Rendering",0.05,"Approval within 2 rounds with correct mobile/desktop rendering and working links."],
 ["3.1","Monthly Page & Theme Updates","Festival Themes & Banners",0.04,"Themes maintained to schedule and approved banners live within 1 working day."],
 ["3.2","Monthly Page & Theme Updates","News & Events Page",0.04,"News and event updates completed on time and tracker updated the same day."],
 ["3.3","Monthly Page & Theme Updates","Webinars Page",0.03,"Webinars page updated each month with upcoming and past webinars."],
 ["3.4","Monthly Page & Theme Updates","Magazine Page",0.01,"New magazine issues uploaded within 3 working days."],
 ["4.1","Performance, SEO & Responsiveness","Speed (Lighthouse)",0.03,"Track mobile Lighthouse performance on key pages; target 85+."],
 ["4.2","Performance, SEO & Responsiveness","Device Responsiveness",0.04,"Test changed pages on mobile, tablet and desktop before release."],
 ["4.3","Performance, SEO & Responsiveness","SEO Basics",0.03,"Check meta tags, alt text, broken links and sitemap each month."],
 ["4.4","Performance, SEO & Responsiveness","Organic Traffic",0.02,"Track organic visits against last year; target 20% growth."],
 ["4.5","Performance, SEO & Responsiveness","Quarterly Presentation",0.02,"Prepare quarterly performance results, pending items and next-quarter plan."],
 ["5.1","Uptime, Security & Site Health","Website Uptime",0.03,"Track both websites; target at least 99.5% uptime each month."],
 ["5.2","Uptime, Security & Site Health","Updates & Security",0.03,"Quarterly package updates, valid SSL and no critical warning open over 7 days."],
 ["5.3","Uptime, Security & Site Health","Backups",0.02,"Monthly code and full-site backups; test restore twice a year."],
 ["5.4","Uptime, Security & Site Health","Domain & Hosting",0.02,"Renew domains, hosting and SSL at least 30 days before expiry."],
 ["5.5","Uptime, Security & Site Health","Quarterly Technical Re-check",0.02,"Quarterly crawl, Core Web Vitals, links, mobile, crawl errors and sitemap review."],
 ["5.6","Uptime, Security & Site Health","Site-wide Checklist Health",0.02,"Maintain sitemap, robots.txt, redirects, schema, llms.txt and crawler access."],
 ["6.1","Change Requests & Releases","Request Turnaround",0.05,"Small fixes within 1 working day; larger changes by agreed date."],
 ["6.2","Change Requests & Releases","Release Quality",0.04,"Check every change on preview before release and avoid broken live releases."],
 ["6.3","Change Requests & Releases","Enquiry Forms",0.03,"Test all enquiry and contact forms on both websites every month."],
 ["7.1","Learning & Development","New Tools Learned",0.015,"Learn and use at least 2 relevant tools or skills during the year."],
 ["7.2","Learning & Development","CodeBlu Courses",0.015,"Complete assigned CodeBlu courses by their due dates."],
 ["8.1","Reports, Data, Task Sheet & Files","Monthly Report",0.02,"Share the monthly work report by the 5th working day."],
 ["8.2","Reports, Data, Task Sheet & Files","Data Download & Sharing",0.02,"Download and share required website and database data each month."],
 ["8.3","Reports, Data, Task Sheet & Files","Daily Task Sheet",0.02,"Update this task sheet by end of each working day."],
 ["8.4","Reports, Data, Task Sheet & Files","Folder & Code Organisation",0.02,"Keep files and Git repositories in the agreed structure and naming."],
 ["8.5","Reports, Data, Task Sheet & Files","Documents & Assets Update",0.01,"Review page lists, sitemap, how-to notes and assets each quarter."],
 ["8.6","Reports, Data, Task Sheet & Files","File Retrieval",0.01,"Share requested final files within 15 minutes."],
];

function title(sheet, text, endCol) {
  sheet.getRange(`B2:${endCol}2`).format.borders = { bottom: { style: "thin", color: "#C7CCD6" } };
  sheet.getRange("B2").values = [[text]];
  sheet.getRange("B2").format.font = { name: font, size: 14, bold: true, color: dark };
  sheet.getRange("B3").values = [[sheet.name]];
  sheet.getRange("B3").format.font = { name: font, size: 9, color: "#777777" };
  sheet.getRange("A:A").format.columnWidth = 2.83;
  sheet.showGridLines = false;
}

title(ref,"KPI reference","F");
ref.getRange("A5").values = [["x"]]; ref.getRange("B5:F5").values = [["KPI","Goal","Sub-KPI","Weight","What to record"]];
ref.getRange("B6").write(kpis);
ref.getRange("B5:F38").format.font = { name: font, size: 10 };
ref.getRange("B5:F5").format = { fill: blue, font:{name:font,size:10,bold:true,color:"#FFFFFF"}, horizontalAlignment:"center", verticalAlignment:"center" };
ref.getRange("E6:E38").format.numberFormat = "0.0%";
ref.getRange("B6:F38").format.rowHeight = 28; ref.getRange("B6:F38").format.wrapText = true;
for (const [c,w] of [["B",9],["C",31],["D",28],["E",10],["F",65]]) ref.getRange(`${c}:${c}`).format.columnWidth=w;
ref.freezePanes.freezeRows(5); ref.freezePanes.freezeColumns(2);

title(log,"Daily appraisal task log","R");
log.getRange("B5:R5").values = [["Date","Task ID","Website","KPI","Goal","Sub-KPI","Task / deliverable","Requester","Planned date","Completed date","Status","Priority","Result / evidence","Evidence link","Hours","On time?","Manager notes"]];
log.getRange("B5:R5").format = { fill: dark, font:{name:font,size:10,bold:true,color:"#FFFFFF"}, horizontalAlignment:"center", verticalAlignment:"center", wrapText:true };
log.getRange("B6:R305").format.font = {name:font,size:10}; log.getRange("B6:R305").format.rowHeight=30; log.getRange("B6:R305").format.verticalAlignment="center";
log.getRange("B6:B305").format.numberFormat="dd-mmm-yyyy"; log.getRange("J6:K305").format.numberFormat="dd-mmm-yyyy"; log.getRange("P6:P305").format.numberFormat="0.0";
log.getRange("F6").formulas=[[`=IF(E6="","",INDEX('KPI Reference'!$C$6:$C$38,MATCH(E6,'KPI Reference'!$B$6:$B$38,0)))`]]; log.getRange("F6:F305").fillDown();
log.getRange("G6").formulas=[[`=IF(E6="","",INDEX('KPI Reference'!$D$6:$D$38,MATCH(E6,'KPI Reference'!$B$6:$B$38,0)))`]]; log.getRange("G6:G305").fillDown();
log.getRange("Q6").formulas=[[`=IF(OR(J6="",K6=""),"",IF(K6<=J6,"Yes","No"))`]]; log.getRange("Q6:Q305").fillDown();
log.getRange("B6:E305").format.fill=amber; log.getRange("H6:P305").format.fill=amber; log.getRange("F6:G305").format.fill=gray; log.getRange("Q6:Q305").format.fill=gray; log.getRange("R6:R305").format.fill=amber;
log.getRange("E6:E305").dataValidation={rule:{type:"list",formula1:"'KPI Reference'!$B$6:$B$38"}};
log.getRange("E6:E305").format.numberFormat="@";
log.getRange("D6:D305").dataValidation={rule:{type:"list",values:["Inkarp","Being","Both","Internal"]}};
log.getRange("L6:L305").dataValidation={rule:{type:"list",values:["Not Started","In Progress","Blocked","Completed","Cancelled"]}};
log.getRange("M6:M305").dataValidation={rule:{type:"list",values:["High","Medium","Low"]}};
log.getRange("Q6:Q305").conditionalFormats.add("containsText",{text:"No",format:{fill:"#F4CCCC",font:{bold:true,color:"#9C0006"}}});
log.getRange("L6:L305").conditionalFormats.add("containsText",{text:"Completed",format:{fill:green,font:{bold:true,color:"#006100"}}});
log.getRange("L6:L305").conditionalFormats.add("containsText",{text:"Blocked",format:{fill:"#F4CCCC",font:{bold:true,color:"#9C0006"}}});
for (const [c,w] of [["B",13],["C",13],["D",11],["E",9],["F",31],["G",27],["H",46],["I",18],["J",15],["K",15],["L",15],["M",11],["N",45],["O",34],["P",9],["Q",12],["R",28]]) log.getRange(`${c}:${c}`).format.columnWidth=w;
log.getRange("H6:R305").format.wrapText=true; log.freezePanes.freezeRows(5); log.freezePanes.freezeColumns(5);
log.tables.add("B5:R305",true,"TaskLogTable").style="TableStyleMedium2";

title(monthly,"Monthly appraisal summary","M");
monthly.getRange("B5:M5").values=[["Month","Tasks","Completed","On time","Hours","Evidence added","G1","G2","G3","G4","G5","G6-8"]];
monthly.getRange("B5:M5").format={fill:blue,font:{name:font,size:10,bold:true,color:"#FFFFFF"},horizontalAlignment:"center",verticalAlignment:"center"};
const months=[new Date(2026,11,1),new Date(2027,0,1),new Date(2027,1,1),new Date(2027,2,1)];
monthly.getRange("B6:B9").values=months.map(x=>[x]); monthly.getRange("B6:B9").format.numberFormat="mmm yyyy";
for(let r=6;r<=9;r++){
 monthly.getRange(`C${r}`).formulas=[[`=COUNTIFS('Task Log'!$B$6:$B$305,">="&B${r},'Task Log'!$B$6:$B$305,"<"&EDATE(B${r},1))`]];
 monthly.getRange(`D${r}`).formulas=[[`=COUNTIFS('Task Log'!$B$6:$B$305,">="&B${r},'Task Log'!$B$6:$B$305,"<"&EDATE(B${r},1),'Task Log'!$L$6:$L$305,"Completed")`]];
 monthly.getRange(`E${r}`).formulas=[[`=COUNTIFS('Task Log'!$B$6:$B$305,">="&B${r},'Task Log'!$B$6:$B$305,"<"&EDATE(B${r},1),'Task Log'!$Q$6:$Q$305,"Yes")`]];
 monthly.getRange(`F${r}`).formulas=[[`=SUMIFS('Task Log'!$P$6:$P$305,'Task Log'!$B$6:$B$305,">="&B${r},'Task Log'!$B$6:$B$305,"<"&EDATE(B${r},1))`]];
 monthly.getRange(`G${r}`).formulas=[[`=COUNTIFS('Task Log'!$B$6:$B$305,">="&B${r},'Task Log'!$B$6:$B$305,"<"&EDATE(B${r},1),'Task Log'!$O$6:$O$305,"<>")`]];
 const prefixes=["1.*","2.*","3.*","4.*","5.*"];
 prefixes.forEach((p,i)=>monthly.getRangeByIndexes(r-1,7+i,1,1).formulas=[[`=COUNTIFS('Task Log'!$B$6:$B$305,">="&$B${r},'Task Log'!$B$6:$B$305,"<"&EDATE($B${r},1),'Task Log'!$E$6:$E$305,"${p}")`]]);
 monthly.getRange(`M${r}`).formulas=[[`=SUM(COUNTIFS('Task Log'!$B$6:$B$305,">="&B${r},'Task Log'!$B$6:$B$305,"<"&EDATE(B${r},1),'Task Log'!$E$6:$E$305,{"6.*","7.*","8.*"}))`]];
}
monthly.getRange("B6:M9").format.font={name:font,size:10}; monthly.getRange("C6:M9").format.horizontalAlignment="right"; monthly.getRange("F6:F9").format.numberFormat="0.0";
for(const [c,w] of [["B",15],["C",10],["D",12],["E",10],["F",10],["G",15],["H",8],["I",8],["J",8],["K",8],["L",8],["M",10]]) monthly.getRange(`${c}:${c}`).format.columnWidth=w;
monthly.getRange("B5:M9").format.rowHeight=20;

title(dash,"Appraisal task tracker","J");
dash.getRange("B5:J5").merge(); dash.getRange("B5").values=[["Sharath | Website Developer | Dec 2026 to Mar 2027"]]; dash.getRange("B5:J5").format={fill:dark,font:{name:font,size:12,bold:true,color:"#FFFFFF"},verticalAlignment:"center"}; dash.getRange("B5:J5").format.rowHeight=26;
dash.getRange("B7:E7").values=[["Tasks logged","Completed","On-time completions","Evidence links"]];
dash.getRange("B8:E8").formulas=[[`=COUNTIF('Task Log'!$B$6:$B$305,"<>")`,`=COUNTIF('Task Log'!$L$6:$L$305,"Completed")`,`=COUNTIF('Task Log'!$Q$6:$Q$305,"Yes")`,`=COUNTIF('Task Log'!$O$6:$O$305,"<>")`]];
dash.getRange("B7:E7").format={fill:pale,font:{name:font,size:10,bold:true,color:red},horizontalAlignment:"center"}; dash.getRange("B8:E8").format={font:{name:font,size:18,bold:true,color:dark},horizontalAlignment:"center"};
dash.getRange("B11:J11").values=[["Goal","Weight","Tasks","Completed","","Goal","Weight","Tasks","Completed"]]; dash.getRange("B11:J11").format={fill:blue,font:{name:font,size:10,bold:true,color:"#FFFFFF"},horizontalAlignment:"center"};
const goals=[["Product & Blog Pages",0.20,"1.*"],["Email Designs",0.15,"2.*"],["Monthly Page & Theme Updates",0.12,"3.*"],["Performance, SEO & Responsiveness",0.14,"4.*"],["Uptime, Security & Site Health",0.14,"5.*"],["Change Requests & Releases",0.12,"6.*"],["Learning & Development",0.03,"7.*"],["Reports, Data, Task Sheet & Files",0.10,"8.*"]];
for(let i=0;i<4;i++){
 let r=12+i; for(const [base,g] of [[1,goals[i]],[6,goals[i+4]]]){dash.getRangeByIndexes(r-1,base,1,2).values=[[g[0],g[1]]]; dash.getRangeByIndexes(r-1,base+2,1,1).formulas=[[`=COUNTIF('Task Log'!$E$6:$E$305,"${g[2]}")`]]; dash.getRangeByIndexes(r-1,base+3,1,1).formulas=[[`=COUNTIFS('Task Log'!$E$6:$E$305,"${g[2]}",'Task Log'!$L$6:$L$305,"Completed")`]]; }
}
dash.getRange("C12:C15").format.numberFormat="0%"; dash.getRange("H12:H15").format.numberFormat="0%";
dash.getRange("B18:J18").merge(); dash.getRange("B18").values=[["Use: add one row per task, select the KPI, and paste a link or short proof in the evidence columns. Keep the workbook structure unchanged through March."]]; dash.getRange("B18:J18").format={fill:amber,font:{name:font,size:10,bold:true,color:dark},wrapText:true,verticalAlignment:"center"}; dash.getRange("B18:J18").format.rowHeight=36;
for(const [c,w] of [["B",34],["C",10],["D",12],["E",14],["F",4],["G",34],["H",10],["I",12],["J",14]]) dash.getRange(`${c}:${c}`).format.columnWidth=w;
dash.getRange("B12:J15").format.font={name:font,size:10}; dash.getRange("B12:J15").format.rowHeight=24;

for (const s of [dash,log,ref,monthly]) s.getUsedRange().format.verticalAlignment="center";
wb.recalculate();
const check = await wb.inspect({kind:"table",range:"Dashboard!B5:J18",include:"values,formulas",tableMaxRows:20,tableMaxCols:12});
console.log(check.ndjson);
const errs = await wb.inspect({kind:"match",searchTerm:"#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!",options:{useRegex:true,maxResults:100},summary:"formula scan"});
console.log(errs.ndjson);
for (const [sheetName,range,file] of [["Dashboard","B2:J18","dashboard.png"],["Task Log","B2:Q16","task-log.png"],["KPI Reference","B2:F18","kpi-reference.png"],["Monthly Summary","B2:M10","monthly-summary.png"]]) {
 const p=await wb.render({sheetName,range,scale:1.2,format:"png"}); await fs.writeFile(`${outDir}/${file}`,new Uint8Array(await p.arrayBuffer()));
}
const xlsx=await SpreadsheetFile.exportXlsx(wb); await xlsx.save(`${outDir}/Sharath_Appraisal_Task_Tracker_Dec2026_Mar2027.xlsx`);
