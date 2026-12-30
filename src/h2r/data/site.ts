// The address where this website starts. Change to "" when it becomes the main site at /.
export const base = "/site";
export const live = "https://www.robomq.io";
export const email = "sales@robomq.io";
export const webinars = base + "/webinars";
export const login = "https://hire2retire.robomq.io/login";
export const copilot = base + "/contact"; // TODO: put the real Copilot link here
export const pages = [["how-it-works", "How it works"], ["hr-systems", "HR systems"], ["customers", "Customers"], ["pricing", "Pricing"], ["about", "About"]];
// Main menu: [page or full link, name, items in the drop-down]
export const menu: [string, string, [string, string][]?][] = [
  ["", "Products", [["", "Hire2Retire"], ["how-it-works", "How it works"], ["roi-calculator", "ROI Calculator"], ["video-guide", "Video guide"]]],
  ["hr-systems", "HR Systems"],
  ["industries", "Industries"],
  ["resources", "Resources", [["resources", "All resources"], ["customers", "Customer stories"], ["webinars", "Webinars"], ["news", "News & Press"]]],
  ["blog", "Blog"],
  ["how-to", "How To"],
  ["about", "About Us", [["about", "About RoboMQ"], ["partners", "Partners"], ["contact", "Contact"]]],
  ["pricing", "Pricing"],
];
export const url = (p: string) => (p.startsWith("http") ? p : base + (p && "/" + p) || "/");
export const out = (p: string) => (p.startsWith("http") ? { target: "_blank", rel: "noopener" } : {});
