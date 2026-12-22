import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const WORKS_PATH = path.join(process.cwd(), "src/data/work-projects.json");
const CONFIG_PATH = path.join(process.cwd(), "src/data/portfolio-config.json");
const UPLOADS_DIR = path.join(process.cwd(), "public/uploads");

function readJson<T>(filePath: string): T {
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
}

function writeJson(filePath: string, data: unknown) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function saveBase64File(dataUrl: string, prefix: string): string {
  const match = dataUrl.match(/^data:([a-zA-Z0-9/+.-]+);base64,(.+)$/);
  if (!match) return dataUrl;
  const mime = match[1];
  const ext = mime.split("/")[1]?.split("+")[0] || "png";
  const buffer = Buffer.from(match[2], "base64");
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  const filename = `${prefix}-${Date.now()}.${ext}`;
  fs.writeFileSync(path.join(UPLOADS_DIR, filename), buffer);
  return `/uploads/${filename}`;
}

export async function GET() {
  try {
    const works = readJson<unknown[]>(WORKS_PATH);
    const config = readJson<{ avatarUrl: string; skills: string[] }>(CONFIG_PATH);
    return NextResponse.json({ works, config });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action } = body;

    if (action === "addWork") {
      const works = readJson<Record<string, unknown>[]>(WORKS_PATH);
      const imageUrl = body.image?.startsWith("data:")
        ? saveBase64File(body.image, "work")
        : body.image || "";
      const newWork = {
        id: Date.now(),
        categoryId: body.categoryId || "corporate",
        title: body.title || "Untitled Work",
        description: body.description || "",
        image: imageUrl,
        ...(body.video ? { video: body.video } : {}),
        isLong: true,
      };
      works.unshift(newWork);
      writeJson(WORKS_PATH, works);
      return NextResponse.json({ ok: true, works });
    }

    if (action === "deleteWork") {
      const works = readJson<{ id: number }[]>(WORKS_PATH);
      const filtered = works.filter((w) => w.id !== body.id);
      writeJson(WORKS_PATH, filtered);
      return NextResponse.json({ ok: true, works: filtered });
    }

    if (action === "updateAvatar") {
      const config = readJson<{ avatarUrl: string; skills: string[] }>(CONFIG_PATH);
      const avatarUrl = body.avatarUrl?.startsWith("data:")
        ? saveBase64File(body.avatarUrl, "avatar")
        : body.avatarUrl || config.avatarUrl;
      config.avatarUrl = avatarUrl;
      writeJson(CONFIG_PATH, config);
      return NextResponse.json({ ok: true, config });
    }

    if (action === "addSkill") {
      const config = readJson<{ avatarUrl: string; skills: string[] }>(CONFIG_PATH);
      const skill = String(body.skill || "").trim();
      if (skill && !config.skills.includes(skill)) {
        config.skills.push(skill);
        writeJson(CONFIG_PATH, config);
      }
      return NextResponse.json({ ok: true, config });
    }

    if (action === "deleteSkill") {
      const config = readJson<{ avatarUrl: string; skills: string[] }>(CONFIG_PATH);
      config.skills = config.skills.filter((s) => s !== body.skill);
      writeJson(CONFIG_PATH, config);
      return NextResponse.json({ ok: true, config });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
