import fs from "fs";
import path from "path";

const folder = "./"; 

function removeCommentsFromFile(filePath) {
  let content = fs.readFileSync(filePath, "utf8");
  content = content
    .replace(/\/\/.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//gm, "");
  fs.writeFileSync(filePath, content, "utf8");
}

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (/\.(js|ts|tsx)$/.test(fullPath)) {
      removeCommentsFromFile(fullPath);
    }
  }
}

walk(folder);
console.log("Comentarios eliminados de todos los archivos .js, .ts, .tsx");
