import fs from "node:fs";
import path from "node:path";

const restore = (src, targets) => {
  const b64Path = path.resolve(src);
  if (!fs.existsSync(b64Path)) return;
  const buf = Buffer.from(fs.readFileSync(b64Path, "utf8").trim(), "base64");
  for (const target of targets) {
    const out = path.resolve(target);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, buf);
  }
};

restore("assets/logo.b64", ["public/images/logo.webp"]);
restore("assets/icon.b64", ["public/favicon.png"]);
restore("assets/favicon.b64", ["src/app/favicon.ico"]);
