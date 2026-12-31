// Everything in the footer. Each line is [name, page or full link]. Edit the words or links here.
import { industries } from "./industries";
export const phone = "+1 (800) 880-3714";
export const social: [string, string, string][] = [
  ["linkedin", "LinkedIn", "https://www.linkedin.com/company/robomq-io"],
  ["facebook", "Facebook", "https://www.facebook.com/robomq/"],
  ["instagram", "Instagram", "https://www.instagram.com/robomq.hire2retire/"],
  ["x-logo", "X", "https://x.com/robomq"],
  ["video", "YouTube", "https://www.youtube.com/channel/UCbgGrNg27jzB1z2uuT1FzKw"],
];
type Group = [string, [string, string][]];
const short: Record<string, string> = { "automotive-and-transportation": "Automotive", "food-and-beverages": "Food and Beverages", "health-wellness-and-fitness": "Health and Wellness", "hospitality-and-entertainment": "Entertainment", "information-technology": "Infotech", "non-profit": "Non Profit", "social-services-and-religious-organization": "Social Services", "veterinary-and-pets-care": "Veterinary & Pets Care" };
export const groups: Group[] = [
  ["Products", [["Hire2Retire", ""], ["Why Hire2Retire", "how-it-works"], ["ROI Calculator", "roi-calculator"], ["Video Guide To Hire2Retire", "video-guide"]]],
  ["Resources", [["Blog", "blog"], ["Case Studies", "customers"], ["Webinars", "webinars"], ["How To", "how-to"], ["News & Press", "news"], ["Privacy Policy", "https://www.robomq.io/privacy-policy/"], ["DPF Notice", "https://www.robomq.io/dpf-notice/"]]],
  ["About Us", [["About Us", "about"], ["Contact", "contact"], ["Our Story", "about"], ["Customers", "customers"], ["Complaints", "contact"], ["Partners", "partners"]]],
  ["Identity Providers", [["Active Directory", "how-to/active-directory"], ["Entra ID", "how-to/entra-id"], ["Google Workspace", "how-to/google-workspace"], ["Hybrid (AD + Entra ID)", "how-to/hybrid"], ["Okta Directory", "how-to/okta-directory"]]],
  ["ATS", [["iCIMS", "hr-systems"], ["Lever", "hr-systems"], ["Greenhouse", "hr-systems"], ["ADP Recruiting", "how-to/adp-recruiting"], ["Paycor Onboarding", "how-to/paycor-onboarding"], ["Paycom Onboarding", "how-to/paycom-onboarding"], ["Paylocity Onboarding", "how-to/paylocity-onboarding"]]],
  ["Service Desk", [["Zendesk", "how-to"], ["ServiceNow", "how-to/servicenow"], ["Jira Integrations", "how-to/jira"], ["BMC Helix", "how-to/bmc-helix"], ["InvGate", "how-to"], ["Freshservice", "how-to/freshservice"], ["ManageEngine", "how-to/manageengine"]]],
];
export const wide: Group[] = [
  ["Industries", industries.map(([, name, slug]) => [short[slug] ?? name, "industries/" + slug])],
  ["HR Systems", ["ADP", "Infor HCM", "Ceridian", "Workday", "Oracle HCM", "BambooHR", "isolved", "HiBob", "Zoho People", "Paycor", "Paycom", "Rippling", "Paylocity", "PayMaster", "Deltek Costpoint", "UKG Pro (UltiPro)", "SAP SuccessFactors", "Paychex", "Personio", "Oracle PeopleSoft"].map((n) => [n, "hr-systems"])],
];
