import { profile, cases, projects, parcours, toolNetwork, skillGroups, formation } from "./data.js";

Object.assign(profile, {
  role: "Predictive Analytics Consultant | Demand Forecasting | Python, SQL and Fabric",
  location: "Gatineau, Quebec",
  lead: "Who can access financial data? How can we verify that a report matches the amounts recorded at source? These questions guide my work, from managing access in Microsoft Fabric to building SQL quality checks."
});
const experience = [
  {
    "when": "Nov 2024 – present · La Vallée-de-la-Gatineau · On-site · Independent",
    "text": "Substitute Teacher",
    "points": [
      "I adapt the classroom teacher’s lesson plan to the group’s pace and report what students completed and what needs follow-up.",
      "I introduce integrals through the area under a curve, then help students calculate and verify their answers.",
      "Students sort a short list by hand, predict which item moves next and compare their reasoning with the program."
    ]
  },
  {
    "when": "Nov 2023 – Jan 2026 · Montréal · Remote · Freelance",
    "text": "Data Engineering Specialist",
    "points": [
      "Cut daily processing time from roughly five hours to one by moving to ELT in Microsoft Fabric. Integrated SQL Server and SharePoint data for Power BI reporting.",
      "Automated HR approvals with Power Automate and Outlook. Managed permissions through Entra ID groups and queried access logs with KQL in Azure Log Analytics."
    ],
    "groups": [
      [
        "HR workflow automation",
        [
          "Connected SharePoint, Power Automate and Outlook to route employee requests to managers for approval. HR could see pending decisions and track hours worked on site through Power BI.",
          "Configured SharePoint views for each team and restricted access to HR records using Entra ID groups."
        ]
      ],
      [
        "Data platform modernization",
        [
          "Deployed Spark notebooks and data pipelines, automated infrastructure deployment and documented dependencies for ongoing support."
        ]
      ]
    ],
    "media": [
      "architecture-m365-fabric",
      "Microsoft 365 and Fabric architecture (French illustration): employee requests, manager approval, reporting and access monitoring."
    ]
  },
  {
    "when": "Jun 2020 – May 2023 · Montréal · Remote · Full-time fixed-term contract",
    "text": "Data Engineering Specialist | Financial data security, quality and lineage",
    "points": [
      "Automated SQL quality checks before financial data pipelines went live. Reconciled source and transformed records used by the security operations centre and documented data lineage for audits."
    ],
    "media": [
      "controle-qualite-sql",
      "SQL quality control (French illustration): 1,000 fictional events reconciled to 998 accepted records and two documented rejections."
    ]
  },
  {
    "when": "Jan – May 2020 · Montréal · Remote · Internship",
    "text": "Programmer Analyst Intern",
    "points": [
      "During my internship at Desjardins, I helped develop Java microservices using Spring Boot. This sparked my interest in how applications exchange and process data.",
      "After my internship, I joined the data engineering team at Desjardins. I automated quality checks to compare source and transformed records and detect discrepancies before release."
    ]
  },
  {
    "when": "Jan – Aug 2019 · Gatineau · On-site · Internship",
    "text": "Cloud Administration Intern",
    "points": [
      "Configured site-to-site VPN routing and filtering for Azure. Supported backups, disaster recovery planning and Tier 2/3 troubleshooting for Teams access issues."
    ]
  },
  {
    "when": "Jan 2015 – Sep 2018 · Switzerland · Remote · Full-time fixed-term contract",
    "text": "Web Application Developer",
    "points": [
      "Built C#/.NET web forms with input validation and wrote SQL queries to retrieve and update records. Reproduced defects and verified fixes before release."
    ]
  }
];
for (const [i, item] of parcours.entries()) Object.assign(item, experience[i]);
const studies = {
  "finance-connect": {
  "summaryLabel": "Finance Connect OS · From supplier invoice to general ledger",
  "text": "I am developing an accounting platform for Canadian firms. The local prototype tracks a supplier invoice in Canadian dollars from a client file to the general ledger. The demo uses fictional, tax-exclusive amounts.",
  "demoTitle": "Prototype workflow",
  "steps": [
    "An accountant opens a client file and attaches a supplier invoice. Each firm has its own client files, users and chart of accounts.",
    "Rules propose a double-entry posting. Following human approval, the database checks that debits equal credits before posting.",
    "The activity log records who acted and when. A partner can reverse a posted entry while preserving the original.",
    "The marketplace connecting clients with professionals is a separate development track."
  ]
},
  solydd:{summaryLabel:"Solydd · Monitoring access to data",text:"I brought SQL Server and SharePoint data into a Microsoft Fabric lakehouse for Power BI reporting. I managed view permissions through Entra ID groups and queried access logs with KQL.",demoTitle:"KQL example",demoNote:"In this fictional log, two denied reads prompt a review of the Finance group’s permissions."},
  desjardins:{summaryLabel:"Desjardins · Tracing a reconciliation discrepancy",text:"I automated quality checks, compared source and transformed data before release and documented data lineage for financial audits.",demoTitle:"SQL example",demoNote:"The sample batch contains entries of $60 and $40. The check flags the $5 missing from the reported total."},
  frequentis:{summaryLabel:"Frequentis · Restoring an interrupted data flow",text:"I configured site-to-site VPN routing and filtering between the local network and Azure. In Tier 2 and 3 support, I compared network tests with sign-in logs to diagnose Teams access issues and contributed to backup and disaster recovery procedures.",demoTitle:"Illustrative scenario",steps:["An alert indicates that the expected 8 a.m. load is missing.","Check the processing log and identify the last complete batch.","Restore the backup in a validation environment and rerun the interrupted batch.","Compare counts and totals against the source, check for duplicates, then resume processing."]}
};
for (const c of cases) Object.assign(c, studies[c.slug]);
const projectCopy = {
  "finance-connect": [
  "Finance Connect OS · From supplier invoice to general ledger",
  "I am developing an accounting platform for Canadian firms. The local prototype tracks a supplier invoice in Canadian dollars from a client file to the general ledger. The demo uses fictional, tax-exclusive amounts."
],
  "shopping-data":["Analyzing retail data with Microsoft Fabric","This workshop combines CSV orders and products, JSON customer reviews and web logs. Silver and Gold notebooks illustrate the lakehouse transformations."],
  entrepot:["Bringing CRM and ERP data together","This warehouse combines data from two business systems. The Bronze-layer SQL procedure shows how source files are loaded."],
  fincorp:["Designing a regulatory data lake on GCP","The architecture illustrates a proposed path for OSFI data from Cloud Storage through Bronze, Silver and Gold layers in BigQuery to a dashboard."],
  films:["Querying a film catalogue with SQL","SQL exercises explore questions such as which film has the lowest replacement cost. The repository includes a Python database connection script."]
};
for (const p of projects) {
  [p.title,p.text] = projectCopy[p.slug];
  p.link = p.slug === "finance-connect" ? "Explore Finance Connect on GitHub ↗" : "Explore " + p.url.split("/").pop() + " on GitHub ↗";
}
const skills=["Data and analytics","Security and monitoring","Development and operations","Business applications","AI tools"];
skillGroups.forEach((g,i)=>{g.title=skills[i];g.items=g.items.replaceAll(" et "," and ");});
formation[0].title="Bachelor’s degree in Computer Engineering";
formation[1].title="Software Engineering";
formation[2].detail="Security Operations Analyst Associate";
toolNetwork.title="My working environment";
toolNetwork.description="SQL Server, Python and Power BI for data. GitHub, Docker and Terraform for development and deployment.";
await import("./app.js");
