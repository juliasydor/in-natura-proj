// Cria o index.ts de cada pasta de componente que ainda não tem um.
import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = "src/components";
const walk = (dir) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    const index = join(path, "index.ts");
    if (existsSync(join(path, `${entry.name}.tsx`))) {
      if (!existsSync(index)) writeFileSync(index, `export * from "./${entry.name}";\n`);
    } else {
      walk(path);
    }
  }
};
walk(root);
