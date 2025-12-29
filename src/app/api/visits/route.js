import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "visits.json");

// Handler pentru GET
export async function GET() {
  let data = {};
  try {
    const fileData = fs.readFileSync(filePath, "utf8");
    data = JSON.parse(fileData);
  } catch (err) {
    data = {};
  }
  return new Response(JSON.stringify(data), { status: 200 });
}

// Handler pentru POST
export async function POST(req) {
  let data = {};
  try {
    const fileData = fs.readFileSync(filePath, "utf8");
    data = JSON.parse(fileData);
  } catch (err) {
    data = {};
  }

  const body = await req.json();
  const { page } = body;

  if (!data[page]) data[page] = 0;
  data[page] += 1;

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  return new Response(JSON.stringify(data), { status: 200 });
}
