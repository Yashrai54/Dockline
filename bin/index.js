#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const targetDir = process.cwd(); 
const templateDir = path.join(__dirname, "../templates");

fs.readdirSync(templateDir).forEach(file => {
  const src = path.join(templateDir, file);
  const dest = path.join(targetDir, file);
  fs.copyFileSync(src, dest);
  console.log(`✅ Copied ${file}`);
});

console.log("🚀 Dockline setup complete!");
