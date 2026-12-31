/**
 * Reads the props, events, slots and exposed members of every component in `app/components/Ui` with
 * `vue-component-meta` and writes them to `server/utils/component-api.ts`, which the MCP server and
 * `/api/components/<name>` hand to AI agents.
 *
 * - `node scripts/create-api.js` writes the file.
 * - `node scripts/create-api.js --check` writes nothing and fails when a prop, event, slot, exposed
 *   member or component is missing its JSDoc description.
 * - `node scripts/create-api.js --check --only Alert,Vee/` limits the check to matching files.
 *
 * Needs the Nuxt types in `.nuxt/` (`bunx nuxt prepare`).
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import ts from "typescript";
import { createChecker } from "vue-component-meta";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP_DIR = path.join(ROOT, "app") + path.sep;
const UI_DIR = path.join(ROOT, "app/components/Ui");
const OUTPUT = path.join(ROOT, "server/utils/component-api.ts");
const TSCONFIG = path.join(ROOT, ".nuxt/tsconfig.app.json");
const COMPONENT_TYPES = path.join(ROOT, ".nuxt/components.d.ts");
const MAX_TYPE_LENGTH = 240;

const args = process.argv.slice(2);
const check = args.includes("--check");
const only = args.includes("--only") ? args[args.indexOf("--only") + 1].split(",") : null;

if (!fs.existsSync(TSCONFIG) || !fs.existsSync(COMPONENT_TYPES)) {
  console.error("Nuxt types not found. Run `bunx nuxt prepare` first.");
  process.exit(1);
}

/** Maps a file path relative to `Ui/` to the tag Nuxt registers it under. */
function readTagNames() {
  const source = fs.readFileSync(COMPONENT_TYPES, "utf8");
  const pattern =
    /^export const (Ui\w+): typeof import\("\.\.\/app\/components\/Ui\/([^"]+\.vue)"\)/gm;
  return new Map([...source.matchAll(pattern)].map(([, tag, file]) => [file, tag]));
}

/** A family root is the file people reach for first: it has to describe the component. */
function isRoot(file) {
  const [folder, name] = file.split("/");
  if (!name) return true;
  return name === `${folder}.vue` || folder === "Vee" || folder === "BgPattern";
}

const isOwn = (member) =>
  member.getDeclarations().some((declaration) => declaration.file.startsWith(APP_DIR));

function formatType(type = "") {
  const cleaned = type
    .replace(/\s*\|\s*undefined$/, "")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.length > MAX_TYPE_LENGTH ? `${cleaned.slice(0, MAX_TYPE_LENGTH)}…` : cleaned;
}

/**
 * `vue-component-meta` leaves out the comments on events, so they are read with the TypeScript
 * checker from the `defineEmits<...>()` type. The `update:*` event of a `defineModel()` gets a
 * standard description.
 */
function readEventDocs(componentPath) {
  const program = checker.getProgram();
  const types = program.getTypeChecker();
  const events = new Map();
  const add = (name, parts, own) => {
    const description = ts.displayPartsToString(parts).trim();
    events.set(name, {
      description: description || events.get(name)?.description || "",
      own: own || Boolean(events.get(name)?.own),
    });
  };
  const inApp = (node) => Boolean(node?.getSourceFile().fileName.startsWith(APP_DIR));

  const visit = (node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) {
      if (node.expression.text === "defineEmits" && node.typeArguments?.length) {
        const type = types.getTypeFromTypeNode(node.typeArguments[0]);
        for (const property of types.getPropertiesOfType(type)) {
          const own = property.declarations?.some(inApp);
          add(property.name, property.getDocumentationComment(types), own);
        }
        for (const signature of type.getCallSignatures()) {
          const event = signature.parameters[0];
          const eventType = event && types.getTypeOfSymbolAtLocation(event, node);
          const names = eventType?.isUnion() ? eventType.types : [eventType];
          for (const name of names) {
            if (!name?.isStringLiteral()) continue;
            const own = inApp(signature.declaration);
            add(name.value, signature.getDocumentationComment(types), own);
          }
        }
      }
      if (node.expression.text === "defineModel") {
        const [first] = node.arguments;
        const model = first && ts.isStringLiteral(first) ? first.text : "modelValue";
        const description = `Fired when \`${model}\` changes.`;
        add(`update:${model}`, [{ kind: "text", text: description }], true);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(program.getSourceFile(componentPath));
  return events;
}

const tagNames = readTagNames();
const files = [...tagNames.keys()]
  .filter((file) => !only || only.some((part) => file.startsWith(part)))
  .sort();

const checker = createChecker(TSCONFIG, { forceUseTs: true, printer: { newLine: 1 } });
const api = {};
const missing = [];

for (const file of files) {
  const componentPath = path.join(UI_DIR, file);
  const meta = checker.getComponentMeta(componentPath);
  const eventDocs = readEventDocs(componentPath);
  const events = meta.events.map((event) => {
    const docs = eventDocs.get(event.name);
    return {
      name: event.name,
      type: event.type,
      description: docs?.description || event.description,
      own: docs?.own ?? true,
    };
  });
  const props = meta.props.filter((prop) => !prop.global || isOwn(prop));
  // Only `defineExpose` members written here; Vue adds `$`-prefixed ones of its own.
  const exposed = meta.exposed.filter(isOwn);
  const undocumented = [
    ...props.filter((prop) => !prop.description && isOwn(prop)).map((prop) => `prop ${prop.name}`),
    ...events
      .filter((event) => !event.description && event.own)
      .map((event) => `event ${event.name}`),
    ...meta.slots.filter((slot) => !slot.description).map((slot) => `slot ${slot.name}`),
    ...exposed.filter((member) => !member.description).map((member) => `exposed ${member.name}`),
  ];
  if (!meta.description && isRoot(file)) undocumented.unshift("component description");
  if (undocumented.length) missing.push(`${file}: ${undocumented.join(", ")}`);

  api[file] = {
    tag: tagNames.get(file),
    ...(meta.description ? { description: meta.description } : {}),
    props: props.map((prop) => ({
      name: prop.name,
      type: formatType(prop.type),
      ...(prop.required ? { required: true } : {}),
      ...(prop.default !== undefined ? { default: prop.default } : {}),
      ...(prop.description ? { description: prop.description } : {}),
    })),
    events: events.map((event) => ({
      name: event.name,
      payload: formatType(event.type),
      ...(event.description ? { description: event.description } : {}),
    })),
    slots: meta.slots.map((slot) => ({
      name: slot.name,
      props: formatType(slot.type),
      ...(slot.description ? { description: slot.description } : {}),
    })),
    ...(exposed.length
      ? {
          exposed: exposed.map((member) => ({
            name: member.name,
            type: formatType(member.type),
            ...(member.description ? { description: member.description } : {}),
          })),
        }
      : {}),
  };
}

if (check) {
  if (missing.length) {
    console.error(missing.join("\n"));
    console.error(`\n${missing.length} of ${files.length} components are missing descriptions.`);
    process.exit(1);
  }
  console.log(`All ${files.length} components are documented.`);
} else {
  const output = `/** Props, events, slots and exposed members of every component. Generated by scripts/create-api.js. */
export type ComponentApi = {
  tag: string;
  description?: string;
  props: Array<{
    name: string;
    type: string;
    required?: boolean;
    default?: string;
    description?: string;
  }>;
  events: Array<{ name: string; payload: string; description?: string }>;
  slots: Array<{ name: string; props: string; description?: string }>;
  /** Members reachable through a template ref. */
  exposed?: Array<{ name: string; type: string; description?: string }>;
};

const componentApi: Record<string, ComponentApi> = ${JSON.stringify(api, null, 2)};

export default componentApi;
`;
  fs.writeFileSync(OUTPUT, output, "utf8");
  console.log(`Wrote the API of ${files.length} components.`);
}
