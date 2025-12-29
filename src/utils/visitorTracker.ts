import fs from "fs";
import path from "path";

const visitsFilePath = path.join(process.cwd(), "data", "visits.json");

export async function incrementVisit(page: string) {
  let visits: Record<string, number> = {};

  try {
    const fileData = fs.readFileSync(visitsFilePath, "utf-8");
    visits = JSON.parse(fileData);
  } catch (err) {
    console.error("Error reading visits.json:", err);
  }

  if (!visits[page]) visits[page] = 0;
  visits[page] += 1;

  try {
    fs.writeFileSync(visitsFilePath, JSON.stringify(visits, null, 2));
  } catch (err) {
    console.error("Error writing visits.json:", err);
  }

  return visits;
}

export async function getVisits() {
  try {
    const fileData = fs.readFileSync(visitsFilePath, "utf-8");
    return JSON.parse(fileData);
  } catch (err) {
    console.error("Error reading visits.json:", err);
    return {};
  }
}
