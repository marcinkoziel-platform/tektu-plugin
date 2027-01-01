import { _ as _endsWith, c as _gt, d as _gte, e as _includes, f as _length, g as _lowercase, i as _lt, j as _lte, k as _maxLength, l as _maxSize, o as _mime, p as _minLength, q as _minSize, v as _multipleOf, w as _negative, x as _nonnegative, y as _nonpositive, z as _normalize, A as _overwrite, B as _positive, D as _properties, E as _property, F as _regex, G as _size, H as _slugify, I as _startsWith, J as _toLowerCase, K as _toUpperCase, M as _trim, N as _uppercase, O as _schemas, P as _iso, Q as assignProp, R as isPlainObject, S as globalRegistry, T as isPlainRecord, U as pluginUpdate, V as openCommand, W as CatalogItemIdSchema, X as writeIfAbsent, Y as writeAtomically, Z as commandAvailable, $ as MachineIdSchema, a0 as DEVICE_CODE_GRANT, a1 as TOKEN_EXCHANGE_GRANT, a2 as MACHINE_CLIENT_ID, a3 as SyncPlanSchema, a4 as FILES_ASKED_LIMIT, a5 as FilesReplySchema, a6 as VERSION_WAIT_LIMIT_MS, a7 as MachineVersionSchema, a8 as MachineSkillsReplySchema, a9 as MachineItemsReplySchema, aa as SyncReportReplySchema, ab as SourceReadToolResponseSchema, ac as PLUGIN_BUILD_HEADER, ad as VariableNameSchema, ae as isHarnessId, af as refusedVariableName, ag as SyncPlanVariableSchema, ah as PrerequisiteProbeSchema, ai as SCOPE_RANK, aj as gitProgram, ak as SOURCE_READ_LIMITS, al as importerManifests, am as importerEntries, an as importerSkillFiles, ao as errnoOf, ap as refusedCall, aq as placesOf, u as usualHome, ar as userHome, as as HARNESS_IDS, at as FolderUseSchema, au as SKILL_TEXT, av as isProgram, aw as contentHash, ax as SkillFilesSchema, ay as isLeftBehind, az as SKILL_FILE_LIMITS, aA as mayBeSecret, aB as pathIn$1, aC as namesFoldersIn, aD as settingsAt, aE as absolute, aF as marksOf, aG as goesBefore, aH as within, aI as spoken, aJ as harnessName, m as movedHome, aK as homeOfPlugin, aL as readPluginBuild, aM as PLUGIN_BUILD_FILE, aN as machineHealth, aO as HarnessLayout, aP as SandboxGuard, t as tektuFolderOf, aQ as CLI_VERSION, aR as RUN_AGAIN_OUTSIDE, a as spokenNode, aS as CLI_PROXY_NODE_FLOOR, aT as sandboxSettings, aU as shareCommand, aV as HARNESS_CHOICE, aW as HOME_VARIABLES, aX as MACHINE_FOLDER_LIMIT, aY as placeOfChat, aZ as chatIn, a_ as listed, a$ as CHAT_TOOLS, b0 as TektuError, b1 as FROM_THE_ITEM, b2 as SkillHeaderSchema, b3 as MACHINE_SKILL_LIMIT, b4 as MACHINE_SERVER_LIMIT, b5 as keepsServersIn, b6 as tableOf, b7 as isTable, b8 as FoundServerSchema, b9 as looksLikeCredentialValue, ba as passesBy, bb as runningChatsFolder, bc as addressOf, bd as projectIn, be as projectOf, bf as ensureWritable, bg as showInBrowser, bh as machineReadFailureSentence, bi as placeOfCommand, bj as COMMAND_PLACEHOLDER, bk as isProject, bl as lastPartOf, bm as harnessOf, bn as isDeletedThere, bo as offerOf, h as hasStartHook, bp as commandWord, L as LocalServer, bq as harnessOfClient, br as startedAs, bs as chatIdOf, b as answerHook, bt as noteRunningChat } from "./shared.mjs";
import { homedir, hostname, constants as constants$1 } from "node:os";
import { join, isAbsolute, dirname, basename, resolve, delimiter, relative, parse, sep } from "node:path";
import { execFile, spawn } from "node:child_process";
import { randomUUID, randomBytes, createHash } from "node:crypto";
import { readFile, rm, mkdir, mkdtemp, stat, open, link, realpath, readlink, readdir, lstat, symlink, rename, access, constants, writeFile, rmdir, unlink } from "node:fs/promises";
import { promisify, parseArgs } from "node:util";
import { existsSync, readFileSync } from "node:fs";
import { setTimeout as setTimeout$1 } from "node:timers/promises";
import require$$0 from "process";
import require$$0$1 from "buffer";
import { emitKeypressEvents } from "node:readline";
import "node:url";
const _checks = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  endsWith: _endsWith,
  gt: _gt,
  gte: _gte,
  includes: _includes,
  length: _length,
  lowercase: _lowercase,
  lt: _lt,
  lte: _lte,
  maxLength: _maxLength,
  maxSize: _maxSize,
  mime: _mime,
  minLength: _minLength,
  minSize: _minSize,
  multipleOf: _multipleOf,
  negative: _negative,
  nonnegative: _nonnegative,
  nonpositive: _nonpositive,
  normalize: _normalize,
  overwrite: _overwrite,
  positive: _positive,
  properties: _properties,
  property: _property,
  regex: _regex,
  size: _size,
  slugify: _slugify,
  startsWith: _startsWith,
  toLowerCase: _toLowerCase,
  toUpperCase: _toUpperCase,
  trim: _trim,
  uppercase: _uppercase
}, Symbol.toStringTag, { value: "Module" }));
const z = {
  ..._schemas,
  ..._checks,
  iso: _iso
};
const RECOGNIZED_KEYS = /* @__PURE__ */ new Set([
  // Schema identification
  "$schema",
  "$ref",
  "$defs",
  "definitions",
  // Core schema keywords
  "$id",
  "id",
  "$comment",
  "$anchor",
  "$vocabulary",
  "$dynamicRef",
  "$dynamicAnchor",
  // Type
  "type",
  "enum",
  "const",
  // Composition
  "anyOf",
  "oneOf",
  "allOf",
  "not",
  // Object
  "properties",
  "required",
  "additionalProperties",
  "patternProperties",
  "propertyNames",
  "minProperties",
  "maxProperties",
  // Array
  "items",
  "prefixItems",
  "additionalItems",
  "minItems",
  "maxItems",
  "uniqueItems",
  "contains",
  "minContains",
  "maxContains",
  // String
  "minLength",
  "maxLength",
  "pattern",
  "format",
  // Number
  "minimum",
  "maximum",
  "exclusiveMinimum",
  "exclusiveMaximum",
  "multipleOf",
  // Already handled metadata
  "description",
  "default",
  // Content
  "contentEncoding",
  "contentMediaType",
  "contentSchema",
  // Unsupported (error-throwing)
  "unevaluatedItems",
  "unevaluatedProperties",
  "if",
  "then",
  "else",
  "dependentSchemas",
  "dependentRequired",
  // OpenAPI
  "nullable",
  "readOnly"
]);
function detectVersion(schema2, defaultTarget) {
  const $schema = schema2.$schema;
  if ($schema === "https://json-schema.org/draft/2020-12/schema") {
    return "draft-2020-12";
  }
  if ($schema === "http://json-schema.org/draft-07/schema#") {
    return "draft-7";
  }
  if ($schema === "http://json-schema.org/draft-04/schema#") {
    return "draft-4";
  }
  return defaultTarget;
}
function applyMinItems(items, minItems) {
  return items.map((item, index) => index < minItems ? item : item.optional());
}
function decodeJSONPointerSegment(segment) {
  return segment.replace(/~1/g, "/").replace(/~0/g, "~");
}
function resolveRef(ref, ctx) {
  if (!ref.startsWith("#")) {
    throw new Error("External $ref is not supported, only local refs (#/...) are allowed");
  }
  const path = ref.slice(1).split("/").filter(Boolean);
  if (path.length === 0) {
    return ctx.rootSchema;
  }
  const defsKey = ctx.version === "draft-2020-12" ? "$defs" : "definitions";
  if (path[0] === defsKey) {
    const key = path[1] === void 0 ? void 0 : decodeJSONPointerSegment(path[1]);
    if (!key || !ctx.defs[key]) {
      throw new Error(`Reference not found: ${ref}`);
    }
    return ctx.defs[key];
  }
  throw new Error(`Reference not found: ${ref}`);
}
function checkObjectGuards(objectSchema, guards) {
  const guard = z.transform((value) => value).check((payload) => {
    const value = payload.value;
    if (typeof value !== "object" || value === null || Array.isArray(value))
      return;
    const keys = Object.getOwnPropertyNames(value);
    if (guards.minProperties !== void 0 && keys.length < guards.minProperties) {
      payload.issues.push({
        origin: "object",
        code: "too_small",
        minimum: guards.minProperties,
        inclusive: true,
        message: `Too small: expected object to have >=${guards.minProperties} properties`,
        input: value,
        inst: objectSchema,
        continue: true
      });
    }
    if (guards.maxProperties !== void 0 && keys.length > guards.maxProperties) {
      payload.issues.push({
        origin: "object",
        code: "too_big",
        maximum: guards.maxProperties,
        inclusive: true,
        message: `Too big: expected object to have <=${guards.maxProperties} properties`,
        input: value,
        inst: objectSchema,
        continue: true
      });
    }
    if (guards.keySchema) {
      for (const key of keys) {
        const result = guards.keySchema.safeParse(key);
        if (result.success)
          continue;
        payload.issues.push({
          code: "invalid_key",
          origin: "record",
          issues: result.error.issues,
          input: key,
          path: [key],
          continue: true
        });
      }
    }
  });
  return guard.pipe(objectSchema);
}
function canonicalKey(value, seen) {
  if (value === null)
    return "z";
  const type = typeof value;
  if (type !== "object") {
    if (type === "number" && Number.isNaN(value))
      return null;
    const raw = String(value);
    return `${type[0]}${raw.length}:${raw}`;
  }
  if (seen.has(value))
    return null;
  seen.add(value);
  try {
    if (Array.isArray(value)) {
      const parts2 = [];
      for (const item of value) {
        const key = canonicalKey(item, seen);
        if (key === null)
          return null;
        parts2.push(key);
      }
      return `a${parts2.length}:[${parts2.join(",")}]`;
    }
    const keys = Object.keys(value).sort();
    const parts = [];
    for (const k of keys) {
      const key = canonicalKey(value[k], seen);
      if (key === null)
        return null;
      parts.push(`${k.length}:${k}=${key}`);
    }
    return `o${parts.length}:{${parts.join(",")}}`;
  } finally {
    seen.delete(value);
  }
}
const SCHEMA_KEYWORDS = /* @__PURE__ */ new Set([
  "items",
  "prefixItems",
  "additionalItems",
  "additionalProperties",
  "contains",
  "propertyNames",
  "not",
  "if",
  "then",
  "else",
  "allOf",
  "anyOf",
  "oneOf",
  "unevaluatedItems",
  "unevaluatedProperties",
  "contentSchema"
]);
const SCHEMA_MAP_KEYWORDS = /* @__PURE__ */ new Set([
  "properties",
  "patternProperties",
  "dependentSchemas",
  "dependencies",
  "$defs",
  "definitions"
]);
function containsRef(value) {
  if (typeof value !== "object" || value === null)
    return false;
  if (Array.isArray(value))
    return value.some(containsRef);
  if (typeof value.$ref === "string")
    return true;
  return Object.entries(value).some(([key, sub]) => {
    if (SCHEMA_KEYWORDS.has(key))
      return containsRef(sub);
    if (!SCHEMA_MAP_KEYWORDS.has(key) || typeof sub !== "object" || sub === null)
      return false;
    return Object.values(sub).some(containsRef);
  });
}
function plural(n) {
  return n === 1 ? "element" : "elements";
}
function checkArrayGuards(arraySchema, guards) {
  const guard = z.transform((value) => value).check((payload) => {
    const items = payload.value;
    if (!Array.isArray(items))
      return;
    if (guards.uniqueItems === true) {
      const firstSeen = /* @__PURE__ */ new Map();
      for (let i = 0; i < items.length; i++) {
        const key = canonicalKey(items[i], /* @__PURE__ */ new Set());
        if (key === null)
          continue;
        const first = firstSeen.get(key);
        if (first === void 0) {
          firstSeen.set(key, i);
          continue;
        }
        payload.issues.push({
          code: "custom",
          message: `Array items must be unique: element at index ${i} duplicates the one at index ${first}`,
          input: items,
          path: [i],
          continue: true
        });
      }
    }
    if (guards.containsSchema) {
      const minContains = guards.minContains ?? 1;
      const ceiling = guards.maxContains !== void 0 ? guards.maxContains + 1 : Number.POSITIVE_INFINITY;
      let matches = 0;
      for (const item of items) {
        if (guards.containsSchema.safeParse(item).success && ++matches >= ceiling)
          break;
      }
      if (matches < minContains) {
        payload.issues.push({
          code: "custom",
          message: `Array must contain at least ${minContains} matching ${plural(minContains)}; found ${matches}`,
          input: items,
          continue: true
        });
      }
      if (guards.maxContains !== void 0 && matches > guards.maxContains) {
        payload.issues.push({
          code: "custom",
          message: `Array must contain at most ${guards.maxContains} matching ${plural(guards.maxContains)}`,
          input: items,
          continue: true
        });
      }
    }
  });
  return guard.pipe(arraySchema);
}
function getTupleRest(restSchema, ctx) {
  if (restSchema === false) {
    return void 0;
  }
  if (restSchema === void 0 || restSchema === true) {
    return z.any();
  }
  return convertSchema(restSchema, ctx);
}
const fullTime = /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
function convertBaseSchema(schema2, ctx) {
  if (schema2.not !== void 0) {
    if (typeof schema2.not === "object" && Object.keys(schema2.not).length === 0) {
      return z.never();
    }
    throw new Error("not is not supported in Zod (except { not: {} } for never)");
  }
  if (schema2.unevaluatedItems !== void 0) {
    throw new Error("unevaluatedItems is not supported");
  }
  if (schema2.unevaluatedProperties !== void 0) {
    throw new Error("unevaluatedProperties is not supported");
  }
  if (schema2.if !== void 0 || schema2.then !== void 0 || schema2.else !== void 0) {
    throw new Error("Conditional schemas (if/then/else) are not supported");
  }
  if (schema2.dependentSchemas !== void 0 || schema2.dependentRequired !== void 0) {
    throw new Error("dependentSchemas and dependentRequired are not supported");
  }
  if (schema2.$ref) {
    const refPath = schema2.$ref;
    if (ctx.refs.has(refPath)) {
      return ctx.refs.get(refPath);
    }
    if (ctx.processing.has(refPath)) {
      return z.lazy(() => {
        if (!ctx.refs.has(refPath)) {
          throw new Error(`Circular reference not resolved: ${refPath}`);
        }
        return ctx.refs.get(refPath);
      });
    }
    ctx.processing.add(refPath);
    const resolved = resolveRef(refPath, ctx);
    const zodSchema2 = convertSchema(resolved, ctx);
    ctx.refs.set(refPath, zodSchema2);
    ctx.processing.delete(refPath);
    return zodSchema2;
  }
  if (schema2.enum !== void 0) {
    const enumValues = schema2.enum;
    if (ctx.version === "openapi-3.0" && schema2.nullable === true && enumValues.length === 1 && enumValues[0] === null) {
      return z.null();
    }
    if (enumValues.length === 0) {
      return z.never();
    }
    if (enumValues.length === 1) {
      return z.literal(enumValues[0]);
    }
    if (enumValues.every((v) => typeof v === "string")) {
      return z.enum(enumValues);
    }
    const literalSchemas = enumValues.map((v) => z.literal(v));
    if (literalSchemas.length < 2) {
      return literalSchemas[0];
    }
    return z.union([literalSchemas[0], literalSchemas[1], ...literalSchemas.slice(2)]);
  }
  if (schema2.const !== void 0) {
    return z.literal(schema2.const);
  }
  const type = schema2.type;
  if (Array.isArray(type)) {
    const typeSchemas = type.map((t) => {
      const typeSchema = { ...schema2, type: t };
      return convertBaseSchema(typeSchema, ctx);
    });
    if (typeSchemas.length === 0) {
      return z.never();
    }
    if (typeSchemas.length === 1) {
      return typeSchemas[0];
    }
    return z.union(typeSchemas);
  }
  if (!type) {
    return z.any();
  }
  let zodSchema;
  switch (type) {
    case "string": {
      let stringSchema = z.string();
      if (schema2.format) {
        const format = schema2.format;
        if (format === "email") {
          stringSchema = stringSchema.check(z.email());
        } else if (format === "uri" || format === "uri-reference") {
          stringSchema = stringSchema.check(z.url());
        } else if (format === "uuid" || format === "guid") {
          stringSchema = stringSchema.check(z.uuid());
        } else if (format === "date-time") {
          stringSchema = stringSchema.check(z.iso.datetime({ offset: true }));
        } else if (format === "date") {
          stringSchema = stringSchema.check(z.iso.date());
        } else if (format === "time") {
          stringSchema = stringSchema.check(z.regex(fullTime));
        } else if (format === "duration") {
          stringSchema = stringSchema.check(z.iso.duration());
        } else if (format === "hostname") {
          stringSchema = stringSchema.check(z.hostname());
        } else if (format === "ipv4") {
          stringSchema = stringSchema.check(z.ipv4());
        } else if (format === "ipv6") {
          stringSchema = stringSchema.check(z.ipv6());
        } else if (format === "mac") {
          stringSchema = stringSchema.check(z.mac());
        } else if (format === "cidr") {
          stringSchema = stringSchema.check(z.cidrv4());
        } else if (format === "cidr-v6") {
          stringSchema = stringSchema.check(z.cidrv6());
        } else if (format === "base64") {
          stringSchema = stringSchema.check(z.base64());
        } else if (format === "base64url") {
          stringSchema = stringSchema.check(z.base64url());
        } else if (format === "e164") {
          stringSchema = stringSchema.check(z.e164());
        } else if (format === "credit_card") {
          stringSchema = stringSchema.check(z.creditCard());
        } else if (format === "iban") {
          stringSchema = stringSchema.check(z.iban());
        } else if (format === "jwt") {
          stringSchema = stringSchema.check(z.jwt());
        } else if (format === "emoji") {
          stringSchema = stringSchema.check(z.emoji());
        } else if (format === "nanoid") {
          stringSchema = stringSchema.check(z.nanoid());
        } else if (format === "cuid") {
          stringSchema = stringSchema.check(z.cuid());
        } else if (format === "cuid2") {
          stringSchema = stringSchema.check(z.cuid2());
        } else if (format === "ulid") {
          stringSchema = stringSchema.check(z.ulid());
        } else if (format === "xid") {
          stringSchema = stringSchema.check(z.xid());
        } else if (format === "ksuid") {
          stringSchema = stringSchema.check(z.ksuid());
        }
      }
      if (typeof schema2.minLength === "number") {
        stringSchema = stringSchema.min(schema2.minLength);
      }
      if (typeof schema2.maxLength === "number") {
        stringSchema = stringSchema.max(schema2.maxLength);
      }
      if (schema2.pattern) {
        stringSchema = stringSchema.regex(new RegExp(schema2.pattern));
      }
      zodSchema = stringSchema;
      break;
    }
    case "number":
    case "integer": {
      let numberSchema = type === "integer" ? z.number().int() : z.number();
      if (typeof schema2.minimum === "number" && schema2.exclusiveMinimum !== true) {
        numberSchema = numberSchema.min(schema2.minimum);
      }
      if (typeof schema2.maximum === "number" && schema2.exclusiveMaximum !== true) {
        numberSchema = numberSchema.max(schema2.maximum);
      }
      if (typeof schema2.exclusiveMinimum === "number") {
        numberSchema = numberSchema.gt(schema2.exclusiveMinimum);
      } else if (schema2.exclusiveMinimum === true && typeof schema2.minimum === "number") {
        numberSchema = numberSchema.gt(schema2.minimum);
      }
      if (typeof schema2.exclusiveMaximum === "number") {
        numberSchema = numberSchema.lt(schema2.exclusiveMaximum);
      } else if (schema2.exclusiveMaximum === true && typeof schema2.maximum === "number") {
        numberSchema = numberSchema.lt(schema2.maximum);
      }
      if (typeof schema2.multipleOf === "number") {
        numberSchema = numberSchema.multipleOf(schema2.multipleOf);
      }
      zodSchema = numberSchema;
      break;
    }
    case "boolean": {
      zodSchema = z.boolean();
      break;
    }
    case "null": {
      zodSchema = z.null();
      break;
    }
    case "object": {
      const shape = {};
      const properties = schema2.properties || {};
      const requiredSet = new Set(schema2.required || []);
      const additionalSchema = typeof schema2.additionalProperties === "object" ? convertSchema(schema2.additionalProperties, ctx) : void 0;
      for (const [key, propSchema] of Object.entries(properties)) {
        const propZodSchema = convertSchema(propSchema, ctx);
        assignProp(shape, key, requiredSet.has(key) ? propZodSchema : propZodSchema.optional());
      }
      if (schema2.patternProperties) {
        const patternProps = schema2.patternProperties;
        const patternKeys = Object.keys(patternProps);
        const looseRecords = [];
        for (const pattern of patternKeys) {
          const patternValue = convertSchema(patternProps[pattern], ctx);
          const keySchema = z.string().regex(new RegExp(pattern));
          looseRecords.push(z.looseRecord(keySchema, patternValue));
        }
        const schemasToIntersect = [];
        if (Object.keys(shape).length > 0) {
          schemasToIntersect.push(z.object(shape).passthrough());
        }
        schemasToIntersect.push(...looseRecords);
        if (schemasToIntersect.length === 0) {
          zodSchema = z.object({}).passthrough();
        } else if (schemasToIntersect.length === 1) {
          zodSchema = schemasToIntersect[0];
        } else {
          let result = z.intersection(schemasToIntersect[0], schemasToIntersect[1]);
          for (let i = 2; i < schemasToIntersect.length; i++) {
            result = z.intersection(result, schemasToIntersect[i]);
          }
          zodSchema = result;
        }
        if (schema2.additionalProperties === false) {
          const propertyKeys = Object.keys(shape);
          const patterns = patternKeys.map((p) => new RegExp(p));
          const basePatternSchema = zodSchema;
          zodSchema = zodSchema.check((payload) => {
            if (!isPlainObject(payload.value))
              return;
            const unrecognized = [];
            for (const key of Object.keys(payload.value)) {
              if (propertyKeys.includes(key))
                continue;
              if (patterns.some((regex) => regex.test(key)))
                continue;
              unrecognized.push(key);
            }
            if (unrecognized.length) {
              payload.issues.push({
                code: "unrecognized_keys",
                keys: unrecognized,
                input: payload.value,
                inst: basePatternSchema
              });
            }
          });
        }
      } else {
        const objectSchema = z.object(shape);
        if (schema2.additionalProperties === false) {
          zodSchema = objectSchema.strict();
        } else if (additionalSchema) {
          zodSchema = objectSchema.catchall(additionalSchema);
        } else {
          zodSchema = objectSchema.passthrough();
        }
      }
      const hasKeyGuard = schema2.propertyNames !== void 0 && schema2.propertyNames !== true;
      const minProperties = typeof schema2.minProperties === "number" ? schema2.minProperties : void 0;
      const maxProperties = typeof schema2.maxProperties === "number" ? schema2.maxProperties : void 0;
      if (hasKeyGuard || minProperties !== void 0 || maxProperties !== void 0) {
        let keySchema;
        if (hasKeyGuard) {
          const keyJSONSchema = typeof schema2.propertyNames === "object" && schema2.propertyNames.type === void 0 ? { type: "string", ...schema2.propertyNames } : schema2.propertyNames;
          keySchema = convertSchema(keyJSONSchema, ctx);
        }
        zodSchema = checkObjectGuards(zodSchema, { keySchema, minProperties, maxProperties });
      }
      break;
    }
    case "array": {
      const prefixItems = schema2.prefixItems;
      const items = schema2.items;
      if (prefixItems && Array.isArray(prefixItems)) {
        const minItems = typeof schema2.minItems === "number" ? schema2.minItems : 0;
        const tupleItems = prefixItems.map((item) => convertSchema(item, ctx));
        const positionalItems = applyMinItems(tupleItems, minItems);
        const rest = !Array.isArray(items) ? getTupleRest(items, ctx) : void 0;
        const tupleSchema = z.tuple(positionalItems);
        zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema;
        if (typeof schema2.minItems === "number") {
          zodSchema = zodSchema.check(z.minLength(schema2.minItems));
        }
        if (typeof schema2.maxItems === "number") {
          zodSchema = zodSchema.check(z.maxLength(schema2.maxItems));
        }
      } else if (Array.isArray(items)) {
        const minItems = typeof schema2.minItems === "number" ? schema2.minItems : 0;
        const tupleItems = items.map((item) => convertSchema(item, ctx));
        const positionalItems = applyMinItems(tupleItems, minItems);
        const rest = getTupleRest(schema2.additionalItems, ctx);
        const tupleSchema = z.tuple(positionalItems);
        zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema;
        if (typeof schema2.minItems === "number") {
          zodSchema = zodSchema.check(z.minLength(schema2.minItems));
        }
        if (typeof schema2.maxItems === "number") {
          zodSchema = zodSchema.check(z.maxLength(schema2.maxItems));
        }
      } else if (items !== void 0) {
        const element = convertSchema(items, ctx);
        let arraySchema = z.array(element);
        if (typeof schema2.minItems === "number") {
          arraySchema = arraySchema.min(schema2.minItems);
        }
        if (typeof schema2.maxItems === "number") {
          arraySchema = arraySchema.max(schema2.maxItems);
        }
        zodSchema = arraySchema;
      } else {
        zodSchema = z.array(z.any());
      }
      if (schema2.uniqueItems === true || schema2.contains !== void 0) {
        zodSchema = checkArrayGuards(zodSchema, {
          uniqueItems: schema2.uniqueItems === true,
          containsSchema: schema2.contains !== void 0 ? convertSchema(schema2.contains, ctx) : void 0,
          minContains: typeof schema2.minContains === "number" ? schema2.minContains : void 0,
          maxContains: typeof schema2.maxContains === "number" ? schema2.maxContains : void 0
        });
      }
      break;
    }
    default:
      throw new Error(`Unsupported type: ${type}`);
  }
  return zodSchema;
}
function convertSchema(schema2, ctx) {
  if (typeof schema2 === "boolean") {
    return schema2 ? z.any() : z.never();
  }
  let baseSchema = convertBaseSchema(schema2, ctx);
  const hasExplicitType = schema2.type || schema2.enum !== void 0 || schema2.const !== void 0;
  if (schema2.anyOf && Array.isArray(schema2.anyOf)) {
    const options = schema2.anyOf.map((s) => convertSchema(s, ctx));
    const anyOfUnion = z.union(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, anyOfUnion) : anyOfUnion;
  }
  if (schema2.oneOf && Array.isArray(schema2.oneOf)) {
    const options = schema2.oneOf.map((s) => convertSchema(s, ctx));
    const oneOfUnion = z.xor(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, oneOfUnion) : oneOfUnion;
  }
  if (schema2.allOf && Array.isArray(schema2.allOf)) {
    if (schema2.allOf.length === 0) {
      baseSchema = hasExplicitType ? baseSchema : z.any();
    } else {
      let result = hasExplicitType ? baseSchema : convertSchema(schema2.allOf[0], ctx);
      const startIdx = hasExplicitType ? 0 : 1;
      for (let i = startIdx; i < schema2.allOf.length; i++) {
        result = z.intersection(result, convertSchema(schema2.allOf[i], ctx));
      }
      baseSchema = result;
    }
  }
  if (schema2.nullable === true && ctx.version === "openapi-3.0") {
    baseSchema = z.nullable(baseSchema);
  }
  if (schema2.readOnly === true) {
    baseSchema = z.readonly(baseSchema);
  }
  if (schema2.default !== void 0) {
    baseSchema = baseSchema.default(schema2.default);
  }
  const extraMeta = {};
  const coreMetadataKeys = ["$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor"];
  for (const key of coreMetadataKeys) {
    if (key in schema2) {
      extraMeta[key] = schema2[key];
    }
  }
  const contentMetadataKeys = ["contentEncoding", "contentMediaType", "contentSchema"];
  for (const key of contentMetadataKeys) {
    if (key in schema2) {
      extraMeta[key] = schema2[key];
    }
  }
  if (schema2.type === "object" && schema2.$ref === void 0) {
    if (schema2.propertyNames !== void 0 && !containsRef(schema2.propertyNames)) {
      extraMeta.propertyNames = schema2.propertyNames;
    }
    for (const key of ["minProperties", "maxProperties"]) {
      if (schema2[key] !== void 0)
        extraMeta[key] = schema2[key];
    }
  }
  if (schema2.type === "array" && schema2.$ref === void 0) {
    if (schema2.contains !== void 0 && !containsRef(schema2.contains)) {
      extraMeta.contains = schema2.contains;
    }
    for (const key of ["uniqueItems", "minContains", "maxContains"]) {
      if (schema2[key] !== void 0)
        extraMeta[key] = schema2[key];
    }
  }
  for (const key of Object.keys(schema2)) {
    if (!RECOGNIZED_KEYS.has(key)) {
      assignProp(extraMeta, key, schema2[key]);
    }
  }
  if (Object.keys(extraMeta).length > 0) {
    ctx.registry.add(baseSchema, extraMeta);
  }
  if (schema2.description) {
    baseSchema = baseSchema.describe(schema2.description);
  }
  return baseSchema;
}
function fromJSONSchema(schema2, params) {
  if (typeof schema2 === "boolean") {
    return schema2 ? z.any() : z.never();
  }
  let normalized;
  try {
    normalized = JSON.parse(JSON.stringify(schema2));
  } catch {
    throw new Error("fromJSONSchema input is not valid JSON (possibly cyclic); use $defs/$ref for recursive schemas");
  }
  const version = detectVersion(normalized, params?.defaultTarget);
  const defs = normalized.$defs || normalized.definitions || {};
  const ctx = {
    version,
    defs,
    refs: /* @__PURE__ */ new Map(),
    processing: /* @__PURE__ */ new Set(),
    rootSchema: normalized,
    registry: params?.registry ?? globalRegistry
  };
  return convertSchema(normalized, ctx);
}
class JsonSchemaCompileError extends Error {
  code = "unsupported_json_schema";
  pointer;
  constructor(message, pointer) {
    super(`${message} (at ${pointer === "" ? "#" : `#${pointer}`})`);
    this.name = "JsonSchemaCompileError";
    this.pointer = pointer;
  }
}
const RECOGNIZED_KEYWORDS = /* @__PURE__ */ new Set([
  // identity / annotation
  "$schema",
  "$id",
  "$ref",
  "$defs",
  "title",
  "description",
  "examples",
  "deprecated",
  "readOnly",
  "writeOnly",
  // type
  "type",
  "enum",
  "const",
  // object
  "properties",
  "required",
  "additionalProperties",
  "propertyNames",
  "minProperties",
  "maxProperties",
  // array
  "items",
  "prefixItems",
  "minItems",
  "maxItems",
  // string
  "minLength",
  "maxLength",
  "pattern",
  "format",
  // number
  "minimum",
  "maximum",
  "exclusiveMinimum",
  "exclusiveMaximum",
  "multipleOf",
  // composition we can express
  "anyOf",
  "oneOf",
  "allOf"
]);
const UNSUPPORTED_VALIDATION_KEYWORDS = /* @__PURE__ */ new Map([
  ["not", "negation cannot be expressed without changing what the contract admits"],
  ["if", "conditional application makes the advertised contract ambiguous"],
  ["then", "conditional application makes the advertised contract ambiguous"],
  ["else", "conditional application makes the advertised contract ambiguous"],
  ["dependentSchemas", "conditional application makes the advertised contract ambiguous"],
  ["dependentRequired", "conditional application makes the advertised contract ambiguous"],
  ["patternProperties", "pattern-keyed properties cannot be advertised as a stable contract"],
  ["unevaluatedProperties", "annotation-dependent evaluation is not reproducible here"],
  ["unevaluatedItems", "annotation-dependent evaluation is not reproducible here"],
  ["uniqueItems", "set semantics are not enforced by the advertised contract"],
  ["contains", "existential item constraints are not enforced by the advertised contract"],
  ["minContains", "existential item constraints are not enforced by the advertised contract"],
  ["maxContains", "existential item constraints are not enforced by the advertised contract"],
  ["nullable", 'a non-standard keyword; use type: ["...", "null"] instead'],
  ["default", "a default would change the value a tool receives without the caller knowing"],
  ["contentEncoding", "content decoding is not performed, so the constraint would be advisory"],
  ["contentMediaType", "content decoding is not performed, so the constraint would be advisory"]
]);
const SUPPORTED_FORMATS = /* @__PURE__ */ new Set([
  "date-time",
  "date",
  "time",
  "duration",
  "email",
  "hostname",
  "ipv4",
  "ipv6",
  "uri",
  "uri-reference",
  "uuid",
  "regex"
]);
const VALID_TYPES = /* @__PURE__ */ new Set(["object", "array", "string", "number", "integer", "boolean", "null"]);
function auditJsonSchema(schema2, pointer = "") {
  if (typeof schema2 === "boolean")
    return;
  if (!isPlainRecord(schema2)) {
    throw new JsonSchemaCompileError("Schema must be an object or a boolean", pointer);
  }
  for (const [keyword, value] of Object.entries(schema2)) {
    const at = `${pointer}/${keyword}`;
    if (keyword.startsWith("x-"))
      continue;
    if (keyword === "not" && isPlainRecord(value) && Object.keys(value).length === 0) {
      continue;
    }
    const refusal = UNSUPPORTED_VALIDATION_KEYWORDS.get(keyword);
    if (refusal !== void 0) {
      throw new JsonSchemaCompileError(`"${keyword}" is not supported: ${refusal}`, at);
    }
    if (!RECOGNIZED_KEYWORDS.has(keyword)) {
      throw new JsonSchemaCompileError(`"${keyword}" is not a recognized keyword; unknown keywords are refused rather than ignored`, at);
    }
    switch (keyword) {
      case "$ref": {
        if (typeof value !== "string" || !value.startsWith("#")) {
          throw new JsonSchemaCompileError("$ref must be a local reference beginning with '#'; remote references are refused", at);
        }
        break;
      }
      case "type": {
        const types = Array.isArray(value) ? value : [value];
        for (const entry of types) {
          if (typeof entry !== "string" || !VALID_TYPES.has(entry)) {
            throw new JsonSchemaCompileError(`Unknown type "${String(entry)}"`, at);
          }
        }
        break;
      }
      case "format": {
        if (typeof value !== "string" || !SUPPORTED_FORMATS.has(value)) {
          throw new JsonSchemaCompileError(`Format "${String(value)}" is not supported; an unenforced format would be advisory only`, at);
        }
        break;
      }
      case "properties":
      case "$defs": {
        if (!isPlainRecord(value)) {
          throw new JsonSchemaCompileError(`"${keyword}" must be an object`, at);
        }
        for (const [key, child] of Object.entries(value)) {
          auditJsonSchema(child, `${at}/${key}`);
        }
        break;
      }
      case "additionalProperties":
      case "propertyNames":
      case "items": {
        auditJsonSchema(value, at);
        break;
      }
      case "prefixItems":
      case "anyOf":
      case "oneOf":
      case "allOf": {
        if (!Array.isArray(value)) {
          throw new JsonSchemaCompileError(`"${keyword}" must be an array`, at);
        }
        value.forEach((child, index) => auditJsonSchema(child, `${at}/${index}`));
        break;
      }
    }
  }
}
function jsonObjectSchemaToZod(schema2) {
  if (!isPlainRecord(schema2)) {
    throw new JsonSchemaCompileError("Schema must be an object", "");
  }
  if (schema2.type !== "object") {
    throw new JsonSchemaCompileError(`Root schema must be type "object", found ${JSON.stringify(schema2.type)}`, "/type");
  }
  auditJsonSchema(schema2);
  try {
    return fromJSONSchema(schema2, {
      defaultTarget: "draft-2020-12"
    });
  } catch (error) {
    throw new JsonSchemaCompileError(`Schema passed the audit but could not be compiled: ${error instanceof Error ? error.message : String(error)}`, "");
  }
}
function probeFindingText(probe, reasonCode, httpStatus) {
  const subject = probe.kind === "env" ? probe.variable : probe.kind === "path" ? probe.path : probe.url;
  switch (reasonCode) {
    case "satisfied":
      return probe.kind === "env" ? `${subject} is set` : probe.kind === "path" ? `${subject} exists` : `${subject} answers`;
    case "env_not_set":
      return `${subject} is not set`;
    case "path_not_found":
      return `${subject} does not exist`;
    case "path_refused":
      return `${subject} is not a path Tektu checks`;
    case "endpoint_status":
      return httpStatus === void 0 ? `${subject} answered with an error` : `${subject} answered ${httpStatus}`;
    case "endpoint_unreachable":
      return `${subject} did not answer`;
    case "probe_unsupported":
      return `This version of the Tektu CLI cannot check ${subject}`;
  }
}
const counted = (count, noun, several = `${noun}s`) => `${String(count)} ${count === 1 ? noun : several}`;
const lastSync = (elapsed2) => `last sync ${elapsed2} ago`;
const noSync = (elapsed2) => `no sync for ${elapsed2}`;
const syncs = (harness) => `The next chat syncs it, or type ${openCommand(harness)} in one.`;
const WORDS = {
  "not-syncing": {
    label: "Needs you",
    since: noSync,
    next: (harness) => `Type ${openCommand(harness)} in a chat to sync now, or to read why it can't.`,
    otherwise: (harness) => `Still no sync? ${pluginUpdate(harness)} Then start a new chat.`,
    needsYou: true
  },
  "plugin-behind": {
    label: "Needs you",
    since: (elapsed2) => `its plugin is old, ${lastSync(elapsed2)}`,
    next: (harness) => `${pluginUpdate(harness)} Then start a new chat.`,
    needsYou: true
  },
  "folder-stopped": {
    label: "Needs you",
    since: lastSync,
    next: () => "Tektu cannot use one of its folders. The machine's page in the catalog has it under Harnesses, with why.",
    needsYou: true
  },
  "not-synced-yet": {
    label: "Updating",
    since: (elapsed2) => `signed in ${elapsed2} ago, not synced yet`,
    next: syncs
  },
  "sync-pending": { label: "Updating", since: lastSync, next: syncs },
  "up-to-date": { label: "Up to date", since: lastSync },
  "not-seen-lately": {
    label: "Away",
    since: noSync,
    next: () => "The next chat there syncs it. If that machine is gone, or was set up again, remove it on its page in the catalog."
  }
};
const machineStateLabel = (state) => WORDS[state].label;
function machineStateDetail(health, now) {
  const since = WORDS[health.state].since(elapsed(now - health.since));
  return health.keptFiles === 0 ? since : `${since}, ${counted(health.keptFiles, "file")} kept as found (edited, or not Tektu's)`;
}
function machineNextStep(state, harness) {
  return WORDS[state].next?.(harness);
}
const machineNeedsYou = (state) => WORDS[state].needsYou === true;
function elapsed(ms) {
  const minutes = Math.floor(ms / 6e4);
  if (minutes < 1)
    return "less than a minute";
  if (minutes < 60)
    return counted(minutes, "minute");
  const hours = Math.floor(minutes / 60);
  return hours < 24 ? counted(hours, "hour") : counted(Math.floor(hours / 24), "day");
}
const PROFILE_ID = /^prof_[a-z0-9_-]{1,120}$/u;
const openAtItem = (value) => typeof value === "string" && CatalogItemIdSchema.safeParse(value).success ? value : void 0;
const openAtProfile = (value) => typeof value === "string" && PROFILE_ID.test(value) ? value : void 0;
function catalogOpenAt(input) {
  const { itemId, profileId } = input ?? {};
  const item = openAtItem(itemId);
  return item === void 0 ? { profileId: openAtProfile(profileId) } : { itemId: item };
}
function openAtFragment({ chat, itemId, profileId }) {
  const fragment = new URLSearchParams();
  for (const [name, value] of Object.entries({ item: itemId, profile: profileId, chat })) {
    if (value !== void 0)
      fragment.set(name, value);
  }
  return fragment.toString();
}
const run = promisify(execFile);
const SECURITY_LINE_LIMIT = 4095;
function sealed(codec, value) {
  return Buffer.from(codec.encode(value), "utf8").toString("base64url");
}
function unsealed(codec, stdout) {
  const text = stdout.trim();
  if (text === "")
    return void 0;
  return codec.decode(text.startsWith("{") ? text : Buffer.from(text, "base64url").toString("utf8"));
}
function securityAddCommand(service, account, secret) {
  const command = `add-generic-password -U -s ${service} -a "${account}" -w "${secret}"
`;
  if (Buffer.byteLength(command, "utf8") > SECURITY_LINE_LIMIT) {
    throw new Error("the value is too long for the macOS Keychain's command line");
  }
  return command;
}
class FileStore {
  folder;
  codec;
  constructor(folder, codec) {
    this.folder = folder;
    this.codec = codec;
  }
  #pathOf(account) {
    return join(this.folder, `${account.replace(/[^A-Za-z0-9._-]/g, "_")}.json`);
  }
  async read(account) {
    try {
      return this.codec.decode(await readFile(this.#pathOf(account), "utf8"));
    } catch (error) {
      if (error.code === "ENOENT")
        return void 0;
      throw error;
    }
  }
  write(account, value) {
    return writeAtomically(this.#pathOf(account), this.codec.encode(value), 384);
  }
  remove(account) {
    return rm(this.#pathOf(account), { force: true });
  }
}
class MacKeychainStore {
  service;
  constructor(service) {
    this.service = service;
  }
  async read(account) {
    try {
      const { stdout } = await run("security", [
        "find-generic-password",
        "-s",
        this.service.name,
        "-a",
        account,
        "-w"
      ]);
      return unsealed(this.service.codec, stdout);
    } catch {
      return void 0;
    }
  }
  async write(account, value) {
    const command = securityAddCommand(this.service.name, account, sealed(this.service.codec, value));
    await new Promise((resolve2, reject) => {
      const child = execFile("security", ["-i"], (error) => error === null ? resolve2() : reject(error));
      child.stdin?.end(command);
    });
  }
  async remove(account) {
    await run("security", [
      "delete-generic-password",
      "-s",
      this.service.name,
      "-a",
      account
    ]).catch(() => void 0);
  }
}
class LinuxSecretServiceStore {
  service;
  constructor(service) {
    this.service = service;
  }
  async read(account) {
    try {
      const { stdout } = await run("secret-tool", [
        "lookup",
        "service",
        this.service.name,
        "account",
        account
      ]);
      return unsealed(this.service.codec, stdout);
    } catch {
      return void 0;
    }
  }
  async write(account, value) {
    await new Promise((resolve2, reject) => {
      const child = execFile("secret-tool", ["store", "--label", this.service.label, "service", this.service.name, "account", account], (error) => error === null ? resolve2() : reject(error));
      child.stdin?.end(sealed(this.service.codec, value));
    });
  }
  async remove(account) {
    await run("secret-tool", ["clear", "service", this.service.name, "account", account]).catch(() => void 0);
  }
}
class FallbackStore {
  primary;
  fallback;
  onFallback;
  constructor(primary, fallback, onFallback) {
    this.primary = primary;
    this.fallback = fallback;
    this.onFallback = onFallback;
  }
  async read(account) {
    return await this.primary.read(account) ?? await this.fallback.read(account);
  }
  async write(account, value) {
    try {
      await this.primary.write(account, value);
    } catch (error) {
      this.onFallback(error);
      await this.fallback.write(account, value);
      return;
    }
    await this.fallback.remove(account);
  }
  async remove(account) {
    await this.primary.remove(account);
    await this.fallback.remove(account);
  }
}
async function systemStore(service, env, onFallback) {
  const file = new FileStore(service.folder, service.codec);
  if (env.TEKTU_CREDENTIAL_STORE === "file")
    return file;
  if (process.platform === "darwin" && await commandAvailable("security")) {
    return new FallbackStore(new MacKeychainStore(service), file, onFallback);
  }
  if (process.platform === "linux" && await commandAvailable("secret-tool")) {
    return new FallbackStore(new LinuxSecretServiceStore(service), file, onFallback);
  }
  return file;
}
function renewed(refreshed, kept) {
  const account = refreshed.account ?? kept.account;
  const accountRef = refreshed.accountRef ?? kept.accountRef;
  return {
    ...refreshed,
    ...account === void 0 ? {} : { account },
    ...accountRef === void 0 ? {} : { accountRef }
  };
}
function parseTokens(text) {
  if (text.trim() === "")
    return void 0;
  const value = JSON.parse(text);
  if (typeof value.accessToken !== "string" || typeof value.refreshToken !== "string") {
    return void 0;
  }
  return {
    accessToken: value.accessToken,
    refreshToken: value.refreshToken,
    ...typeof value.account === "string" ? { account: value.account } : {},
    ...typeof value.accountRef === "string" ? { accountRef: value.accountRef } : {}
  };
}
function credentialStore(tektuFolder, env, onFallback) {
  return systemStore({
    name: "tektu",
    label: "Tektu CLI",
    folder: join(tektuFolder, "credentials"),
    codec: { encode: (tokens) => JSON.stringify(tokens), decode: parseTokens }
  }, env, onFallback);
}
const machineIdPath = (tektuFolder) => join(tektuFolder, "machine-id");
async function readKeptMachineId(path) {
  try {
    const kept = MachineIdSchema.safeParse((await readFile(path, "utf8")).trim());
    return kept.success ? kept.data : void 0;
  } catch (error) {
    if (error.code === "ENOENT")
      return void 0;
    throw error;
  }
}
async function machineId(tektuFolder) {
  const path = machineIdPath(tektuFolder);
  const existing = await readKeptMachineId(path);
  if (existing !== void 0)
    return existing;
  const id = randomUUID();
  if (await writeIfAbsent(path, `${id}
`, 384))
    return id;
  const kept = await readKeptMachineId(path);
  if (kept !== void 0)
    return kept;
  await writeAtomically(path, `${id}
`, 384);
  return id;
}
const HARNESS_CLIENT_ID = "tektu-cli";
const PLAN_ACCEPTS = [
  "variables",
  "check-names",
  "tools",
  "tool-stops",
  "folder-files",
  "edits",
  "places"
];
const SERVER_TIMEOUT_MS = 7500;
const FILES_TIMEOUT_MS = 3e4;
const HOOK_FILES_MS = 5e3;
class ServerRefusal extends Error {
  status;
  code;
  said;
  retryAfterSeconds;
  constructor(status, code, said, retryAfterSeconds2) {
    super(`the server refused (${status} ${code})`);
    this.status = status;
    this.code = code;
    this.said = said;
    this.retryAfterSeconds = retryAfterSeconds2;
  }
  /** Whether the same may be granted a little later: it was asked too often, or is itself in trouble. */
  get mayPass() {
    return this.status === 429 || this.status >= 500;
  }
}
class ServerUnreachable extends Error {
}
class UnreadableReply extends Error {
  what;
  constructor(what, options) {
    super(`the server sent ${what === "plan" ? "a plan" : "an answer"} this CLI cannot read`, options);
    this.what = what;
  }
}
function unanswered(error) {
  let failed = false;
  let code;
  for (let at = error, depth = 0; at instanceof Error && depth < 5; at = at.cause, depth += 1) {
    if (at instanceof TypeError && at.message === "fetch failed")
      failed = true;
    else if (failed)
      code = at.code;
  }
  return failed ? { code } : void 0;
}
async function inTime(server, timeoutMs, call) {
  const signal = AbortSignal.timeout(timeoutMs);
  try {
    return await call(signal);
  } catch (error) {
    const where = `the Tektu server at ${server.host}`;
    if (signal.aborted) {
      throw new ServerUnreachable(`${where} did not answer in time`, { cause: error });
    }
    const reason = unanswered(error);
    if (reason === void 0)
      throw error;
    const why = reason.code === "ECONNREFUSED" ? " (connection refused)" : "";
    throw new ServerUnreachable(`${where} could not be reached${why}`, { cause: error });
  }
}
function refusalCode(body) {
  const error = body?.error;
  if (typeof error === "string")
    return error;
  const code = error?.code;
  return typeof code === "string" ? code : "unknown";
}
function refusalMessage(body) {
  const error = body?.error;
  if (typeof error !== "object" || error === null)
    return void 0;
  const message = error.message;
  return typeof message === "string" && message !== "" ? message : void 0;
}
function retryAfterSeconds(header) {
  if (header === null)
    return void 0;
  const trimmed = header.trim();
  if (/^\d+$/u.test(trimmed))
    return Number(trimmed);
  const at = Date.parse(trimmed);
  return Number.isNaN(at) ? void 0 : Math.max(0, Math.ceil((at - Date.now()) / 1e3));
}
function tokensOf(body) {
  if (typeof body.access_token !== "string" || typeof body.refresh_token !== "string") {
    throw new UnreadableReply("answer");
  }
  const account = typeof body.tektu_account === "string" ? body.tektu_account : void 0;
  const accountRef = typeof body.tektu_account_ref === "string" ? body.tektu_account_ref : void 0;
  return {
    accessToken: body.access_token,
    refreshToken: body.refresh_token,
    ...account === void 0 ? {} : { account },
    ...accountRef === void 0 ? {} : { accountRef }
  };
}
function signInCodeOf(body) {
  const { device_code, user_code, verification_uri_complete, expires_in, interval } = body;
  if (typeof device_code !== "string" || typeof user_code !== "string" || typeof verification_uri_complete !== "string" || typeof expires_in !== "number" || typeof interval !== "number") {
    throw new UnreadableReply("answer");
  }
  return {
    deviceCode: device_code,
    userCode: user_code,
    page: verification_uri_complete,
    expiresInMs: expires_in * 1e3,
    intervalMs: interval * 1e3
  };
}
const described = ({ label, machineId: machineId2, harnesses }) => ({
  machine_label: label,
  machine_id: machineId2,
  harnesses: harnesses.join(" ")
});
function toRefusal(response, body) {
  const retryAfter = response.status === 429 ? retryAfterSeconds(response.headers.get("retry-after")) : void 0;
  return new ServerRefusal(response.status, refusalCode(body), refusalMessage(body), retryAfter);
}
class TektuApiClient {
  server;
  defaultTimeoutMs;
  pluginBuild;
  constructor(server, defaultTimeoutMs = SERVER_TIMEOUT_MS, pluginBuild) {
    this.server = server;
    this.defaultTimeoutMs = defaultTimeoutMs;
    this.pluginBuild = pluginBuild;
  }
  /** Ask for a code with which the person signs this machine in. */
  async askForCode(machine) {
    const body = await this.#postForm("/oauth/device_authorization", described(machine));
    return signInCodeOf(body);
  }
  /** This machine's tokens, once the person continued; a refusal says that nobody did yet. */
  redeemCode(deviceCode) {
    return this.#requestToken({ grant_type: DEVICE_CODE_GRANT, device_code: deviceCode });
  }
  /** This machine's tokens for one that a harness had for itself, which ends with it. */
  takeOver(accessToken, machine) {
    return this.#requestToken({
      ...described(machine),
      grant_type: TOKEN_EXCHANGE_GRANT,
      subject_token: accessToken,
      subject_token_type: "urn:ietf:params:oauth:token-type:access_token"
    });
  }
  /** Rotate a refresh token into a fresh token pair. */
  renew(refreshToken, clientId = MACHINE_CLIENT_ID) {
    return this.#requestToken({
      client_id: clientId,
      grant_type: "refresh_token",
      refresh_token: refreshToken
    });
  }
  /** Revoke a refresh token family (RFC 7009). */
  async revoke(refreshToken, clientId) {
    await this.#postForm("/oauth/revoke", {
      client_id: clientId,
      token: refreshToken,
      token_type_hint: "refresh_token"
    });
  }
  /** Say which harnesses this machine has (`POST /api/cli/machine`). */
  async connect(accessToken, harnesses) {
    await this.#postJson("/api/cli/machine", accessToken, { harnesses }, this.defaultTimeoutMs);
  }
  /** Request this machine's sync plan (`POST /api/cli/sync/plan`). */
  async syncPlan(accessToken, { resources, ...asked }) {
    const raw = await this.#postJson("/api/cli/sync/plan", accessToken, { ...asked, accepts: resources ? [...PLAN_ACCEPTS, "resources"] : PLAN_ACCEPTS }, this.defaultTimeoutMs, "plan");
    const parsed = SyncPlanSchema.safeParse(raw);
    if (!parsed.success)
      throw new UnreadableReply("plan", { cause: parsed.error });
    return parsed.data;
  }
  /** Request the bytes behind these hashes (`POST /api/cli/files`): the first of them, at least one. */
  async files(accessToken, hashes, timeoutMs) {
    const asked = { hashes: hashes.slice(0, FILES_ASKED_LIMIT) };
    const raw = await this.#postJson("/api/cli/files", accessToken, asked, timeoutMs);
    const parsed = FilesReplySchema.safeParse(raw);
    if (!parsed.success)
      throw new UnreadableReply("answer", { cause: parsed.error });
    return parsed.data.files;
  }
  /**
   * The version of all this machine is to hold (`POST /api/cli/sync/version`), and what its person
   * wants of it. The server keeps the answer back for a while where that is nothing and the version
   * is still `after`.
   */
  async latestVersion(accessToken, after) {
    const accepts = ["skills", "originals", "copies", "purge", "folders"];
    const asked = { after, waitMs: VERSION_WAIT_LIMIT_MS, accepts };
    const timeoutMs = VERSION_WAIT_LIMIT_MS + this.defaultTimeoutMs;
    const raw = await this.#postJson("/api/cli/sync/version", accessToken, asked, timeoutMs);
    const parsed = MachineVersionSchema.safeParse(raw);
    if (!parsed.success)
      throw new UnreadableReply("answer", { cause: parsed.error });
    return parsed.data;
  }
  /** Send a skill that the person chose, or say how it went (`POST /api/cli/skills`). */
  async skills(accessToken, said) {
    const raw = await this.#postJson("/api/cli/skills", accessToken, said, FILES_TIMEOUT_MS);
    const parsed = MachineSkillsReplySchema.safeParse(raw);
    if (!parsed.success)
      throw new UnreadableReply("answer", { cause: parsed.error });
    return parsed.data;
  }
  /** The items as they are in a place, after one was turned on or off (`POST /api/cli/items`). */
  async items(accessToken, call, timeoutMs = this.defaultTimeoutMs) {
    const raw = await this.#postJson("/api/cli/items", accessToken, call, timeoutMs);
    const parsed = MachineItemsReplySchema.safeParse(raw);
    if (!parsed.success)
      throw new UnreadableReply("answer", { cause: parsed.error });
    return parsed.data;
  }
  /** Submit what a sync run left on the machine (`POST /api/cli/sync/report`). */
  async syncReport(accessToken, request, timeoutMs = this.defaultTimeoutMs) {
    const raw = await this.#postJson("/api/cli/sync/report", accessToken, request, timeoutMs);
    const parsed = SyncReportReplySchema.safeParse(raw);
    if (!parsed.success)
      throw new UnreadableReply("answer", { cause: parsed.error });
    return parsed.data;
  }
  /** Advance one machine-side repository read (`POST /api/cli/source-reads`). */
  async sourceRead(accessToken, request, timeoutMs = this.defaultTimeoutMs) {
    const raw = await this.#postJson("/api/cli/source-reads", accessToken, request, timeoutMs);
    const parsed = SourceReadToolResponseSchema.safeParse(raw);
    if (!parsed.success)
      throw new UnreadableReply("answer", { cause: parsed.error });
    return parsed.data;
  }
  #postJson(path, accessToken, body, timeoutMs, what = "answer") {
    return this.#post(path, {
      authorization: `Bearer ${accessToken}`,
      "content-type": "application/json",
      accept: "application/json",
      ...this.pluginBuild === void 0 ? {} : { [PLUGIN_BUILD_HEADER]: this.pluginBuild }
    }, JSON.stringify(body), timeoutMs, what);
  }
  async #postForm(path, form) {
    const raw = await this.#post(path, { "content-type": "application/x-www-form-urlencoded" }, new URLSearchParams({ client_id: MACHINE_CLIENT_ID, ...form }).toString(), this.defaultTimeoutMs, "answer", true);
    return typeof raw === "object" && raw !== null ? raw : {};
  }
  #post(path, headers, body, timeoutMs, what, allowEmpty = false) {
    return inTime(this.server, timeoutMs, async (signal) => {
      const response = await fetch(new URL(path, this.server), {
        method: "POST",
        headers,
        body,
        redirect: "error",
        signal
      });
      if (!response.ok) {
        throw toRefusal(response, await response.json().catch(() => void 0));
      }
      try {
        return await response.json();
      } catch (error) {
        if (allowEmpty)
          return {};
        throw new UnreadableReply(what, { cause: error });
      }
    });
  }
  async #requestToken(form) {
    return tokensOf(await this.#postForm("/oauth/token", form));
  }
}
function secretStore(tektuFolder, env, onFallback) {
  return systemStore({
    name: "tektu-secret",
    label: "Tektu secret",
    folder: join(tektuFolder, "secret-values"),
    codec: {
      encode: (value) => JSON.stringify({ value }),
      decode: (text) => {
        const value = JSON.parse(text).value;
        return typeof value === "string" && value !== "" ? value : void 0;
      }
    }
  }, env, onFallback);
}
const secretIndexPath = (where) => join(where.tektuFolder, "secrets", `${where.server.host}.json`);
function secretAccount(where, scope, name) {
  return `${where.server.host}/${scope === "machine" ? "machine" : where.harnessId}/${name}`;
}
function parseIndexedSecret(value) {
  const entry = value;
  if (typeof entry?.name !== "string" || !VariableNameSchema.safeParse(entry.name).success) {
    return void 0;
  }
  if (typeof entry.setAt !== "number")
    return void 0;
  if (entry.scope === "machine")
    return { name: entry.name, scope: "machine", setAt: entry.setAt };
  if (entry.scope !== "harness" || typeof entry.harness !== "string")
    return void 0;
  if (!isHarnessId(entry.harness))
    return void 0;
  return { name: entry.name, scope: "harness", harness: entry.harness, setAt: entry.setAt };
}
async function readIndex(where) {
  let text;
  try {
    text = await readFile(secretIndexPath(where), "utf8");
  } catch (error) {
    if (error.code === "ENOENT")
      return [];
    throw error;
  }
  const listed2 = JSON.parse(text).secrets;
  if (!Array.isArray(listed2))
    throw new Error(`${secretIndexPath(where)} lists no secrets`);
  return listed2.flatMap((value) => parseIndexedSecret(value) ?? []);
}
function writeIndex(where, secrets) {
  const sorted2 = [...secrets].sort((left, right) => `${left.name}/${left.scope}/${left.harness ?? ""}`.localeCompare(`${right.name}/${right.scope}/${right.harness ?? ""}`));
  const text = `${JSON.stringify({ secrets: sorted2 }, null, 2)}
`;
  return writeAtomically(secretIndexPath(where), text, 384);
}
const matchesScope = (where, scope, name) => {
  return (secret) => secret.name === name && secret.scope === scope && (scope === "machine" || secret.harness === where.harnessId);
};
async function keptSecrets(where) {
  return (await readIndex(where)).filter((secret) => secret.scope === "machine" || secret.harness === where.harnessId).map(({ name, scope, setAt }) => ({ name, scope, setAt }));
}
async function keepSecret(context, scope, name, value, now = Date.now()) {
  await context.secrets.write(secretAccount(context, scope, name), value);
  const index = await readIndex(context);
  const others = index.filter((secret) => !matchesScope(context, scope, name)(secret));
  const entry = scope === "machine" ? { name, scope, setAt: now } : { name, scope, harness: context.harnessId, setAt: now };
  await writeIndex(context, [...others, entry]);
  return others.length < index.length;
}
async function forgetSecret(context, scope, name) {
  const index = await readIndex(context);
  const others = index.filter((secret) => !matchesScope(context, scope, name)(secret));
  await context.secrets.remove(secretAccount(context, scope, name));
  if (others.length === index.length)
    return false;
  await writeIndex(context, others);
  return true;
}
function secretValue(context, secret) {
  return context.secrets.read(secretAccount(context, secret.scope, secret.name));
}
const VALUE_LIMIT = 16384;
const CTRL_C = "";
const CTRL_D = "";
const BACKSPACES = /* @__PURE__ */ new Set(["", "\b"]);
function promptHidden(name, terminal) {
  const { input, output } = terminal;
  output.write(`Value for ${name} (not shown): `);
  input.setRawMode(true);
  return new Promise((resolve2) => {
    let typed = "";
    const finish = (prompted) => {
      input.removeListener("data", onData);
      input.setRawMode(false);
      input.pause();
      output.write("\n");
      resolve2(prompted);
    };
    const onData = (chunk) => {
      for (const key of chunk.toString()) {
        if (key === CTRL_C || key === CTRL_D && typed === "") {
          return finish({ kind: "cancelled" });
        }
        if (key === "\r" || key === "\n")
          return finish({ kind: "value", value: typed });
        if (BACKSPACES.has(key))
          typed = typed.slice(0, -1);
        else if (key >= " " && key !== "")
          typed += key;
      }
    };
    input.on("data", onData);
    input.resume();
  });
}
async function readValue(input) {
  let read2 = "";
  for await (const chunk of input)
    read2 += chunk.toString();
  return read2.replace(/\r?\n$/u, "");
}
function valueProblem(value) {
  if (value === "")
    return "no value was given, so nothing was kept.";
  if (value.length > VALUE_LIMIT) {
    return `a secret's value is at most ${VALUE_LIMIT.toLocaleString("en-US")} characters, so nothing was kept.`;
  }
  return value.includes("\0") ? "a secret's value cannot hold a NUL character, so nothing was kept." : void 0;
}
class UnreadableVariables extends Error {
  path;
  constructor(path) {
    super(`the variables kept at ${path} cannot be read`);
    this.path = path;
  }
}
const strength = (applied) => SCOPE_RANK[applied.scope] * 2 + (applied.from === "secret" ? 1 : 0);
function parseNeed(value) {
  const need = value;
  if (typeof need?.name !== "string" || !Array.isArray(need.neededBy))
    return void 0;
  const neededBy = need.neededBy.filter((item) => typeof item === "string");
  return { name: need.name, neededBy };
}
async function statusOf(url, timeoutMs) {
  const response = await fetch(url, {
    method: "GET",
    redirect: "manual",
    signal: AbortSignal.timeout(timeoutMs)
  });
  await response.body?.cancel();
  return response.status;
}
class EnvironmentResolver {
  target;
  constructor(target) {
    this.target = target;
  }
  /** Display label for a prerequisite item: `Name (id)` or bare `id`. */
  static itemLabel(check) {
    return check.prerequisiteName === void 0 ? check.prerequisiteItemId : `${check.prerequisiteName} (${check.prerequisiteItemId})`;
  }
  /** Extract the env variable names required by a plan's checks. */
  static needsOf(checks) {
    const needs = /* @__PURE__ */ new Map();
    for (const check of checks) {
      if (check.probe.kind !== "env")
        continue;
      const items = needs.get(check.probe.variable) ?? /* @__PURE__ */ new Set();
      needs.set(check.probe.variable, items.add(EnvironmentResolver.itemLabel(check)));
    }
    return [...needs].map(([name, items]) => ({ name, neededBy: [...items] }));
  }
  /** Resolve effective variable/secret precedence sorted by name. */
  static applying(variables, secrets) {
    const candidates = [
      ...variables.map((variable) => ({ ...variable, from: "variable" })),
      ...secrets.map(({ name, scope }) => ({ name, scope, from: "secret" }))
    ];
    const winners = /* @__PURE__ */ new Map();
    for (const candidate of candidates) {
      const held = winners.get(candidate.name);
      if (held === void 0 || strength(candidate) > strength(held)) {
        winners.set(candidate.name, candidate);
      }
    }
    return [...winners.values()].sort((left, right) => left.name < right.name ? -1 : 1);
  }
  /** Build the lookup map of Tektu-supplied values and their provenance. */
  static suppliedBy(values) {
    return new Map(values.map((supplied) => [
      supplied.name,
      {
        value: supplied.value,
        providedBy: supplied.from === "secret" ? { from: "secret", scope: supplied.scope } : { from: "variable", scope: supplied.scope }
      }
    ]));
  }
  /**
   * Real Node effects for probe evaluation (env, fs existence, manual-redirect HTTP status). An
   * address is asked once, for all the harnesses whose checks name it.
   */
  static nodeProbeEffects(env = process.env) {
    const asked = /* @__PURE__ */ new Map();
    return {
      env,
      pathExists: (absolutePath) => existsSync(absolutePath),
      homeDir: homedir(),
      httpStatus: (url, timeoutMs) => {
        const status = asked.get(url) ?? statusOf(url, timeoutMs);
        asked.set(url, status);
        return status;
      }
    };
  }
  /** Total, fixed-function probe interpreter. */
  static async interpretProbe(probe, effects) {
    switch (probe.kind) {
      case "env": {
        const value = effects.env[probe.variable];
        return value !== void 0 && value !== "" ? { reasonCode: "satisfied" } : { reasonCode: "env_not_set" };
      }
      case "path": {
        if (probe.path.split(/[\\/]/).includes(".."))
          return { reasonCode: "path_refused" };
        const expanded = probe.path.startsWith("~") ? join(effects.homeDir, probe.path.slice(1)) : probe.path;
        if (!isAbsolute(expanded))
          return { reasonCode: "path_refused" };
        return effects.pathExists(expanded) ? { reasonCode: "satisfied" } : { reasonCode: "path_not_found" };
      }
      case "http": {
        try {
          const status = await effects.httpStatus(probe.url, probe.timeoutMs);
          return status >= 200 && status < 400 ? { reasonCode: "satisfied", httpStatus: status } : { reasonCode: "endpoint_status", httpStatus: status };
        } catch {
          return { reasonCode: "endpoint_unreachable" };
        }
      }
      default:
        return { reasonCode: "probe_unsupported" };
    }
  }
  /** Run every check concurrently against `effects`, overlaying `supplied` onto `effects.env`. */
  static async runChecks(checks, effects, supplied = /* @__PURE__ */ new Map()) {
    const tektus = Object.fromEntries([...supplied].map(([name, { value }]) => [name, value]));
    const env = { ...effects.env, ...tektus };
    return Promise.all(checks.map(async (check) => {
      const found = await EnvironmentResolver.interpretProbe(check.probe, { ...effects, env });
      const providedBy = check.probe.kind === "env" && found.reasonCode === "satisfied" ? supplied.get(check.probe.variable)?.providedBy ?? { from: "environment" } : void 0;
      return {
        prerequisiteItemId: check.prerequisiteItemId,
        checkId: check.checkId,
        contentFingerprint: check.contentFingerprint,
        reasonCode: found.reasonCode,
        ...found.httpStatus === void 0 ? {} : { httpStatus: found.httpStatus },
        ...providedBy === void 0 ? {} : { providedBy }
      };
    }));
  }
  /** Output lines for `tektu check <id>`. */
  static checkReport(checks, results, command) {
    const first = checks[0];
    if (first === void 0)
      return [];
    const met2 = results.every((result) => result.reasonCode === "satisfied");
    return [
      `${EnvironmentResolver.itemLabel(first)} ${met2 ? "is met on this machine." : "is not met on this machine yet:"}`,
      ...results.flatMap((result, index) => {
        const check = checks[index];
        return check === void 0 ? [] : [EnvironmentResolver.#hint(check, result, command)];
      })
    ];
  }
  /** Sync hint lines for failing checks, or `[]` when all pass. */
  static checkLines(checks, results, command) {
    const failing = results.flatMap((result, index) => {
      const check = checks[index];
      return result.reasonCode === "satisfied" || check === void 0 ? [] : [EnvironmentResolver.#hint(check, result, command)];
    });
    if (failing.length === 0)
      return [];
    return [
      `${String(failing.length)} of ${counted(results.length, "check")} ${failing.length === 1 ? "needs" : "need"} attention. Everything was installed anyway; these are hints:`,
      ...failing
    ];
  }
  static #hint(check, result, command) {
    const finding2 = probeFindingText(check.probe, result.reasonCode, result.httpStatus);
    const line = `- ${EnvironmentResolver.itemLabel(check)}: ${finding2}`;
    if (check.probe.kind !== "env" || result.reasonCode !== "env_not_set")
      return line;
    const name = check.probe.variable;
    if (refusedVariableName(name) !== void 0)
      return line;
    return `${line}. Set it in Tektu's Variables, or keep it as a secret on this machine: ${command} env set ${name}`;
  }
  /** Path where the last sync's variables and needs are cached for this installation. */
  variablesPath() {
    return join(this.target.tektuFolder, "variables", this.target.server.host, `${this.target.harnessId}.json`);
  }
  /** Path where the last sync's checks are cached for `tektu check`. */
  checksPath() {
    return join(this.target.tektuFolder, "checks", this.target.server.host, `${this.target.harnessId}.json`);
  }
  /** Persist the plan's variables and env check needs (owner-only 0600). */
  keepVariables(plan) {
    const kept = {
      variables: plan.variables ?? [],
      needs: EnvironmentResolver.needsOf(plan.checks ?? [])
    };
    return writeAtomically(this.variablesPath(), `${JSON.stringify(kept, null, 2)}
`, 384);
  }
  /** Read and re-validate the variables cached by the last sync. */
  async keptVariables() {
    const path = this.variablesPath();
    let parsed;
    try {
      parsed = JSON.parse(await readFile(path, "utf8"));
    } catch (error) {
      if (error.code === "ENOENT")
        return { variables: [], needs: [] };
      throw new UnreadableVariables(path);
    }
    if (!Array.isArray(parsed.variables) || !Array.isArray(parsed.needs)) {
      throw new UnreadableVariables(path);
    }
    const variables = parsed.variables.map((value) => SyncPlanVariableSchema.safeParse(value));
    if (!variables.every((variable) => variable.success))
      throw new UnreadableVariables(path);
    return {
      variables: variables.map((variable) => variable.data),
      needs: parsed.needs.flatMap((value) => parseNeed(value) ?? [])
    };
  }
  /** Persist the plan's prerequisite checks for offline `tektu check` runs. */
  keepChecks(plan) {
    const kept = { checks: plan.checks ?? [] };
    return writeAtomically(this.checksPath(), `${JSON.stringify(kept, null, 2)}
`, 384);
  }
  /** Read and re-validate the checks cached by the last sync. */
  async keptChecks() {
    let parsed;
    try {
      parsed = JSON.parse(await readFile(this.checksPath(), "utf8"));
    } catch {
      return [];
    }
    const checks = Array.isArray(parsed.checks) ? parsed.checks : [];
    return checks.flatMap((value) => {
      const check = value;
      const probe = PrerequisiteProbeSchema.safeParse(check?.probe);
      const named = typeof check?.prerequisiteName === "string" ? check.prerequisiteName : void 0;
      return probe.success && typeof check?.prerequisiteItemId === "string" && typeof check.checkId === "string" && typeof check.contentFingerprint === "string" ? [
        {
          prerequisiteItemId: check.prerequisiteItemId,
          checkId: check.checkId,
          contentFingerprint: check.contentFingerprint,
          probe: probe.data,
          ...named === void 0 ? {} : { prerequisiteName: named }
        }
      ] : [];
    });
  }
  /** What applies here now: the variables the last sync kept, and the secrets kept since. */
  async applyingNow() {
    const { variables } = await this.keptVariables();
    return EnvironmentResolver.applying(variables, await keptSecrets(this.target));
  }
  /** Run checks that the last sync kept, as this machine is now. */
  async checkNow(checks) {
    const effects = EnvironmentResolver.nodeProbeEffects(this.target.env);
    const supplied = await this.suppliedFor(checks, await this.applyingNow());
    return EnvironmentResolver.runChecks(checks, effects, supplied);
  }
  /** Materialize applied values by reading any secret values from the local store. */
  async resolved(applied) {
    const values = [];
    const lost = [];
    for (const value of applied) {
      if (value.from === "variable") {
        values.push(value);
        continue;
      }
      const kept = await secretValue(this.target, value);
      if (kept === void 0)
        lost.push(value.name);
      else
        values.push({ ...value, value: kept });
    }
    return { values, lost };
  }
  /** Resolve only the applied values referenced by `checks`'s env probes. */
  async suppliedFor(checks, applied) {
    const probed = new Set(checks.flatMap((check) => check.probe.kind === "env" ? [check.probe.variable] : []));
    const { values } = await this.resolved(applied.filter((value) => probed.has(value.name)));
    return EnvironmentResolver.suppliedBy(values);
  }
}
class ReadFailed extends Error {
  failure;
  constructor(failure) {
    super(failure);
    this.failure = failure;
  }
}
const LOCKED_CONFIG = [
  "core.hooksPath=/dev/null",
  "core.askPass=",
  "protocol.allow=never",
  "protocol.https.allow=always",
  "protocol.ssh.allow=always",
  "credential.interactive=never"
];
class GitSourceReader {
  sandbox;
  constructor(sandbox) {
    this.sandbox = sandbox;
  }
  /** Read a repository HTTPS first, then SSH, returning only what the server imports of it. */
  async readRepository(request) {
    const git = await gitProgram(request.env);
    if (git === void 0)
      return { ok: false, failure: "git_not_installed" };
    const env = {
      ...request.env,
      GIT_TERMINAL_PROMPT: "0",
      GCM_INTERACTIVE: "never",
      GIT_NO_LAZY_FETCH: "1",
      GIT_ASKPASS: "",
      SSH_ASKPASS: "",
      SSH_ASKPASS_REQUIRE: "never",
      GIT_SSH_COMMAND: "ssh -o BatchMode=yes"
    };
    let folder;
    try {
      const reads = join(request.tektuFolder, "reads");
      await mkdir(reads, { recursive: true, mode: 448 });
      folder = await mkdtemp(join(reads, "read-"));
      const repository = join(folder, "repository");
      let failure;
      for (const address of [request.url, request.sshUrl]) {
        await rm(repository, { recursive: true, force: true });
        const failed = await this.#clone(git, address, repository, request, env);
        if (failed === void 0) {
          const timeoutMs = Math.max(1, request.deadlineAt - Date.now());
          const head = await this.#run(git, ["-C", repository, "rev-parse", "HEAD"], {
            env,
            timeoutMs
          });
          const files = await this.#catalogFiles(git, repository, env, timeoutMs);
          return { ok: true, revision: head.stdout.toString("utf8").trim(), files };
        }
        failure = failure === "git_not_signed_in" ? failure : failed;
        if (failed !== "git_not_signed_in" && failed !== "not_a_repository")
          break;
      }
      return { ok: false, failure: failure ?? "read_failed" };
    } catch (error) {
      if (error instanceof ReadFailed)
        return { ok: false, failure: error.failure };
      const errno = error.code;
      return {
        ok: false,
        failure: errno === "EPERM" || errno === "EACCES" ? "read_sandboxed" : "read_failed"
      };
    } finally {
      if (folder !== void 0)
        await rm(folder, { recursive: true, force: true });
    }
  }
  /** Pack read files into <=512 KiB slices for `/api/cli/source-reads` part uploads. */
  partsOf(files) {
    const parts = [];
    let part = [];
    let room = SOURCE_READ_LIMITS.partBytes;
    for (const path of [...files.keys()].sort()) {
      const bytes = files.get(path);
      let offset = 0;
      do {
        if (room === 0) {
          parts.push(part);
          part = [];
          room = SOURCE_READ_LIMITS.partBytes;
        }
        const length = Math.min(room, bytes.byteLength - offset);
        const data = Buffer.from(bytes.subarray(offset, offset + length)).toString("base64");
        part.push({ path, size: bytes.byteLength, offset, data });
        offset += length;
        room -= length;
      } while (offset < bytes.byteLength);
    }
    if (part.length > 0)
      parts.push(part);
    return parts;
  }
  /** Map Git stderr text to a user-facing machine-read failure code. */
  classifyCloneFailure(stderr) {
    const said = stderr.toLowerCase();
    if (/(could not read|unable to get) (username|password)|authentication failed|permission denied \(publickey|terminal prompts disabled|invalid username or password|host key verification failed|returned error: 40[13]/u.test(said)) {
      return "git_not_signed_in";
    }
    if (/remote branch .* not found|couldn't find remote ref|not found in upstream/u.test(said)) {
      return "ref_not_found";
    }
    if (/repository not found|does not appear to be a git repository|returned error: 404/u.test(said)) {
      return "not_a_repository";
    }
    if (/could not resolve host|failed to connect|operation not permitted|connection refused/u.test(said)) {
      return this.sandbox.isSandboxed() ? "read_sandboxed" : "read_failed";
    }
    return "read_failed";
  }
  #run(file, args, options) {
    return new Promise((resolve2, reject) => {
      const child = execFile(file, args, {
        env: options.env,
        timeout: options.timeoutMs,
        encoding: "buffer",
        maxBuffer: 64 * 1024 * 1024
      }, (error, stdout, stderr) => {
        if (error?.killed === true)
          return reject(new ReadFailed("read_timed_out"));
        if (error !== null && typeof error.code === "string") {
          const errno = error.code;
          return reject(new ReadFailed(errno === "EPERM" || errno === "EACCES" ? "read_sandboxed" : "read_failed"));
        }
        resolve2({
          code: error === null ? 0 : Number(error.code ?? 1),
          stdout,
          stderr: stderr.toString("utf8")
        });
      });
      if (options.input !== void 0)
        child.stdin?.end(options.input);
    });
  }
  async #clone(git, address, repository, request, env) {
    const config = [...LOCKED_CONFIG, ...request.testConfig ?? []].flatMap((setting) => [
      "-c",
      setting
    ]);
    const branch = request.ref === void 0 ? [] : ["--branch", request.ref];
    const ran = await this.#run(git, [
      ...config,
      "clone",
      "--quiet",
      "--depth",
      "1",
      "--single-branch",
      "--no-tags",
      "--no-checkout",
      `--filter=blob:limit=${String(SOURCE_READ_LIMITS.maxFileBytes)}`,
      ...branch,
      "--",
      address,
      repository
    ], { env, timeoutMs: Math.max(1, request.deadlineAt - Date.now()) });
    return ran.code === 0 ? void 0 : this.classifyCloneFailure(ran.stderr);
  }
  async #blobs(git, repository, oids, env, timeoutMs) {
    const ran = await this.#run(git, ["-C", repository, "cat-file", "--batch"], {
      env,
      timeoutMs,
      input: oids.map((oid) => `${oid}
`).join("")
    });
    if (ran.code !== 0)
      throw new ReadFailed("read_failed");
    const read2 = /* @__PURE__ */ new Map();
    let at = 0;
    const out = ran.stdout;
    while (at < out.length) {
      const end = out.indexOf(10, at);
      const [oid, kind, size] = out.subarray(at, end).toString("utf8").split(" ");
      at = end + 1;
      if (kind === "missing" || size === void 0) {
        read2.set(oid, void 0);
        continue;
      }
      read2.set(oid, out.subarray(at, at + Number(size)));
      at += Number(size) + 1;
    }
    return read2;
  }
  async #catalogFiles(git, repository, env, timeoutMs) {
    const listed2 = await this.#run(git, ["-C", repository, "ls-tree", "-r", "-z", "--full-tree", "HEAD"], { env, timeoutMs });
    if (listed2.code !== 0)
      throw new ReadFailed("read_failed");
    const oidOf = /* @__PURE__ */ new Map();
    for (const line of listed2.stdout.toString("utf8").split("\0")) {
      const match = /^(100644|100755) blob ([0-9a-f]+)\t(.+)$/u.exec(line);
      if (match !== null)
        oidOf.set(match[3], match[2]);
    }
    const absent = await this.#run(git, ["-C", repository, "rev-list", "--objects", "--missing=print", "--no-object-names", "HEAD"], { env, timeoutMs });
    if (absent.code !== 0)
      throw new ReadFailed("read_failed");
    const missing = new Set(absent.stdout.toString("utf8").split("\n").filter((line) => line.startsWith("?")).map((line) => line.slice(1)));
    const wanted = async (paths2) => {
      if (paths2.some((path) => missing.has(oidOf.get(path)))) {
        throw new ReadFailed("read_too_large");
      }
      const read2 = await this.#blobs(git, repository, paths2.map((path) => oidOf.get(path)), env, timeoutMs);
      return paths2.map((path) => {
        const bytes = read2.get(oidOf.get(path));
        if (bytes === void 0)
          throw new ReadFailed("read_too_large");
        return [path, bytes];
      });
    };
    const manifests = await wanted(importerManifests(oidOf.keys()));
    const texts = new Map(manifests.map(([path, bytes]) => [path, bytes.toString("utf8")]));
    const paths = new Set(oidOf.keys());
    const others = /* @__PURE__ */ new Set([...importerEntries(texts, paths), ...importerSkillFiles(paths)]);
    const files = new Map([...manifests, ...await wanted([...others])]);
    const total2 = [...files.values()].reduce((sum, bytes) => sum + bytes.byteLength, 0);
    if (files.size > SOURCE_READ_LIMITS.maxFiles || total2 > SOURCE_READ_LIMITS.totalBytes) {
      throw new ReadFailed("read_too_large");
    }
    return files;
  }
}
const LOOK_AGAIN_MS$1 = 50;
const TOUCHED_EVERY_MS = 5e3;
const LEFT_AFTER_MS = 3e4;
const WORK_AT_MOST_MS = 2 * 6e4;
class LockLost extends Error {
  constructor() {
    super("another Tektu took over while this one stood still");
  }
}
class Lock {
  path;
  file;
  #touching;
  /** `file` stays open, so that no other file can be taken for it. */
  constructor(path, file, forMs) {
    this.path = path;
    this.file = file;
    const over = Date.now() + forMs;
    this.#touching = setInterval(() => {
      const now = /* @__PURE__ */ new Date();
      if (now.getTime() < over)
        void file.utimes(now, now).catch(() => void 0);
    }, TOUCHED_EVERY_MS).unref();
  }
  /**
   * The lock at `path`, for as long as this process runs or `forMs`; `"held"` where another CLI has
   * it, and `"refused"` where this one may write none.
   */
  static async take(path, forMs = Infinity) {
    try {
      for (; ; ) {
        const file = await made(path);
        if (file !== void 0)
          return new Lock(path, file, forMs);
        if (!await wasLeft(path))
          return "held";
        if (!await takeAway(path, () => wasLeft(path)))
          return "held";
      }
    } catch (error) {
      const errno = errnoOf(error);
      if (errno !== void 0 && refusedCall(errno))
        return "refused";
      throw error;
    }
  }
  async isOwn() {
    const there = await stat(this.path, { bigint: true }).catch(unless("ENOENT"));
    return there !== void 0 && sameFile(there, await this.file.stat({ bigint: true }));
  }
  async release() {
    clearInterval(this.#touching);
    while (await this.isOwn()) {
      const done = await takeAway(this.path, () => this.isOwn());
      if (!done)
        await setTimeout$1(LOOK_AGAIN_MS$1);
    }
    await this.file.close();
  }
}
async function alone(path, work) {
  const lock = await hold(path);
  if (ending) {
    await lock?.release();
    throw new LockLost();
  }
  const working = work(async () => {
    if (lock !== void 0 && !await lock.isOwn())
      throw new LockLost();
  }).finally(() => lock?.release());
  underWay.add(working);
  try {
    return await working;
  } finally {
    underWay.delete(working);
  }
}
function aloneInAll([path, ...others], work) {
  const [next, ...rest] = others;
  if (next === void 0)
    return alone(path, work);
  return alone(path, (still) => aloneInAll([next, ...rest], (stillOthers) => work(async () => {
    await still();
    await stillOthers();
  })));
}
const underWay = /* @__PURE__ */ new Set();
let ending = false;
async function lastWorkDone(withinMs) {
  ending = true;
  await Promise.race([Promise.allSettled(underWay), setTimeout$1(withinMs)]);
}
async function hold(path) {
  for (; ; ) {
    const taken = await Lock.take(path, WORK_AT_MOST_MS);
    if (taken === "refused")
      return void 0;
    if (taken !== "held")
      return taken;
    await setTimeout$1(LOOK_AGAIN_MS$1);
  }
}
async function made(path) {
  await mkdir(dirname(path), { recursive: true, mode: 493 });
  const temporary = `${path}-${randomBytes(6).toString("hex")}`;
  const file = await open(temporary, "wx", 384);
  try {
    await file.writeFile(`${String(process.pid)}
`);
    await link(temporary, path);
    return file;
  } catch (error) {
    await file.close();
    if (errnoOf(error)?.code === "EEXIST")
      return void 0;
    throw error;
  } finally {
    await rm(temporary, { force: true });
  }
}
async function takeAway(path, isLeft) {
  const guardPath = `${path}-going`;
  const guard = await made(guardPath);
  if (guard === void 0) {
    if (await wasLeft(guardPath))
      await rm(guardPath, { force: true });
    return false;
  }
  try {
    if (await isLeft())
      await rm(path, { force: true });
    return true;
  } finally {
    await guard.close();
    await rm(guardPath, { force: true });
  }
}
async function wasLeft(path) {
  const there = await stat(path).catch(unless("ENOENT"));
  if (there === void 0)
    return false;
  if (Math.abs(Date.now() - there.mtimeMs) > LEFT_AFTER_MS)
    return true;
  const holder = await readFile(path, "utf8").catch(unless("ENOENT"));
  return holder !== void 0 && !isRunning(Number(holder));
}
const sameFile = (one, other) => one.dev === other.dev && one.ino === other.ino;
const unless = (code) => (error) => {
  if (errnoOf(error)?.code !== code)
    throw error;
};
function isRunning(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return errnoOf(error)?.code === "EPERM";
  }
}
async function folderAt(path) {
  try {
    return (await stat(path)).isDirectory() ? await realpath(path) : void 0;
  } catch {
    return void 0;
  }
}
async function realOf(path) {
  try {
    return await realpath(path);
  } catch (error) {
    if (errnoOf(error)?.code !== "ENOENT" || dirname(path) === path)
      return path;
  }
  const folder = await realOf(dirname(path));
  const to = await readlink(path).catch(() => void 0);
  return to === void 0 ? join(folder, basename(path)) : realOf(resolve(folder, to));
}
class HarnessFolder {
  harnessId;
  path;
  use;
  /** Whether its harness uses it unless something says otherwise. */
  isUsual;
  /** Names what Tektu keeps for this folder. The usual one has the name that its harness has. */
  key;
  /** The folders that a sync writes in, by the ids that plans have for them. */
  roots;
  /** Where its harness finds a person's skills. The first is where Tektu writes, if it does here. */
  skills;
  /** Where its harness finds a person's commands, for one that does. */
  commands;
  /** Where an earlier Tektu wrote this harness's skills. */
  formerSkills;
  constructor(harnessId, path, env, use = "items") {
    this.harnessId = harnessId;
    this.path = path;
    this.use = use;
    const { alsoFinds = [], commands, formerSkills, roots } = placesOf(harnessId);
    const at = (folder) => resolve(folder.under === "user-home" ? userHome(env) : path, folder.path);
    this.roots = new Map(Object.entries(roots).map(([id, folder]) => [id, at(folder)]));
    const leadsTo = ({ under }) => use === "items" || under === "harness-home";
    const skills = [Object.values(roots)[0], ...alsoFinds].filter(leadsTo).map(at);
    this.skills = use === "items" ? skills : [path, ...skills];
    this.commands = commands !== void 0 && leadsTo(commands) ? [at(commands)] : [];
    this.formerSkills = formerSkills && at(formerSkills);
    this.isUsual = path === usualHome(harnessId, env);
    this.key = this.isUsual ? harnessId : `${harnessId}@${hashOf(path)}`;
  }
  /** Where Tektu writes skills here, by the id that plans have for it. */
  get writesSkills() {
    const [[root, folder]] = [...this.roots];
    return { root, in: folder };
  }
  static usual(harnessId, env) {
    return new HarnessFolder(harnessId, usualHome(harnessId, env), env);
  }
}
const hashOf = (path) => createHash("sha256").update(path).digest("hex").slice(0, 12);
const harnessesOf = (folders) => [
  ...new Set(folders.map(({ harnessId }) => harnessId))
];
const recordsFolder = (tektuFolder) => join(tektuFolder, "manifests");
async function everyRecordsFolder(tektuFolder) {
  const folder = recordsFolder(tektuFolder);
  try {
    const all = await readdir(folder, { withFileTypes: true });
    return all.filter((its) => its.isDirectory()).map(({ name }) => join(folder, name));
  } catch (error) {
    if (errnoOf(error)?.code === "ENOENT")
      return [];
    throw error;
  }
}
const fileKey = ({ root, path }) => `${root}/${path}`;
const isTektuOwned = ({ path }) => (path.split("/")[0] ?? "").startsWith("tektu-");
const isAsWritten = (entry, hash) => entry.contentHash === hash || entry.pendingHash === hash;
class FileList {
  path;
  harnessId;
  constructor(path, harnessId) {
    this.path = path;
    this.harnessId = harnessId;
  }
  /** Empty before the first sync. */
  async read() {
    try {
      const parsed = JSON.parse(await readFile(this.path, "utf8"));
      return Array.isArray(parsed.files) ? parsed.files : [];
    } catch (error) {
      if (errnoOf(error)?.code === "ENOENT")
        return [];
      throw error;
    }
  }
  save(entries) {
    const byKey = new Map([...entries].map((entry) => [fileKey(entry), entry]));
    const files = [...byKey.values()].sort((one, other) => fileKey(one) < fileKey(other) ? -1 : 1);
    if (files.length === 0)
      return rm(this.path, { force: true });
    const text = JSON.stringify({ harnessId: this.harnessId, files }, null, 2);
    return writeAtomically(this.path, `${text}
`, 384);
  }
}
class HarnessManifest {
  /** The files that a plan has the text of: all that a CLI older than {@link folderFiles} knows. */
  texts;
  /** The other files in skills' folders, apart: an older CLI takes away what its plan does not name. */
  folderFiles;
  /**
   * What only others have in this folder of skills, by a link. Once the person undoes that, it is in here
   * still, and no other list may name it any more.
   */
  others;
  /**
   * The same two of a folder that was the harness's before. An older CLI on the machine still writes
   * there, and knows no other lists.
   */
  former;
  /** Held by the one CLI that changes this harness's files, in whichever folder. */
  lock;
  /** `key` names the lists of one of the harness's folders; the usual one has the harness's name. */
  constructor(records, harnessId, { hasMoved = false, key = harnessId } = {}) {
    const list = (name) => new FileList(join(records, `${name}.json`), harnessId);
    const [texts, folderFiles] = [list(harnessId), list(`${harnessId}.folders`)];
    const own = hasMoved ? `${key}.own` : key;
    this.texts = list(own);
    this.folderFiles = list(`${own}.folders`);
    this.others = list(`${own}.others`);
    this.former = hasMoved ? [
      { from: folderFiles, to: this.folderFiles },
      { from: texts, to: this.texts }
    ] : [];
    this.lock = join(records, `${harnessId}.json.lock`);
  }
  static of(records, { formerSkills, harnessId, key }) {
    return new HarnessManifest(records, harnessId, { hasMoved: formerSkills !== void 0, key });
  }
  async read() {
    const { folderFiles, texts } = await this.#lists();
    return [...texts, ...folderFiles];
  }
  /** Whether nothing of Tektu's is in the folder, for whichever harness. */
  async isEmpty() {
    return (await this.read()).length === 0 && (await this.others.read()).length === 0;
  }
  /**
   * What is in each list, with each file in the one that `plan` has it in. What Tektu wrote in a
   * skill's folder may be the skill's own file from now on, or the other way round.
   */
  async readFor(plan) {
    const { folderFiles, texts } = await this.#lists();
    const [toFolders, staying] = parted(texts, plan.folderFiles ?? []);
    const [toTexts, left] = parted(folderFiles, plan.files);
    return { texts: [...staying, ...toTexts], folderFiles: [...left, ...toFolders] };
  }
  /** Keep each file in the list that `plan` has it in. */
  async follow(plan) {
    const [before, now] = [await this.#lists(), await this.readFor(plan)];
    const [, arrived] = parted(now.texts, before.texts);
    if (arrived.length === 0 && now.texts.length === before.texts.length)
      return;
    await this.texts.save([...before.texts, ...arrived]);
    await this.folderFiles.save(now.folderFiles);
    await this.texts.save(now.texts);
  }
  /**
   * Have the lists say what is `there` now in the folders that these `roots` name: what this harness's
   * files hold, and what only others have there.
   */
  async agree(there, roots) {
    const now = new Map(there.map((entry) => [fileKey(entry), entry]));
    for (const list of [this.texts, this.folderFiles]) {
      const before = await list.read();
      const its = before.map((entry) => {
        const is = now.get(fileKey(entry));
        const isSame = is === void 0 || is.contentHash === entry.contentHash;
        return isSame ? entry : { ...is, itemId: entry.itemId };
      });
      if (its.some((entry, at) => entry !== before[at]))
        await list.save(its);
    }
    const own = new Set((await this.read()).map(fileKey));
    const elsewhere = (await this.others.read()).filter(({ root }) => !roots.has(root));
    await this.others.save([...elsewhere, ...there.filter((entry) => !own.has(fileKey(entry)))]);
  }
  /** A file in both is as the texts say: an older CLI knows no other list, and wrote it last. */
  async #lists() {
    const texts = await this.texts.read();
    const [, folderFiles] = parted(await this.folderFiles.read(), texts);
    return { texts, folderFiles };
  }
}
function parted(entries, places) {
  const named = new Set(places.map(fileKey));
  const isNamed = (entry) => named.has(fileKey(entry));
  return [entries.filter(isNamed), entries.filter((entry) => !isNamed(entry))];
}
const isKnown = ({ harness, use }) => HARNESS_IDS.includes(harness) && FolderUseSchema.options.includes(use);
class KeptFolders {
  #path;
  constructor(tektuFolder) {
    this.#path = join(tektuFolder, "folders.json");
  }
  async read() {
    return JSON.parse(await readUnlessMissing(this.#path) ?? "[]");
  }
  /** Have the list be what `next` makes of it, while no other CLI does the same. */
  async change(next) {
    await alone(`${this.#path}.lock`, async () => {
      const folders = await next(await this.read());
      await writeAtomically(this.#path, `${JSON.stringify(folders, null, 2)}
`, 384);
    });
  }
}
async function readUnlessMissing(path) {
  try {
    return await readFile(path, "utf8");
  } catch (error) {
    if (errnoOf(error)?.code === "ENOENT")
      return void 0;
    throw error;
  }
}
const COMMAND = ".md";
class NotForTektu extends Error {
}
async function skillsIn(folder) {
  const shown = await shownIn(folder);
  return thoseThat(isSkill, folder, shown.map(({ name }) => ({ path: name, name })));
}
async function commandsIn(folder) {
  const commands = [];
  const folders = [""];
  for (const below of folders) {
    for (const entry of await shownIn(join(folder, below))) {
      const path = pathIn$1(below, entry.name);
      if (entry.isDirectory())
        folders.push(path);
      else if (path.endsWith(COMMAND)) {
        commands.push({ path, name: path.slice(0, -COMMAND.length).replaceAll("/", ":") });
      }
    }
  }
  return thoseThat(isCommand$1, folder, commands);
}
const isSkill = (folder) => stat(join(folder, SKILL_TEXT)).then((text) => text.isFile(), () => false);
const isCommand$1 = (path) => stat(path).then((file) => file.isFile(), () => false);
const shownIn = async (folder) => (await readdir(folder, { withFileTypes: true }).catch(unlessMissing) ?? []).filter(({ name }) => !name.startsWith("."));
async function thoseThat(are, folder, named) {
  const passes = await Promise.all(named.map(({ path }) => are(join(folder, path))));
  return named.filter((_each, at) => passes[at]);
}
async function whatIsAt(path) {
  try {
    return (await stat(path)).isDirectory() ? await skillIn(path) : await commandAt(path);
  } catch (error) {
    if (error instanceof NotForTektu)
      return { problem: error.message };
    const code = errnoOf(error)?.code;
    if (code === void 0)
      throw error;
    if (!await isSkill(path) && !await isCommand$1(path))
      return void 0;
    return { problem: `It could not be read (${code}).` };
  }
}
async function commandAt(path) {
  const name = basename(path);
  acceptable(name, await stat(path));
  return { text: textOf(await readFile(path), name), files: [] };
}
async function skillIn(folder) {
  let text = "";
  const files = [];
  for (const [path, { mode }] of await filesUnder(folder)) {
    const bytes = await readFile(join(folder, path));
    if (path === SKILL_TEXT) {
      text = textOf(bytes, path);
      continue;
    }
    const runs = (mode & 64) !== 0 || isProgram(bytes);
    const file = { path, contentHash: contentHash(bytes), bytes: bytes.length };
    files.push(runs ? { ...file, executable: true } : file);
  }
  const [issue] = files.length === 0 ? [] : SkillFilesSchema.safeParse(files).error?.issues ?? [];
  if (issue !== void 0)
    throw new NotForTektu(`Tektu cannot hold it: ${issue.message}.`);
  return { text, files };
}
async function filesUnder(top) {
  const files = /* @__PURE__ */ new Map();
  const folders = [""];
  for (const folder of folders) {
    for (const name of await readdir(join(top, folder))) {
      const path = pathIn$1(folder, name);
      if (name === "node_modules") {
        throw new NotForTektu(`It has installed packages (${path}), which Tektu does not hold.`);
      }
      if (isLeftBehind(name))
        continue;
      const there = await lstat(join(top, path));
      if (there.isDirectory())
        folders.push(path);
      else
        files.set(path, acceptable(path, there));
      if (files.size > SKILL_FILE_LIMITS.files + 1) {
        throw new NotForTektu(`It has more than ${String(SKILL_FILE_LIMITS.files)} files.`);
      }
    }
  }
  return new Map([...files].sort(([one], [other]) => one < other ? -1 : 1));
}
function acceptable(path, file) {
  if (!file.isFile())
    throw new NotForTektu(`${path} is a link or another special file.`);
  if (file.size > SKILL_FILE_LIMITS.fileBytes) {
    throw new NotForTektu(`${path} is larger than 1 MiB.`);
  }
  if (mayBeSecret(path)) {
    throw new NotForTektu(`${path} may hold a secret, which does not belong in a skill.`);
  }
  return file;
}
function textOf(bytes, name) {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch (error) {
    throw new NotForTektu(`Its ${name} is not text.`, { cause: error });
  }
}
function unlessMissing(error) {
  if (!["ENOENT", "ENOTDIR"].includes(errnoOf(error)?.code ?? ""))
    throw error;
}
const ALIKE_LIMIT = 8;
async function namedInSettings({ harnessId, path }, env) {
  const names = namesFoldersIn(harnessId);
  if (names === void 0)
    return [];
  const { files, fromItsFolder, inSettings } = names;
  const settings = await Promise.all(files.map((file) => settingsAt(join(path, file))));
  const named = settings.flatMap((its) => stringsOf(inSettings(its)));
  return pathsOf(named, env, fromItsFolder && path);
}
function namedInVariable(harnessId, env) {
  const variable = namesFoldersIn(harnessId)?.variable;
  const named = (variable === void 0 ? void 0 : env[variable]) ?? "";
  return pathsOf(named.split(",").map((each) => each.trim()), env);
}
async function lookAlikes(harnessId, env) {
  const usual = usualHome(harnessId, env);
  const [beside, name] = [dirname(usual), basename(usual)];
  const alike = (await readdir(beside).catch(() => [])).filter((other) => other.startsWith(name) && /^[-_. ]/u.test(other.slice(name.length))).map((other) => join(beside, other));
  const having = [];
  for (const path of alike.sort()) {
    if (having.length === ALIKE_LIMIT)
      break;
    if (await isItsOwn(new HarnessFolder(harnessId, path, env)))
      having.push(path);
  }
  return having;
}
async function isItsOwn({ harnessId, path, skills }) {
  const files = await readdir(path).catch(() => []);
  if (files.some((file) => marksOf(harnessId).includes(file)))
    return true;
  return (await skillsIn(skills[0]).catch(() => [])).length > 0;
}
const pathsOf = (named, env, from) => named.flatMap((path) => {
  if (path === "")
    return [];
  if (path.startsWith("~/") || isAbsolute(path))
    return [absolute(path, env)];
  return from === void 0 ? [] : [resolve(from, path)];
});
const stringsOf = (value) => Array.isArray(value) ? value.filter((each) => typeof each === "string") : [];
const isUsable = ({ problem, real }) => real !== void 0 && problem === void 0;
const isWorkedIn = (known) => isUsable(known) && known.origin !== "alike";
const isForItems = (known) => isUsable(known) && known.folder.use === "items";
async function knownFolders(candidates, here) {
  const { env } = here;
  const all = [];
  const own = { homes: await namesOf$4(userHome(env)), tektus: await namesOf$4(here.tektuFolder) };
  const meet = (candidate) => met(all, candidate, { env, ...own });
  for (const candidate of candidates)
    await meet(candidate);
  const inUse = all.filter(isForItems).map(({ folder }) => folder);
  for (const its of inUse) {
    for (const path of await namedInSettings(its, env)) {
      const folder = new HarnessFolder(its.harnessId, path, env, "skills");
      await meet({ folder, origin: "settings", namedBy: [its.key] });
    }
  }
  for (const id of harnessesOf(inUse)) {
    for (const path of await lookAlikes(id, env)) {
      const folder = new HarnessFolder(id, path, env, "none");
      await meet({ folder, origin: "alike" });
    }
  }
  const known = HARNESS_IDS.flatMap((id) => foldersOf$1(id, all, here));
  const inWork = await withSharing(known.filter(isWorkedIn).map(({ folder }) => folder));
  const sharing = new Map(inWork.map(({ folder, sharesWith }) => [folder, sharesWith]));
  return known.map((each) => ({ ...each, sharesWith: sharing.get(each.folder) ?? [] }));
}
async function met(all, { folder, namedBy = [], origin }, own) {
  const real = await folderAt(folder.path);
  const there = all.filter((each) => real !== void 0 && each.real === real);
  const same = [...there, ...all.filter((each) => each.folder.path === folder.path)].find((each) => each.folder.harnessId === folder.harnessId);
  const isNoticed = origin === "settings" || origin === "alike";
  if (same !== void 0 && (origin !== "person" || same.folder.path === folder.path)) {
    const isNamed = origin === "settings" && same.origin === "person" && real !== void 0;
    const its2 = { ...same, namedBy: [...same.namedBy, ...namedBy] };
    all[all.indexOf(same)] = isNamed ? { ...its2, origin } : its2;
    return;
  }
  const its = all.filter((each) => each.folder.harnessId === folder.harnessId);
  if (isNoticed && (real === void 0 || !its.some(isForItems)))
    return;
  if (origin === "settings" && its.some((each) => each.folder.skills.includes(folder.path)))
    return;
  const others = there.filter(isUsable).map((each) => each.folder);
  const mayBeAmiss = origin === "person" || isNoticed;
  const problem = mayBeAmiss ? await problemWith(folder, { ...own, others, real }) : void 0;
  if (isNoticed && problem !== void 0)
    return;
  all.push({ folder, namedBy, origin, real, ...problem === void 0 ? {} : { problem } });
}
async function problemWith({ harnessId, path, use, writesSkills }, { env, homes, others, real = path, tektus }) {
  const its = [path, real];
  if (its.some((each) => homes.some((home) => within(each, home)))) {
    return "It is your home folder, or one that this is in.";
  }
  if (its.some((each) => tektus.some((tektu) => within(tektu, each)))) {
    return "It is Tektu's own folder.";
  }
  const same = others.find((other) => other.harnessId === harnessId);
  if (same !== void 0)
    return `It is ${spoken(same.path, env)} under another name.`;
  const having = others.find((other) => other.use === "items");
  if (use === "items" && having !== void 0) {
    return `${harnessName(having.harnessId)} has your items there.`;
  }
  try {
    for (const each of [path, writesSkills.in])
      await readdir(each).catch(unlessMissing);
    return void 0;
  } catch (error) {
    return `Tektu could not look there (${errnoOf(error)?.code ?? "it says no more"}).`;
  }
}
function foldersOf$1(id, all, here) {
  const its = all.filter(({ folder: folder2 }) => folder2.harnessId === id);
  const known = its.filter(({ origin: origin2, real }) => real !== void 0 || origin2 === "person");
  if (id !== here.harnessId || known.some(({ real }) => real !== void 0))
    return known;
  const { folder, origin } = its.filter((each) => !known.includes(each)).at(-1);
  return [{ folder, namedBy: [], origin, real: folder.path }, ...known];
}
async function withSharing(folders) {
  const roots = await Promise.all(folders.flatMap((folder) => [...folder.roots].map(async ([root, path]) => ({ folder, root, real: await realOf(path) }))));
  return folders.map((folder) => ({
    folder,
    sharesWith: roots.filter((its) => its.folder === folder).flatMap(({ real, root: here }) => roots.filter((other) => other.folder !== folder && other.real === real).map((other) => ({ folder: other.folder, there: other.root, here })))
  }));
}
function sharingWith(harnessId, all) {
  const its = all.filter(({ folder }) => folder.harnessId === harnessId);
  const others = its.flatMap(({ sharesWith }) => sharesWith.map(({ folder }) => folder.harnessId));
  return HARNESS_IDS.filter((id) => id === harnessId || others.includes(id));
}
function inTurns(harnesses, all) {
  const isSharing = (id) => sharingWith(id, all).length > 1;
  const sharing = harnesses.filter(isSharing);
  const others = harnesses.filter((id) => !isSharing(id));
  return [
    sharing.sort((one, other) => goesBefore(one, other) ? -1 : 1),
    ...others.map((id) => [id])
  ];
}
const namesOf$4 = async (path) => [
  path,
  await folderAt(path) ?? path
];
class HarnessFolders {
  target;
  #kept;
  constructor(target) {
    this.target = target;
    this.#kept = new KeptFolders(target.tektuFolder);
  }
  /** The folders that hold the person's items here, the usual one of each harness first. */
  async list() {
    return (await this.known()).filter(isForItems).map(({ folder }) => folder);
  }
  /** Those, and the ones that are only looked in for skills. */
  async searched() {
    return (await this.#usable()).filter(({ use }) => use !== "none");
  }
  /** Where Tektu may list files: every folder here, and each harness's usual one, though that is gone. */
  async listed() {
    const here = await this.#usable();
    const known = new Set(here.map(({ key }) => key));
    const gone = HARNESS_IDS.map((id) => this.#usual(id)).filter(({ key }) => !known.has(key));
    return withSharing([...here, ...gone]);
  }
  /** The harnesses here: each that has a folder, and the one this runs in. */
  async harnesses() {
    return harnessesOf(await this.list());
  }
  /** Every folder that Tektu knows of here, also those that it does nothing with. */
  async known() {
    return this.#standing(await this.#kept.read());
  }
  /** Keep the folders in use here that another run could not tell of, and none that is done with. */
  async note() {
    const kept = await this.#kept.read();
    const next = await this.#noted(kept);
    if (next.length === kept.length && next.every((folder, at) => folder === kept[at]))
      return;
    await this.#kept.change((now) => this.#noted(now));
    for (const harnessId of HARNESS_IDS)
      await rm(this.#formerNote(harnessId), { force: true });
  }
  /** Why Tektu could not do this with a folder, or nothing where it could. */
  async whyNot(chosen) {
    const known = await this.#standing(this.#withChosen(await this.#kept.read(), chosen));
    const path = this.#pathOf(chosen);
    return known.find(({ folder }) => folder.harnessId === chosen.harness && folder.path === path)?.problem;
  }
  /** Do with these folders what the person chose, from the next sync on. */
  async choose(chosen) {
    if (chosen.length === 0)
      return;
    await this.#kept.change((kept) => Promise.resolve(chosen.reduce((all, each) => this.#withChosen(all, each), kept)));
  }
  #withChosen(kept, chosen) {
    const { harness, use } = chosen;
    const path = this.#pathOf(chosen);
    if (path === this.#usual(harness).path)
      return kept;
    const its = kept.find((each) => isAt(each, harness, path));
    if (its === void 0)
      return [...kept, { harness, path, use }];
    return kept.map((each) => each === its ? { ...its, use } : each);
  }
  #pathOf = ({ path }) => absolute(path, this.target.env);
  async #usable() {
    return (await this.known()).filter(isUsable).map(({ folder }) => folder);
  }
  /** What is to be kept, of what is and of what this run finds. */
  async #noted(kept) {
    const found = await this.#found();
    const known = await this.#standing(kept);
    const isNamed = (each) => known.some(({ folder, origin }) => origin === "settings" && isOf(each, folder));
    const staying = [];
    for (const each of kept) {
      const its = found.find(({ harness, path }) => isAt(each, harness, path));
      const goesOn = its !== void 0 && each.use === "none" && !each.noticed;
      const next = goesOn ? { ...each, noticed: its.noticed } : each;
      if (isNamed(each) || !await this.#isDone(next))
        staying.push(next);
    }
    const there = (await this.#standing(staying)).filter((each) => each.origin !== "usual" && isUsable(each));
    const isNew = (each) => there.some(({ folder }) => isOf(each, folder)) && !staying.some(({ harness, path }) => isAt(each, harness, path));
    for (const each of found)
      if (isNew(each))
        staying.push(each);
    return staying;
  }
  /** Whether nothing is left to do: it is gone, or its person wants none of it and Tektu's left it. */
  async #isDone(kept) {
    const { harness, noticed, path, use } = kept;
    if (!isKnown(kept))
      return false;
    if (noticed)
      return await folderAt(path) === void 0;
    if (use !== "none")
      return false;
    const folder = new HarnessFolder(harness, path, this.target.env, use);
    for (const records of await everyRecordsFolder(this.target.tektuFolder)) {
      if (!await HarnessManifest.of(records, folder).isEmpty())
        return false;
    }
    return true;
  }
  /** How each harness's usual folder stands, with what is `kept`, and with what this run finds. */
  async #standing(kept) {
    const others = [...kept.filter(isKnown), ...await this.#found()];
    const candidates = [
      ...HARNESS_IDS.map((id) => ({ folder: this.#usual(id), origin: "usual" })),
      ...others.map(({ harness, noticed, path, use }) => ({
        folder: new HarnessFolder(harness, path, this.target.env, use),
        origin: noticed === true ? "chat" : noticed ?? "person"
      }))
    ];
    return knownFolders(candidates, this.target);
  }
  /** What this run or an earlier CLI's note tells of, and another run may not. */
  async #found() {
    const found = [];
    for (const harness of HARNESS_IDS) {
      for (const path of [await this.#formerly(harness), this.#now(harness)]) {
        if (path !== void 0)
          found.push({ harness, path, use: "items", noticed: true });
      }
      for (const path of namedInVariable(harness, this.target.env)) {
        found.push({ harness, path, use: "skills", noticed: "settings" });
      }
    }
    return found;
  }
  /** Where this run finds that a harness is now, if anything says so. */
  #now(harnessId) {
    const { env, harnessId: running } = this.target;
    const moved = movedHome(harnessId, env);
    return moved ?? (harnessId === running ? homeOfPlugin(harnessId, env) : void 0);
  }
  /** Where an earlier CLI noted that a harness is. */
  async #formerly(harnessId) {
    return (await readUnlessMissing(this.#formerNote(harnessId)))?.trim();
  }
  #formerNote(harnessId) {
    return join(this.target.tektuFolder, "homes", harnessId);
  }
  #usual(harnessId) {
    return HarnessFolder.usual(harnessId, this.target.env);
  }
}
const isAt = (kept, harness, path) => kept.harness === harness && kept.path === path;
const isOf = (kept, { harnessId, path }) => isAt(kept, harnessId, path);
const SLOW_DOWN_MS = 5e3;
class NotSignedIn extends Error {
  /** Skills of theirs that some harness here lacks, which needs no account to change. */
  unshared;
  constructor({ ended = false, unshared = [], ...options } = {}) {
    super(ended ? "Tektu is signed out on this machine: you signed it out in your Tektu Account, or its sign-in expired" : "Tektu is not signed in on this machine", options);
    this.unshared = unshared;
  }
}
const isOver = (error) => error instanceof ServerRefusal && (error.status === 401 || error.code === "invalid_grant");
class MachineSignIn {
  target;
  #renewing;
  constructor(target) {
    this.target = target;
  }
  /** The sign-in this machine has, taking over a harness's own the first time. */
  async current() {
    const kept = await this.#read();
    if (kept !== void 0)
      return kept;
    const nothingToTake = (await this.#harnessesOwn()).length === 0;
    return nothingToTake ? this.#read() : this.#alone(() => this.#takeOver());
  }
  /** What is kept here, without asking the server. */
  async known() {
    return await this.#read() ?? (await this.#harnessesOwn())[0]?.tokens;
  }
  /** Do `work` unless this machine is signed out by then; signing it out waits for that. */
  async whileSignedIn(work) {
    if (await this.known() === void 0)
      return;
    await this.#alone(async () => {
      if (await this.known() !== void 0)
        await work();
    });
  }
  /** Start signing in: the page to continue on, and the code it shows. */
  async start() {
    const code = await this.target.api.askForCode(await this.#described());
    return { page: code.page, userCode: code.userCode, finish: () => this.#finish(code) };
  }
  /**
   * Do `work` with a token the server takes: renewed when it is over, and once more after saying
   * which harnesses are here when the server does not know one.
   */
  async use(work) {
    const kept = await this.current();
    if (kept === void 0)
      throw new NotSignedIn();
    try {
      return await this.#connected(kept.accessToken, work);
    } catch (error) {
      if (!isOver(error))
        throw error;
    }
    this.#renewing ??= this.#alone(() => this.#renew(kept)).finally(() => this.#renewing = void 0);
    const { accessToken } = await this.#renewing;
    return this.#connected(accessToken, work);
  }
  /**
   * Sign this machine out: here for certain, and on the server when it answers. Nothing when
   * nobody was signed in; `untold` is why the server does not know.
   */
  async end() {
    if (await this.known() === void 0)
      return void 0;
    return this.#alone(() => this.#end());
  }
  async #end() {
    const { api, store } = this.target;
    const machines = await this.#read();
    const all = [
      ...machines === void 0 ? [] : [{ account: this.#account, tokens: machines, client: MACHINE_CLIENT_ID }],
      ...(await this.#harnessesOwn()).map((own) => ({ ...own, client: HARNESS_CLIENT_ID }))
    ];
    if (all.length === 0)
      return void 0;
    let untold;
    for (const { account, tokens, client } of all) {
      await api.revoke(tokens.refreshToken, client).catch((error) => untold = error);
      await store.remove(account);
    }
    return untold === void 0 ? {} : { untold };
  }
  /** The name its tokens are kept under. A harness's own had the harness's id behind it. */
  get #account() {
    return this.target.server.host;
  }
  /** One chat's CLI at a time: a sign-in renews and is taken over once, not by each. */
  #alone(work) {
    return alone(join(this.target.tektuFolder, "sign-in.lock"), work);
  }
  #read() {
    return this.target.store.read(this.#account);
  }
  async #described() {
    const { machineLabel, tektuFolder } = this.target;
    return {
      label: machineLabel,
      machineId: await machineId(tektuFolder),
      harnesses: await new HarnessFolders(this.target).harnesses()
    };
  }
  async #finish(code) {
    const { api, store } = this.target;
    const over = Date.now() + code.expiresInMs;
    let interval = code.intervalMs;
    while (Date.now() + interval < over) {
      await setTimeout$1(interval);
      try {
        const tokens = await api.redeemCode(code.deviceCode);
        await store.write(this.#account, tokens);
        return tokens;
      } catch (error) {
        if (error instanceof ServerUnreachable)
          continue;
        if (!(error instanceof ServerRefusal))
          throw error;
        if (error.code === "expired_token")
          return void 0;
        if (error.code === "slow_down")
          interval += SLOW_DOWN_MS;
        else if (error.code !== "authorization_pending")
          throw error;
      }
    }
    return void 0;
  }
  async #connected(accessToken, work) {
    try {
      return await work(accessToken);
    } catch (error) {
      const unknown = error instanceof ServerRefusal && error.code === "installation_not_found";
      if (!unknown)
        throw error;
    }
    const { harnesses } = await this.#described();
    await this.target.api.connect(accessToken, harnesses);
    return work(accessToken);
  }
  /** The sign-in after `was`: another chat's CLI may have renewed it already. */
  async #renew(was) {
    const { api, store } = this.target;
    const now = await this.#read();
    if (now !== void 0 && now.accessToken !== was.accessToken)
      return now;
    try {
      const tokens = renewed(await api.renew(was.refreshToken), was);
      await store.write(this.#account, tokens);
      return tokens;
    } catch (error) {
      if (!isOver(error))
        throw error;
      await store.remove(this.#account);
      throw new NotSignedIn({ ended: true, cause: error });
    }
  }
  /** The sign-ins harnesses had for themselves, that of the one this runs in first. */
  async #harnessesOwn() {
    const { harnessId, store } = this.target;
    const kept = await Promise.all([harnessId, ...HARNESS_IDS.filter((id) => id !== harnessId)].map(async (id) => {
      const account = `${this.#account}/${id}`;
      return { account, tokens: await store.read(account) };
    }));
    return kept.filter((each) => each.tokens !== void 0);
  }
  async #takeOver() {
    const { api, store } = this.target;
    const taken = await this.#read();
    if (taken !== void 0)
      return taken;
    const own = await this.#harnessesOwn();
    for (const each of own) {
      const machines = await this.#exchange(each);
      if (machines === void 0)
        continue;
      await store.write(this.#account, machines);
      for (const { account, tokens } of own) {
        if (account !== each.account) {
          await api.revoke(tokens.refreshToken, HARNESS_CLIENT_ID).catch(() => void 0);
        }
        await store.remove(account);
      }
      return machines;
    }
    return void 0;
  }
  /** The machine's sign-in for a harness's own, or nothing when that one is over. */
  async #exchange({ account, tokens }) {
    const { api, store } = this.target;
    try {
      const live = renewed(await api.renew(tokens.refreshToken, HARNESS_CLIENT_ID), tokens);
      await store.write(account, live);
      return renewed(await api.takeOver(live.accessToken, await this.#described()), live);
    } catch (error) {
      if (!isOver(error))
        throw error;
      await store.remove(account);
      return void 0;
    }
  }
}
class TerminalCommand {
  layout;
  #path;
  constructor(layout) {
    this.layout = layout;
    this.#path = join(layout.env.HOME ?? homedir(), ".local", "bin", "tektu");
  }
  /** Have it start this harness's CLI, unless something else is there. */
  async keep() {
    if (this.layout.platform === "win32")
      return;
    const now = await this.#leadsTo();
    const launcher = this.layout.launcherPath();
    if (now === void 0)
      await this.#make(launcher);
    else if (now !== launcher && this.#isOurs(now))
      await this.#replace(launcher);
  }
  async remove() {
    if (this.#isOurs(await this.#leadsTo()))
      await rm(this.#path);
  }
  /**
   * What a person types to run this CLI: `tektu` where a terminal finds this one by it, or this
   * one's path. They may type a secret next, so any doubt is a no.
   */
  async word() {
    const found = await this.#firstInTerminal() === this.#path && this.#isOurs(await this.#leadsTo().catch(() => void 0));
    return found ? "tektu" : this.layout.command;
  }
  /** Another Tektu server's CLI may make its own at the same time; the first one stays. */
  async #make(launcher) {
    await mkdir(dirname(this.#path), { recursive: true });
    await symlink(launcher, this.#path).catch((error) => {
      if (errnoOf(error)?.code !== "EEXIST")
        throw error;
    });
  }
  async #replace(launcher) {
    const temporary = `${this.#path}-${randomBytes(6).toString("hex")}`;
    await symlink(launcher, temporary);
    try {
      if (this.#isOurs(await this.#leadsTo()))
        await rename(temporary, this.#path);
    } finally {
      await rm(temporary, { force: true });
    }
  }
  /** The file a terminal runs for `tektu`: the first of that name on its `PATH`. */
  async #firstInTerminal() {
    for (const folder of (this.layout.env.PATH ?? "").split(delimiter)) {
      const file = join(folder, "tektu");
      const runs = await access(file, constants.X_OK).then(() => true, () => false);
      if (runs)
        return file;
    }
    return void 0;
  }
  #isOurs(target) {
    return HARNESS_IDS.some((harnessId) => target === this.layout.launcherPath(harnessId));
  }
  /** Where the link leads, `""` for a file that is no link, or nothing where there is none. */
  async #leadsTo() {
    try {
      return await readlink(this.#path);
    } catch (error) {
      const { code } = error;
      if (code === "ENOENT")
        return void 0;
      if (code === "EINVAL")
        return "";
      throw error;
    }
  }
}
function ownPluginBuild() {
  try {
    return readPluginBuild(readFileSync(new URL(PLUGIN_BUILD_FILE, import.meta.url), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT")
      return void 0;
    throw error;
  }
}
class SyncRecord {
  path;
  now;
  constructor(path, now = Date.now) {
    this.path = path;
    this.now = now;
  }
  tried() {
    return this.#note(() => ({}));
  }
  synced(keptFiles, outdatedPluginSince) {
    return this.#note((now) => ({ lastSyncAt: now, keptFiles, outdatedPluginSince }));
  }
  /** Whether `chat` has not failed to sync before. Codex starts one again each time it compacts it. */
  async firstFailureIn(chat) {
    if ((await this.#read())?.toldIn === chat)
      return false;
    await this.#note(() => ({ toldIn: chat }));
    return true;
  }
  /** Start again: the machine is set up anew. */
  async forget() {
    await rm(this.path, { force: true });
  }
  /** How the machine stands as far as it can tell, or nothing before its first sync. */
  async health() {
    const kept = await this.#read();
    if (kept === void 0)
      return void 0;
    return machineHealth({
      setUpAt: kept.firstTryAt,
      lastSyncAt: kept.lastSyncAt,
      lastSeenAt: kept.lastTryAt,
      holdsLatest: kept.lastSyncAt === kept.lastTryAt,
      keptFiles: kept.keptFiles,
      outdatedPluginSince: kept.outdatedPluginSince
    }, this.now());
  }
  /** A record that is not there, or that something cut short, is none: the next sync writes it. */
  async #read() {
    try {
      return JSON.parse(await readFile(this.path, "utf8"));
    } catch (error) {
      if (error instanceof SyntaxError)
        return void 0;
      if (error.code === "ENOENT")
        return void 0;
      throw error;
    }
  }
  async #note(ended) {
    const now = this.now();
    const first = { firstTryAt: now, keptFiles: 0 };
    const record = {
      ...first,
      ...await this.#read(),
      lastTryAt: now,
      ...ended(now)
    };
    await writeAtomically(this.path, `${JSON.stringify(record, null, 2)}
`, 384);
  }
}
const EMPTY_SECRETS = {
  read: async () => void 0,
  write: async () => void 0,
  remove: async () => void 0
};
function defaultProcessIO() {
  return {
    stdout: process.stdout,
    stderr: process.stderr,
    stdin: process.stdin,
    stderrIsTTY: process.stderr.isTTY
  };
}
function refusedByKeychain(what, stderr) {
  return (error) => stderr.write(`tektu: the keychain refused ${what} (${error instanceof Error ? error.message : String(error)}); it is kept in an owner-only file under the Tektu folder instead.
`);
}
class CliContext {
  server;
  harnessId;
  tektuFolder;
  store;
  secrets;
  machineLabel;
  env;
  command;
  print;
  io;
  api;
  signIn;
  layout;
  sandbox;
  envResolver;
  gitReader;
  syncRecord;
  /** The folder with the lists of what this Tektu wrote here. */
  records;
  constructor(config) {
    this.server = config.server;
    this.harnessId = config.harnessId;
    this.tektuFolder = config.tektuFolder;
    this.store = config.store;
    this.secrets = config.secrets ?? EMPTY_SECRETS;
    this.machineLabel = config.machineLabel;
    this.env = config.env;
    this.command = config.command;
    this.io = config.io ?? defaultProcessIO();
    this.print = config.print ?? ((line) => this.io.stdout.write(`${line}
`));
    this.api = config.api ?? new TektuApiClient(this.server, void 0, ownPluginBuild());
    this.signIn = config.signIn ?? new MachineSignIn(this);
    this.layout = new HarnessLayout(this);
    this.sandbox = config.sandbox ?? new SandboxGuard(this.env);
    this.envResolver = new EnvironmentResolver(this);
    this.gitReader = config.gitReader ?? new GitSourceReader(this.sandbox);
    this.syncRecord = new SyncRecord(join(this.tektuFolder, "syncs", this.server.host, `${this.harnessId}.json`));
    this.records = join(recordsFolder(this.tektuFolder), this.server.host);
  }
  /** Build a live {@link CliContext} from target server, harness, and environment. */
  static async create(server, harnessId, env, io = defaultProcessIO(), sandbox = new SandboxGuard(env)) {
    const tektuFolder = tektuFolderOf(env);
    const layout = new HarnessLayout({ server, harnessId, tektuFolder, env });
    return new CliContext({
      server,
      harnessId,
      tektuFolder,
      store: await credentialStore(tektuFolder, env, refusedByKeychain("this machine's token", io.stderr)),
      secrets: await secretStore(tektuFolder, env, refusedByKeychain("the secret", io.stderr)),
      machineLabel: env.TEKTU_MACHINE_LABEL ?? hostname(),
      env,
      command: await new TerminalCommand(layout).word(),
      io,
      sandbox
    });
  }
  /** Accept either an instantiated {@link CliContext} or a structural test double. */
  static ensure(input) {
    return input instanceof CliContext ? input : new CliContext(input);
  }
  /** This run for another harness on the machine, or with what it prints going elsewhere. */
  with(changes) {
    return new CliContext({ ...this, ...changes });
  }
}
const HOOK_RETRY = "The skills already on this machine still work; the next chat tries again.";
const KEPT_UNDER_TEKTU_FOLDER = {
  login: "this machine's sign-in",
  logout: "this machine's sign-in",
  sync: "what it synced",
  "env set": "your secrets",
  "env unset": "your secrets",
  call: "this machine's sign-in",
  "source read": "the repository it reads, for as long as it reads it"
};
function scopeWords(scope, machineLabel, harnessId) {
  if (scope === "user")
    return "Everywhere";
  return scope === "machine" ? `On ${machineLabel}` : `${machineLabel} · ${harnessName(harnessId)}`;
}
function fail(message, code = 1, stderr = process.stderr) {
  stderr.write(`tektu: ${message}
`);
  return code;
}
const orInTheNextChat = (where, interactive) => where.hook ? HOOK_RETRY : interactive;
const busyWait = (error) => error instanceof ServerRefusal && error.retryAfterSeconds !== void 0 && error.retryAfterSeconds > 0 ? `Wait ${counted(error.retryAfterSeconds, "second")}, then run this again.` : "Wait a minute, then run this again.";
const FAILURES = {
  unreachable: {
    what: (error) => error.message,
    next: (_error, where) => orInTheNextChat(where, "Check that it is running and that this machine can reach it, then run this again.")
  },
  "not-signed-in": {
    what: (error) => error.message,
    next: (error, where) => {
      const { unshared } = error;
      const { command, harness, hook } = where;
      const signIn = hook ? `To sign in, type \`${openCommand(harness)}\`.` : `To sign in, run \`${command} login\`.`;
      if (unshared.length === 0)
        return signIn;
      return `${signIn} To have your ${counted(unshared.length, "skill")} in every harness on this machine without an account, ${hook ? `type \`${shareCommand(harness)}\`` : `run \`${command} share\``}.`;
    }
  },
  "not-admitted": {
    what: (_error, server) => `that account may not use ${server}`,
    next: (_error, where) => `To use another one, run \`${where.command} login\` again.`
  },
  busy: {
    what: (_error, server) => `${server} is getting too many requests`,
    next: (error, where) => orInTheNextChat(where, busyWait(error))
  },
  "server-failed": {
    what: (error, server) => `${server} failed while answering (HTTP ${String(error.status)})`,
    next: (_error, where) => orInTheNextChat(where, "Try again in a few minutes; if it goes on, tell whoever runs the server.")
  },
  unreadable: {
    what: (error, server) => error instanceof UnreadableReply ? `${server} sent ${error.what === "plan" ? "a plan" : "an answer"} this Tektu CLI (${CLI_VERSION}) cannot read` : `${server} could not read what this Tektu CLI (${CLI_VERSION}) sent`,
    next: () => "Update the Tektu plugin, then run this again."
  },
  unknown: {
    what: (error, server) => {
      const { status, code } = error;
      return `${server} refused this with the code \`${code}\` (HTTP ${String(status)})`;
    },
    next: () => "If it goes on, update the Tektu plugin or tell whoever runs the server."
  }
};
class ErrorFormatter {
  /** What happened, as a clause following `tektu: ` or `Tektu could not sync: `. */
  whatHappened(error, where) {
    const kind = this.#kindOf(error);
    return kind === void 0 ? error instanceof Error ? error.message : String(error) : FAILURES[kind].what(error, `the Tektu server at ${where.host}`);
  }
  /** One failure, said whole: what happened, then what to do. */
  failureText(error, where) {
    const kind = this.#kindOf(error);
    if (kind === void 0)
      return this.whatHappened(error, where);
    const rule = FAILURES[kind];
    return `${rule.what(error, `the Tektu server at ${where.host}`)}. ${rule.next(error, where)}`;
  }
  /** Explain a sandbox or permission refusal that stopped a command, or `undefined` if unrelated. */
  commandRefusal(error, where) {
    const sandboxed = where.sandbox.inClaudeCode();
    if (error instanceof ServerUnreachable) {
      if (where.sandbox.inCodex()) {
        return `Codex's sandbox blocks the network \`tektu ${where.asked}\` needs to reach the Tektu server at ${where.server.host}. Ask the person to allow network access for this command, then run it again.`;
      }
      if (where.sandbox.shutIn()) {
        return `the Tektu server at ${where.server.host} could not be reached from Claude Code's sandbox: this Node.js cannot go through its proxy, and ${spokenNode(CLI_PROXY_NODE_FLOOR)} or later can. ${RUN_AGAIN_OUTSIDE}`;
      }
      return sandboxed ? `the Tektu server at ${where.server.host} could not be reached from Claude Code's sandbox, which lets commands reach only the domains its settings allow. ${this.#wayOut(where)}` : void 0;
    }
    const refused = this.#refusedAction(error, where);
    if (refused === void 0)
      return void 0;
    if (sandboxed) {
      return `Claude Code's sandbox does not let commands ${refused.what}, ${refused.why}. ${this.#wayOut(where)}`;
    }
    return `this machine does not let the Tektu CLI ${refused.what} (${refused.errno.code ?? "refused"}), ${refused.why}. A sandbox or a security tool is in the way: run this command again outside it.`;
  }
  #kindOf(error) {
    if (error instanceof ServerUnreachable)
      return "unreachable";
    if (error instanceof UnreadableReply)
      return "unreadable";
    if (error instanceof NotSignedIn)
      return "not-signed-in";
    if (!(error instanceof ServerRefusal))
      return void 0;
    const { status, code } = error;
    if (code === "access_denied")
      return "not-admitted";
    if (status === 429)
      return "busy";
    if (status >= 500)
      return "server-failed";
    return code === "invalid_cli_request" ? "unreadable" : "unknown";
  }
  #wayOut(where) {
    const syncs2 = !["logout", "call", "source read"].includes(where.asked);
    const folders = [
      where.tektuFolder,
      ...syncs2 ? where.folders.flatMap(({ roots }) => [...roots.values()]) : []
    ].map((folder) => spoken(folder, where.env));
    const again = where.asked === "sync" ? `${RUN_AGAIN_OUTSIDE} A new chat syncs as well, as it starts.` : RUN_AGAIN_OUTSIDE;
    return `${again} ${sandboxSettings(`\`tektu ${where.asked}\``, { folders, domain: where.server.hostname })}`;
  }
  #refusedAction(error, where) {
    const errno = errnoOf(error);
    if (errno === void 0 || !refusedCall(errno) || errno.path === void 0)
      return void 0;
    const { path } = errno;
    const synced = where.folders.flatMap(({ harnessId, roots }) => [...roots.values()].map((folder2) => ({
      folder: folder2,
      holds: `where Tektu puts what it syncs for ${harnessName(harnessId)}`
    })));
    const folder = within(where.tektuFolder, path) ? {
      folder: where.tektuFolder,
      holds: `where Tektu keeps ${KEPT_UNDER_TEKTU_FOLDER[where.asked]}`
    } : synced.find(({ folder: its }) => within(its, path));
    return folder === void 0 ? void 0 : { what: `write \`${spoken(folder.folder, where.env)}\``, why: folder.holds, errno };
  }
}
const COMMANDS$1 = [
  "sync",
  "login",
  "status",
  "logout",
  "env",
  "run",
  "open",
  "check",
  "call",
  "source",
  "originals",
  "folders",
  "share",
  "unshare",
  "mcp"
];
const FLAGS = {
  server: { type: "string" },
  harness: { type: "string" },
  hook: { type: "boolean" },
  stdin: { type: "boolean" },
  "no-open": { type: "boolean" },
  clean: { type: "boolean" },
  item: { type: "string" },
  profile: { type: "string" },
  "only-find": { type: "boolean" },
  help: { type: "boolean", short: "h" },
  version: { type: "boolean" }
};
const NO_COMMAND = "no command was given.";
const misunderstood = (problem) => ({ kind: "misunderstood", problem });
const isCommand = (word) => COMMANDS$1.includes(word);
const isFlag = (name) => Object.hasOwn(FLAGS, name);
class UsageParser {
  /**
   * The command a command line names: its first word that is one, read even
   * when the rest is not understood, so a refused call still ends as a call.
   */
  commandOf(argv) {
    return argv.find(isCommand);
  }
  /** Parse CLI arguments into a typed invocation or a plain-language refusal. */
  parse(argv) {
    const read2 = this.#tokenize(argv);
    if ("kind" in read2)
      return read2;
    const { words, given } = read2;
    const [command, extra] = words;
    if (given.has("help") || command === "help")
      return { kind: "help" };
    if (given.has("version"))
      return { kind: "version" };
    if (command !== void 0 && !isCommand(command)) {
      return misunderstood(`did not understand \`${command}\`.`);
    }
    const text = (flag) => {
      const value = given.get(flag);
      return typeof value === "string" ? { [flag]: value } : {};
    };
    if (command === "env")
      return this.#envInvocation(read2, text("server"));
    if (given.get("harness") === true)
      return misunderstood("`--harness` needs a value.");
    const target = { ...text("server"), ...text("harness") };
    if (command === void 0) {
      const forCommand = [...given.keys()].some((flag) => !Object.hasOwn(target, flag));
      return forCommand ? misunderstood(NO_COMMAND) : { kind: "list", ...target };
    }
    if (command === "run")
      return this.#runInvocation(read2, target);
    if (command === "check" || command === "call") {
      return this.#itemInvocation(command, words, target);
    }
    if (command === "source")
      return this.#sourceInvocation(words, target);
    if (command === "originals")
      return this.#originalsInvocation(words, target);
    if (command === "folders")
      return this.#foldersInvocation(read2, target);
    if (extra !== void 0)
      return misunderstood(`did not understand \`${extra}\`.`);
    if (given.has("stdin"))
      return misunderstood("`--stdin` goes with `env set`.");
    if (given.has("only-find"))
      return misunderstood("`--only-find` goes with `folders add`.");
    if (command === "open")
      return this.#openInvocation(given, target);
    const stray = ["item", "profile"].find((flag) => given.has(flag));
    if (stray !== void 0)
      return misunderstood(`\`--${stray}\` goes with \`open\`.`);
    const open2 = !given.has("no-open");
    if (command === "login")
      return { kind: "login", open: open2, ...target };
    if (!open2)
      return misunderstood("`--no-open` goes with `open` and `login`.");
    const clean = given.has("clean");
    if (command === "logout")
      return { kind: "logout", clean, ...target };
    if (clean)
      return misunderstood("`--clean` goes with `logout`.");
    if (command === "share" || command === "unshare") {
      return { kind: "share", stop: command === "unshare", ...target };
    }
    return { kind: "command", command, ...target, hook: given.has("hook") };
  }
  /** The help text: every command, flag and variable a person may set, in plain words. */
  helpText(command) {
    return [
      "Tektu keeps the skills and workflows of your active Tektu Profile on this machine,",
      "in the folders your harness reads. A Tektu plugin installs this CLI and runs it when a chat",
      "starts.",
      "",
      `Usage: ${command} [<command>] [flags]`,
      "",
      "With no command, in a terminal, it lists what you have, to turn on and off: the items of your",
      "active Profile, of the project you are in and of each harness or, without an account, your",
      "own skills in every harness on this machine.",
      "",
      "Commands:",
      "  sync                  Bring every harness on this machine up to date with your active",
      "                        Profile.",
      "  login                 Sign this machine in, once for every harness on it: it opens a page",
      "                        in your browser, waits while you continue there, then syncs.",
      "  status                Say whether this machine is signed in, for each harness how it",
      "                        stands and how many files Tektu holds, and what is on in the project",
      "                        you are in. Changes nothing, and answers without a network too.",
      "  check <id>            Run a check on this machine now, as the last sync planned it, or as",
      "                        Tektu has it for the project you are in. Changes nothing. Its exit",
      "                        status is 0 when all of it passes, and 1 when something does not.",
      "  call <id> '<json>'    Run a tool that is on here, in your active Profile or in the project",
      "                        you are in, with its input as one JSON object. It asks Tektu first",
      "                        for the tool at its current version,",
      "                        then runs its command, with no shell, within its time limit, and",
      "                        with the variables and secrets that apply here. It ends as the",
      "                        command ends: 124 when it ran past its limit, and 125 when Tektu",
      "                        refused the call or could not make it.",
      "  source read <request> Read a private repository Tektu asked this machine to read, with",
      "                        this machine's own Git sign-in, and send Tektu only its catalog",
      "                        files. Add a source in the Tektu catalog gives the request.",
      "  share                 Have the skills of your own that one harness here has in every one,",
      "                        as links to your folders. Needs no account and no network.",
      "  unshare               Take those links away. Your skills stay where they are.",
      "  originals             Your own skills and files that Tektu put aside, and where they are.",
      "                        originals restore puts them back.",
      "  folders               The folders that each harness uses on this machine.",
      "  folders add <folder>  Have the harness that --harness names use one more: your items are",
      "                        kept there too. With --only-find, Tektu finds the skills in it, and",
      "                        changes nothing there.",
      "  folders remove <folder>",
      "                        Use it no more. What Tektu wrote there goes.",
      "  logout                Sign this machine out. What was synced stays; with --clean it goes,",
      "                        but for the files you changed.",
      "  env list              The variables and secrets that apply to this harness here: each",
      '                        value, or "secret", where it is set, and what needs it. Reads what',
      "                        the last sync brought; needs no network.",
      "  env set NAME          Keep a secret on this machine, for every harness here. It asks for",
      "                        the value without showing it, or reads standard input with --stdin.",
      "                        A value never goes on the command line. Then it syncs. This command",
      "                        keeps secrets: a variable is set in Tektu's Variables screen, or by",
      "                        asking the model in a chat.",
      "  env unset NAME        Remove a secret kept on this machine, then sync.",
      "  open                  Open the Tektu catalog in your browser and print its URL.",
      "  open --no-open        Print the Tektu catalog URL without opening a browser. login takes",
      "                        --no-open too, and still waits.",
      "  open --item <id>      Open the catalog at an item's page; --profile <id> at a Profile's.",
      "  run -- <command>      Run one command with the variables and secrets that apply here",
      "                        added to its environment. Its exit status and signals pass through.",
      "                        It uses the variables the last sync brought and asks no server:",
      "                        sync first to pick up a change made since.",
      "  mcp                   Offer Tektu in a chat, as an MCP server. The plugin starts it.",
      "  help                  Print this help.",
      "",
      "Flags:",
      "  --server <url>        The Tektu server. Default: TEKTU_SERVER, which a Tektu plugin sets.",
      "  --harness <id>        The harness the files are for:",
      `                        ${HARNESS_CHOICE}.`,
      "                        Default: TEKTU_HARNESS, which a Tektu plugin sets. With env set",
      "                        and env unset it needs no value: the secret is this harness's only.",
      "  --hook                With sync: answer in the form a harness's startup hook reads,",
      "                        and never fail the chat.",
      "  --only-find           With folders add: only find the skills there.",
      "  --stdin               With env set: read the value from standard input.",
      "  --help, -h            Print this help.",
      "  --version             Print this CLI's version.",
      "",
      "Environment variables you may set:",
      "  TEKTU_SERVER          The Tektu server, when --server is not given.",
      "  TEKTU_HARNESS         The harness, when --harness is not given.",
      "  TEKTU_MACHINE_LABEL   The name this machine signs in under. Default: its host name.",
      "  TEKTU_HOME            The folder for Tektu's own files. Default: ~/.tektu",
      "  TEKTU_CREDENTIAL_STORE",
      `                        Set to "file" to keep this machine's sign-in and secrets in`,
      "                        owner-only files instead of the system keychain.",
      `  ${HOME_VARIABLES.join(", ")}`,
      "                        Where that harness keeps its files, when not the default."
    ].join("\n");
  }
  #tokenize(argv) {
    const args = argv.map((arg, at) => arg === "--harness" && /^-/u.test(argv[at + 1] ?? "-") ? "--harness=" : arg);
    const { tokens } = parseArgs({
      args,
      options: FLAGS,
      allowPositionals: true,
      strict: false,
      tokens: true
    });
    const words = [];
    const given = /* @__PURE__ */ new Map();
    const terminator = tokens.findIndex((token) => token.kind === "option-terminator");
    const before = terminator === -1 ? tokens : tokens.slice(0, terminator);
    for (const token of before) {
      if (token.kind === "positional")
        words.push(token.value);
      if (token.kind !== "option")
        continue;
      if (!isFlag(token.name))
        return misunderstood(`did not understand \`${token.rawName}\`.`);
      const takesValue = FLAGS[token.name].type === "string";
      const value = token.inlineValue !== true && token.value?.startsWith("-") ? void 0 : token.value;
      if (token.name === "harness" && (value === void 0 || value === "")) {
        given.set(token.name, true);
        continue;
      }
      if (takesValue && value === void 0) {
        return misunderstood(`\`${token.rawName}\` needs a value.`);
      }
      if (!takesValue && value !== void 0) {
        return misunderstood(`\`${token.rawName}\` takes no value.`);
      }
      given.set(token.name, value ?? true);
    }
    if (terminator === -1)
      return { words, given };
    const after = tokens.slice(terminator + 1).flatMap((token) => token.kind === "positional" ? [token.value] : []);
    return { words, given, after };
  }
  #envInvocation({ words, given }, server) {
    const [, action, name] = words;
    if (action === void 0)
      return misunderstood("`env` needs list, set or unset.");
    if (action !== "list" && action !== "set" && action !== "unset") {
      return misunderstood(`did not understand \`${action}\`.`);
    }
    if (given.has("stdin") && action !== "set") {
      return misunderstood("`--stdin` goes with `env set`.");
    }
    const harness = given.get("harness");
    if (action === "list") {
      if (harness === true)
        return misunderstood("`--harness` needs a value.");
      if (name !== void 0)
        return misunderstood(`did not understand \`${name}\`.`);
      return { kind: "env", action, ...server, ...harness === void 0 ? {} : { harness } };
    }
    const named = typeof harness === "string" && !isHarnessId(harness) ? harness : void 0;
    if (named !== void 0 && name !== void 0) {
      return misunderstood(`\`--harness\` takes ${HARNESS_CHOICE}, or no value at all.`);
    }
    const secret = name ?? named;
    if (secret === void 0)
      return misunderstood(`\`env ${action}\` needs a name.`);
    if (words.length > 3) {
      return misunderstood(`\`env ${action}\` takes a name and nothing after it. A secret's value never goes on the command line: run it with the name alone, and it asks for the value.`);
    }
    return {
      kind: "env",
      action,
      name: secret,
      harnessScope: harness !== void 0,
      stdin: given.has("stdin"),
      ...server,
      ...typeof harness === "string" && isHarnessId(harness) ? { harness } : {}
    };
  }
  #runInvocation({ words, after }, target) {
    const needs = "`run` needs `--` and then the command: run -- <command> [args…]";
    if (words.length > 1)
      return misunderstood(`did not understand \`${words[1]}\`. ${needs}`);
    const [program, ...args] = after ?? [];
    if (program === void 0)
      return misunderstood(needs);
    return { kind: "run", argv: [program, ...args], ...target };
  }
  #sourceInvocation(words, target) {
    const [, action, requestId, extra] = words;
    if (action !== "read" || requestId === void 0) {
      return misunderstood("`source` reads a request Tektu gave: source read <request>");
    }
    if (extra !== void 0)
      return misunderstood(`did not understand \`${extra}\`.`);
    return { kind: "source", requestId, ...target };
  }
  #originalsInvocation(words, target) {
    const [, action, extra] = words;
    const stray = action === "restore" ? extra : action;
    if (stray !== void 0)
      return misunderstood(`did not understand \`${stray}\`.`);
    return { kind: "originals", restore: action === "restore", ...target };
  }
  #foldersInvocation({ given, words }, target) {
    const [, action, path, extra] = words;
    const onlyFind = given.has("only-find");
    if (onlyFind && action !== "add") {
      return misunderstood("`--only-find` goes with `folders add`.");
    }
    if (action === void 0)
      return { kind: "folders", action: "list", ...target };
    if (action !== "add" && action !== "remove") {
      return misunderstood(`did not understand \`${action}\`.`);
    }
    if (path === void 0)
      return misunderstood(`\`folders ${action}\` needs a folder.`);
    if (extra !== void 0)
      return misunderstood(`did not understand \`${extra}\`.`);
    if (action === "remove")
      return { kind: "folders", action, path, ...target };
    if (target.harness === void 0) {
      return misunderstood(`\`folders add\` needs \`--harness\`: ${HARNESS_CHOICE}.`);
    }
    return { kind: "folders", action, path, use: onlyFind ? "skills" : "items", ...target };
  }
  #itemInvocation(command, words, target) {
    const [, itemId, input, extra] = words;
    if (itemId === void 0) {
      return misunderstood(command === "check" ? "`check` needs the check's id." : "`call` needs the tool's id and its input as JSON: call <id> '<json>'");
    }
    if (command === "check") {
      if (input !== void 0)
        return misunderstood(`did not understand \`${input}\`.`);
      return { kind: command, itemId, ...target };
    }
    if (input === void 0) {
      return misunderstood(`\`call\` needs the input as JSON after the id: call ${itemId} '<json>'`);
    }
    if (extra !== void 0) {
      return misunderstood("`call` takes the id and one JSON object: quote the input as one word, call <id> '<json>'");
    }
    return { kind: command, itemId, input, ...target };
  }
  #openInvocation(given, target) {
    const item = given.get("item");
    const profile = given.get("profile");
    if (item !== void 0 && profile !== void 0) {
      return misunderstood("`open` takes one of `--item` and `--profile`.");
    }
    let at;
    if (item !== void 0) {
      const itemId = openAtItem(item);
      if (itemId === void 0) {
        return misunderstood("`--item` takes an item's id, such as me/write-standup.");
      }
      at = { itemId };
    } else if (profile !== void 0) {
      const profileId = openAtProfile(profile);
      if (profileId === void 0) {
        return misunderstood("`--profile` takes a Profile's id, such as prof_….");
      }
      at = { profileId };
    }
    return {
      kind: "open",
      open: !given.has("no-open"),
      ...at === void 0 ? {} : { at },
      ...target
    };
  }
}
class FolderFiles {
  context;
  withinMs;
  #held = /* @__PURE__ */ new Map();
  #turn = Promise.resolve();
  #until;
  constructor(context, withinMs = Number.POSITIVE_INFINITY) {
    this.context = context;
    this.withinMs = withinMs;
  }
  /** The bytes behind these hashes. Harnesses take turns, so that the next one finds them here. */
  async bytesOf(hashes) {
    const mine = this.#turn.catch(() => void 0).then(() => this.#fetch(hashes));
    this.#turn = mine;
    await mine;
    return this.#held;
  }
  async #fetch(hashes) {
    const { api, signIn } = this.context;
    for (; ; ) {
      const lacking = [...new Set(hashes)].filter((hash) => !this.#held.has(hash));
      if (lacking.length === 0)
        return;
      const files = await signIn.use((access2) => api.files(access2, lacking, this.#timeLeft()));
      for (const { base64, contentHash: hash } of files) {
        const bytes = Buffer.from(base64, "base64");
        if (!lacking.includes(hash) || contentHash(bytes) !== hash) {
          throw new UnreadableReply("answer");
        }
        this.#held.set(hash, bytes);
      }
    }
  }
  #timeLeft() {
    this.#until ??= Date.now() + this.withinMs;
    const left = this.#until - Date.now();
    if (left > 0)
      return Math.min(left, FILES_TIMEOUT_MS);
    throw new ServerUnreachable("the files of your skills did not arrive in time");
  }
}
const NOTHING$1 = { kind: "nothing" };
function underRoot(rootDir, path) {
  const segments = path.split("/");
  if (path === "" || path.startsWith("/") || path.includes("\\") || segments.some((segment) => segment === "" || segment === "." || segment === "..")) {
    throw new Error(`refusing a path that could leave its folder: ${path}`);
  }
  const absolute2 = resolve(rootDir, ...segments);
  if (relative(rootDir, absolute2).startsWith("..")) {
    throw new Error(`refusing a path that leaves its folder: ${path}`);
  }
  return absolute2;
}
async function lookAt(rootDir, path) {
  const file = underRoot(rootDir, path);
  const segments = path.split("/");
  try {
    for (let depth = 1; depth < segments.length; depth += 1) {
      const folder = await lstat(join(rootDir, ...segments.slice(0, depth)));
      if (folder.isSymbolicLink())
        return { kind: "link" };
      if (!folder.isDirectory())
        return { kind: "other" };
    }
    const found = await lstat(file);
    if (found.isSymbolicLink())
      return { kind: "link" };
    if (!found.isFile())
      return { kind: "other" };
    const executable = process.platform === "win32" ? void 0 : (found.mode & 64) !== 0;
    return { kind: "file", hash: contentHash(await readFile(file)), executable };
  } catch (error) {
    if (errnoOf(error)?.code === "ENOENT")
      return NOTHING$1;
    throw error;
  }
}
async function isSameFile(rootDir, one, other) {
  const [first, second] = await Promise.all([one, other].map((path) => lstat(underRoot(rootDir, path), { bigint: true }).catch(() => void 0)));
  return first !== void 0 && first.ino === second?.ino && first.dev === second.dev;
}
async function putFile(rootDir, path, was, content, executable = false) {
  if (!await isStill(was, rootDir, path))
    return false;
  const file = underRoot(rootDir, path);
  await mkdir(dirname(file), { recursive: true, mode: 493 });
  const temporary = join(dirname(file), `.tektu-tmp-${randomBytes(6).toString("hex")}`);
  try {
    await writeFile(temporary, content, { mode: executable ? 493 : 420, flag: "wx" });
    if (!await isStill(was, rootDir, path))
      return false;
    await (was.kind === "nothing" ? link : rename)(temporary, file);
    return true;
  } catch (error) {
    if (errnoOf(error)?.code === "EEXIST")
      return false;
    throw error;
  } finally {
    await rm(temporary, { force: true });
  }
}
async function takeFile(rootDir, path, was) {
  if (!await isStill(was, rootDir, path))
    return false;
  await rm(underRoot(rootDir, path), { force: true });
  const segments = path.split("/");
  for (let depth = segments.length - 1; depth >= 1; depth -= 1) {
    try {
      await rmdir(join(rootDir, ...segments.slice(0, depth)));
    } catch (error) {
      const code = errnoOf(error)?.code;
      if (code === "ENOENT")
        continue;
      if (code === "ENOTEMPTY" || code === "EEXIST" || code === "ENOTDIR")
        break;
      throw error;
    }
  }
  return true;
}
async function isStill(was, rootDir, path) {
  const now = await lookAt(rootDir, path);
  if (was.kind !== "file" || now.kind !== "file")
    return was.kind === now.kind;
  return was.hash === now.hash;
}
class Originals {
  target;
  #folder;
  #list;
  constructor(target) {
    this.target = target;
    this.#folder = join(target.tektuFolder, "originals");
    this.#list = join(this.#folder, "list.json");
  }
  /**
   * Move these away from where harnesses find them: all of them, or none where one cannot be.
   *
   * @returns What puts them back.
   */
  putAside(paths, { now = /* @__PURE__ */ new Date(), of = {} } = {}) {
    return this.#alone(async () => {
      const key = await this.#newKey(now);
      const originals = paths.map((from) => ({
        from,
        to: join(this.#folder, key, this.#shortened(from)),
        key,
        ...of
      }));
      const before = await this.#listed();
      await this.#save([...before, ...originals]);
      try {
        await moveAll(originals);
      } catch (error) {
        await this.#save(before);
        throw error;
      }
      return key;
    });
  }
  /** Those that are put aside now. */
  async all() {
    const listed2 = await this.#listed();
    const gone = await Promise.all(listed2.map(({ to }) => isFree$1(to)));
    return listed2.filter((_each, at) => !gone[at]);
  }
  /** The skills among them, the last one first. */
  async skills() {
    const { env } = this.target;
    const skills = /* @__PURE__ */ new Map();
    for (const { from, harnesses, itemId, key, name: said, to } of await this.all()) {
      const name = said ?? (await isSkill(to) ? basename(from) : void 0);
      if (name === void 0)
        continue;
      const folders = [...skills.get(key)?.folders ?? [], spoken(from, env)];
      const at = whenPutAside(key);
      skills.set(key, {
        key,
        name,
        folders,
        at,
        ...itemId && { itemId },
        ...harnesses && { harnesses: [...harnesses] }
      });
    }
    return [...skills.values()].reverse();
  }
  /**
   * Put what was put aside back where it was, all of it or that with these `keys`; but nothing where
   * something else is by now.
   */
  putBack(keys) {
    return this.#settle(keys, async (originals) => {
      for (const { from } of originals) {
        if (await isFree$1(from))
          continue;
        throw new Error(`There is something at ${spoken(from, this.target.env)} already.`);
      }
      await moveAll(originals.map(({ from, to }) => ({ from: to, to: from })));
    });
  }
  /** Delete those with these `keys` for ever, and nothing that is not kept here. */
  purge(keys) {
    return this.#settle(keys, async (originals) => {
      if (!originals.every(({ to }) => pathIn(this.#folder, to))) {
        throw new Error("It is not where Tektu keeps what it put aside.");
      }
      for (const { to } of originals)
        await rm(to, { recursive: true });
    });
  }
  /** Do `work` for what was put aside at once, for all or those with these `keys`, and list the rest. */
  #settle(keys, work) {
    return this.#alone(async () => {
      const all = await this.all();
      const done = [];
      const left = [];
      for (const key of new Set(keys ?? all.map((each) => each.key))) {
        const together = all.filter((each) => each.key === key);
        try {
          await work(together);
          done.push(...together);
          for (const { to } of together)
            await this.#takeAwayEmpty(dirname(to));
        } catch (error) {
          const why = error.message.slice(0, 512);
          left.push(...together.map((original) => ({ original, why })));
        }
      }
      await this.#save(all.filter((each) => !done.includes(each)));
      return { done, left };
    });
  }
  /** Take away `folder` and those it is in, below the one of all originals, while they are empty. */
  async #takeAwayEmpty(folder) {
    for (let at = folder; pathIn(this.#folder, at) !== void 0; at = dirname(at)) {
      try {
        await rmdir(at);
      } catch {
        return;
      }
    }
  }
  /** Names a folder for what is put aside now, whatever else is at the same second. */
  async #newKey(now) {
    const day = now.toISOString().slice(0, 19).replaceAll(":", "-");
    for (let nth = 1; ; nth += 1) {
      const key = nth === 1 ? day : `${day}-${String(nth)}`;
      if (await isFree$1(join(this.#folder, key)))
        return key;
    }
  }
  /** Its path from the person's home, or from the top of its disk. */
  #shortened(folder) {
    const inHome = pathIn(this.target.env.HOME ?? homedir(), folder);
    return inHome ?? folder.slice(parse(folder).root.length);
  }
  #alone(work) {
    return alone(`${this.#list}.lock`, work);
  }
  async #listed() {
    try {
      const listed2 = JSON.parse(await readFile(this.#list, "utf8"));
      return listed2.map((each) => ({ key: topOf(relative(this.#folder, each.to)), ...each }));
    } catch (error) {
      if (errnoOf(error)?.code === "ENOENT")
        return [];
      throw error;
    }
  }
  #save(originals) {
    return writeAtomically(this.#list, `${JSON.stringify(originals, null, 2)}
`, 384);
  }
}
async function moveAll(moves) {
  const moved = [];
  try {
    for (const each of moves) {
      await move(each);
      moved.push(each);
    }
  } catch (error) {
    for (const { from, to } of moved)
      await move({ from: to, to: from });
    throw error;
  }
}
async function move({ from, to }) {
  await mkdir(dirname(to), { recursive: true });
  await rename(from, to);
}
function pathIn(folder, path) {
  const inside = relative(folder, path);
  const isInside = inside !== "" && !inside.startsWith("..") && !isAbsolute(inside);
  return isInside ? inside : void 0;
}
const topOf = (path) => path.split(sep)[0] ?? path;
const whenPutAside = (key) => Date.parse(`${key.slice(0, 10)}T${key.slice(11, 19).replaceAll("-", ":")}Z`) || 0;
const isFree$1 = (path) => lstat(path).then(() => false, (error) => ["ENOENT", "ENOTDIR"].includes(errnoOf(error)?.code ?? ""));
async function heldHere(plan, listed2, folders) {
  const own = await respelled(listed2.own, plan, folders);
  const wrote = await respelled(listed2.wrote, plan, folders);
  const places = new Map([...plan, ...own, ...wrote].map((place) => [fileKey(place), place]));
  const found = /* @__PURE__ */ new Map();
  await inTurn([...places], async ([key, place]) => {
    found.set(key, await lookAt(folders(place), place.path));
  });
  const foundAt = (place) => found.get(fileKey(place)) ?? NOTHING$1;
  const entries = /* @__PURE__ */ new Map();
  for (const entry of [...own, ...wrote]) {
    const [key, was] = [fileKey(entry), foundAt(entry)];
    if (was.kind === "file" && isAsWritten(entry, was.hash)) {
      const { pendingHash: _done, ...its } = entry;
      if (!isThere$1(entries.get(key), was))
        entries.set(key, { ...its, contentHash: was.hash });
    } else if (!entries.has(key) && (was.kind === "file" || own.includes(entry))) {
      entries.set(key, entry);
    }
  }
  return { entries, foundAt };
}
const isThere$1 = (entry, was) => was.kind === "file" && entry?.contentHash === was.hash;
async function inTurn(all, work) {
  const done = [];
  for (const each of all)
    done.push(await work(each));
  return done;
}
async function respelled(manifest, plan, folders) {
  const spelledAlike = (place) => fileKey(place).normalize("NFC").toLowerCase();
  const planned = new Map(plan.map((file) => [spelledAlike(file), file.path]));
  return inTurn(manifest, async (entry) => {
    const path = planned.get(spelledAlike(entry));
    if (path === void 0 || path === entry.path)
      return entry;
    return await isSameFile(folders(entry), entry.path, path) ? { ...entry, path } : entry;
  });
}
const isPut = (step) => step.kind === "write" || step.kind === "replace";
const isAsPlanned = (file, found, entry) => found.hash === file.contentHash && (file.executable === true ? found.executable !== false : found.executable !== true || entry?.executable !== true);
const mayBeOurs = (file, found) => isAsPlanned(file, found) && (file.executable === true || found.executable !== true);
function reconcile(plan, manifest, foundAt, takesTektus = /* @__PURE__ */ new Set()) {
  const known = new Map(manifest.map((entry) => [fileKey(entry), entry]));
  const planned = new Set(plan.map(fileKey));
  const steps = [];
  for (const file of plan) {
    const was = foundAt(file);
    if (!isTektuOwned(file) || was.kind === "link") {
      steps.push({ kind: "conflict", file, reason: "foreign" });
    } else if (was.kind !== "file") {
      steps.push({ kind: "write", file, was: NOTHING$1 });
    } else {
      const entry = known.get(fileKey(file));
      const isPlanned = was.hash === file.contentHash;
      if (entry !== void 0 && !isPlanned && !isAsWritten(entry, was.hash)) {
        steps.push(takesTektus.has(file.itemId) ? { kind: "write", file, was: NOTHING$1, putsAside: true } : { kind: "conflict", file, reason: "edited" });
      } else if (entry === void 0 && !mayBeOurs(file, was)) {
        steps.push({ kind: "conflict", file, reason: "foreign" });
      } else if (!isAsPlanned(file, was, entry)) {
        steps.push({ kind: "replace", file, was });
      }
    }
  }
  for (const entry of manifest) {
    if (planned.has(fileKey(entry)) || !isTektuOwned(entry))
      continue;
    const was = foundAt(entry);
    if (was.kind === "link") {
      steps.push({ kind: "conflict", file: entry, reason: "foreign" });
    } else if (was.kind === "file") {
      if (isAsWritten(entry, was.hash))
        steps.push({ kind: "delete", file: entry, was });
      else {
        steps.push(takesTektus.has(entry.itemId) ? { kind: "delete", file: entry, was: NOTHING$1, putsAside: true } : { kind: "conflict", file: entry, reason: "edited" });
      }
    }
  }
  return steps;
}
async function filesToFetch(plan, files) {
  const { steps } = await stepsToward(plan, files);
  return steps.filter(isPut).flatMap(({ file }) => file.content === void 0 ? [file.contentHash] : []);
}
async function applyPlan(plan, { bytes, putAside, still, ...files }) {
  for (const file of plan) {
    if (file.content !== void 0 && contentHash(file.content) !== file.contentHash) {
      throw new Error(`the plan's ${fileKey(file)} does not match its hash; nothing was written`);
    }
  }
  const { manifest } = files;
  const folders = foldersOf(files);
  const { entries, foundAt, isOthers, steps } = await stepsToward(plan, files);
  const puts = steps.filter(isPut).map((step) => {
    const content = step.file.content ?? bytes.get(step.file.contentHash);
    if (content !== void 0)
      return { ...step, content };
    throw new Error(`${fileKey(step.file)} changed while Tektu synced; the next sync goes on`);
  });
  const intended = new Map(entries);
  for (const { file } of puts) {
    const { root, path, contentHash: pendingHash, itemId } = file;
    const { contentHash: confirmed = pendingHash, executable } = entries.get(fileKey(file)) ?? {};
    const entry = { root, path, contentHash: confirmed, pendingHash, itemId, executable };
    intended.set(fileKey(file), entry);
  }
  await still();
  if (puts.length > 0)
    await manifest.save(intended.values());
  const conflicts = [];
  const counts = { written: 0, deleted: 0 };
  const leave = ({ itemId, path, root }, reason) => conflicts.push({ root, path, reason, itemId });
  const theirs = steps.flatMap((step) => step.kind !== "conflict" && step.putsAside ? [step.file] : []);
  if (theirs.length > 0) {
    await still();
    await putAside(theirs.map((file) => join(folders(file), ...file.path.split("/"))));
  }
  for (const step of steps) {
    if (step.kind === "conflict")
      leave(step.file, step.reason);
    if (step.kind !== "delete")
      continue;
    await still();
    if (await takeFile(folders(step.file), step.file.path, step.was))
      counts.deleted += 1;
    else
      leave(step.file, "edited");
  }
  for (const { content, file, kind, was } of puts) {
    await still();
    if (await putFile(folders(file), file.path, was, content, file.executable))
      counts.written += 1;
    else
      leave(file, kind === "write" ? "foreign" : "edited");
  }
  const left = new Map(conflicts.map((conflict) => [fileKey(conflict), conflict.reason]));
  const asPlanned = plan.filter((file) => !left.has(fileKey(file))).map(({ root, path, contentHash: hash }) => ({ root, path, contentHash: hash }));
  const planned = new Map(plan.map((file) => [fileKey(file), file]));
  const kept = [...entries].flatMap(([key, entry]) => left.get(key) === "edited" || left.has(key) && !planned.has(key) ? [entry] : []);
  const held = asPlanned.filter((file) => !isOthers(file)).map((file) => {
    const { executable, itemId } = planned.get(fileKey(file));
    return { ...file, itemId, executable };
  });
  const others = [...entries.values()].filter(isOthers);
  await still();
  await manifest.save([...held, ...kept, ...others.filter((entry) => planned.has(fileKey(entry)))]);
  const there = [...held, ...others.filter((entry) => isThere$1(entry, foundAt(entry)))];
  return { files: asPlanned, there, conflicts, putAside: theirs, ...counts };
}
async function stepsToward(plan, { manifest, others, rootDirectory, takesTektus, wrote = [] }) {
  const listed2 = { own: await manifest.read(), wrote };
  const { entries, foundAt } = await heldHere(plan, listed2, foldersOf({ rootDirectory }));
  const planned = new Set(plan.map(fileKey));
  const isOthers = (file) => {
    const key = fileKey(file);
    if (!planned.has(key))
      return others?.having.has(key) === true;
    return others?.first.has(key) === true && foundAt(file).kind === "file";
  };
  const isIts = (file) => !isOthers(file);
  const its = [...entries.values()].filter(isIts);
  const steps = reconcile(plan.filter(isIts), its, foundAt, takesTektus);
  return { entries, foundAt, isOthers, steps };
}
const foldersOf = ({ rootDirectory }) => ({ root }) => {
  const folder = rootDirectory(root);
  if (folder === void 0)
    throw new Error(`this harness has no folder named ${root}`);
  return folder;
};
const chosenAs = ({ edits = [] }, which) => new Set(edits.filter(({ choice }) => choice === which).map(({ itemId }) => itemId));
const pathOnDisk = ({ roots }, { path, root }) => join(roots.get(root) ?? root, ...path.split("/"));
function conflictLine({ command }, folder, plan, conflict) {
  const file = pathOnDisk(folder, conflict);
  if (conflict.reason === "foreign")
    return `Left ${file} alone: Tektu did not write it.`;
  if (folder.use !== "items") {
    return `Kept your edit to ${file}. Tektu no longer uses that folder, so the file is yours to keep or delete.`;
  }
  const planned = [...plan.files, ...plan.folderFiles ?? []].some(({ itemId }) => itemId === conflict.itemId);
  return `Kept your edit to ${file}; Tektu will not change it. ` + (planned ? `Which stays, yours or Tektu's? \`${command} open --item ${conflict.itemId}\` asks.` : "Your Profile no longer has its item, so the file is yours to keep or delete.");
}
async function moveFiles(lists, folders, still) {
  const former = await lists.from.read();
  if (former.length === 0)
    return;
  const moving = former.filter(isTektuOwned);
  const known = await lists.to.read();
  const names = new Set(known.map(fileKey));
  await still();
  await lists.to.save([...known, ...moving.filter((entry) => !names.has(fileKey(entry)))]);
  for (const entry of moving) {
    const was = await lookAt(folders.from, entry.path);
    if (was.kind !== "file")
      continue;
    const content = await readFile(join(folders.from, ...entry.path.split("/")));
    await still();
    const moved = await putFile(folders.to, entry.path, NOTHING$1, content, was.executable);
    if (moved || isAsWritten(entry, was.hash))
      await takeFile(folders.from, entry.path, was);
  }
  await still();
  await lists.from.save([]);
}
const NO_FILES = { files: [] };
const WROTE_NOTHING = { texts: [], folderFiles: [] };
class FolderSync {
  context;
  folder;
  sharesWith;
  #manifest;
  constructor(context, folder, sharesWith = []) {
    this.context = context;
    this.folder = folder;
    this.sharesWith = sharesWith;
    this.#manifest = this.#listsOf(folder);
  }
  /** Each file that Tektu holds here for this harness. */
  held() {
    return this.#manifest.read();
  }
  /** What Tektu's lists say of this folder, with each file in the one that `plan` has it in. */
  wrote(plan) {
    return this.#manifest.readFor(plan);
  }
  /** Have the files and the lists of an earlier Tektu where this one has them. */
  async makeReady(plan, still) {
    const { formerSkills: from, skills } = this.folder;
    if (!this.#isForItems)
      return;
    if (from !== void 0) {
      for (const lists of this.#manifest.former) {
        await moveFiles(lists, { from, to: skills[0] }, still);
      }
    }
    await this.#manifest.follow(plan);
  }
  /** The hashes of the files that are to be here and are not. Tektu `wrote` some in other folders. */
  async lacks(plan, wrote) {
    if (!this.#isForItems)
      return [];
    const others = await this.#others();
    return filesToFetch(plan.folderFiles ?? [], this.#where("folderFiles", plan, wrote, others));
  }
  /** A skill's own files first: once a harness finds its SKILL.md, what that names is there. */
  async bringTo(planned, { bytes, still, ...known }) {
    const [plan, wrote] = this.#isForItems ? [planned, known.wrote] : [NO_FILES, WROTE_NOTHING];
    const others = await this.#others();
    if (this.#isForItems)
      await this.#makeShared();
    const originals = new Originals(this.context);
    const how = { bytes, still, putAside: (paths) => originals.putAside(paths) };
    const inFolders = await applyPlan(plan.folderFiles ?? [], {
      ...this.#where("folderFiles", plan, wrote, others),
      ...how
    });
    const texts = await applyPlan(this.context.layout.withThisMachinesLauncher(plan.files), {
      ...this.#where("texts", plan, wrote, others),
      ...how
    });
    const there = [...inFolders.there, ...texts.there];
    await still();
    await this.#haveAllAgree(there);
    return {
      files: [...inFolders.files, ...texts.files],
      there,
      conflicts: [...inFolders.conflicts, ...texts.conflicts],
      putAside: [...inFolders.putAside, ...texts.putAside],
      written: inFolders.written + texts.written,
      deleted: inFolders.deleted + texts.deleted
    };
  }
  get #isForItems() {
    return this.folder.use === "items";
  }
  /** What the lists of the others say, as it is in here. */
  async #others() {
    const having = [];
    const first = /* @__PURE__ */ new Set();
    const before = await this.#manifest.others.read();
    for (const { folder, here, there } of this.sharesWith) {
      const isFirst = folder.use === "items" && goesBefore(folder.harnessId, this.folder.harnessId);
      for (const entry of await this.#listsOf(folder).read()) {
        if (entry.root !== there)
          continue;
        const its = { ...entry, root: here };
        having.push(its);
        if (isFirst)
          first.add(fileKey(its));
      }
    }
    return { having, first, before };
  }
  /** Make a folder that a link leads to before anything is there, but none on a disk that is away. */
  async #makeShared() {
    for (const { here } of this.sharesWith) {
      await mkdir(await realOf(this.folder.roots.get(here))).catch((error) => {
        if (errnoOf(error)?.code !== "EEXIST")
          throw error;
      });
    }
  }
  /**
   * Have the lists of all say what is `there`. Once the person undoes a link, each folder's own is all
   * that knows of what is in it.
   */
  async #haveAllAgree(there) {
    await this.#manifest.agree(there, new Set(this.folder.roots.keys()));
    for (const { folder, here, there: root } of this.sharesWith) {
      const its = there.filter((entry) => entry.root === here).map((entry) => ({ ...entry, root }));
      await this.#listsOf(folder).agree(its, /* @__PURE__ */ new Set([root]));
    }
  }
  #listsOf(folder) {
    return HarnessManifest.of(this.context.records, folder);
  }
  #where(list, plan, wrote, { before, first, having }) {
    return {
      manifest: this.#manifest[list],
      wrote: [...wrote[list], ...having, ...before],
      others: { having: new Set(having.map(fileKey)), first },
      rootDirectory: (rootId) => this.folder.roots.get(rootId),
      takesTektus: chosenAs(plan, "tektu")
    };
  }
}
function inEveryFolder({ outcomes }) {
  const its = outcomes.flatMap(([{ use }, outcome]) => use === "items" ? [outcome] : []);
  const left = /* @__PURE__ */ new Map();
  for (const conflict of its.flatMap(({ conflicts }) => conflicts)) {
    left.set(fileKey(conflict), conflict);
  }
  const files = (its[0]?.files ?? []).filter((file) => !left.has(fileKey(file)));
  return { files, conflicts: [...left.values()] };
}
const firstError = ([first]) => first?.[1];
class EveryFolder {
  context;
  folders;
  /** Those that nothing stopped it in yet. */
  #going;
  #stopped = [];
  constructor(context, folders) {
    this.context = context;
    this.folders = folders;
    this.#going = folders.map(({ folder, sharesWith }) => new FolderSync(context, folder, sharesWith));
  }
  /** It changes no file of the plan where the bytes of some are still `lacking`. */
  async bringTo(plan, bytes, still) {
    await this.#each((folder) => folder.makeReady(plan, still));
    const wrote = await this.#wrote(plan);
    const needed = await this.#each((folder) => folder.lacks(plan, wrote));
    const lacking = new Set(needed.flatMap(([, hashes]) => hashes.filter((h) => !bytes.has(h))));
    if (lacking.size > 0)
      return { lacking: [...lacking] };
    const outcomes = await this.#each((folder) => folder.bringTo(plan, { bytes, still, wrote }));
    return { outcomes, stopped: this.#stopped };
  }
  /** Do `work` in each, one after the other. */
  async #each(work) {
    const [going, done] = [[], []];
    for (const its of this.#going) {
      try {
        done.push([its.folder, await work(its)]);
        going.push(its);
      } catch (error) {
        if (error instanceof LockLost)
          throw error;
        this.#stopped.push([its.folder, error]);
      }
    }
    if (going.length === 0 && this.#stopped.length > 0)
      throw firstError(this.#stopped);
    this.#going = going;
    return done;
  }
  /**
   * What Tektu wrote for this harness in whichever folder. The usual one's list is an earlier CLI's
   * too, of the one folder that this knows.
   */
  async #wrote(plan) {
    const { env, harnessId } = this.context;
    const all = [HarnessFolder.usual(harnessId, env), ...this.folders.map(({ folder }) => folder)];
    const lists = await Promise.all(all.map((folder) => new FolderSync(this.context, folder).wrote(plan)));
    return {
      texts: lists.flatMap(({ texts }) => texts),
      folderFiles: lists.flatMap(({ folderFiles }) => folderFiles)
    };
  }
}
const LOOKS_IN_LIMIT = 16;
function foldersSaid(known, { outcomes, stopped }, { env, looksIn }) {
  const files = new Map(outcomes.map(([{ key }, outcome]) => [key, outcome.files.length]));
  const errors2 = new Map(stopped.map(([{ key }, error]) => [key, whyStopped(error)]));
  return known.filter(({ folder, origin }) => origin !== "person" || folder.use !== "none").slice(0, MACHINE_FOLDER_LIMIT).map(({ folder: { key, path, use }, origin, real, problem = errors2.get(key) }) => ({
    path: spoken(path, env),
    origin,
    use,
    looksIn: (looksIn.get(key) ?? []).slice(0, LOOKS_IN_LIMIT).map((each) => spoken(each, env)),
    ...real === void 0 && { missing: true },
    ...files.has(key) && { files: files.get(key) },
    ...problem !== void 0 && { problem }
  }));
}
function whyStopped(error) {
  const code = errnoOf(error)?.code;
  if (code !== void 0)
    return `Tektu could not write there (${code}).`;
  return error instanceof Error ? error.message.slice(0, 512) : "Something stopped Tektu there.";
}
const TURNS = 5;
function wholeItems({ files, folderFiles = [] }, everywhere) {
  const there = new Set(everywhere.files.map(fileKey));
  const planned = [...files, ...folderFiles];
  const broken = new Set(planned.filter((file) => !there.has(fileKey(file))).map(itemOf));
  return new Set(planned.map(itemOf).filter((itemId) => !broken.has(itemId)));
}
const itemOf = ({ itemId }) => itemId;
class SyncEngine {
  context;
  constructor(context) {
    this.context = context;
  }
  /** The plan for this harness, or for a `chat` in it, as the server has it now. */
  async plan({ chat, ...also } = {}) {
    const { api, harnessId, signIn, tektuFolder } = this.context;
    const harness = { harness: harnessId, machineId: await machineId(tektuFolder), ...also };
    const ask = (asked) => signIn.use((access2) => api.syncPlan(access2, asked));
    if (chat === void 0)
      return this.readPlan(await ask(harness));
    const reply = await ask({ ...harness, chat }).catch((error) => {
      if (error instanceof ServerRefusal && error.code === "invalid_cli_request") {
        return ask(harness);
      }
      throw error;
    });
    return this.readPlan(reply);
  }
  /** The resources that are on in this harness, and where the `chat` is, as the server has them now. */
  async resources(chat) {
    return (await this.plan({ chat, resources: true })).resources ?? [];
  }
  /** Validate a server sync plan reply against the contract and this harness's known roots. */
  readPlan(reply) {
    const plan = SyncPlanSchema.safeParse(reply);
    if (!plan.success)
      throw new UnreadableReply("plan", { cause: plan.error });
    const { env, harnessId } = this.context;
    const { roots } = HarnessFolder.usual(harnessId, env);
    const { files, folderFiles = [] } = plan.data;
    if (![...files, ...folderFiles].every((file) => roots.has(file.root))) {
      throw new UnreadableReply("plan");
    }
    return plan.data;
  }
  /** Execute one complete sync cycle for this harness. */
  async sync(run2) {
    const { chosen = [], effects, hook, looksIn, own, syncedBy } = run2;
    await this.context.syncRecord.tried();
    const { folders, plan, ...done } = await this.#bring(run2);
    const { outcomes, stopped } = done;
    const files = inEveryFolder(done);
    const secrets = await keptSecrets(this.context);
    const applied = EnvironmentResolver.applying(plan.variables ?? [], secrets);
    const checks = plan.checks ?? [];
    const results = await EnvironmentResolver.runChecks(checks, effects, await this.context.envResolver.suppliedFor(checks, applied));
    const inChat = hook !== void 0 && await this.context.layout.deliverToChat(hook.envFile, applied);
    const ran = { plan, files, results, secrets };
    const report = {
      ...await this.#reportOf(ran),
      ...syncedBy && { syncedBy },
      ...own,
      folders: foldersSaid(folders, done, { env: this.context.env, looksIn }),
      ...chosen.length > 0 && { chosen: [...chosen] }
    };
    const { outdatedPluginSince } = await this.context.signIn.use((access2) => this.context.api.syncReport(access2, report));
    if (stopped.length > 0)
      throw firstError(stopped);
    await this.context.syncRecord.synced(files.conflicts.length, outdatedPluginSince);
    const kept = chosenAs(plan, "mine");
    const total2 = (count) => outcomes.reduce((sum, [, outcome]) => sum + outcome[count], 0);
    return {
      harnessId: this.context.harnessId,
      written: total2("written"),
      deleted: total2("deleted"),
      whole: wholeItems(plan, files),
      conflicts: outcomes.flatMap(([folder, { conflicts }]) => conflicts.filter(({ itemId, reason }) => reason === "foreign" || !kept.has(itemId)).map((conflict) => conflictLine(this.context, folder, plan, conflict))),
      putAside: outcomes.flatMap(([folder, { putAside }]) => putAside.map((file) => pathOnDisk(folder, file))),
      delivered: this.context.layout.deliveryLines(applied, inChat),
      hints: EnvironmentResolver.checkLines(checks, results, this.context.command)
    };
  }
  /**
   * Take away what was synced for this harness, of all `folders` here, and what is kept here to sync
   * it. The files that stay are named: a person changed them.
   */
  async clean(folders) {
    const { envResolver, layout, records, syncRecord } = this.context;
    const isNew = await stat(records).then(() => false, (error) => {
      if (errnoOf(error)?.code === "ENOENT")
        return true;
      throw error;
    });
    if (isNew) {
      await rm(layout.launcherPath(), { force: true });
      return [];
    }
    return aloneInAll(this.#locks(folders), async (still) => {
      const its = new EveryFolder(this.context, folders.filter(this.#isIts));
      const cleared = await its.bringTo({ files: [] }, /* @__PURE__ */ new Map(), still);
      if (cleared.lacking !== void 0)
        throw new Error("nothing is to be fetched for no files");
      if (cleared.stopped.length > 0)
        throw firstError(cleared.stopped);
      const kept = [layout.launcherPath(), envResolver.variablesPath(), envResolver.checksPath()];
      for (const path of kept)
        await rm(path, { force: true });
      await syncRecord.forget();
      return cleared.outcomes.flatMap(([folder, { conflicts }]) => conflicts.map((conflict) => pathOnDisk(folder, conflict)));
    });
  }
  /**
   * Held by the one CLI that changes this harness's files, in whichever folder, and the lists of those
   * that share one with it.
   */
  #locks(all) {
    const { harnessId, records } = this.context;
    const lockOf = (id) => new HarnessManifest(records, id).lock;
    const [first = harnessId, ...others] = sharingWith(harnessId, all);
    return [lockOf(first), ...others.map(lockOf)];
  }
  #isIts = ({ folder }) => folder.harnessId === this.context.harnessId;
  /** Bring this harness to its plan, with what its chats need of it, while no other CLI does. */
  async #bring(run2) {
    let bytes = /* @__PURE__ */ new Map();
    for (let turns = 1; turns <= TURNS; turns += 1) {
      const locks = this.#locks(await run2.folders());
      const turn = await aloneInAll(locks, async (still) => {
        const folders = await run2.folders();
        const isAlone = this.#locks(folders).every((lock) => locks.includes(lock));
        return isAlone ? this.#turn(folders, bytes, still) : { lacking: [] };
      });
      if (turn.lacking === void 0)
        return turn;
      if (turn.lacking.length > 0)
        bytes = await run2.folderFiles.bytesOf(turn.lacking);
    }
    throw new Error("your skills kept changing while Tektu synced; the next sync goes on");
  }
  /**
   * One try, which changes nothing where the bytes of files are still `lacking`. It asks for the
   * plan itself, so that no older one takes the place of a newer one, nor comes after a sign-out. The
   * folders are as they are now too: the person may have turned one off meanwhile.
   */
  async #turn(known, bytes, still) {
    const { envResolver, layout } = this.context;
    const [folders, plan] = [known.filter(this.#isIts), await this.plan()];
    const its = new EveryFolder(this.context, folders.filter(isWorkedIn));
    const done = await its.bringTo(plan, bytes, still);
    if (done.lacking !== void 0)
      return done;
    await envResolver.keepVariables(plan);
    await envResolver.keepChecks(plan);
    await layout.keepLauncher();
    return { ...done, folders, plan };
  }
  async #reportOf(ran) {
    return {
      harness: this.context.harnessId,
      revision: ran.plan.revision,
      files: [...ran.files.files],
      conflicts: [...ran.files.conflicts],
      ...ran.results.length === 0 ? {} : { checks: [...ran.results] },
      machineId: await machineId(this.context.tektuFolder),
      secrets: ran.secrets.map(({ name, scope }) => ({ name, scope }))
    };
  }
}
const ON_HERE = `On in this project or chat from Tektu. Before you do what one of these is about, call ${CHAT_TOOLS.use} with its name and follow what it says:`;
const ON_REQUEST = "Only when the person asks for it:";
const NOTHING_HERE = "Nothing is on in this project or chat beside what is on everywhere.";
const ASK_FIRST = `Before you start on a task, call ${CHAT_TOOLS.use} without a name: it lists the instructions that are on for this project or chat. Then call it with the name of each one that fits the task, and follow it.`;
const ASK_FIRST_MS = 2500;
const ROOM = 6e3;
const usedItemsFolder = ({ server, tektuFolder }) => join(tektuFolder, "items", server.host);
class ChatItems {
  context;
  askFirstMs;
  #engine;
  constructor(context, askFirstMs = ASK_FIRST_MS) {
    this.context = context;
    this.askFirstMs = askFirstMs;
    this.#engine = new SyncEngine(context);
  }
  /** What a chat's model should know from the start of what is on there. */
  async told(told) {
    if (await this.context.signIn.known() === void 0)
      return [];
    const chat = await placeOfChat(this.context, told);
    if (chat === void 0)
      return [];
    const { chatItems = [] } = await this.#engine.plan({ chat });
    return linesOf(chatItems.filter(({ personStarts }) => !personStarts), ON_HERE);
  }
  /** Has Tektu know this chat, also where nothing told of it as it started, and says which it is. */
  async introduce(told) {
    const chat = await placeOfChat(this.context, told);
    if (chat?.chatId === void 0)
      return void 0;
    await this.#engine.plan({ chat });
    return chatIn({ harnessId: this.context.harnessId, ...chat });
  }
  /** What to say first to a model whose harness does not say where it is, where any project or chat has items. */
  async askFirst() {
    const over = setTimeout$1(this.askFirstMs, void 0, { ref: false });
    return await Promise.race([this.#hasProjects(), over]) ? ASK_FIRST : void 0;
  }
  /** The item that a model asks for by its name, or what there is to ask for. */
  async use(told, asked) {
    const chat = await placeOfChat(this.context, told);
    if (chat === void 0) {
      const harness = harnessName(this.context.harnessId);
      throw new Error(`${harness} does not say which folder this chat is in, so Tektu cannot tell what is on here.`);
    }
    const plan = await this.#engine.plan({ chat, resources: true });
    const { chatItems = [] } = plan;
    if (asked === void 0)
      return listOf(chatItems);
    const item = chatItems.find(({ itemId, name }) => isCalled(asked, name, itemId));
    if (item === void 0) {
      const names = chatItems.map(({ name }) => name);
      const others = names.length === 0 ? NOTHING_HERE : `On here: ${listed(names)}.`;
      throw new Error(`No ${asked} is on in this project or chat alone. What is on everywhere is among your skills. ${others}`);
    }
    return [this.#textOf(plan, item), ...await this.#filesOf(plan, item)];
  }
  async #hasProjects() {
    if (await this.context.signIn.known() === void 0)
      return false;
    return (await this.#engine.plan({ chat: {} })).hasProjects === true;
  }
  #textOf({ files, resources = [] }, { itemId, name }) {
    const resource = resources.find((each) => each.name === itemId);
    if (resource !== void 0)
      return resource.content;
    const entries = [`${name}/SKILL.md`, `${name}.md`];
    const its = files.filter((file) => file.itemId === itemId && entries.includes(file.path));
    const [entry] = this.context.layout.withThisMachinesLauncher(its);
    if (entry === void 0)
      throw new Error(`Tektu sent no text of ${name}.`);
    return entry.content;
  }
  /** Have the files that come with an item on this machine, and say where. */
  async #filesOf({ folderFiles = [] }, { itemId, name }) {
    const its = folderFiles.filter((file) => file.itemId === itemId);
    if (its.length === 0)
      return [];
    const root = join(usedItemsFolder(this.context), versionOf(its));
    const lacking = [];
    for (const file of its) {
      const found = await lookAt(root, file.path);
      if (found.kind !== "file" || found.hash !== file.contentHash)
        lacking.push({ file, found });
    }
    const bytes = await new FolderFiles(this.context).bytesOf(lacking.map(({ file }) => file.contentHash));
    for (const { file, found } of lacking) {
      await putFile(root, file.path, found, bytes.get(file.contentHash), file.executable);
    }
    return ["", `The files it names are in ${spoken(join(root, name), this.context.env)}.`];
  }
}
const versionOf = (files) => createHash("sha256").update(JSON.stringify(files.map((file) => [file.path, file.contentHash, file.executable]))).digest("hex").slice(0, 16);
function isCalled(asked, name, itemId) {
  const word = asked.trim().replace(/^[/$@]/u, "");
  return word === itemId || word === name || `tektu-${word}` === name;
}
function listOf(items) {
  if (items.length === 0)
    return [NOTHING_HERE];
  const either = items.filter(({ personStarts }) => !personStarts);
  const onRequest = items.filter(({ personStarts }) => personStarts);
  return [...linesOf(either, ON_HERE), ...linesOf(onRequest, ON_REQUEST)];
}
function linesOf(items, heading) {
  if (items.length === 0)
    return [];
  let room = ROOM;
  const lines = items.map(({ description, name }) => {
    const about = description.replace(/\s+/gu, " ").trim();
    room -= about.length;
    return room < 0 ? `- ${name}` : `- ${name}: ${about}`;
  });
  return [heading, ...lines];
}
var dist = {};
var composer = {};
var directives = {};
var identity = {};
var hasRequiredIdentity;
function requireIdentity() {
  if (hasRequiredIdentity) return identity;
  hasRequiredIdentity = 1;
  const ALIAS = /* @__PURE__ */ Symbol.for("yaml.alias");
  const DOC = /* @__PURE__ */ Symbol.for("yaml.document");
  const MAP = /* @__PURE__ */ Symbol.for("yaml.map");
  const PAIR = /* @__PURE__ */ Symbol.for("yaml.pair");
  const SCALAR = /* @__PURE__ */ Symbol.for("yaml.scalar");
  const SEQ = /* @__PURE__ */ Symbol.for("yaml.seq");
  const NODE_TYPE = /* @__PURE__ */ Symbol.for("yaml.node.type");
  const isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS;
  const isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
  const isMap = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
  const isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
  const isScalar = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR;
  const isSeq = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
  function isCollection(node) {
    if (node && typeof node === "object")
      switch (node[NODE_TYPE]) {
        case MAP:
        case SEQ:
          return true;
      }
    return false;
  }
  function isNode(node) {
    if (node && typeof node === "object")
      switch (node[NODE_TYPE]) {
        case ALIAS:
        case MAP:
        case SCALAR:
        case SEQ:
          return true;
      }
    return false;
  }
  const hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;
  identity.ALIAS = ALIAS;
  identity.DOC = DOC;
  identity.MAP = MAP;
  identity.NODE_TYPE = NODE_TYPE;
  identity.PAIR = PAIR;
  identity.SCALAR = SCALAR;
  identity.SEQ = SEQ;
  identity.hasAnchor = hasAnchor;
  identity.isAlias = isAlias;
  identity.isCollection = isCollection;
  identity.isDocument = isDocument;
  identity.isMap = isMap;
  identity.isNode = isNode;
  identity.isPair = isPair;
  identity.isScalar = isScalar;
  identity.isSeq = isSeq;
  return identity;
}
var visit = {};
var hasRequiredVisit;
function requireVisit() {
  if (hasRequiredVisit) return visit;
  hasRequiredVisit = 1;
  var identity2 = requireIdentity();
  const BREAK = /* @__PURE__ */ Symbol("break visit");
  const SKIP = /* @__PURE__ */ Symbol("skip children");
  const REMOVE = /* @__PURE__ */ Symbol("remove node");
  function visit$1(node, visitor) {
    const visitor_ = initVisitor(visitor);
    if (identity2.isDocument(node)) {
      const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
      if (cd === REMOVE)
        node.contents = null;
    } else
      visit_(null, node, visitor_, Object.freeze([]));
  }
  visit$1.BREAK = BREAK;
  visit$1.SKIP = SKIP;
  visit$1.REMOVE = REMOVE;
  function visit_(key, node, visitor, path) {
    const ctrl = callVisitor(key, node, visitor, path);
    if (identity2.isNode(ctrl) || identity2.isPair(ctrl)) {
      replaceNode(key, path, ctrl);
      return visit_(key, ctrl, visitor, path);
    }
    if (typeof ctrl !== "symbol") {
      if (identity2.isCollection(node)) {
        path = Object.freeze(path.concat(node));
        for (let i = 0; i < node.items.length; ++i) {
          const ci = visit_(i, node.items[i], visitor, path);
          if (typeof ci === "number")
            i = ci - 1;
          else if (ci === BREAK)
            return BREAK;
          else if (ci === REMOVE) {
            node.items.splice(i, 1);
            i -= 1;
          }
        }
      } else if (identity2.isPair(node)) {
        path = Object.freeze(path.concat(node));
        const ck = visit_("key", node.key, visitor, path);
        if (ck === BREAK)
          return BREAK;
        else if (ck === REMOVE)
          node.key = null;
        const cv = visit_("value", node.value, visitor, path);
        if (cv === BREAK)
          return BREAK;
        else if (cv === REMOVE)
          node.value = null;
      }
    }
    return ctrl;
  }
  async function visitAsync(node, visitor) {
    const visitor_ = initVisitor(visitor);
    if (identity2.isDocument(node)) {
      const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
      if (cd === REMOVE)
        node.contents = null;
    } else
      await visitAsync_(null, node, visitor_, Object.freeze([]));
  }
  visitAsync.BREAK = BREAK;
  visitAsync.SKIP = SKIP;
  visitAsync.REMOVE = REMOVE;
  async function visitAsync_(key, node, visitor, path) {
    const ctrl = await callVisitor(key, node, visitor, path);
    if (identity2.isNode(ctrl) || identity2.isPair(ctrl)) {
      replaceNode(key, path, ctrl);
      return visitAsync_(key, ctrl, visitor, path);
    }
    if (typeof ctrl !== "symbol") {
      if (identity2.isCollection(node)) {
        path = Object.freeze(path.concat(node));
        for (let i = 0; i < node.items.length; ++i) {
          const ci = await visitAsync_(i, node.items[i], visitor, path);
          if (typeof ci === "number")
            i = ci - 1;
          else if (ci === BREAK)
            return BREAK;
          else if (ci === REMOVE) {
            node.items.splice(i, 1);
            i -= 1;
          }
        }
      } else if (identity2.isPair(node)) {
        path = Object.freeze(path.concat(node));
        const ck = await visitAsync_("key", node.key, visitor, path);
        if (ck === BREAK)
          return BREAK;
        else if (ck === REMOVE)
          node.key = null;
        const cv = await visitAsync_("value", node.value, visitor, path);
        if (cv === BREAK)
          return BREAK;
        else if (cv === REMOVE)
          node.value = null;
      }
    }
    return ctrl;
  }
  function initVisitor(visitor) {
    if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
      return Object.assign({
        Alias: visitor.Node,
        Map: visitor.Node,
        Scalar: visitor.Node,
        Seq: visitor.Node
      }, visitor.Value && {
        Map: visitor.Value,
        Scalar: visitor.Value,
        Seq: visitor.Value
      }, visitor.Collection && {
        Map: visitor.Collection,
        Seq: visitor.Collection
      }, visitor);
    }
    return visitor;
  }
  function callVisitor(key, node, visitor, path) {
    if (typeof visitor === "function")
      return visitor(key, node, path);
    if (identity2.isMap(node))
      return visitor.Map?.(key, node, path);
    if (identity2.isSeq(node))
      return visitor.Seq?.(key, node, path);
    if (identity2.isPair(node))
      return visitor.Pair?.(key, node, path);
    if (identity2.isScalar(node))
      return visitor.Scalar?.(key, node, path);
    if (identity2.isAlias(node))
      return visitor.Alias?.(key, node, path);
    return void 0;
  }
  function replaceNode(key, path, node) {
    const parent = path[path.length - 1];
    if (identity2.isCollection(parent)) {
      parent.items[key] = node;
    } else if (identity2.isPair(parent)) {
      if (key === "key")
        parent.key = node;
      else
        parent.value = node;
    } else if (identity2.isDocument(parent)) {
      parent.contents = node;
    } else {
      const pt = identity2.isAlias(parent) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${pt} parent`);
    }
  }
  visit.visit = visit$1;
  visit.visitAsync = visitAsync;
  return visit;
}
var hasRequiredDirectives;
function requireDirectives() {
  if (hasRequiredDirectives) return directives;
  hasRequiredDirectives = 1;
  var identity2 = requireIdentity();
  var visit2 = requireVisit();
  const escapeChars = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  };
  const escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);
  class Directives {
    constructor(yaml, tags2) {
      this.docStart = null;
      this.docEnd = false;
      this.yaml = Object.assign({}, Directives.defaultYaml, yaml);
      this.tags = Object.assign({}, Directives.defaultTags, tags2);
    }
    clone() {
      const copy = new Directives(this.yaml, this.tags);
      copy.docStart = this.docStart;
      return copy;
    }
    /**
     * During parsing, get a Directives instance for the current document and
     * update the stream state according to the current version's spec.
     */
    atDocument() {
      const res = new Directives(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false;
          this.yaml = {
            explicit: Directives.defaultYaml.explicit,
            version: "1.2"
          };
          this.tags = Object.assign({}, Directives.defaultTags);
          break;
      }
      return res;
    }
    /**
     * @param onError - May be called even if the action was successful
     * @returns `true` on success
     */
    add(line, onError) {
      if (this.atNextDocument) {
        this.yaml = { explicit: Directives.defaultYaml.explicit, version: "1.1" };
        this.tags = Object.assign({}, Directives.defaultTags);
        this.atNextDocument = false;
      }
      const parts = line.trim().split(/[ \t]+/);
      const name = parts.shift();
      switch (name) {
        case "%TAG": {
          if (parts.length !== 2) {
            onError(0, "%TAG directive should contain exactly two parts");
            if (parts.length < 2)
              return false;
          }
          const [handle, prefix] = parts;
          this.tags[handle] = prefix;
          return true;
        }
        case "%YAML": {
          this.yaml.explicit = true;
          if (parts.length !== 1) {
            onError(0, "%YAML directive should contain exactly one part");
            return false;
          }
          const [version] = parts;
          if (version === "1.1" || version === "1.2") {
            this.yaml.version = version;
            return true;
          } else {
            const isValid = /^\d+\.\d+$/.test(version);
            onError(6, `Unsupported YAML version ${version}`, isValid);
            return false;
          }
        }
        default:
          onError(0, `Unknown directive ${name}`, true);
          return false;
      }
    }
    /**
     * Resolves a tag, matching handles to those defined in %TAG directives.
     *
     * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
     *   `'!local'` tag, or `null` if unresolvable.
     */
    tagName(source, onError) {
      if (source === "!")
        return "!";
      if (source[0] !== "!") {
        onError(`Not a valid tag: ${source}`);
        return null;
      }
      if (source[1] === "<") {
        const verbatim = source.slice(2, -1);
        if (verbatim === "!" || verbatim === "!!") {
          onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
          return null;
        }
        if (source[source.length - 1] !== ">")
          onError("Verbatim tags must end with a >");
        return verbatim;
      }
      const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
      if (!suffix)
        onError(`The ${source} tag has no suffix`);
      const prefix = this.tags[handle];
      if (prefix) {
        try {
          return prefix + decodeURIComponent(suffix);
        } catch (error) {
          onError(String(error));
          return null;
        }
      }
      if (handle === "!")
        return source;
      onError(`Could not resolve tag: ${source}`);
      return null;
    }
    /**
     * Given a fully resolved tag, returns its printable string form,
     * taking into account current tag prefixes and defaults.
     */
    tagString(tag) {
      for (const [handle, prefix] of Object.entries(this.tags)) {
        if (tag.startsWith(prefix))
          return handle + escapeTagName(tag.substring(prefix.length));
      }
      return tag[0] === "!" ? tag : `!<${tag}>`;
    }
    toString(doc) {
      const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
      const tagEntries = Object.entries(this.tags);
      let tagNames;
      if (doc && tagEntries.length > 0 && identity2.isNode(doc.contents)) {
        const tags2 = {};
        visit2.visit(doc.contents, (_key, node) => {
          if (identity2.isNode(node) && node.tag)
            tags2[node.tag] = true;
        });
        tagNames = Object.keys(tags2);
      } else
        tagNames = [];
      for (const [handle, prefix] of tagEntries) {
        if (handle === "!!" && prefix === "tag:yaml.org,2002:")
          continue;
        if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
          lines.push(`%TAG ${handle} ${prefix}`);
      }
      return lines.join("\n");
    }
  }
  Directives.defaultYaml = { explicit: false, version: "1.2" };
  Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };
  directives.Directives = Directives;
  return directives;
}
var Document = {};
var Alias = {};
var anchors = {};
var hasRequiredAnchors;
function requireAnchors() {
  if (hasRequiredAnchors) return anchors;
  hasRequiredAnchors = 1;
  var identity2 = requireIdentity();
  var visit2 = requireVisit();
  function anchorIsValid(anchor) {
    if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
      const sa = JSON.stringify(anchor);
      const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
      throw new Error(msg);
    }
    return true;
  }
  function anchorNames(root) {
    const anchors2 = /* @__PURE__ */ new Set();
    visit2.visit(root, {
      Value(_key, node) {
        if (node.anchor)
          anchors2.add(node.anchor);
      }
    });
    return anchors2;
  }
  function findNewAnchor(prefix, exclude) {
    for (let i = 1; true; ++i) {
      const name = `${prefix}${i}`;
      if (!exclude.has(name))
        return name;
    }
  }
  function createNodeAnchors(doc, prefix) {
    const aliasObjects = [];
    const sourceObjects = /* @__PURE__ */ new Map();
    let prevAnchors = null;
    return {
      onAnchor: (source) => {
        aliasObjects.push(source);
        prevAnchors ?? (prevAnchors = anchorNames(doc));
        const anchor = findNewAnchor(prefix, prevAnchors);
        prevAnchors.add(anchor);
        return anchor;
      },
      /**
       * With circular references, the source node is only resolved after all
       * of its child nodes are. This is why anchors are set only after all of
       * the nodes have been created.
       */
      setAnchors: () => {
        for (const source of aliasObjects) {
          const ref = sourceObjects.get(source);
          if (typeof ref === "object" && ref.anchor && (identity2.isScalar(ref.node) || identity2.isCollection(ref.node))) {
            ref.node.anchor = ref.anchor;
          } else {
            const error = new Error("Failed to resolve repeated object (this should not happen)");
            error.source = source;
            throw error;
          }
        }
      },
      sourceObjects
    };
  }
  anchors.anchorIsValid = anchorIsValid;
  anchors.anchorNames = anchorNames;
  anchors.createNodeAnchors = createNodeAnchors;
  anchors.findNewAnchor = findNewAnchor;
  return anchors;
}
var Node = {};
var applyReviver = {};
var hasRequiredApplyReviver;
function requireApplyReviver() {
  if (hasRequiredApplyReviver) return applyReviver;
  hasRequiredApplyReviver = 1;
  function applyReviver$1(reviver, obj, key, val) {
    if (val && typeof val === "object") {
      if (Array.isArray(val)) {
        for (let i = 0, len = val.length; i < len; ++i) {
          const v0 = val[i];
          const v1 = applyReviver$1(reviver, val, String(i), v0);
          if (v1 === void 0)
            delete val[i];
          else if (v1 !== v0)
            val[i] = v1;
        }
      } else if (val instanceof Map) {
        for (const k of Array.from(val.keys())) {
          const v0 = val.get(k);
          const v1 = applyReviver$1(reviver, val, k, v0);
          if (v1 === void 0)
            val.delete(k);
          else if (v1 !== v0)
            val.set(k, v1);
        }
      } else if (val instanceof Set) {
        for (const v0 of Array.from(val)) {
          const v1 = applyReviver$1(reviver, val, v0, v0);
          if (v1 === void 0)
            val.delete(v0);
          else if (v1 !== v0) {
            val.delete(v0);
            val.add(v1);
          }
        }
      } else {
        for (const [k, v0] of Object.entries(val)) {
          const v1 = applyReviver$1(reviver, val, k, v0);
          if (v1 === void 0)
            delete val[k];
          else if (v1 !== v0)
            val[k] = v1;
        }
      }
    }
    return reviver.call(obj, key, val);
  }
  applyReviver.applyReviver = applyReviver$1;
  return applyReviver;
}
var toJS = {};
var hasRequiredToJS;
function requireToJS() {
  if (hasRequiredToJS) return toJS;
  hasRequiredToJS = 1;
  var identity2 = requireIdentity();
  function toJS$1(value, arg, ctx) {
    if (Array.isArray(value))
      return value.map((v, i) => toJS$1(v, String(i), ctx));
    if (value && typeof value.toJSON === "function") {
      if (!ctx || !identity2.hasAnchor(value))
        return value.toJSON(arg, ctx);
      const data = { aliasCount: 0, count: 1, res: void 0 };
      ctx.anchors.set(value, data);
      ctx.onCreate = (res2) => {
        data.res = res2;
        delete ctx.onCreate;
      };
      const res = value.toJSON(arg, ctx);
      if (ctx.onCreate)
        ctx.onCreate(res);
      return res;
    }
    if (typeof value === "bigint" && !ctx?.keep)
      return Number(value);
    return value;
  }
  toJS.toJS = toJS$1;
  return toJS;
}
var hasRequiredNode;
function requireNode() {
  if (hasRequiredNode) return Node;
  hasRequiredNode = 1;
  var applyReviver2 = requireApplyReviver();
  var identity2 = requireIdentity();
  var toJS2 = requireToJS();
  class NodeBase {
    constructor(type) {
      Object.defineProperty(this, identity2.NODE_TYPE, { value: type });
    }
    /** Create a copy of this node.  */
    clone() {
      const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      if (this.range)
        copy.range = this.range.slice();
      return copy;
    }
    /** A plain JavaScript representation of this node. */
    toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
      if (!identity2.isDocument(doc))
        throw new TypeError("A document argument is required");
      const ctx = {
        anchors: /* @__PURE__ */ new Map(),
        doc,
        keep: true,
        mapAsMap: mapAsMap === true,
        mapKeyWarned: false,
        maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
      };
      const res = toJS2.toJS(this, "", ctx);
      if (typeof onAnchor === "function")
        for (const { count, res: res2 } of ctx.anchors.values())
          onAnchor(res2, count);
      return typeof reviver === "function" ? applyReviver2.applyReviver(reviver, { "": res }, "", res) : res;
    }
  }
  Node.NodeBase = NodeBase;
  return Node;
}
var hasRequiredAlias;
function requireAlias() {
  if (hasRequiredAlias) return Alias;
  hasRequiredAlias = 1;
  var anchors2 = requireAnchors();
  var visit2 = requireVisit();
  var identity2 = requireIdentity();
  var Node2 = requireNode();
  var toJS2 = requireToJS();
  let Alias$1 = class Alias extends Node2.NodeBase {
    constructor(source) {
      super(identity2.ALIAS);
      this.source = source;
      Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    /**
     * Resolve the value of this alias within `doc`, finding the last
     * instance of the `source` anchor before this node.
     */
    resolve(doc, ctx) {
      if (ctx?.maxAliasCount === 0)
        throw new ReferenceError("Alias resolution is disabled");
      let nodes;
      if (ctx?.aliasResolveCache) {
        nodes = ctx.aliasResolveCache;
      } else {
        nodes = [];
        visit2.visit(doc, {
          Node: (_key, node) => {
            if (identity2.isAlias(node) || identity2.hasAnchor(node))
              nodes.push(node);
          }
        });
        if (ctx)
          ctx.aliasResolveCache = nodes;
      }
      let found = void 0;
      for (const node of nodes) {
        if (node === this)
          break;
        if (node.anchor === this.source)
          found = node;
      }
      if (found && ctx) {
        const { anchors: anchors3, doc: doc2, maxAliasCount } = ctx;
        let data = anchors3.get(found);
        if (!data) {
          toJS2.toJS(found, null, ctx);
          data = anchors3.get(found);
        }
        if (data?.res === void 0) {
          const msg = "This should not happen: Alias anchor was not resolved?";
          throw new ReferenceError(msg);
        }
        if (maxAliasCount >= 0) {
          data.count += 1;
          if (data.aliasCount === 0)
            data.aliasCount = getAliasCount(doc2, found, anchors3);
          if (data.count * data.aliasCount > maxAliasCount) {
            const msg = "Excessive alias count indicates a resource exhaustion attack";
            throw new ReferenceError(msg);
          }
        }
      }
      return found;
    }
    toJSON(_arg, ctx) {
      if (!ctx)
        return { source: this.source };
      const source = this.resolve(ctx.doc, ctx);
      if (!source) {
        const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new ReferenceError(msg);
      }
      return ctx.anchors.get(source).res;
    }
    toString(ctx, _onComment, _onChompKeep) {
      const src = `*${this.source}`;
      if (ctx) {
        anchors2.anchorIsValid(this.source);
        if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
          const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(msg);
        }
        if (ctx.implicitKey)
          return `${src} `;
      }
      return src;
    }
  };
  function getAliasCount(doc, node, anchors3) {
    if (identity2.isAlias(node)) {
      const source = node.resolve(doc);
      const anchor = anchors3 && source && anchors3.get(source);
      return anchor ? anchor.count * anchor.aliasCount : 0;
    } else if (identity2.isCollection(node)) {
      let count = 0;
      for (const item of node.items) {
        const c = getAliasCount(doc, item, anchors3);
        if (c > count)
          count = c;
      }
      return count;
    } else if (identity2.isPair(node)) {
      const kc = getAliasCount(doc, node.key, anchors3);
      const vc = getAliasCount(doc, node.value, anchors3);
      return Math.max(kc, vc);
    }
    return 1;
  }
  Alias.Alias = Alias$1;
  return Alias;
}
var Collection = {};
var createNode = {};
var Scalar = {};
var hasRequiredScalar;
function requireScalar() {
  if (hasRequiredScalar) return Scalar;
  hasRequiredScalar = 1;
  var identity2 = requireIdentity();
  var Node2 = requireNode();
  var toJS2 = requireToJS();
  const isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";
  let Scalar$1 = class Scalar extends Node2.NodeBase {
    constructor(value) {
      super(identity2.SCALAR);
      this.value = value;
    }
    toJSON(arg, ctx) {
      return ctx?.keep ? this.value : toJS2.toJS(this.value, arg, ctx);
    }
    toString() {
      return String(this.value);
    }
  };
  Scalar$1.BLOCK_FOLDED = "BLOCK_FOLDED";
  Scalar$1.BLOCK_LITERAL = "BLOCK_LITERAL";
  Scalar$1.PLAIN = "PLAIN";
  Scalar$1.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  Scalar$1.QUOTE_SINGLE = "QUOTE_SINGLE";
  Scalar.Scalar = Scalar$1;
  Scalar.isScalarValue = isScalarValue;
  return Scalar;
}
var hasRequiredCreateNode;
function requireCreateNode() {
  if (hasRequiredCreateNode) return createNode;
  hasRequiredCreateNode = 1;
  var Alias2 = requireAlias();
  var identity2 = requireIdentity();
  var Scalar2 = requireScalar();
  const defaultTagPrefix = "tag:yaml.org,2002:";
  function findTagObject(value, tagName, tags2) {
    if (tagName) {
      const match = tags2.filter((t) => t.tag === tagName);
      const tagObj = match.find((t) => !t.format) ?? match[0];
      if (!tagObj)
        throw new Error(`Tag ${tagName} not found`);
      return tagObj;
    }
    return tags2.find((t) => t.identify?.(value) && !t.format);
  }
  function createNode$1(value, tagName, ctx) {
    if (identity2.isDocument(value))
      value = value.contents;
    if (identity2.isNode(value))
      return value;
    if (identity2.isPair(value)) {
      const map2 = ctx.schema[identity2.MAP].createNode?.(ctx.schema, null, ctx);
      map2.items.push(value);
      return map2;
    }
    if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) {
      value = value.valueOf();
    }
    const { aliasDuplicateObjects, onAnchor, onTagObj, schema: schema2, sourceObjects } = ctx;
    let ref = void 0;
    if (aliasDuplicateObjects && value && typeof value === "object") {
      ref = sourceObjects.get(value);
      if (ref) {
        ref.anchor ?? (ref.anchor = onAnchor(value));
        return new Alias2.Alias(ref.anchor);
      } else {
        ref = { anchor: null, node: null };
        sourceObjects.set(value, ref);
      }
    }
    if (tagName?.startsWith("!!"))
      tagName = defaultTagPrefix + tagName.slice(2);
    let tagObj = findTagObject(value, tagName, schema2.tags);
    if (!tagObj) {
      if (value && typeof value.toJSON === "function") {
        value = value.toJSON();
      }
      if (!value || typeof value !== "object") {
        const node2 = new Scalar2.Scalar(value);
        if (ref)
          ref.node = node2;
        return node2;
      }
      tagObj = value instanceof Map ? schema2[identity2.MAP] : Symbol.iterator in Object(value) ? schema2[identity2.SEQ] : schema2[identity2.MAP];
    }
    if (onTagObj) {
      onTagObj(tagObj);
      delete ctx.onTagObj;
    }
    const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar2.Scalar(value);
    if (tagName)
      node.tag = tagName;
    else if (!tagObj.default)
      node.tag = tagObj.tag;
    if (ref)
      ref.node = node;
    return node;
  }
  createNode.createNode = createNode$1;
  return createNode;
}
var hasRequiredCollection;
function requireCollection() {
  if (hasRequiredCollection) return Collection;
  hasRequiredCollection = 1;
  var createNode2 = requireCreateNode();
  var identity2 = requireIdentity();
  var Node2 = requireNode();
  function collectionFromPath(schema2, path, value) {
    let v = value;
    for (let i = path.length - 1; i >= 0; --i) {
      const k = path[i];
      if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
        const a = [];
        a[k] = v;
        v = a;
      } else {
        v = /* @__PURE__ */ new Map([[k, v]]);
      }
    }
    return createNode2.createNode(v, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: schema2,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const isEmptyPath = (path) => path == null || typeof path === "object" && !!path[Symbol.iterator]().next().done;
  let Collection$1 = class Collection extends Node2.NodeBase {
    constructor(type, schema2) {
      super(type);
      Object.defineProperty(this, "schema", {
        value: schema2,
        configurable: true,
        enumerable: false,
        writable: true
      });
    }
    /**
     * Create a copy of this collection.
     *
     * @param schema - If defined, overwrites the original's schema
     */
    clone(schema2) {
      const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      if (schema2)
        copy.schema = schema2;
      copy.items = copy.items.map((it) => identity2.isNode(it) || identity2.isPair(it) ? it.clone(schema2) : it);
      if (this.range)
        copy.range = this.range.slice();
      return copy;
    }
    /**
     * Adds a value to the collection. For `!!map` and `!!omap` the value must
     * be a Pair instance or a `{ key, value }` object, which may not have a key
     * that already exists in the map.
     */
    addIn(path, value) {
      if (isEmptyPath(path))
        this.add(value);
      else {
        const [key, ...rest] = path;
        const node = this.get(key, true);
        if (identity2.isCollection(node))
          node.addIn(rest, value);
        else if (node === void 0 && this.schema)
          this.set(key, collectionFromPath(this.schema, rest, value));
        else
          throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
      }
    }
    /**
     * Removes a value from the collection.
     * @returns `true` if the item was found and removed.
     */
    deleteIn(path) {
      const [key, ...rest] = path;
      if (rest.length === 0)
        return this.delete(key);
      const node = this.get(key, true);
      if (identity2.isCollection(node))
        return node.deleteIn(rest);
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
    /**
     * Returns item at `key`, or `undefined` if not found. By default unwraps
     * scalar values from their surrounding node; to disable set `keepScalar` to
     * `true` (collections are always returned intact).
     */
    getIn(path, keepScalar) {
      const [key, ...rest] = path;
      const node = this.get(key, true);
      if (rest.length === 0)
        return !keepScalar && identity2.isScalar(node) ? node.value : node;
      else
        return identity2.isCollection(node) ? node.getIn(rest, keepScalar) : void 0;
    }
    hasAllNullValues(allowScalar) {
      return this.items.every((node) => {
        if (!identity2.isPair(node))
          return false;
        const n = node.value;
        return n == null || allowScalar && identity2.isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
      });
    }
    /**
     * Checks if the collection includes a value with the key `key`.
     */
    hasIn(path) {
      const [key, ...rest] = path;
      if (rest.length === 0)
        return this.has(key);
      const node = this.get(key, true);
      return identity2.isCollection(node) ? node.hasIn(rest) : false;
    }
    /**
     * Sets a value in this collection. For `!!set`, `value` needs to be a
     * boolean to add/remove the item from the set.
     */
    setIn(path, value) {
      const [key, ...rest] = path;
      if (rest.length === 0) {
        this.set(key, value);
      } else {
        const node = this.get(key, true);
        if (identity2.isCollection(node))
          node.setIn(rest, value);
        else if (node === void 0 && this.schema)
          this.set(key, collectionFromPath(this.schema, rest, value));
        else
          throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
      }
    }
  };
  Collection.Collection = Collection$1;
  Collection.collectionFromPath = collectionFromPath;
  Collection.isEmptyPath = isEmptyPath;
  return Collection;
}
var Pair = {};
var stringifyPair = {};
var stringify = {};
var stringifyComment = {};
var hasRequiredStringifyComment;
function requireStringifyComment() {
  if (hasRequiredStringifyComment) return stringifyComment;
  hasRequiredStringifyComment = 1;
  const stringifyComment$1 = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
  function indentComment(comment, indent) {
    if (/^\n+$/.test(comment))
      return comment.substring(1);
    return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
  }
  const lineComment = (str, indent, comment) => str.endsWith("\n") ? indentComment(comment, indent) : comment.includes("\n") ? "\n" + indentComment(comment, indent) : (str.endsWith(" ") ? "" : " ") + comment;
  stringifyComment.indentComment = indentComment;
  stringifyComment.lineComment = lineComment;
  stringifyComment.stringifyComment = stringifyComment$1;
  return stringifyComment;
}
var stringifyString = {};
var foldFlowLines = {};
var hasRequiredFoldFlowLines;
function requireFoldFlowLines() {
  if (hasRequiredFoldFlowLines) return foldFlowLines;
  hasRequiredFoldFlowLines = 1;
  const FOLD_FLOW = "flow";
  const FOLD_BLOCK = "block";
  const FOLD_QUOTED = "quoted";
  function foldFlowLines$1(text, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
    if (!lineWidth || lineWidth < 0)
      return text;
    if (lineWidth < minContentWidth)
      minContentWidth = 0;
    const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
    if (text.length <= endStep)
      return text;
    const folds = [];
    const escapedFolds = {};
    let end = lineWidth - indent.length;
    if (typeof indentAtStart === "number") {
      if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
        folds.push(0);
      else
        end = lineWidth - indentAtStart;
    }
    let split = void 0;
    let prev = void 0;
    let overflow = false;
    let i = -1;
    let escStart = -1;
    let escEnd = -1;
    if (mode === FOLD_BLOCK) {
      i = consumeMoreIndentedLines(text, i, indent.length);
      if (i !== -1)
        end = i + endStep;
    }
    for (let ch; ch = text[i += 1]; ) {
      if (mode === FOLD_QUOTED && ch === "\\") {
        escStart = i;
        switch (text[i + 1]) {
          case "x":
            i += 3;
            break;
          case "u":
            i += 5;
            break;
          case "U":
            i += 9;
            break;
          default:
            i += 1;
        }
        escEnd = i;
      }
      if (ch === "\n") {
        if (mode === FOLD_BLOCK)
          i = consumeMoreIndentedLines(text, i, indent.length);
        end = i + indent.length + endStep;
        split = void 0;
      } else {
        if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
          const next = text[i + 1];
          if (next && next !== " " && next !== "\n" && next !== "	")
            split = i;
        }
        if (i >= end) {
          if (split) {
            folds.push(split);
            end = split + endStep;
            split = void 0;
          } else if (mode === FOLD_QUOTED) {
            while (prev === " " || prev === "	") {
              prev = ch;
              ch = text[i += 1];
              overflow = true;
            }
            const j = i > escEnd + 1 ? i - 2 : escStart - 1;
            if (escapedFolds[j])
              return text;
            folds.push(j);
            escapedFolds[j] = true;
            end = j + endStep;
            split = void 0;
          } else {
            overflow = true;
          }
        }
      }
      prev = ch;
    }
    if (overflow && onOverflow)
      onOverflow();
    if (folds.length === 0)
      return text;
    if (onFold)
      onFold();
    let res = text.slice(0, folds[0]);
    for (let i2 = 0; i2 < folds.length; ++i2) {
      const fold = folds[i2];
      const end2 = folds[i2 + 1] || text.length;
      if (fold === 0)
        res = `
${indent}${text.slice(0, end2)}`;
      else {
        if (mode === FOLD_QUOTED && escapedFolds[fold])
          res += `${text[fold]}\\`;
        res += `
${indent}${text.slice(fold + 1, end2)}`;
      }
    }
    return res;
  }
  function consumeMoreIndentedLines(text, i, indent) {
    let end = i;
    let start = i + 1;
    let ch = text[start];
    while (ch === " " || ch === "	") {
      if (i < start + indent) {
        ch = text[++i];
      } else {
        do {
          ch = text[++i];
        } while (ch && ch !== "\n");
        end = i;
        start = i + 1;
        ch = text[start];
      }
    }
    return end;
  }
  foldFlowLines.FOLD_BLOCK = FOLD_BLOCK;
  foldFlowLines.FOLD_FLOW = FOLD_FLOW;
  foldFlowLines.FOLD_QUOTED = FOLD_QUOTED;
  foldFlowLines.foldFlowLines = foldFlowLines$1;
  return foldFlowLines;
}
var hasRequiredStringifyString;
function requireStringifyString() {
  if (hasRequiredStringifyString) return stringifyString;
  hasRequiredStringifyString = 1;
  var Scalar2 = requireScalar();
  var foldFlowLines2 = requireFoldFlowLines();
  const getFoldOptions = (ctx, isBlock) => ({
    indentAtStart: isBlock ? ctx.indent.length : ctx.indentAtStart,
    lineWidth: ctx.options.lineWidth,
    minContentWidth: ctx.options.minContentWidth
  });
  const containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
  function lineLengthOverLimit(str, lineWidth, indentLength) {
    if (!lineWidth || lineWidth < 0)
      return false;
    const limit = lineWidth - indentLength;
    const strLen = str.length;
    if (strLen <= limit)
      return false;
    for (let i = 0, start = 0; i < strLen; ++i) {
      if (str[i] === "\n") {
        if (i - start > limit)
          return true;
        start = i + 1;
        if (strLen - start <= limit)
          return false;
      }
    }
    return true;
  }
  function doubleQuotedString(value, ctx) {
    const json = JSON.stringify(value);
    if (ctx.options.doubleQuotedAsJSON)
      return json;
    const { implicitKey } = ctx;
    const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
    const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
    let str = "";
    let start = 0;
    for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
      if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
        str += json.slice(start, i) + "\\ ";
        i += 1;
        start = i;
        ch = "\\";
      }
      if (ch === "\\")
        switch (json[i + 1]) {
          case "u":
            {
              str += json.slice(start, i);
              const code = json.substr(i + 2, 4);
              switch (code) {
                case "0000":
                  str += "\\0";
                  break;
                case "0007":
                  str += "\\a";
                  break;
                case "000b":
                  str += "\\v";
                  break;
                case "001b":
                  str += "\\e";
                  break;
                case "0085":
                  str += "\\N";
                  break;
                case "00a0":
                  str += "\\_";
                  break;
                case "2028":
                  str += "\\L";
                  break;
                case "2029":
                  str += "\\P";
                  break;
                default:
                  if (code.substr(0, 2) === "00")
                    str += "\\x" + code.substr(2);
                  else
                    str += json.substr(i, 6);
              }
              i += 5;
              start = i + 1;
            }
            break;
          case "n":
            if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
              i += 1;
            } else {
              str += json.slice(start, i) + "\n\n";
              while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
                str += "\n";
                i += 2;
              }
              str += indent;
              if (json[i + 2] === " ")
                str += "\\";
              i += 1;
              start = i + 1;
            }
            break;
          default:
            i += 1;
        }
    }
    str = start ? str + json.slice(start) : json;
    return implicitKey ? str : foldFlowLines2.foldFlowLines(str, indent, foldFlowLines2.FOLD_QUOTED, getFoldOptions(ctx, false));
  }
  function singleQuotedString(value, ctx) {
    if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes("\n") || /[ \t]\n|\n[ \t]/.test(value))
      return doubleQuotedString(value, ctx);
    const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
    const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
    return ctx.implicitKey ? res : foldFlowLines2.foldFlowLines(res, indent, foldFlowLines2.FOLD_FLOW, getFoldOptions(ctx, false));
  }
  function quotedString(value, ctx) {
    const { singleQuote } = ctx.options;
    let qs;
    if (singleQuote === false)
      qs = doubleQuotedString;
    else {
      const hasDouble = value.includes('"');
      const hasSingle = value.includes("'");
      if (hasDouble && !hasSingle)
        qs = singleQuotedString;
      else if (hasSingle && !hasDouble)
        qs = doubleQuotedString;
      else
        qs = singleQuote ? singleQuotedString : doubleQuotedString;
    }
    return qs(value, ctx);
  }
  let blockEndNewlines;
  try {
    blockEndNewlines = new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
  } catch {
    blockEndNewlines = /\n+(?!\n|$)/g;
  }
  function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
    const { blockQuote, commentString, lineWidth } = ctx.options;
    if (!blockQuote || /\n[\t ]+$/.test(value)) {
      return quotedString(value, ctx);
    }
    const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
    const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar2.Scalar.BLOCK_FOLDED ? false : type === Scalar2.Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent.length);
    if (!value)
      return literal ? "|\n" : ">\n";
    let chomp;
    let endStart;
    for (endStart = value.length; endStart > 0; --endStart) {
      const ch = value[endStart - 1];
      if (ch !== "\n" && ch !== "	" && ch !== " ")
        break;
    }
    let end = value.substring(endStart);
    const endNlPos = end.indexOf("\n");
    if (endNlPos === -1) {
      chomp = "-";
    } else if (value === end || endNlPos !== end.length - 1) {
      chomp = "+";
      if (onChompKeep)
        onChompKeep();
    } else {
      chomp = "";
    }
    if (end) {
      value = value.slice(0, -end.length);
      if (end[end.length - 1] === "\n")
        end = end.slice(0, -1);
      end = end.replace(blockEndNewlines, `$&${indent}`);
    }
    let startWithSpace = false;
    let startEnd;
    let startNlPos = -1;
    for (startEnd = 0; startEnd < value.length; ++startEnd) {
      const ch = value[startEnd];
      if (ch === " ")
        startWithSpace = true;
      else if (ch === "\n")
        startNlPos = startEnd;
      else
        break;
    }
    let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
    if (start) {
      value = value.substring(start.length);
      start = start.replace(/\n+/g, `$&${indent}`);
    }
    const indentSize = indent ? "2" : "1";
    let header = (startWithSpace ? indentSize : "") + chomp;
    if (comment) {
      header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
      if (onComment)
        onComment();
    }
    if (!literal) {
      const foldedValue = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
      let literalFallback = false;
      const foldOptions = getFoldOptions(ctx, true);
      if (blockQuote !== "folded" && type !== Scalar2.Scalar.BLOCK_FOLDED) {
        foldOptions.onOverflow = () => {
          literalFallback = true;
        };
      }
      const body = foldFlowLines2.foldFlowLines(`${start}${foldedValue}${end}`, indent, foldFlowLines2.FOLD_BLOCK, foldOptions);
      if (!literalFallback)
        return `>${header}
${indent}${body}`;
    }
    value = value.replace(/\n+/g, `$&${indent}`);
    return `|${header}
${indent}${start}${value}${end}`;
  }
  function plainString(item, ctx, onComment, onChompKeep) {
    const { type, value } = item;
    const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
    if (implicitKey && value.includes("\n") || inFlow && /[[\]{},]/.test(value)) {
      return quotedString(value, ctx);
    }
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
      return implicitKey || inFlow || !value.includes("\n") ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
    }
    if (!implicitKey && !inFlow && type !== Scalar2.Scalar.PLAIN && value.includes("\n")) {
      return blockString(item, ctx, onComment, onChompKeep);
    }
    if (containsDocumentMarker(value)) {
      if (indent === "") {
        ctx.forceBlockIndent = true;
        return blockString(item, ctx, onComment, onChompKeep);
      } else if (implicitKey && indent === indentStep) {
        return quotedString(value, ctx);
      }
    }
    const str = value.replace(/\n+/g, `$&
${indent}`);
    if (actualString) {
      const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
      const { compat, tags: tags2 } = ctx.doc.schema;
      if (tags2.some(test) || compat?.some(test))
        return quotedString(value, ctx);
    }
    return implicitKey ? str : foldFlowLines2.foldFlowLines(str, indent, foldFlowLines2.FOLD_FLOW, getFoldOptions(ctx, false));
  }
  function stringifyString$1(item, ctx, onComment, onChompKeep) {
    const { implicitKey, inFlow } = ctx;
    const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
    let { type } = item;
    if (type !== Scalar2.Scalar.QUOTE_DOUBLE) {
      if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
        type = Scalar2.Scalar.QUOTE_DOUBLE;
    }
    const _stringify = (_type) => {
      switch (_type) {
        case Scalar2.Scalar.BLOCK_FOLDED:
        case Scalar2.Scalar.BLOCK_LITERAL:
          return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
        case Scalar2.Scalar.QUOTE_DOUBLE:
          return doubleQuotedString(ss.value, ctx);
        case Scalar2.Scalar.QUOTE_SINGLE:
          return singleQuotedString(ss.value, ctx);
        case Scalar2.Scalar.PLAIN:
          return plainString(ss, ctx, onComment, onChompKeep);
        default:
          return null;
      }
    };
    let res = _stringify(type);
    if (res === null) {
      const { defaultKeyType, defaultStringType } = ctx.options;
      const t = implicitKey && defaultKeyType || defaultStringType;
      res = _stringify(t);
      if (res === null)
        throw new Error(`Unsupported default string type ${t}`);
    }
    return res;
  }
  stringifyString.stringifyString = stringifyString$1;
  return stringifyString;
}
var hasRequiredStringify;
function requireStringify() {
  if (hasRequiredStringify) return stringify;
  hasRequiredStringify = 1;
  var anchors2 = requireAnchors();
  var identity2 = requireIdentity();
  var stringifyComment2 = requireStringifyComment();
  var stringifyString2 = requireStringifyString();
  function createStringifyContext(doc, options) {
    const opt = Object.assign({
      blockQuote: true,
      commentString: stringifyComment2.stringifyComment,
      defaultKeyType: null,
      defaultStringType: "PLAIN",
      directives: null,
      doubleQuotedAsJSON: false,
      doubleQuotedMinMultiLineLength: 40,
      falseStr: "false",
      flowCollectionPadding: true,
      indentSeq: true,
      lineWidth: 80,
      minContentWidth: 20,
      nullStr: "null",
      simpleKeys: false,
      singleQuote: null,
      trailingComma: false,
      trueStr: "true",
      verifyAliasOrder: true
    }, doc.schema.toStringOptions, options);
    let inFlow;
    switch (opt.collectionStyle) {
      case "block":
        inFlow = false;
        break;
      case "flow":
        inFlow = true;
        break;
      default:
        inFlow = null;
    }
    return {
      anchors: /* @__PURE__ */ new Set(),
      doc,
      flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
      indent: "",
      indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
      inFlow,
      options: opt
    };
  }
  function getTagObject(tags2, item) {
    if (item.tag) {
      const match = tags2.filter((t) => t.tag === item.tag);
      if (match.length > 0)
        return match.find((t) => t.format === item.format) ?? match[0];
    }
    let tagObj = void 0;
    let obj;
    if (identity2.isScalar(item)) {
      obj = item.value;
      let match = tags2.filter((t) => t.identify?.(obj));
      if (match.length > 1) {
        const testMatch = match.filter((t) => t.test);
        if (testMatch.length > 0)
          match = testMatch;
      }
      tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
    } else {
      obj = item;
      tagObj = tags2.find((t) => t.nodeClass && obj instanceof t.nodeClass);
    }
    if (!tagObj) {
      const name = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
      throw new Error(`Tag not resolved for ${name} value`);
    }
    return tagObj;
  }
  function stringifyProps(node, tagObj, { anchors: anchors$1, doc }) {
    if (!doc.directives)
      return "";
    const props = [];
    const anchor = (identity2.isScalar(node) || identity2.isCollection(node)) && node.anchor;
    if (anchor && anchors2.anchorIsValid(anchor)) {
      anchors$1.add(anchor);
      props.push(`&${anchor}`);
    }
    const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
    if (tag)
      props.push(doc.directives.tagString(tag));
    return props.join(" ");
  }
  function stringify$1(item, ctx, onComment, onChompKeep) {
    if (identity2.isPair(item))
      return item.toString(ctx, onComment, onChompKeep);
    if (identity2.isAlias(item)) {
      if (ctx.doc.directives)
        return item.toString(ctx);
      if (ctx.resolvedAliases?.has(item)) {
        throw new TypeError(`Cannot stringify circular structure without alias nodes`);
      } else {
        if (ctx.resolvedAliases)
          ctx.resolvedAliases.add(item);
        else
          ctx.resolvedAliases = /* @__PURE__ */ new Set([item]);
        item = item.resolve(ctx.doc);
      }
    }
    let tagObj = void 0;
    const node = identity2.isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
    tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
    const props = stringifyProps(node, tagObj, ctx);
    if (props.length > 0)
      ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
    const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : identity2.isScalar(node) ? stringifyString2.stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
    if (!props)
      return str;
    return identity2.isScalar(node) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}`;
  }
  stringify.createStringifyContext = createStringifyContext;
  stringify.stringify = stringify$1;
  return stringify;
}
var hasRequiredStringifyPair;
function requireStringifyPair() {
  if (hasRequiredStringifyPair) return stringifyPair;
  hasRequiredStringifyPair = 1;
  var identity2 = requireIdentity();
  var Scalar2 = requireScalar();
  var stringify2 = requireStringify();
  var stringifyComment2 = requireStringifyComment();
  function stringifyPair$1({ key, value }, ctx, onComment, onChompKeep) {
    const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
    let keyComment = identity2.isNode(key) && key.comment || null;
    if (simpleKeys) {
      if (keyComment) {
        throw new Error("With simple keys, key nodes cannot have comments");
      }
      if (identity2.isCollection(key) || !identity2.isNode(key) && typeof key === "object") {
        const msg = "With simple keys, collection cannot be used as a key value";
        throw new Error(msg);
      }
    }
    let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || identity2.isCollection(key) || (identity2.isScalar(key) ? key.type === Scalar2.Scalar.BLOCK_FOLDED || key.type === Scalar2.Scalar.BLOCK_LITERAL : typeof key === "object"));
    ctx = Object.assign({}, ctx, {
      allNullValues: false,
      implicitKey: !explicitKey && (simpleKeys || !allNullValues),
      indent: indent + indentStep
    });
    let keyCommentDone = false;
    let chompKeep = false;
    let str = stringify2.stringify(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
    if (!explicitKey && !ctx.inFlow && str.length > 1024) {
      if (simpleKeys)
        throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      explicitKey = true;
    }
    if (ctx.inFlow) {
      if (allNullValues || value == null) {
        if (keyCommentDone && onComment)
          onComment();
        return str === "" ? "?" : explicitKey ? `? ${str}` : str;
      }
    } else if (allNullValues && !simpleKeys || value == null && explicitKey) {
      str = `? ${str}`;
      if (keyComment && !keyCommentDone) {
        str += stringifyComment2.lineComment(str, ctx.indent, commentString(keyComment));
      } else if (chompKeep && onChompKeep)
        onChompKeep();
      return str;
    }
    if (keyCommentDone)
      keyComment = null;
    if (explicitKey) {
      if (keyComment)
        str += stringifyComment2.lineComment(str, ctx.indent, commentString(keyComment));
      str = `? ${str}
${indent}:`;
    } else {
      str = `${str}:`;
      if (keyComment)
        str += stringifyComment2.lineComment(str, ctx.indent, commentString(keyComment));
    }
    let vsb, vcb, valueComment;
    if (identity2.isNode(value)) {
      vsb = !!value.spaceBefore;
      vcb = value.commentBefore;
      valueComment = value.comment;
    } else {
      vsb = false;
      vcb = null;
      valueComment = null;
      if (value && typeof value === "object")
        value = doc.createNode(value);
    }
    ctx.implicitKey = false;
    if (!explicitKey && !keyComment && identity2.isScalar(value))
      ctx.indentAtStart = str.length + 1;
    chompKeep = false;
    if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && identity2.isSeq(value) && !value.flow && !value.tag && !value.anchor) {
      ctx.indent = ctx.indent.substring(2);
    }
    let valueCommentDone = false;
    const valueStr = stringify2.stringify(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
    let ws = " ";
    if (keyComment || vsb || vcb) {
      ws = vsb ? "\n" : "";
      if (vcb) {
        const cs = commentString(vcb);
        ws += `
${stringifyComment2.indentComment(cs, ctx.indent)}`;
      }
      if (valueStr === "" && !ctx.inFlow) {
        if (ws === "\n" && valueComment)
          ws = "\n\n";
      } else {
        ws += `
${ctx.indent}`;
      }
    } else if (!explicitKey && identity2.isCollection(value)) {
      const vs0 = valueStr[0];
      const nl0 = valueStr.indexOf("\n");
      const hasNewline = nl0 !== -1;
      const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
      if (hasNewline || !flow) {
        let hasPropsLine = false;
        if (hasNewline && (vs0 === "&" || vs0 === "!")) {
          let sp0 = valueStr.indexOf(" ");
          if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
            sp0 = valueStr.indexOf(" ", sp0 + 1);
          }
          if (sp0 === -1 || nl0 < sp0)
            hasPropsLine = true;
        }
        if (!hasPropsLine)
          ws = `
${ctx.indent}`;
      }
    } else if (valueStr === "" || valueStr[0] === "\n") {
      ws = "";
    }
    str += ws + valueStr;
    if (ctx.inFlow) {
      if (valueCommentDone && onComment)
        onComment();
    } else if (valueComment && !valueCommentDone) {
      str += stringifyComment2.lineComment(str, ctx.indent, commentString(valueComment));
    } else if (chompKeep && onChompKeep) {
      onChompKeep();
    }
    return str;
  }
  stringifyPair.stringifyPair = stringifyPair$1;
  return stringifyPair;
}
var addPairToJSMap = {};
var log = {};
var hasRequiredLog;
function requireLog() {
  if (hasRequiredLog) return log;
  hasRequiredLog = 1;
  var node_process = require$$0;
  function debug(logLevel, ...messages) {
    if (logLevel === "debug")
      console.log(...messages);
  }
  function warn(logLevel, warning) {
    if (logLevel === "debug" || logLevel === "warn") {
      if (typeof node_process.emitWarning === "function")
        node_process.emitWarning(warning);
      else
        console.warn(warning);
    }
  }
  log.debug = debug;
  log.warn = warn;
  return log;
}
var merge = {};
var hasRequiredMerge;
function requireMerge() {
  if (hasRequiredMerge) return merge;
  hasRequiredMerge = 1;
  var identity2 = requireIdentity();
  var Scalar2 = requireScalar();
  const MERGE_KEY = "<<";
  const merge$1 = {
    identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new Scalar2.Scalar(Symbol(MERGE_KEY)), {
      addToJSMap: addMergeToJSMap
    }),
    stringify: () => MERGE_KEY
  };
  const isMergeKey = (ctx, key) => (merge$1.identify(key) || identity2.isScalar(key) && (!key.type || key.type === Scalar2.Scalar.PLAIN) && merge$1.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge$1.tag && tag.default);
  function addMergeToJSMap(ctx, map2, value) {
    const source = resolveAliasValue(ctx, value);
    if (identity2.isSeq(source))
      for (const it of source.items)
        mergeValue(ctx, map2, it);
    else if (Array.isArray(source))
      for (const it of source)
        mergeValue(ctx, map2, it);
    else
      mergeValue(ctx, map2, source);
  }
  function mergeValue(ctx, map2, value) {
    const source = resolveAliasValue(ctx, value);
    if (!identity2.isMap(source))
      throw new Error("Merge sources must be maps or map aliases");
    const srcMap = source.toJSON(null, ctx, Map);
    for (const [key, value2] of srcMap) {
      if (map2 instanceof Map) {
        if (!map2.has(key))
          map2.set(key, value2);
      } else if (map2 instanceof Set) {
        map2.add(key);
      } else if (!Object.prototype.hasOwnProperty.call(map2, key)) {
        Object.defineProperty(map2, key, {
          value: value2,
          writable: true,
          enumerable: true,
          configurable: true
        });
      }
    }
    return map2;
  }
  function resolveAliasValue(ctx, value) {
    return ctx && identity2.isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
  }
  merge.addMergeToJSMap = addMergeToJSMap;
  merge.isMergeKey = isMergeKey;
  merge.merge = merge$1;
  return merge;
}
var hasRequiredAddPairToJSMap;
function requireAddPairToJSMap() {
  if (hasRequiredAddPairToJSMap) return addPairToJSMap;
  hasRequiredAddPairToJSMap = 1;
  var log2 = requireLog();
  var merge2 = requireMerge();
  var stringify2 = requireStringify();
  var identity2 = requireIdentity();
  var toJS2 = requireToJS();
  function addPairToJSMap$1(ctx, map2, { key, value }) {
    if (identity2.isNode(key) && key.addToJSMap)
      key.addToJSMap(ctx, map2, value);
    else if (merge2.isMergeKey(ctx, key))
      merge2.addMergeToJSMap(ctx, map2, value);
    else {
      const jsKey = toJS2.toJS(key, "", ctx);
      if (map2 instanceof Map) {
        map2.set(jsKey, toJS2.toJS(value, jsKey, ctx));
      } else if (map2 instanceof Set) {
        map2.add(jsKey);
      } else {
        const stringKey = stringifyKey(key, jsKey, ctx);
        const jsValue = toJS2.toJS(value, stringKey, ctx);
        if (stringKey in map2)
          Object.defineProperty(map2, stringKey, {
            value: jsValue,
            writable: true,
            enumerable: true,
            configurable: true
          });
        else
          map2[stringKey] = jsValue;
      }
    }
    return map2;
  }
  function stringifyKey(key, jsKey, ctx) {
    if (jsKey === null)
      return "";
    if (typeof jsKey !== "object")
      return String(jsKey);
    if (identity2.isNode(key) && ctx?.doc) {
      const strCtx = stringify2.createStringifyContext(ctx.doc, {});
      strCtx.anchors = /* @__PURE__ */ new Set();
      for (const node of ctx.anchors.keys())
        strCtx.anchors.add(node.anchor);
      strCtx.inFlow = true;
      strCtx.inStringifyKey = true;
      const strKey = key.toString(strCtx);
      if (!ctx.mapKeyWarned) {
        let jsonStr = JSON.stringify(strKey);
        if (jsonStr.length > 40)
          jsonStr = jsonStr.substring(0, 36) + '..."';
        log2.warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
        ctx.mapKeyWarned = true;
      }
      return strKey;
    }
    return JSON.stringify(jsKey);
  }
  addPairToJSMap.addPairToJSMap = addPairToJSMap$1;
  return addPairToJSMap;
}
var hasRequiredPair;
function requirePair() {
  if (hasRequiredPair) return Pair;
  hasRequiredPair = 1;
  var createNode2 = requireCreateNode();
  var stringifyPair2 = requireStringifyPair();
  var addPairToJSMap2 = requireAddPairToJSMap();
  var identity2 = requireIdentity();
  function createPair(key, value, ctx) {
    const k = createNode2.createNode(key, void 0, ctx);
    const v = createNode2.createNode(value, void 0, ctx);
    return new Pair$1(k, v);
  }
  let Pair$1 = class Pair2 {
    constructor(key, value = null) {
      Object.defineProperty(this, identity2.NODE_TYPE, { value: identity2.PAIR });
      this.key = key;
      this.value = value;
    }
    clone(schema2) {
      let { key, value } = this;
      if (identity2.isNode(key))
        key = key.clone(schema2);
      if (identity2.isNode(value))
        value = value.clone(schema2);
      return new Pair2(key, value);
    }
    toJSON(_, ctx) {
      const pair = ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
      return addPairToJSMap2.addPairToJSMap(ctx, pair, this);
    }
    toString(ctx, onComment, onChompKeep) {
      return ctx?.doc ? stringifyPair2.stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
    }
  };
  Pair.Pair = Pair$1;
  Pair.createPair = createPair;
  return Pair;
}
var Schema = {};
var map = {};
var YAMLMap = {};
var stringifyCollection = {};
var hasRequiredStringifyCollection;
function requireStringifyCollection() {
  if (hasRequiredStringifyCollection) return stringifyCollection;
  hasRequiredStringifyCollection = 1;
  var identity2 = requireIdentity();
  var stringify2 = requireStringify();
  var stringifyComment2 = requireStringifyComment();
  function stringifyCollection$1(collection, ctx, options) {
    const flow = ctx.inFlow ?? collection.flow;
    const stringify3 = flow ? stringifyFlowCollection : stringifyBlockCollection;
    return stringify3(collection, ctx, options);
  }
  function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
    const { indent, options: { commentString } } = ctx;
    const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
    let chompKeep = false;
    const lines = [];
    for (let i = 0; i < items.length; ++i) {
      const item = items[i];
      let comment2 = null;
      if (identity2.isNode(item)) {
        if (!chompKeep && item.spaceBefore)
          lines.push("");
        addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
        if (item.comment)
          comment2 = item.comment;
      } else if (identity2.isPair(item)) {
        const ik = identity2.isNode(item.key) ? item.key : null;
        if (ik) {
          if (!chompKeep && ik.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
        }
      }
      chompKeep = false;
      let str2 = stringify2.stringify(item, itemCtx, () => comment2 = null, () => chompKeep = true);
      if (comment2)
        str2 += stringifyComment2.lineComment(str2, itemIndent, commentString(comment2));
      if (chompKeep && comment2)
        chompKeep = false;
      lines.push(blockItemPrefix + str2);
    }
    let str;
    if (lines.length === 0) {
      str = flowChars.start + flowChars.end;
    } else {
      str = lines[0];
      for (let i = 1; i < lines.length; ++i) {
        const line = lines[i];
        str += line ? `
${indent}${line}` : "\n";
      }
    }
    if (comment) {
      str += "\n" + stringifyComment2.indentComment(commentString(comment), indent);
      if (onComment)
        onComment();
    } else if (chompKeep && onChompKeep)
      onChompKeep();
    return str;
  }
  function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
    const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
    itemIndent += indentStep;
    const itemCtx = Object.assign({}, ctx, {
      indent: itemIndent,
      inFlow: true,
      type: null
    });
    let reqNewline = false;
    let linesAtValue = 0;
    const lines = [];
    for (let i = 0; i < items.length; ++i) {
      const item = items[i];
      let comment = null;
      if (identity2.isNode(item)) {
        if (item.spaceBefore)
          lines.push("");
        addCommentBefore(ctx, lines, item.commentBefore, false);
        if (item.comment)
          comment = item.comment;
      } else if (identity2.isPair(item)) {
        const ik = identity2.isNode(item.key) ? item.key : null;
        if (ik) {
          if (ik.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, ik.commentBefore, false);
          if (ik.comment)
            reqNewline = true;
        }
        const iv = identity2.isNode(item.value) ? item.value : null;
        if (iv) {
          if (iv.comment)
            comment = iv.comment;
          if (iv.commentBefore)
            reqNewline = true;
        } else if (item.value == null && ik?.comment) {
          comment = ik.comment;
        }
      }
      if (comment)
        reqNewline = true;
      let str = stringify2.stringify(item, itemCtx, () => comment = null);
      reqNewline || (reqNewline = lines.length > linesAtValue || str.includes("\n"));
      if (i < items.length - 1) {
        str += ",";
      } else if (ctx.options.trailingComma) {
        if (ctx.options.lineWidth > 0) {
          reqNewline || (reqNewline = lines.reduce((sum, line) => sum + line.length + 2, 2) + (str.length + 2) > ctx.options.lineWidth);
        }
        if (reqNewline) {
          str += ",";
        }
      }
      if (comment)
        str += stringifyComment2.lineComment(str, itemIndent, commentString(comment));
      lines.push(str);
      linesAtValue = lines.length;
    }
    const { start, end } = flowChars;
    if (lines.length === 0) {
      return start + end;
    } else {
      if (!reqNewline) {
        const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
        reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
      }
      if (reqNewline) {
        let str = start;
        for (const line of lines)
          str += line ? `
${indentStep}${indent}${line}` : "\n";
        return `${str}
${indent}${end}`;
      } else {
        return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
      }
    }
  }
  function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
    if (comment && chompKeep)
      comment = comment.replace(/^\n+/, "");
    if (comment) {
      const ic = stringifyComment2.indentComment(commentString(comment), indent);
      lines.push(ic.trimStart());
    }
  }
  stringifyCollection.stringifyCollection = stringifyCollection$1;
  return stringifyCollection;
}
var hasRequiredYAMLMap;
function requireYAMLMap() {
  if (hasRequiredYAMLMap) return YAMLMap;
  hasRequiredYAMLMap = 1;
  var stringifyCollection2 = requireStringifyCollection();
  var addPairToJSMap2 = requireAddPairToJSMap();
  var Collection2 = requireCollection();
  var identity2 = requireIdentity();
  var Pair2 = requirePair();
  var Scalar2 = requireScalar();
  function findPair(items, key) {
    const k = identity2.isScalar(key) ? key.value : key;
    for (const it of items) {
      if (identity2.isPair(it)) {
        if (it.key === key || it.key === k)
          return it;
        if (identity2.isScalar(it.key) && it.key.value === k)
          return it;
      }
    }
    return void 0;
  }
  let YAMLMap$1 = class YAMLMap extends Collection2.Collection {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(schema2) {
      super(identity2.MAP, schema2);
      this.items = [];
    }
    /**
     * A generic collection parsing method that can be extended
     * to other node classes that inherit from YAMLMap
     */
    static from(schema2, obj, ctx) {
      const { keepUndefined, replacer } = ctx;
      const map2 = new this(schema2);
      const add = (key, value) => {
        if (typeof replacer === "function")
          value = replacer.call(obj, key, value);
        else if (Array.isArray(replacer) && !replacer.includes(key))
          return;
        if (value !== void 0 || keepUndefined)
          map2.items.push(Pair2.createPair(key, value, ctx));
      };
      if (obj instanceof Map) {
        for (const [key, value] of obj)
          add(key, value);
      } else if (obj && typeof obj === "object") {
        for (const key of Object.keys(obj))
          add(key, obj[key]);
      }
      if (typeof schema2.sortMapEntries === "function") {
        map2.items.sort(schema2.sortMapEntries);
      }
      return map2;
    }
    /**
     * Adds a value to the collection.
     *
     * @param overwrite - If not set `true`, using a key that is already in the
     *   collection will throw. Otherwise, overwrites the previous value.
     */
    add(pair, overwrite) {
      let _pair;
      if (identity2.isPair(pair))
        _pair = pair;
      else if (!pair || typeof pair !== "object" || !("key" in pair)) {
        _pair = new Pair2.Pair(pair, pair?.value);
      } else
        _pair = new Pair2.Pair(pair.key, pair.value);
      const prev = findPair(this.items, _pair.key);
      const sortEntries = this.schema?.sortMapEntries;
      if (prev) {
        if (!overwrite)
          throw new Error(`Key ${_pair.key} already set`);
        if (identity2.isScalar(prev.value) && Scalar2.isScalarValue(_pair.value))
          prev.value.value = _pair.value;
        else
          prev.value = _pair.value;
      } else if (sortEntries) {
        const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
        if (i === -1)
          this.items.push(_pair);
        else
          this.items.splice(i, 0, _pair);
      } else {
        this.items.push(_pair);
      }
    }
    delete(key) {
      const it = findPair(this.items, key);
      if (!it)
        return false;
      const del = this.items.splice(this.items.indexOf(it), 1);
      return del.length > 0;
    }
    get(key, keepScalar) {
      const it = findPair(this.items, key);
      const node = it?.value;
      return (!keepScalar && identity2.isScalar(node) ? node.value : node) ?? void 0;
    }
    has(key) {
      return !!findPair(this.items, key);
    }
    set(key, value) {
      this.add(new Pair2.Pair(key, value), true);
    }
    /**
     * @param ctx - Conversion context, originally set in Document#toJS()
     * @param {Class} Type - If set, forces the returned collection type
     * @returns Instance of Type, Map, or Object
     */
    toJSON(_, ctx, Type) {
      const map2 = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
      if (ctx?.onCreate)
        ctx.onCreate(map2);
      for (const item of this.items)
        addPairToJSMap2.addPairToJSMap(ctx, map2, item);
      return map2;
    }
    toString(ctx, onComment, onChompKeep) {
      if (!ctx)
        return JSON.stringify(this);
      for (const item of this.items) {
        if (!identity2.isPair(item))
          throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
      }
      if (!ctx.allNullValues && this.hasAllNullValues(false))
        ctx = Object.assign({}, ctx, { allNullValues: true });
      return stringifyCollection2.stringifyCollection(this, ctx, {
        blockItemPrefix: "",
        flowChars: { start: "{", end: "}" },
        itemIndent: ctx.indent || "",
        onChompKeep,
        onComment
      });
    }
  };
  YAMLMap.YAMLMap = YAMLMap$1;
  YAMLMap.findPair = findPair;
  return YAMLMap;
}
var hasRequiredMap;
function requireMap() {
  if (hasRequiredMap) return map;
  hasRequiredMap = 1;
  var identity2 = requireIdentity();
  var YAMLMap2 = requireYAMLMap();
  const map$1 = {
    collection: "map",
    default: true,
    nodeClass: YAMLMap2.YAMLMap,
    tag: "tag:yaml.org,2002:map",
    resolve(map2, onError) {
      if (!identity2.isMap(map2))
        onError("Expected a mapping for this tag");
      return map2;
    },
    createNode: (schema2, obj, ctx) => YAMLMap2.YAMLMap.from(schema2, obj, ctx)
  };
  map.map = map$1;
  return map;
}
var seq = {};
var YAMLSeq = {};
var hasRequiredYAMLSeq;
function requireYAMLSeq() {
  if (hasRequiredYAMLSeq) return YAMLSeq;
  hasRequiredYAMLSeq = 1;
  var createNode2 = requireCreateNode();
  var stringifyCollection2 = requireStringifyCollection();
  var Collection2 = requireCollection();
  var identity2 = requireIdentity();
  var Scalar2 = requireScalar();
  var toJS2 = requireToJS();
  let YAMLSeq$1 = class YAMLSeq extends Collection2.Collection {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(schema2) {
      super(identity2.SEQ, schema2);
      this.items = [];
    }
    add(value) {
      this.items.push(value);
    }
    /**
     * Removes a value from the collection.
     *
     * `key` must contain a representation of an integer for this to succeed.
     * It may be wrapped in a `Scalar`.
     *
     * @returns `true` if the item was found and removed.
     */
    delete(key) {
      const idx = asItemIndex(key);
      if (typeof idx !== "number")
        return false;
      const del = this.items.splice(idx, 1);
      return del.length > 0;
    }
    get(key, keepScalar) {
      const idx = asItemIndex(key);
      if (typeof idx !== "number")
        return void 0;
      const it = this.items[idx];
      return !keepScalar && identity2.isScalar(it) ? it.value : it;
    }
    /**
     * Checks if the collection includes a value with the key `key`.
     *
     * `key` must contain a representation of an integer for this to succeed.
     * It may be wrapped in a `Scalar`.
     */
    has(key) {
      const idx = asItemIndex(key);
      return typeof idx === "number" && idx < this.items.length;
    }
    /**
     * Sets a value in this collection. For `!!set`, `value` needs to be a
     * boolean to add/remove the item from the set.
     *
     * If `key` does not contain a representation of an integer, this will throw.
     * It may be wrapped in a `Scalar`.
     */
    set(key, value) {
      const idx = asItemIndex(key);
      if (typeof idx !== "number")
        throw new Error(`Expected a valid index, not ${key}.`);
      const prev = this.items[idx];
      if (identity2.isScalar(prev) && Scalar2.isScalarValue(value))
        prev.value = value;
      else
        this.items[idx] = value;
    }
    toJSON(_, ctx) {
      const seq2 = [];
      if (ctx?.onCreate)
        ctx.onCreate(seq2);
      let i = 0;
      for (const item of this.items)
        seq2.push(toJS2.toJS(item, String(i++), ctx));
      return seq2;
    }
    toString(ctx, onComment, onChompKeep) {
      if (!ctx)
        return JSON.stringify(this);
      return stringifyCollection2.stringifyCollection(this, ctx, {
        blockItemPrefix: "- ",
        flowChars: { start: "[", end: "]" },
        itemIndent: (ctx.indent || "") + "  ",
        onChompKeep,
        onComment
      });
    }
    static from(schema2, obj, ctx) {
      const { replacer } = ctx;
      const seq2 = new this(schema2);
      if (obj && Symbol.iterator in Object(obj)) {
        let i = 0;
        for (let it of obj) {
          if (typeof replacer === "function") {
            const key = obj instanceof Set ? it : String(i++);
            it = replacer.call(obj, key, it);
          }
          seq2.items.push(createNode2.createNode(it, void 0, ctx));
        }
      }
      return seq2;
    }
  };
  function asItemIndex(key) {
    let idx = identity2.isScalar(key) ? key.value : key;
    if (idx && typeof idx === "string")
      idx = Number(idx);
    return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
  }
  YAMLSeq.YAMLSeq = YAMLSeq$1;
  return YAMLSeq;
}
var hasRequiredSeq;
function requireSeq() {
  if (hasRequiredSeq) return seq;
  hasRequiredSeq = 1;
  var identity2 = requireIdentity();
  var YAMLSeq2 = requireYAMLSeq();
  const seq$1 = {
    collection: "seq",
    default: true,
    nodeClass: YAMLSeq2.YAMLSeq,
    tag: "tag:yaml.org,2002:seq",
    resolve(seq2, onError) {
      if (!identity2.isSeq(seq2))
        onError("Expected a sequence for this tag");
      return seq2;
    },
    createNode: (schema2, obj, ctx) => YAMLSeq2.YAMLSeq.from(schema2, obj, ctx)
  };
  seq.seq = seq$1;
  return seq;
}
var string = {};
var hasRequiredString;
function requireString() {
  if (hasRequiredString) return string;
  hasRequiredString = 1;
  var stringifyString2 = requireStringifyString();
  const string$1 = {
    identify: (value) => typeof value === "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (str) => str,
    stringify(item, ctx, onComment, onChompKeep) {
      ctx = Object.assign({ actualString: true }, ctx);
      return stringifyString2.stringifyString(item, ctx, onComment, onChompKeep);
    }
  };
  string.string = string$1;
  return string;
}
var tags = {};
var _null = {};
var hasRequired_null;
function require_null() {
  if (hasRequired_null) return _null;
  hasRequired_null = 1;
  var Scalar2 = requireScalar();
  const nullTag = {
    identify: (value) => value == null,
    createNode: () => new Scalar2.Scalar(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new Scalar2.Scalar(null),
    stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
  };
  _null.nullTag = nullTag;
  return _null;
}
var bool$1 = {};
var hasRequiredBool$1;
function requireBool$1() {
  if (hasRequiredBool$1) return bool$1;
  hasRequiredBool$1 = 1;
  var Scalar2 = requireScalar();
  const boolTag = {
    identify: (value) => typeof value === "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (str) => new Scalar2.Scalar(str[0] === "t" || str[0] === "T"),
    stringify({ source, value }, ctx) {
      if (source && boolTag.test.test(source)) {
        const sv = source[0] === "t" || source[0] === "T";
        if (value === sv)
          return source;
      }
      return value ? ctx.options.trueStr : ctx.options.falseStr;
    }
  };
  bool$1.boolTag = boolTag;
  return bool$1;
}
var float$1 = {};
var stringifyNumber = {};
var hasRequiredStringifyNumber;
function requireStringifyNumber() {
  if (hasRequiredStringifyNumber) return stringifyNumber;
  hasRequiredStringifyNumber = 1;
  function stringifyNumber$1({ format, minFractionDigits, tag, value }) {
    if (typeof value === "bigint")
      return String(value);
    const num = typeof value === "number" ? value : Number(value);
    if (!isFinite(num))
      return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
    let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
    if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^-?\d/.test(n) && !n.includes("e")) {
      let i = n.indexOf(".");
      if (i < 0) {
        i = n.length;
        n += ".";
      }
      let d = minFractionDigits - (n.length - i - 1);
      while (d-- > 0)
        n += "0";
    }
    return n;
  }
  stringifyNumber.stringifyNumber = stringifyNumber$1;
  return stringifyNumber;
}
var hasRequiredFloat$1;
function requireFloat$1() {
  if (hasRequiredFloat$1) return float$1;
  hasRequiredFloat$1 = 1;
  var Scalar2 = requireScalar();
  var stringifyNumber2 = requireStringifyNumber();
  const floatNaN = {
    identify: (value) => typeof value === "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: stringifyNumber2.stringifyNumber
  };
  const floatExp = {
    identify: (value) => typeof value === "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (str) => parseFloat(str),
    stringify(node) {
      const num = Number(node.value);
      return isFinite(num) ? num.toExponential() : stringifyNumber2.stringifyNumber(node);
    }
  };
  const float2 = {
    identify: (value) => typeof value === "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(str) {
      const node = new Scalar2.Scalar(parseFloat(str));
      const dot = str.indexOf(".");
      if (dot !== -1 && str[str.length - 1] === "0")
        node.minFractionDigits = str.length - dot - 1;
      return node;
    },
    stringify: stringifyNumber2.stringifyNumber
  };
  float$1.float = float2;
  float$1.floatExp = floatExp;
  float$1.floatNaN = floatNaN;
  return float$1;
}
var int$1 = {};
var hasRequiredInt$1;
function requireInt$1() {
  if (hasRequiredInt$1) return int$1;
  hasRequiredInt$1 = 1;
  var stringifyNumber2 = requireStringifyNumber();
  const intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
  const intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
  function intStringify(node, radix, prefix) {
    const { value } = node;
    if (intIdentify(value) && value >= 0)
      return prefix + value.toString(radix);
    return stringifyNumber2.stringifyNumber(node);
  }
  const intOct = {
    identify: (value) => intIdentify(value) && value >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
    stringify: (node) => intStringify(node, 8, "0o")
  };
  const int2 = {
    identify: intIdentify,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
    stringify: stringifyNumber2.stringifyNumber
  };
  const intHex = {
    identify: (value) => intIdentify(value) && value >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
    stringify: (node) => intStringify(node, 16, "0x")
  };
  int$1.int = int2;
  int$1.intHex = intHex;
  int$1.intOct = intOct;
  return int$1;
}
var schema$2 = {};
var hasRequiredSchema$3;
function requireSchema$3() {
  if (hasRequiredSchema$3) return schema$2;
  hasRequiredSchema$3 = 1;
  var map2 = requireMap();
  var _null2 = require_null();
  var seq2 = requireSeq();
  var string2 = requireString();
  var bool2 = requireBool$1();
  var float2 = requireFloat$1();
  var int2 = requireInt$1();
  const schema2 = [
    map2.map,
    seq2.seq,
    string2.string,
    _null2.nullTag,
    bool2.boolTag,
    int2.intOct,
    int2.int,
    int2.intHex,
    float2.floatNaN,
    float2.floatExp,
    float2.float
  ];
  schema$2.schema = schema2;
  return schema$2;
}
var schema$1 = {};
var hasRequiredSchema$2;
function requireSchema$2() {
  if (hasRequiredSchema$2) return schema$1;
  hasRequiredSchema$2 = 1;
  var Scalar2 = requireScalar();
  var map2 = requireMap();
  var seq2 = requireSeq();
  function intIdentify(value) {
    return typeof value === "bigint" || Number.isInteger(value);
  }
  const stringifyJSON = ({ value }) => JSON.stringify(value);
  const jsonScalars = [
    {
      identify: (value) => typeof value === "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (str) => str,
      stringify: stringifyJSON
    },
    {
      identify: (value) => value == null,
      createNode: () => new Scalar2.Scalar(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: stringifyJSON
    },
    {
      identify: (value) => typeof value === "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (str) => str === "true",
      stringify: stringifyJSON
    },
    {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
      stringify: ({ value }) => intIdentify(value) ? value.toString() : JSON.stringify(value)
    },
    {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (str) => parseFloat(str),
      stringify: stringifyJSON
    }
  ];
  const jsonError = {
    default: true,
    tag: "",
    test: /^/,
    resolve(str, onError) {
      onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
      return str;
    }
  };
  const schema2 = [map2.map, seq2.seq].concat(jsonScalars, jsonError);
  schema$1.schema = schema2;
  return schema$1;
}
var binary = {};
var hasRequiredBinary;
function requireBinary() {
  if (hasRequiredBinary) return binary;
  hasRequiredBinary = 1;
  var node_buffer = require$$0$1;
  var Scalar2 = requireScalar();
  var stringifyString2 = requireStringifyString();
  const binary$1 = {
    identify: (value) => value instanceof Uint8Array,
    // Buffer inherits from Uint8Array
    default: false,
    tag: "tag:yaml.org,2002:binary",
    /**
     * Returns a Buffer in node and an Uint8Array in browsers
     *
     * To use the resulting buffer as an image, you'll want to do something like:
     *
     *   const blob = new Blob([buffer], { type: 'image/jpeg' })
     *   document.querySelector('#photo').src = URL.createObjectURL(blob)
     */
    resolve(src, onError) {
      if (typeof node_buffer.Buffer === "function") {
        return node_buffer.Buffer.from(src, "base64");
      } else if (typeof atob === "function") {
        const str = atob(src.replace(/[\n\r]/g, ""));
        const buffer = new Uint8Array(str.length);
        for (let i = 0; i < str.length; ++i)
          buffer[i] = str.charCodeAt(i);
        return buffer;
      } else {
        onError("This environment does not support reading binary tags; either Buffer or atob is required");
        return src;
      }
    },
    stringify({ comment, type, value }, ctx, onComment, onChompKeep) {
      if (!value)
        return "";
      const buf = value;
      let str;
      if (typeof node_buffer.Buffer === "function") {
        str = buf instanceof node_buffer.Buffer ? buf.toString("base64") : node_buffer.Buffer.from(buf.buffer).toString("base64");
      } else if (typeof btoa === "function") {
        let s = "";
        for (let i = 0; i < buf.length; ++i)
          s += String.fromCharCode(buf[i]);
        str = btoa(s);
      } else {
        throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      }
      type ?? (type = Scalar2.Scalar.BLOCK_LITERAL);
      if (type !== Scalar2.Scalar.QUOTE_DOUBLE) {
        const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
        const n = Math.ceil(str.length / lineWidth);
        const lines = new Array(n);
        for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
          lines[i] = str.substr(o, lineWidth);
        }
        str = lines.join(type === Scalar2.Scalar.BLOCK_LITERAL ? "\n" : " ");
      }
      return stringifyString2.stringifyString({ comment, type, value: str }, ctx, onComment, onChompKeep);
    }
  };
  binary.binary = binary$1;
  return binary;
}
var omap = {};
var pairs = {};
var hasRequiredPairs;
function requirePairs() {
  if (hasRequiredPairs) return pairs;
  hasRequiredPairs = 1;
  var identity2 = requireIdentity();
  var Pair2 = requirePair();
  var Scalar2 = requireScalar();
  var YAMLSeq2 = requireYAMLSeq();
  function resolvePairs(seq2, onError) {
    if (identity2.isSeq(seq2)) {
      for (let i = 0; i < seq2.items.length; ++i) {
        let item = seq2.items[i];
        if (identity2.isPair(item))
          continue;
        else if (identity2.isMap(item)) {
          if (item.items.length > 1)
            onError("Each pair must have its own sequence indicator");
          const pair = item.items[0] || new Pair2.Pair(new Scalar2.Scalar(null));
          if (item.commentBefore)
            pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore;
          if (item.comment) {
            const cn = pair.value ?? pair.key;
            cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
          }
          item = pair;
        }
        seq2.items[i] = identity2.isPair(item) ? item : new Pair2.Pair(item);
      }
    } else
      onError("Expected a sequence for this tag");
    return seq2;
  }
  function createPairs(schema2, iterable, ctx) {
    const { replacer } = ctx;
    const pairs2 = new YAMLSeq2.YAMLSeq(schema2);
    pairs2.tag = "tag:yaml.org,2002:pairs";
    let i = 0;
    if (iterable && Symbol.iterator in Object(iterable))
      for (let it of iterable) {
        if (typeof replacer === "function")
          it = replacer.call(iterable, String(i++), it);
        let key, value;
        if (Array.isArray(it)) {
          if (it.length === 2) {
            key = it[0];
            value = it[1];
          } else
            throw new TypeError(`Expected [key, value] tuple: ${it}`);
        } else if (it && it instanceof Object) {
          const keys = Object.keys(it);
          if (keys.length === 1) {
            key = keys[0];
            value = it[key];
          } else {
            throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
          }
        } else {
          key = it;
        }
        pairs2.items.push(Pair2.createPair(key, value, ctx));
      }
    return pairs2;
  }
  const pairs$1 = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: resolvePairs,
    createNode: createPairs
  };
  pairs.createPairs = createPairs;
  pairs.pairs = pairs$1;
  pairs.resolvePairs = resolvePairs;
  return pairs;
}
var hasRequiredOmap;
function requireOmap() {
  if (hasRequiredOmap) return omap;
  hasRequiredOmap = 1;
  var identity2 = requireIdentity();
  var toJS2 = requireToJS();
  var YAMLMap2 = requireYAMLMap();
  var YAMLSeq2 = requireYAMLSeq();
  var pairs2 = requirePairs();
  class YAMLOMap extends YAMLSeq2.YAMLSeq {
    constructor() {
      super();
      this.add = YAMLMap2.YAMLMap.prototype.add.bind(this);
      this.delete = YAMLMap2.YAMLMap.prototype.delete.bind(this);
      this.get = YAMLMap2.YAMLMap.prototype.get.bind(this);
      this.has = YAMLMap2.YAMLMap.prototype.has.bind(this);
      this.set = YAMLMap2.YAMLMap.prototype.set.bind(this);
      this.tag = YAMLOMap.tag;
    }
    /**
     * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
     * but TypeScript won't allow widening the signature of a child method.
     */
    toJSON(_, ctx) {
      if (!ctx)
        return super.toJSON(_);
      const map2 = /* @__PURE__ */ new Map();
      if (ctx?.onCreate)
        ctx.onCreate(map2);
      for (const pair of this.items) {
        let key, value;
        if (identity2.isPair(pair)) {
          key = toJS2.toJS(pair.key, "", ctx);
          value = toJS2.toJS(pair.value, key, ctx);
        } else {
          key = toJS2.toJS(pair, "", ctx);
        }
        if (map2.has(key))
          throw new Error("Ordered maps must not include duplicate keys");
        map2.set(key, value);
      }
      return map2;
    }
    static from(schema2, iterable, ctx) {
      const pairs$1 = pairs2.createPairs(schema2, iterable, ctx);
      const omap2 = new this();
      omap2.items = pairs$1.items;
      return omap2;
    }
  }
  YAMLOMap.tag = "tag:yaml.org,2002:omap";
  const omap$1 = {
    collection: "seq",
    identify: (value) => value instanceof Map,
    nodeClass: YAMLOMap,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(seq2, onError) {
      const pairs$1 = pairs2.resolvePairs(seq2, onError);
      const seenKeys = [];
      for (const { key } of pairs$1.items) {
        if (identity2.isScalar(key)) {
          if (seenKeys.includes(key.value)) {
            onError(`Ordered maps must not include duplicate keys: ${key.value}`);
          } else {
            seenKeys.push(key.value);
          }
        }
      }
      return Object.assign(new YAMLOMap(), pairs$1);
    },
    createNode: (schema2, iterable, ctx) => YAMLOMap.from(schema2, iterable, ctx)
  };
  omap.YAMLOMap = YAMLOMap;
  omap.omap = omap$1;
  return omap;
}
var schema = {};
var bool = {};
var hasRequiredBool;
function requireBool() {
  if (hasRequiredBool) return bool;
  hasRequiredBool = 1;
  var Scalar2 = requireScalar();
  function boolStringify({ value, source }, ctx) {
    const boolObj = value ? trueTag : falseTag;
    if (source && boolObj.test.test(source))
      return source;
    return value ? ctx.options.trueStr : ctx.options.falseStr;
  }
  const trueTag = {
    identify: (value) => value === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new Scalar2.Scalar(true),
    stringify: boolStringify
  };
  const falseTag = {
    identify: (value) => value === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new Scalar2.Scalar(false),
    stringify: boolStringify
  };
  bool.falseTag = falseTag;
  bool.trueTag = trueTag;
  return bool;
}
var float = {};
var hasRequiredFloat;
function requireFloat() {
  if (hasRequiredFloat) return float;
  hasRequiredFloat = 1;
  var Scalar2 = requireScalar();
  var stringifyNumber2 = requireStringifyNumber();
  const floatNaN = {
    identify: (value) => typeof value === "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: stringifyNumber2.stringifyNumber
  };
  const floatExp = {
    identify: (value) => typeof value === "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (str) => parseFloat(str.replace(/_/g, "")),
    stringify(node) {
      const num = Number(node.value);
      return isFinite(num) ? num.toExponential() : stringifyNumber2.stringifyNumber(node);
    }
  };
  const float$12 = {
    identify: (value) => typeof value === "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(str) {
      const node = new Scalar2.Scalar(parseFloat(str.replace(/_/g, "")));
      const dot = str.indexOf(".");
      if (dot !== -1) {
        const f = str.substring(dot + 1).replace(/_/g, "");
        if (f[f.length - 1] === "0")
          node.minFractionDigits = f.length;
      }
      return node;
    },
    stringify: stringifyNumber2.stringifyNumber
  };
  float.float = float$12;
  float.floatExp = floatExp;
  float.floatNaN = floatNaN;
  return float;
}
var int = {};
var hasRequiredInt;
function requireInt() {
  if (hasRequiredInt) return int;
  hasRequiredInt = 1;
  var stringifyNumber2 = requireStringifyNumber();
  const intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
  function intResolve(str, offset, radix, { intAsBigInt }) {
    const sign = str[0];
    if (sign === "-" || sign === "+")
      offset += 1;
    str = str.substring(offset).replace(/_/g, "");
    if (intAsBigInt) {
      switch (radix) {
        case 2:
          str = `0b${str}`;
          break;
        case 8:
          str = `0o${str}`;
          break;
        case 16:
          str = `0x${str}`;
          break;
      }
      const n2 = BigInt(str);
      return sign === "-" ? BigInt(-1) * n2 : n2;
    }
    const n = parseInt(str, radix);
    return sign === "-" ? -1 * n : n;
  }
  function intStringify(node, radix, prefix) {
    const { value } = node;
    if (intIdentify(value)) {
      const str = value.toString(radix);
      return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
    }
    return stringifyNumber2.stringifyNumber(node);
  }
  const intBin = {
    identify: intIdentify,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (str, _onError, opt) => intResolve(str, 2, 2, opt),
    stringify: (node) => intStringify(node, 2, "0b")
  };
  const intOct = {
    identify: intIdentify,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (str, _onError, opt) => intResolve(str, 1, 8, opt),
    stringify: (node) => intStringify(node, 8, "0")
  };
  const int$12 = {
    identify: intIdentify,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
    stringify: stringifyNumber2.stringifyNumber
  };
  const intHex = {
    identify: intIdentify,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
    stringify: (node) => intStringify(node, 16, "0x")
  };
  int.int = int$12;
  int.intBin = intBin;
  int.intHex = intHex;
  int.intOct = intOct;
  return int;
}
var set = {};
var hasRequiredSet;
function requireSet() {
  if (hasRequiredSet) return set;
  hasRequiredSet = 1;
  var identity2 = requireIdentity();
  var Pair2 = requirePair();
  var YAMLMap2 = requireYAMLMap();
  class YAMLSet extends YAMLMap2.YAMLMap {
    constructor(schema2) {
      super(schema2);
      this.tag = YAMLSet.tag;
    }
    add(key) {
      let pair;
      if (identity2.isPair(key))
        pair = key;
      else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
        pair = new Pair2.Pair(key.key, null);
      else
        pair = new Pair2.Pair(key, null);
      const prev = YAMLMap2.findPair(this.items, pair.key);
      if (!prev)
        this.items.push(pair);
    }
    /**
     * If `keepPair` is `true`, returns the Pair matching `key`.
     * Otherwise, returns the value of that Pair's key.
     */
    get(key, keepPair) {
      const pair = YAMLMap2.findPair(this.items, key);
      return !keepPair && identity2.isPair(pair) ? identity2.isScalar(pair.key) ? pair.key.value : pair.key : pair;
    }
    set(key, value) {
      if (typeof value !== "boolean")
        throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
      const prev = YAMLMap2.findPair(this.items, key);
      if (prev && !value) {
        this.items.splice(this.items.indexOf(prev), 1);
      } else if (!prev && value) {
        this.items.push(new Pair2.Pair(key));
      }
    }
    toJSON(_, ctx) {
      return super.toJSON(_, ctx, Set);
    }
    toString(ctx, onComment, onChompKeep) {
      if (!ctx)
        return JSON.stringify(this);
      if (this.hasAllNullValues(true))
        return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
      else
        throw new Error("Set items must all have null values");
    }
    static from(schema2, iterable, ctx) {
      const { replacer } = ctx;
      const set2 = new this(schema2);
      if (iterable && Symbol.iterator in Object(iterable))
        for (let value of iterable) {
          if (typeof replacer === "function")
            value = replacer.call(iterable, value, value);
          set2.items.push(Pair2.createPair(value, null, ctx));
        }
      return set2;
    }
  }
  YAMLSet.tag = "tag:yaml.org,2002:set";
  const set$1 = {
    collection: "map",
    identify: (value) => value instanceof Set,
    nodeClass: YAMLSet,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (schema2, iterable, ctx) => YAMLSet.from(schema2, iterable, ctx),
    resolve(map2, onError) {
      if (identity2.isMap(map2)) {
        if (map2.hasAllNullValues(true))
          return Object.assign(new YAMLSet(), map2);
        else
          onError("Set items must all have null values");
      } else
        onError("Expected a mapping for this tag");
      return map2;
    }
  };
  set.YAMLSet = YAMLSet;
  set.set = set$1;
  return set;
}
var timestamp = {};
var hasRequiredTimestamp;
function requireTimestamp() {
  if (hasRequiredTimestamp) return timestamp;
  hasRequiredTimestamp = 1;
  var stringifyNumber2 = requireStringifyNumber();
  function parseSexagesimal(str, asBigInt) {
    const sign = str[0];
    const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
    const num = (n) => asBigInt ? BigInt(n) : Number(n);
    const res = parts.replace(/_/g, "").split(":").reduce((res2, p) => res2 * num(60) + num(p), num(0));
    return sign === "-" ? num(-1) * res : res;
  }
  function stringifySexagesimal(node) {
    let { value } = node;
    let num = (n) => n;
    if (typeof value === "bigint")
      num = (n) => BigInt(n);
    else if (isNaN(value) || !isFinite(value))
      return stringifyNumber2.stringifyNumber(node);
    let sign = "";
    if (value < 0) {
      sign = "-";
      value *= num(-1);
    }
    const _60 = num(60);
    const parts = [value % _60];
    if (value < 60) {
      parts.unshift(0);
    } else {
      value = (value - parts[0]) / _60;
      parts.unshift(value % _60);
      if (value >= 60) {
        value = (value - parts[0]) / _60;
        parts.unshift(value);
      }
    }
    return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const intTime = {
    identify: (value) => typeof value === "bigint" || Number.isInteger(value),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
    stringify: stringifySexagesimal
  };
  const floatTime = {
    identify: (value) => typeof value === "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (str) => parseSexagesimal(str, false),
    stringify: stringifySexagesimal
  };
  const timestamp$1 = {
    identify: (value) => value instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
    // may be omitted altogether, resulting in a date format. In such a case, the time part is
    // assumed to be 00:00:00Z (start of day, UTC).
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(str) {
      const match = str.match(timestamp$1.test);
      if (!match)
        throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, year, month, day, hour, minute, second] = match.map(Number);
      const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
      let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
      const tz = match[8];
      if (tz && tz !== "Z") {
        let d = parseSexagesimal(tz, false);
        if (Math.abs(d) < 30)
          d *= 60;
        date -= 6e4 * d;
      }
      return new Date(date);
    },
    stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
  };
  timestamp.floatTime = floatTime;
  timestamp.intTime = intTime;
  timestamp.timestamp = timestamp$1;
  return timestamp;
}
var hasRequiredSchema$1;
function requireSchema$1() {
  if (hasRequiredSchema$1) return schema;
  hasRequiredSchema$1 = 1;
  var map2 = requireMap();
  var _null2 = require_null();
  var seq2 = requireSeq();
  var string2 = requireString();
  var binary2 = requireBinary();
  var bool2 = requireBool();
  var float2 = requireFloat();
  var int2 = requireInt();
  var merge2 = requireMerge();
  var omap2 = requireOmap();
  var pairs2 = requirePairs();
  var set2 = requireSet();
  var timestamp2 = requireTimestamp();
  const schema$12 = [
    map2.map,
    seq2.seq,
    string2.string,
    _null2.nullTag,
    bool2.trueTag,
    bool2.falseTag,
    int2.intBin,
    int2.intOct,
    int2.int,
    int2.intHex,
    float2.floatNaN,
    float2.floatExp,
    float2.float,
    binary2.binary,
    merge2.merge,
    omap2.omap,
    pairs2.pairs,
    set2.set,
    timestamp2.intTime,
    timestamp2.floatTime,
    timestamp2.timestamp
  ];
  schema.schema = schema$12;
  return schema;
}
var hasRequiredTags;
function requireTags() {
  if (hasRequiredTags) return tags;
  hasRequiredTags = 1;
  var map2 = requireMap();
  var _null2 = require_null();
  var seq2 = requireSeq();
  var string2 = requireString();
  var bool2 = requireBool$1();
  var float2 = requireFloat$1();
  var int2 = requireInt$1();
  var schema2 = requireSchema$3();
  var schema$12 = requireSchema$2();
  var binary2 = requireBinary();
  var merge2 = requireMerge();
  var omap2 = requireOmap();
  var pairs2 = requirePairs();
  var schema$22 = requireSchema$1();
  var set2 = requireSet();
  var timestamp2 = requireTimestamp();
  const schemas = /* @__PURE__ */ new Map([
    ["core", schema2.schema],
    ["failsafe", [map2.map, seq2.seq, string2.string]],
    ["json", schema$12.schema],
    ["yaml11", schema$22.schema],
    ["yaml-1.1", schema$22.schema]
  ]);
  const tagsByName = {
    binary: binary2.binary,
    bool: bool2.boolTag,
    float: float2.float,
    floatExp: float2.floatExp,
    floatNaN: float2.floatNaN,
    floatTime: timestamp2.floatTime,
    int: int2.int,
    intHex: int2.intHex,
    intOct: int2.intOct,
    intTime: timestamp2.intTime,
    map: map2.map,
    merge: merge2.merge,
    null: _null2.nullTag,
    omap: omap2.omap,
    pairs: pairs2.pairs,
    seq: seq2.seq,
    set: set2.set,
    timestamp: timestamp2.timestamp
  };
  const coreKnownTags = {
    "tag:yaml.org,2002:binary": binary2.binary,
    "tag:yaml.org,2002:merge": merge2.merge,
    "tag:yaml.org,2002:omap": omap2.omap,
    "tag:yaml.org,2002:pairs": pairs2.pairs,
    "tag:yaml.org,2002:set": set2.set,
    "tag:yaml.org,2002:timestamp": timestamp2.timestamp
  };
  function getTags(customTags, schemaName, addMergeTag) {
    const schemaTags = schemas.get(schemaName);
    if (schemaTags && !customTags) {
      return addMergeTag && !schemaTags.includes(merge2.merge) ? schemaTags.concat(merge2.merge) : schemaTags.slice();
    }
    let tags2 = schemaTags;
    if (!tags2) {
      if (Array.isArray(customTags))
        tags2 = [];
      else {
        const keys = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
        throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
      }
    }
    if (Array.isArray(customTags)) {
      for (const tag of customTags)
        tags2 = tags2.concat(tag);
    } else if (typeof customTags === "function") {
      tags2 = customTags(tags2.slice());
    }
    if (addMergeTag)
      tags2 = tags2.concat(merge2.merge);
    return tags2.reduce((tags3, tag) => {
      const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
      if (!tagObj) {
        const tagName = JSON.stringify(tag);
        const keys = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
        throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
      }
      if (!tags3.includes(tagObj))
        tags3.push(tagObj);
      return tags3;
    }, []);
  }
  tags.coreKnownTags = coreKnownTags;
  tags.getTags = getTags;
  return tags;
}
var hasRequiredSchema;
function requireSchema() {
  if (hasRequiredSchema) return Schema;
  hasRequiredSchema = 1;
  var identity2 = requireIdentity();
  var map2 = requireMap();
  var seq2 = requireSeq();
  var string2 = requireString();
  var tags2 = requireTags();
  const sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
  let Schema$1 = class Schema2 {
    constructor({ compat, customTags, merge: merge2, resolveKnownTags, schema: schema2, sortMapEntries, toStringDefaults }) {
      this.compat = Array.isArray(compat) ? tags2.getTags(compat, "compat") : compat ? tags2.getTags(null, compat) : null;
      this.name = typeof schema2 === "string" && schema2 || "core";
      this.knownTags = resolveKnownTags ? tags2.coreKnownTags : {};
      this.tags = tags2.getTags(customTags, this.name, merge2);
      this.toStringOptions = toStringDefaults ?? null;
      Object.defineProperty(this, identity2.MAP, { value: map2.map });
      Object.defineProperty(this, identity2.SCALAR, { value: string2.string });
      Object.defineProperty(this, identity2.SEQ, { value: seq2.seq });
      this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
    }
    clone() {
      const copy = Object.create(Schema2.prototype, Object.getOwnPropertyDescriptors(this));
      copy.tags = this.tags.slice();
      return copy;
    }
  };
  Schema.Schema = Schema$1;
  return Schema;
}
var stringifyDocument = {};
var hasRequiredStringifyDocument;
function requireStringifyDocument() {
  if (hasRequiredStringifyDocument) return stringifyDocument;
  hasRequiredStringifyDocument = 1;
  var identity2 = requireIdentity();
  var stringify2 = requireStringify();
  var stringifyComment2 = requireStringifyComment();
  function stringifyDocument$1(doc, options) {
    const lines = [];
    let hasDirectives = options.directives === true;
    if (options.directives !== false && doc.directives) {
      const dir = doc.directives.toString(doc);
      if (dir) {
        lines.push(dir);
        hasDirectives = true;
      } else if (doc.directives.docStart)
        hasDirectives = true;
    }
    if (hasDirectives)
      lines.push("---");
    const ctx = stringify2.createStringifyContext(doc, options);
    const { commentString } = ctx.options;
    if (doc.commentBefore) {
      if (lines.length !== 1)
        lines.unshift("");
      const cs = commentString(doc.commentBefore);
      lines.unshift(stringifyComment2.indentComment(cs, ""));
    }
    let chompKeep = false;
    let contentComment = null;
    if (doc.contents) {
      if (identity2.isNode(doc.contents)) {
        if (doc.contents.spaceBefore && hasDirectives)
          lines.push("");
        if (doc.contents.commentBefore) {
          const cs = commentString(doc.contents.commentBefore);
          lines.push(stringifyComment2.indentComment(cs, ""));
        }
        ctx.forceBlockIndent = !!doc.comment;
        contentComment = doc.contents.comment;
      }
      const onChompKeep = contentComment ? void 0 : () => chompKeep = true;
      let body = stringify2.stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
      if (contentComment)
        body += stringifyComment2.lineComment(body, "", commentString(contentComment));
      if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
        lines[lines.length - 1] = `--- ${body}`;
      } else
        lines.push(body);
    } else {
      lines.push(stringify2.stringify(doc.contents, ctx));
    }
    if (doc.directives?.docEnd) {
      if (doc.comment) {
        const cs = commentString(doc.comment);
        if (cs.includes("\n")) {
          lines.push("...");
          lines.push(stringifyComment2.indentComment(cs, ""));
        } else {
          lines.push(`... ${cs}`);
        }
      } else {
        lines.push("...");
      }
    } else {
      let dc = doc.comment;
      if (dc && chompKeep)
        dc = dc.replace(/^\n+/, "");
      if (dc) {
        if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "")
          lines.push("");
        lines.push(stringifyComment2.indentComment(commentString(dc), ""));
      }
    }
    return lines.join("\n") + "\n";
  }
  stringifyDocument.stringifyDocument = stringifyDocument$1;
  return stringifyDocument;
}
var hasRequiredDocument;
function requireDocument() {
  if (hasRequiredDocument) return Document;
  hasRequiredDocument = 1;
  var Alias2 = requireAlias();
  var Collection2 = requireCollection();
  var identity2 = requireIdentity();
  var Pair2 = requirePair();
  var toJS2 = requireToJS();
  var Schema2 = requireSchema();
  var stringifyDocument2 = requireStringifyDocument();
  var anchors2 = requireAnchors();
  var applyReviver2 = requireApplyReviver();
  var createNode2 = requireCreateNode();
  var directives2 = requireDirectives();
  let Document$1 = class Document2 {
    constructor(value, replacer, options) {
      this.commentBefore = null;
      this.comment = null;
      this.errors = [];
      this.warnings = [];
      Object.defineProperty(this, identity2.NODE_TYPE, { value: identity2.DOC });
      let _replacer = null;
      if (typeof replacer === "function" || Array.isArray(replacer)) {
        _replacer = replacer;
      } else if (options === void 0 && replacer) {
        options = replacer;
        replacer = void 0;
      }
      const opt = Object.assign({
        intAsBigInt: false,
        keepSourceTokens: false,
        logLevel: "warn",
        prettyErrors: true,
        strict: true,
        stringKeys: false,
        uniqueKeys: true,
        version: "1.2"
      }, options);
      this.options = opt;
      let { version } = opt;
      if (options?._directives) {
        this.directives = options._directives.atDocument();
        if (this.directives.yaml.explicit)
          version = this.directives.yaml.version;
      } else
        this.directives = new directives2.Directives({ version });
      this.setSchema(version, options);
      this.contents = value === void 0 ? null : this.createNode(value, _replacer, options);
    }
    /**
     * Create a deep copy of this Document and its contents.
     *
     * Custom Node values that inherit from `Object` still refer to their original instances.
     */
    clone() {
      const copy = Object.create(Document2.prototype, {
        [identity2.NODE_TYPE]: { value: identity2.DOC }
      });
      copy.commentBefore = this.commentBefore;
      copy.comment = this.comment;
      copy.errors = this.errors.slice();
      copy.warnings = this.warnings.slice();
      copy.options = Object.assign({}, this.options);
      if (this.directives)
        copy.directives = this.directives.clone();
      copy.schema = this.schema.clone();
      copy.contents = identity2.isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
      if (this.range)
        copy.range = this.range.slice();
      return copy;
    }
    /** Adds a value to the document. */
    add(value) {
      if (assertCollection(this.contents))
        this.contents.add(value);
    }
    /** Adds a value to the document. */
    addIn(path, value) {
      if (assertCollection(this.contents))
        this.contents.addIn(path, value);
    }
    /**
     * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
     *
     * If `node` already has an anchor, `name` is ignored.
     * Otherwise, the `node.anchor` value will be set to `name`,
     * or if an anchor with that name is already present in the document,
     * `name` will be used as a prefix for a new unique anchor.
     * If `name` is undefined, the generated anchor will use 'a' as a prefix.
     */
    createAlias(node, name) {
      if (!node.anchor) {
        const prev = anchors2.anchorNames(this);
        node.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
        !name || prev.has(name) ? anchors2.findNewAnchor(name || "a", prev) : name;
      }
      return new Alias2.Alias(node.anchor);
    }
    createNode(value, replacer, options) {
      let _replacer = void 0;
      if (typeof replacer === "function") {
        value = replacer.call({ "": value }, "", value);
        _replacer = replacer;
      } else if (Array.isArray(replacer)) {
        const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
        const asStr = replacer.filter(keyToStr).map(String);
        if (asStr.length > 0)
          replacer = replacer.concat(asStr);
        _replacer = replacer;
      } else if (options === void 0 && replacer) {
        options = replacer;
        replacer = void 0;
      }
      const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
      const { onAnchor, setAnchors, sourceObjects } = anchors2.createNodeAnchors(
        this,
        // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
        anchorPrefix || "a"
      );
      const ctx = {
        aliasDuplicateObjects: aliasDuplicateObjects ?? true,
        keepUndefined: keepUndefined ?? false,
        onAnchor,
        onTagObj,
        replacer: _replacer,
        schema: this.schema,
        sourceObjects
      };
      const node = createNode2.createNode(value, tag, ctx);
      if (flow && identity2.isCollection(node))
        node.flow = true;
      setAnchors();
      return node;
    }
    /**
     * Convert a key and a value into a `Pair` using the current schema,
     * recursively wrapping all values as `Scalar` or `Collection` nodes.
     */
    createPair(key, value, options = {}) {
      const k = this.createNode(key, null, options);
      const v = this.createNode(value, null, options);
      return new Pair2.Pair(k, v);
    }
    /**
     * Removes a value from the document.
     * @returns `true` if the item was found and removed.
     */
    delete(key) {
      return assertCollection(this.contents) ? this.contents.delete(key) : false;
    }
    /**
     * Removes a value from the document.
     * @returns `true` if the item was found and removed.
     */
    deleteIn(path) {
      if (Collection2.isEmptyPath(path)) {
        if (this.contents == null)
          return false;
        this.contents = null;
        return true;
      }
      return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
    }
    /**
     * Returns item at `key`, or `undefined` if not found. By default unwraps
     * scalar values from their surrounding node; to disable set `keepScalar` to
     * `true` (collections are always returned intact).
     */
    get(key, keepScalar) {
      return identity2.isCollection(this.contents) ? this.contents.get(key, keepScalar) : void 0;
    }
    /**
     * Returns item at `path`, or `undefined` if not found. By default unwraps
     * scalar values from their surrounding node; to disable set `keepScalar` to
     * `true` (collections are always returned intact).
     */
    getIn(path, keepScalar) {
      if (Collection2.isEmptyPath(path))
        return !keepScalar && identity2.isScalar(this.contents) ? this.contents.value : this.contents;
      return identity2.isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : void 0;
    }
    /**
     * Checks if the document includes a value with the key `key`.
     */
    has(key) {
      return identity2.isCollection(this.contents) ? this.contents.has(key) : false;
    }
    /**
     * Checks if the document includes a value at `path`.
     */
    hasIn(path) {
      if (Collection2.isEmptyPath(path))
        return this.contents !== void 0;
      return identity2.isCollection(this.contents) ? this.contents.hasIn(path) : false;
    }
    /**
     * Sets a value in this document. For `!!set`, `value` needs to be a
     * boolean to add/remove the item from the set.
     */
    set(key, value) {
      if (this.contents == null) {
        this.contents = Collection2.collectionFromPath(this.schema, [key], value);
      } else if (assertCollection(this.contents)) {
        this.contents.set(key, value);
      }
    }
    /**
     * Sets a value in this document. For `!!set`, `value` needs to be a
     * boolean to add/remove the item from the set.
     */
    setIn(path, value) {
      if (Collection2.isEmptyPath(path)) {
        this.contents = value;
      } else if (this.contents == null) {
        this.contents = Collection2.collectionFromPath(this.schema, Array.from(path), value);
      } else if (assertCollection(this.contents)) {
        this.contents.setIn(path, value);
      }
    }
    /**
     * Change the YAML version and schema used by the document.
     * A `null` version disables support for directives, explicit tags, anchors, and aliases.
     * It also requires the `schema` option to be given as a `Schema` instance value.
     *
     * Overrides all previously set schema options.
     */
    setSchema(version, options = {}) {
      if (typeof version === "number")
        version = String(version);
      let opt;
      switch (version) {
        case "1.1":
          if (this.directives)
            this.directives.yaml.version = "1.1";
          else
            this.directives = new directives2.Directives({ version: "1.1" });
          opt = { resolveKnownTags: false, schema: "yaml-1.1" };
          break;
        case "1.2":
        case "next":
          if (this.directives)
            this.directives.yaml.version = version;
          else
            this.directives = new directives2.Directives({ version });
          opt = { resolveKnownTags: true, schema: "core" };
          break;
        case null:
          if (this.directives)
            delete this.directives;
          opt = null;
          break;
        default: {
          const sv = JSON.stringify(version);
          throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
        }
      }
      if (options.schema instanceof Object)
        this.schema = options.schema;
      else if (opt)
        this.schema = new Schema2.Schema(Object.assign(opt, options));
      else
        throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
    }
    // json & jsonArg are only used from toJSON()
    toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
      const ctx = {
        anchors: /* @__PURE__ */ new Map(),
        doc: this,
        keep: !json,
        mapAsMap: mapAsMap === true,
        mapKeyWarned: false,
        maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
      };
      const res = toJS2.toJS(this.contents, jsonArg ?? "", ctx);
      if (typeof onAnchor === "function")
        for (const { count, res: res2 } of ctx.anchors.values())
          onAnchor(res2, count);
      return typeof reviver === "function" ? applyReviver2.applyReviver(reviver, { "": res }, "", res) : res;
    }
    /**
     * A JSON representation of the document `contents`.
     *
     * @param jsonArg Used by `JSON.stringify` to indicate the array index or
     *   property name.
     */
    toJSON(jsonArg, onAnchor) {
      return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
    }
    /** A YAML representation of the document. */
    toString(options = {}) {
      if (this.errors.length > 0)
        throw new Error("Document with errors cannot be stringified");
      if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
        const s = JSON.stringify(options.indent);
        throw new Error(`"indent" option must be a positive integer, not ${s}`);
      }
      return stringifyDocument2.stringifyDocument(this, options);
    }
  };
  function assertCollection(contents) {
    if (identity2.isCollection(contents))
      return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  Document.Document = Document$1;
  return Document;
}
var errors = {};
var hasRequiredErrors;
function requireErrors() {
  if (hasRequiredErrors) return errors;
  hasRequiredErrors = 1;
  class YAMLError extends Error {
    constructor(name, pos, code, message) {
      super();
      this.name = name;
      this.code = code;
      this.message = message;
      this.pos = pos;
    }
  }
  class YAMLParseError extends YAMLError {
    constructor(pos, code, message) {
      super("YAMLParseError", pos, code, message);
    }
  }
  class YAMLWarning extends YAMLError {
    constructor(pos, code, message) {
      super("YAMLWarning", pos, code, message);
    }
  }
  const prettifyError = (src, lc) => (error) => {
    if (error.pos[0] === -1)
      return;
    error.linePos = error.pos.map((pos) => lc.linePos(pos));
    const { line, col } = error.linePos[0];
    error.message += ` at line ${line}, column ${col}`;
    let ci = col - 1;
    let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
    if (ci >= 60 && lineStr.length > 80) {
      const trimStart = Math.min(ci - 39, lineStr.length - 79);
      lineStr = "…" + lineStr.substring(trimStart);
      ci -= trimStart - 1;
    }
    if (lineStr.length > 80)
      lineStr = lineStr.substring(0, 79) + "…";
    if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
      let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
      if (prev.length > 80)
        prev = prev.substring(0, 79) + "…\n";
      lineStr = prev + lineStr;
    }
    if (/[^ ]/.test(lineStr)) {
      let count = 1;
      const end = error.linePos[1];
      if (end?.line === line && end.col > col) {
        count = Math.max(1, Math.min(end.col - col, 80 - ci));
      }
      const pointer = " ".repeat(ci) + "^".repeat(count);
      error.message += `:

${lineStr}
${pointer}
`;
    }
  };
  errors.YAMLError = YAMLError;
  errors.YAMLParseError = YAMLParseError;
  errors.YAMLWarning = YAMLWarning;
  errors.prettifyError = prettifyError;
  return errors;
}
var composeDoc = {};
var composeNode = {};
var composeCollection = {};
var resolveBlockMap = {};
var resolveProps = {};
var hasRequiredResolveProps;
function requireResolveProps() {
  if (hasRequiredResolveProps) return resolveProps;
  hasRequiredResolveProps = 1;
  function resolveProps$1(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
    let spaceBefore = false;
    let atNewline = startOnNewline;
    let hasSpace = startOnNewline;
    let comment = "";
    let commentSep = "";
    let hasNewline = false;
    let reqSpace = false;
    let tab = null;
    let anchor = null;
    let tag = null;
    let newlineAfterProp = null;
    let comma = null;
    let found = null;
    let start = null;
    for (const token of tokens) {
      if (reqSpace) {
        if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
          onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
        reqSpace = false;
      }
      if (tab) {
        if (atNewline && token.type !== "comment" && token.type !== "newline") {
          onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
        }
        tab = null;
      }
      switch (token.type) {
        case "space":
          if (!flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	")) {
            tab = token;
          }
          hasSpace = true;
          break;
        case "comment": {
          if (!hasSpace)
            onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
          const cb = token.source.substring(1) || " ";
          if (!comment)
            comment = cb;
          else
            comment += commentSep + cb;
          commentSep = "";
          atNewline = false;
          break;
        }
        case "newline":
          if (atNewline) {
            if (comment)
              comment += token.source;
            else if (!found || indicator !== "seq-item-ind")
              spaceBefore = true;
          } else
            commentSep += token.source;
          atNewline = true;
          hasNewline = true;
          if (anchor || tag)
            newlineAfterProp = token;
          hasSpace = true;
          break;
        case "anchor":
          if (anchor)
            onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
          if (token.source.endsWith(":"))
            onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
          anchor = token;
          start ?? (start = token.offset);
          atNewline = false;
          hasSpace = false;
          reqSpace = true;
          break;
        case "tag": {
          if (tag)
            onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
          tag = token;
          start ?? (start = token.offset);
          atNewline = false;
          hasSpace = false;
          reqSpace = true;
          break;
        }
        case indicator:
          if (anchor || tag)
            onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
          if (found)
            onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
          found = token;
          atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
          hasSpace = false;
          break;
        case "comma":
          if (flow) {
            if (comma)
              onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
            comma = token;
            atNewline = false;
            hasSpace = false;
            break;
          }
        // else fallthrough
        default:
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
          atNewline = false;
          hasSpace = false;
      }
    }
    const last = tokens[tokens.length - 1];
    const end = last ? last.offset + last.source.length : offset;
    if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
      onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
    }
    if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
      onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
    return {
      comma,
      found,
      spaceBefore,
      comment,
      hasNewline,
      anchor,
      tag,
      newlineAfterProp,
      end,
      start: start ?? end
    };
  }
  resolveProps.resolveProps = resolveProps$1;
  return resolveProps;
}
var utilContainsNewline = {};
var hasRequiredUtilContainsNewline;
function requireUtilContainsNewline() {
  if (hasRequiredUtilContainsNewline) return utilContainsNewline;
  hasRequiredUtilContainsNewline = 1;
  function containsNewline(key) {
    if (!key)
      return null;
    switch (key.type) {
      case "alias":
      case "scalar":
      case "double-quoted-scalar":
      case "single-quoted-scalar":
        if (key.source.includes("\n"))
          return true;
        if (key.end) {
          for (const st of key.end)
            if (st.type === "newline")
              return true;
        }
        return false;
      case "flow-collection":
        for (const it of key.items) {
          for (const st of it.start)
            if (st.type === "newline")
              return true;
          if (it.sep) {
            for (const st of it.sep)
              if (st.type === "newline")
                return true;
          }
          if (containsNewline(it.key) || containsNewline(it.value))
            return true;
        }
        return false;
      default:
        return true;
    }
  }
  utilContainsNewline.containsNewline = containsNewline;
  return utilContainsNewline;
}
var utilFlowIndentCheck = {};
var hasRequiredUtilFlowIndentCheck;
function requireUtilFlowIndentCheck() {
  if (hasRequiredUtilFlowIndentCheck) return utilFlowIndentCheck;
  hasRequiredUtilFlowIndentCheck = 1;
  var utilContainsNewline2 = requireUtilContainsNewline();
  function flowIndentCheck(indent, fc, onError) {
    if (fc?.type === "flow-collection") {
      const end = fc.end[0];
      if (end.indent === indent && (end.source === "]" || end.source === "}") && utilContainsNewline2.containsNewline(fc)) {
        const msg = "Flow end indicator should be more indented than parent";
        onError(end, "BAD_INDENT", msg, true);
      }
    }
  }
  utilFlowIndentCheck.flowIndentCheck = flowIndentCheck;
  return utilFlowIndentCheck;
}
var utilMapIncludes = {};
var hasRequiredUtilMapIncludes;
function requireUtilMapIncludes() {
  if (hasRequiredUtilMapIncludes) return utilMapIncludes;
  hasRequiredUtilMapIncludes = 1;
  var identity2 = requireIdentity();
  function mapIncludes(ctx, items, search) {
    const { uniqueKeys } = ctx.options;
    if (uniqueKeys === false)
      return false;
    const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || identity2.isScalar(a) && identity2.isScalar(b) && a.value === b.value;
    return items.some((pair) => isEqual(pair.key, search));
  }
  utilMapIncludes.mapIncludes = mapIncludes;
  return utilMapIncludes;
}
var hasRequiredResolveBlockMap;
function requireResolveBlockMap() {
  if (hasRequiredResolveBlockMap) return resolveBlockMap;
  hasRequiredResolveBlockMap = 1;
  var Pair2 = requirePair();
  var YAMLMap2 = requireYAMLMap();
  var resolveProps2 = requireResolveProps();
  var utilContainsNewline2 = requireUtilContainsNewline();
  var utilFlowIndentCheck2 = requireUtilFlowIndentCheck();
  var utilMapIncludes2 = requireUtilMapIncludes();
  const startColMsg = "All mapping items must start at the same column";
  function resolveBlockMap$1({ composeNode: composeNode2, composeEmptyNode }, ctx, bm, onError, tag) {
    const NodeClass = tag?.nodeClass ?? YAMLMap2.YAMLMap;
    const map2 = new NodeClass(ctx.schema);
    if (ctx.atRoot)
      ctx.atRoot = false;
    let offset = bm.offset;
    let commentEnd = null;
    for (const collItem of bm.items) {
      const { start, key, sep: sep2, value } = collItem;
      const keyProps = resolveProps2.resolveProps(start, {
        indicator: "explicit-key-ind",
        next: key ?? sep2?.[0],
        offset,
        onError,
        parentIndent: bm.indent,
        startOnNewline: true
      });
      const implicitKey = !keyProps.found;
      if (implicitKey) {
        if (key) {
          if (key.type === "block-seq")
            onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
          else if ("indent" in key && key.indent !== bm.indent)
            onError(offset, "BAD_INDENT", startColMsg);
        }
        if (!keyProps.anchor && !keyProps.tag && !sep2) {
          commentEnd = keyProps.end;
          if (keyProps.comment) {
            if (map2.comment)
              map2.comment += "\n" + keyProps.comment;
            else
              map2.comment = keyProps.comment;
          }
          continue;
        }
        if (keyProps.newlineAfterProp || utilContainsNewline2.containsNewline(key)) {
          onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
        }
      } else if (keyProps.found?.indent !== bm.indent) {
        onError(offset, "BAD_INDENT", startColMsg);
      }
      ctx.atKey = true;
      const keyStart = keyProps.end;
      const keyNode = key ? composeNode2(ctx, key, keyProps, onError) : composeEmptyNode(ctx, keyStart, start, null, keyProps, onError);
      if (ctx.schema.compat)
        utilFlowIndentCheck2.flowIndentCheck(bm.indent, key, onError);
      ctx.atKey = false;
      if (utilMapIncludes2.mapIncludes(ctx, map2.items, keyNode))
        onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
      const valueProps = resolveProps2.resolveProps(sep2 ?? [], {
        indicator: "map-value-ind",
        next: value,
        offset: keyNode.range[2],
        onError,
        parentIndent: bm.indent,
        startOnNewline: !key || key.type === "block-scalar"
      });
      offset = valueProps.end;
      if (valueProps.found) {
        if (implicitKey) {
          if (value?.type === "block-map" && !valueProps.hasNewline)
            onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
          if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
            onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
        }
        const valueNode = value ? composeNode2(ctx, value, valueProps, onError) : composeEmptyNode(ctx, offset, sep2, null, valueProps, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck2.flowIndentCheck(bm.indent, value, onError);
        offset = valueNode.range[2];
        const pair = new Pair2.Pair(keyNode, valueNode);
        if (ctx.options.keepSourceTokens)
          pair.srcToken = collItem;
        map2.items.push(pair);
      } else {
        if (implicitKey)
          onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
        if (valueProps.comment) {
          if (keyNode.comment)
            keyNode.comment += "\n" + valueProps.comment;
          else
            keyNode.comment = valueProps.comment;
        }
        const pair = new Pair2.Pair(keyNode);
        if (ctx.options.keepSourceTokens)
          pair.srcToken = collItem;
        map2.items.push(pair);
      }
    }
    if (commentEnd && commentEnd < offset)
      onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
    map2.range = [bm.offset, offset, commentEnd ?? offset];
    return map2;
  }
  resolveBlockMap.resolveBlockMap = resolveBlockMap$1;
  return resolveBlockMap;
}
var resolveBlockSeq = {};
var hasRequiredResolveBlockSeq;
function requireResolveBlockSeq() {
  if (hasRequiredResolveBlockSeq) return resolveBlockSeq;
  hasRequiredResolveBlockSeq = 1;
  var YAMLSeq2 = requireYAMLSeq();
  var resolveProps2 = requireResolveProps();
  var utilFlowIndentCheck2 = requireUtilFlowIndentCheck();
  function resolveBlockSeq$1({ composeNode: composeNode2, composeEmptyNode }, ctx, bs, onError, tag) {
    const NodeClass = tag?.nodeClass ?? YAMLSeq2.YAMLSeq;
    const seq2 = new NodeClass(ctx.schema);
    if (ctx.atRoot)
      ctx.atRoot = false;
    if (ctx.atKey)
      ctx.atKey = false;
    let offset = bs.offset;
    let commentEnd = null;
    for (const { start, value } of bs.items) {
      const props = resolveProps2.resolveProps(start, {
        indicator: "seq-item-ind",
        next: value,
        offset,
        onError,
        parentIndent: bs.indent,
        startOnNewline: true
      });
      if (!props.found) {
        if (props.anchor || props.tag || value) {
          if (value?.type === "block-seq")
            onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
          else
            onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
        } else {
          commentEnd = props.end;
          if (props.comment)
            seq2.comment = props.comment;
          continue;
        }
      }
      const node = value ? composeNode2(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
      if (ctx.schema.compat)
        utilFlowIndentCheck2.flowIndentCheck(bs.indent, value, onError);
      offset = node.range[2];
      seq2.items.push(node);
    }
    seq2.range = [bs.offset, offset, commentEnd ?? offset];
    return seq2;
  }
  resolveBlockSeq.resolveBlockSeq = resolveBlockSeq$1;
  return resolveBlockSeq;
}
var resolveFlowCollection = {};
var resolveEnd = {};
var hasRequiredResolveEnd;
function requireResolveEnd() {
  if (hasRequiredResolveEnd) return resolveEnd;
  hasRequiredResolveEnd = 1;
  function resolveEnd$1(end, offset, reqSpace, onError) {
    let comment = "";
    if (end) {
      let hasSpace = false;
      let sep2 = "";
      for (const token of end) {
        const { source, type } = token;
        switch (type) {
          case "space":
            hasSpace = true;
            break;
          case "comment": {
            if (reqSpace && !hasSpace)
              onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const cb = source.substring(1) || " ";
            if (!comment)
              comment = cb;
            else
              comment += sep2 + cb;
            sep2 = "";
            break;
          }
          case "newline":
            if (comment)
              sep2 += source;
            hasSpace = true;
            break;
          default:
            onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
        }
        offset += source.length;
      }
    }
    return { comment, offset };
  }
  resolveEnd.resolveEnd = resolveEnd$1;
  return resolveEnd;
}
var hasRequiredResolveFlowCollection;
function requireResolveFlowCollection() {
  if (hasRequiredResolveFlowCollection) return resolveFlowCollection;
  hasRequiredResolveFlowCollection = 1;
  var identity2 = requireIdentity();
  var Pair2 = requirePair();
  var YAMLMap2 = requireYAMLMap();
  var YAMLSeq2 = requireYAMLSeq();
  var resolveEnd2 = requireResolveEnd();
  var resolveProps2 = requireResolveProps();
  var utilContainsNewline2 = requireUtilContainsNewline();
  var utilMapIncludes2 = requireUtilMapIncludes();
  const blockMsg = "Block collections are not allowed within flow collections";
  const isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
  function resolveFlowCollection$1({ composeNode: composeNode2, composeEmptyNode }, ctx, fc, onError, tag) {
    const isMap = fc.start.source === "{";
    const fcName = isMap ? "flow map" : "flow sequence";
    const NodeClass = tag?.nodeClass ?? (isMap ? YAMLMap2.YAMLMap : YAMLSeq2.YAMLSeq);
    const coll = new NodeClass(ctx.schema);
    coll.flow = true;
    const atRoot = ctx.atRoot;
    if (atRoot)
      ctx.atRoot = false;
    if (ctx.atKey)
      ctx.atKey = false;
    let offset = fc.offset + fc.start.source.length;
    for (let i = 0; i < fc.items.length; ++i) {
      const collItem = fc.items[i];
      const { start, key, sep: sep2, value } = collItem;
      const props = resolveProps2.resolveProps(start, {
        flow: fcName,
        indicator: "explicit-key-ind",
        next: key ?? sep2?.[0],
        offset,
        onError,
        parentIndent: fc.indent,
        startOnNewline: false
      });
      if (!props.found) {
        if (!props.anchor && !props.tag && !sep2 && !value) {
          if (i === 0 && props.comma)
            onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
          else if (i < fc.items.length - 1)
            onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
          if (props.comment) {
            if (coll.comment)
              coll.comment += "\n" + props.comment;
            else
              coll.comment = props.comment;
          }
          offset = props.end;
          continue;
        }
        if (!isMap && ctx.options.strict && utilContainsNewline2.containsNewline(key))
          onError(
            key,
            // checked by containsNewline()
            "MULTILINE_IMPLICIT_KEY",
            "Implicit keys of flow sequence pairs need to be on a single line"
          );
      }
      if (i === 0) {
        if (props.comma)
          onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
      } else {
        if (!props.comma)
          onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
        if (props.comment) {
          let prevItemComment = "";
          loop: for (const st of start) {
            switch (st.type) {
              case "comma":
              case "space":
                break;
              case "comment":
                prevItemComment = st.source.substring(1);
                break loop;
              default:
                break loop;
            }
          }
          if (prevItemComment) {
            let prev = coll.items[coll.items.length - 1];
            if (identity2.isPair(prev))
              prev = prev.value ?? prev.key;
            if (prev.comment)
              prev.comment += "\n" + prevItemComment;
            else
              prev.comment = prevItemComment;
            props.comment = props.comment.substring(prevItemComment.length + 1);
          }
        }
      }
      if (!isMap && !sep2 && !props.found) {
        const valueNode = value ? composeNode2(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, sep2, null, props, onError);
        coll.items.push(valueNode);
        offset = valueNode.range[2];
        if (isBlock(value))
          onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
      } else {
        ctx.atKey = true;
        const keyStart = props.end;
        const keyNode = key ? composeNode2(ctx, key, props, onError) : composeEmptyNode(ctx, keyStart, start, null, props, onError);
        if (isBlock(key))
          onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
        ctx.atKey = false;
        const valueProps = resolveProps2.resolveProps(sep2 ?? [], {
          flow: fcName,
          indicator: "map-value-ind",
          next: value,
          offset: keyNode.range[2],
          onError,
          parentIndent: fc.indent,
          startOnNewline: false
        });
        if (valueProps.found) {
          if (!isMap && !props.found && ctx.options.strict) {
            if (sep2)
              for (const st of sep2) {
                if (st === valueProps.found)
                  break;
                if (st.type === "newline") {
                  onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                  break;
                }
              }
            if (props.start < valueProps.found.offset - 1024)
              onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else if (value) {
          if ("source" in value && value.source?.[0] === ":")
            onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
          else
            onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
        }
        const valueNode = value ? composeNode2(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode(ctx, valueProps.end, sep2, null, valueProps, onError) : null;
        if (valueNode) {
          if (isBlock(value))
            onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
        } else if (valueProps.comment) {
          if (keyNode.comment)
            keyNode.comment += "\n" + valueProps.comment;
          else
            keyNode.comment = valueProps.comment;
        }
        const pair = new Pair2.Pair(keyNode, valueNode);
        if (ctx.options.keepSourceTokens)
          pair.srcToken = collItem;
        if (isMap) {
          const map2 = coll;
          if (utilMapIncludes2.mapIncludes(ctx, map2.items, keyNode))
            onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
          map2.items.push(pair);
        } else {
          const map2 = new YAMLMap2.YAMLMap(ctx.schema);
          map2.flow = true;
          map2.items.push(pair);
          const endRange = (valueNode ?? keyNode).range;
          map2.range = [keyNode.range[0], endRange[1], endRange[2]];
          coll.items.push(map2);
        }
        offset = valueNode ? valueNode.range[2] : valueProps.end;
      }
    }
    const expectedEnd = isMap ? "}" : "]";
    const [ce, ...ee] = fc.end;
    let cePos = offset;
    if (ce?.source === expectedEnd)
      cePos = ce.offset + ce.source.length;
    else {
      const name = fcName[0].toUpperCase() + fcName.substring(1);
      const msg = atRoot ? `${name} must end with a ${expectedEnd}` : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
      onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
      if (ce && ce.source.length !== 1)
        ee.unshift(ce);
    }
    if (ee.length > 0) {
      const end = resolveEnd2.resolveEnd(ee, cePos, ctx.options.strict, onError);
      if (end.comment) {
        if (coll.comment)
          coll.comment += "\n" + end.comment;
        else
          coll.comment = end.comment;
      }
      coll.range = [fc.offset, cePos, end.offset];
    } else {
      coll.range = [fc.offset, cePos, cePos];
    }
    return coll;
  }
  resolveFlowCollection.resolveFlowCollection = resolveFlowCollection$1;
  return resolveFlowCollection;
}
var hasRequiredComposeCollection;
function requireComposeCollection() {
  if (hasRequiredComposeCollection) return composeCollection;
  hasRequiredComposeCollection = 1;
  var identity2 = requireIdentity();
  var Scalar2 = requireScalar();
  var YAMLMap2 = requireYAMLMap();
  var YAMLSeq2 = requireYAMLSeq();
  var resolveBlockMap2 = requireResolveBlockMap();
  var resolveBlockSeq2 = requireResolveBlockSeq();
  var resolveFlowCollection2 = requireResolveFlowCollection();
  function resolveCollection(CN, ctx, token, onError, tagName, tag) {
    const coll = token.type === "block-map" ? resolveBlockMap2.resolveBlockMap(CN, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq2.resolveBlockSeq(CN, ctx, token, onError, tag) : resolveFlowCollection2.resolveFlowCollection(CN, ctx, token, onError, tag);
    const Coll = coll.constructor;
    if (tagName === "!" || tagName === Coll.tagName) {
      coll.tag = Coll.tagName;
      return coll;
    }
    if (tagName)
      coll.tag = tagName;
    return coll;
  }
  function composeCollection$1(CN, ctx, token, props, onError) {
    const tagToken = props.tag;
    const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
    if (token.type === "block-seq") {
      const { anchor, newlineAfterProp: nl } = props;
      const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
      if (lastProp && (!nl || nl.offset < lastProp.offset)) {
        const message = "Missing newline after block sequence props";
        onError(lastProp, "MISSING_CHAR", message);
      }
    }
    const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
    if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap2.YAMLMap.tagName && expType === "map" || tagName === YAMLSeq2.YAMLSeq.tagName && expType === "seq") {
      return resolveCollection(CN, ctx, token, onError, tagName);
    }
    let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
    if (!tag) {
      const kt = ctx.schema.knownTags[tagName];
      if (kt?.collection === expType) {
        ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
        tag = kt;
      } else {
        if (kt) {
          onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
        } else {
          onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
        }
        return resolveCollection(CN, ctx, token, onError, tagName);
      }
    }
    const coll = resolveCollection(CN, ctx, token, onError, tagName, tag);
    const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
    const node = identity2.isNode(res) ? res : new Scalar2.Scalar(res);
    node.range = coll.range;
    node.tag = tagName;
    if (tag?.format)
      node.format = tag.format;
    return node;
  }
  composeCollection.composeCollection = composeCollection$1;
  return composeCollection;
}
var composeScalar = {};
var resolveBlockScalar = {};
var hasRequiredResolveBlockScalar;
function requireResolveBlockScalar() {
  if (hasRequiredResolveBlockScalar) return resolveBlockScalar;
  hasRequiredResolveBlockScalar = 1;
  var Scalar2 = requireScalar();
  function resolveBlockScalar$1(ctx, scalar, onError) {
    const start = scalar.offset;
    const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
    if (!header)
      return { value: "", type: null, comment: "", range: [start, start, start] };
    const type = header.mode === ">" ? Scalar2.Scalar.BLOCK_FOLDED : Scalar2.Scalar.BLOCK_LITERAL;
    const lines = scalar.source ? splitLines(scalar.source) : [];
    let chompStart = lines.length;
    for (let i = lines.length - 1; i >= 0; --i) {
      const content = lines[i][1];
      if (content === "" || content === "\r")
        chompStart = i;
      else
        break;
    }
    if (chompStart === 0) {
      const value2 = header.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
      let end2 = start + header.length;
      if (scalar.source)
        end2 += scalar.source.length;
      return { value: value2, type, comment: header.comment, range: [start, end2, end2] };
    }
    let trimIndent = scalar.indent + header.indent;
    let offset = scalar.offset + header.length;
    let contentStart = 0;
    for (let i = 0; i < chompStart; ++i) {
      const [indent, content] = lines[i];
      if (content === "" || content === "\r") {
        if (header.indent === 0 && indent.length > trimIndent)
          trimIndent = indent.length;
      } else {
        if (indent.length < trimIndent) {
          const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
          onError(offset + indent.length, "MISSING_CHAR", message);
        }
        if (header.indent === 0)
          trimIndent = indent.length;
        contentStart = i;
        if (trimIndent === 0 && !ctx.atRoot) {
          const message = "Block scalar values in collections must be indented";
          onError(offset, "BAD_INDENT", message);
        }
        break;
      }
      offset += indent.length + content.length + 1;
    }
    for (let i = lines.length - 1; i >= chompStart; --i) {
      if (lines[i][0].length > trimIndent)
        chompStart = i + 1;
    }
    let value = "";
    let sep2 = "";
    let prevMoreIndented = false;
    for (let i = 0; i < contentStart; ++i)
      value += lines[i][0].slice(trimIndent) + "\n";
    for (let i = contentStart; i < chompStart; ++i) {
      let [indent, content] = lines[i];
      offset += indent.length + content.length + 1;
      const crlf = content[content.length - 1] === "\r";
      if (crlf)
        content = content.slice(0, -1);
      if (content && indent.length < trimIndent) {
        const src = header.indent ? "explicit indentation indicator" : "first line";
        const message = `Block scalar lines must not be less indented than their ${src}`;
        onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
        indent = "";
      }
      if (type === Scalar2.Scalar.BLOCK_LITERAL) {
        value += sep2 + indent.slice(trimIndent) + content;
        sep2 = "\n";
      } else if (indent.length > trimIndent || content[0] === "	") {
        if (sep2 === " ")
          sep2 = "\n";
        else if (!prevMoreIndented && sep2 === "\n")
          sep2 = "\n\n";
        value += sep2 + indent.slice(trimIndent) + content;
        sep2 = "\n";
        prevMoreIndented = true;
      } else if (content === "") {
        if (sep2 === "\n")
          value += "\n";
        else
          sep2 = "\n";
      } else {
        value += sep2 + content;
        sep2 = " ";
        prevMoreIndented = false;
      }
    }
    switch (header.chomp) {
      case "-":
        break;
      case "+":
        for (let i = chompStart; i < lines.length; ++i)
          value += "\n" + lines[i][0].slice(trimIndent);
        if (value[value.length - 1] !== "\n")
          value += "\n";
        break;
      default:
        value += "\n";
    }
    const end = start + header.length + scalar.source.length;
    return { value, type, comment: header.comment, range: [start, end, end] };
  }
  function parseBlockScalarHeader({ offset, props }, strict, onError) {
    if (props[0].type !== "block-scalar-header") {
      onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
      return null;
    }
    const { source } = props[0];
    const mode = source[0];
    let indent = 0;
    let chomp = "";
    let error = -1;
    for (let i = 1; i < source.length; ++i) {
      const ch = source[i];
      if (!chomp && (ch === "-" || ch === "+"))
        chomp = ch;
      else {
        const n = Number(ch);
        if (!indent && n)
          indent = n;
        else if (error === -1)
          error = offset + i;
      }
    }
    if (error !== -1)
      onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
    let hasSpace = false;
    let comment = "";
    let length = source.length;
    for (let i = 1; i < props.length; ++i) {
      const token = props[i];
      switch (token.type) {
        case "space":
          hasSpace = true;
        // fallthrough
        case "newline":
          length += token.source.length;
          break;
        case "comment":
          if (strict && !hasSpace) {
            const message = "Comments must be separated from other tokens by white space characters";
            onError(token, "MISSING_CHAR", message);
          }
          length += token.source.length;
          comment = token.source.substring(1);
          break;
        case "error":
          onError(token, "UNEXPECTED_TOKEN", token.message);
          length += token.source.length;
          break;
        /* istanbul ignore next should not happen */
        default: {
          const message = `Unexpected token in block scalar header: ${token.type}`;
          onError(token, "UNEXPECTED_TOKEN", message);
          const ts = token.source;
          if (ts && typeof ts === "string")
            length += ts.length;
        }
      }
    }
    return { mode, indent, chomp, comment, length };
  }
  function splitLines(source) {
    const split = source.split(/\n( *)/);
    const first = split[0];
    const m = first.match(/^( *)/);
    const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
    const lines = [line0];
    for (let i = 1; i < split.length; i += 2)
      lines.push([split[i], split[i + 1]]);
    return lines;
  }
  resolveBlockScalar.resolveBlockScalar = resolveBlockScalar$1;
  return resolveBlockScalar;
}
var resolveFlowScalar = {};
var hasRequiredResolveFlowScalar;
function requireResolveFlowScalar() {
  if (hasRequiredResolveFlowScalar) return resolveFlowScalar;
  hasRequiredResolveFlowScalar = 1;
  var Scalar2 = requireScalar();
  var resolveEnd2 = requireResolveEnd();
  function resolveFlowScalar$1(scalar, strict, onError) {
    const { offset, type, source, end } = scalar;
    let _type;
    let value;
    const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
    switch (type) {
      case "scalar":
        _type = Scalar2.Scalar.PLAIN;
        value = plainValue(source, _onError);
        break;
      case "single-quoted-scalar":
        _type = Scalar2.Scalar.QUOTE_SINGLE;
        value = singleQuotedValue(source, _onError);
        break;
      case "double-quoted-scalar":
        _type = Scalar2.Scalar.QUOTE_DOUBLE;
        value = doubleQuotedValue(source, _onError);
        break;
      /* istanbul ignore next should not happen */
      default:
        onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
        return {
          value: "",
          type: null,
          comment: "",
          range: [offset, offset + source.length, offset + source.length]
        };
    }
    const valueEnd = offset + source.length;
    const re = resolveEnd2.resolveEnd(end, valueEnd, strict, onError);
    return {
      value,
      type: _type,
      comment: re.comment,
      range: [offset, valueEnd, re.offset]
    };
  }
  function plainValue(source, onError) {
    let badChar = "";
    switch (source[0]) {
      /* istanbul ignore next should not happen */
      case "	":
        badChar = "a tab character";
        break;
      case ",":
        badChar = "flow indicator character ,";
        break;
      case "%":
        badChar = "directive indicator character %";
        break;
      case "|":
      case ">": {
        badChar = `block scalar indicator ${source[0]}`;
        break;
      }
      case "@":
      case "`": {
        badChar = `reserved character ${source[0]}`;
        break;
      }
    }
    if (badChar)
      onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
    return unfoldLines(source);
  }
  function singleQuotedValue(source, onError) {
    if (source[source.length - 1] !== "'" || source.length === 1)
      onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
    return unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
  }
  function unfoldLines(source) {
    const line = /(.*?)\r?\n/sy;
    let match = line.exec(source);
    if (!match)
      return source;
    let trimEnd, trimBoth;
    try {
      trimEnd = new RegExp("(?<![ 	])[ 	]+$");
      trimBoth = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
    } catch {
      trimEnd = /[ \t]+$/;
      trimBoth = /^[ \t]+|[ \t]+$/g;
    }
    let res = match[1].replace(trimEnd, "");
    let sep2 = " ";
    let pos = line.lastIndex;
    while (match = line.exec(source)) {
      const lm = match[1].replace(trimBoth, "");
      if (lm === "") {
        if (sep2 === "\n")
          res += sep2;
        else
          sep2 = "\n";
      } else {
        res += sep2 + lm;
        sep2 = " ";
      }
      pos = line.lastIndex;
    }
    const last = /[ \t]*(.*)/sy;
    last.lastIndex = pos;
    match = last.exec(source);
    return res + sep2 + (match?.[1] ?? "");
  }
  function doubleQuotedValue(source, onError) {
    let res = "";
    for (let i = 1; i < source.length - 1; ++i) {
      const ch = source[i];
      if (ch === "\r" && source[i + 1] === "\n")
        continue;
      if (ch === "\n") {
        const { fold, offset } = foldNewline(source, i);
        res += fold;
        i = offset;
      } else if (ch === "\\") {
        let next = source[++i];
        const cc = escapeCodes[next];
        if (cc)
          res += cc;
        else if (next === "\n") {
          next = source[i + 1];
          while (next === " " || next === "	")
            next = source[++i + 1];
        } else if (next === "\r" && source[i + 1] === "\n") {
          next = source[++i + 1];
          while (next === " " || next === "	")
            next = source[++i + 1];
        } else if (next === "x" || next === "u" || next === "U") {
          const length = next === "x" ? 2 : next === "u" ? 4 : 8;
          res += parseCharCode(source, i + 1, length, onError);
          i += length;
        } else {
          const raw = source.substr(i - 1, 2);
          onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
          res += raw;
        }
      } else if (ch === " " || ch === "	") {
        const wsStart = i;
        let next = source[i + 1];
        while (next === " " || next === "	")
          next = source[++i + 1];
        if (next !== "\n" && !(next === "\r" && source[i + 2] === "\n"))
          res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
      } else {
        res += ch;
      }
    }
    if (source[source.length - 1] !== '"' || source.length === 1)
      onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
    return res;
  }
  function foldNewline(source, offset) {
    let fold = "";
    let ch = source[offset + 1];
    while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
      if (ch === "\r" && source[offset + 2] !== "\n")
        break;
      if (ch === "\n")
        fold += "\n";
      offset += 1;
      ch = source[offset + 1];
    }
    if (!fold)
      fold = " ";
    return { fold, offset };
  }
  const escapeCodes = {
    "0": "\0",
    // null character
    a: "\x07",
    // bell character
    b: "\b",
    // backspace
    e: "\x1B",
    // escape character
    f: "\f",
    // form feed
    n: "\n",
    // line feed
    r: "\r",
    // carriage return
    t: "	",
    // horizontal tab
    v: "\v",
    // vertical tab
    N: "",
    // Unicode next line
    _: " ",
    // Unicode non-breaking space
    L: "\u2028",
    // Unicode line separator
    P: "\u2029",
    // Unicode paragraph separator
    " ": " ",
    '"': '"',
    "/": "/",
    "\\": "\\",
    "	": "	"
  };
  function parseCharCode(source, offset, length, onError) {
    const cc = source.substr(offset, length);
    const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
    const code = ok ? parseInt(cc, 16) : NaN;
    try {
      return String.fromCodePoint(code);
    } catch {
      const raw = source.substr(offset - 2, length + 2);
      onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
      return raw;
    }
  }
  resolveFlowScalar.resolveFlowScalar = resolveFlowScalar$1;
  return resolveFlowScalar;
}
var hasRequiredComposeScalar;
function requireComposeScalar() {
  if (hasRequiredComposeScalar) return composeScalar;
  hasRequiredComposeScalar = 1;
  var identity2 = requireIdentity();
  var Scalar2 = requireScalar();
  var resolveBlockScalar2 = requireResolveBlockScalar();
  var resolveFlowScalar2 = requireResolveFlowScalar();
  function composeScalar$1(ctx, token, tagToken, onError) {
    const { value, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar2.resolveBlockScalar(ctx, token, onError) : resolveFlowScalar2.resolveFlowScalar(token, ctx.options.strict, onError);
    const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
    let tag;
    if (ctx.options.stringKeys && ctx.atKey) {
      tag = ctx.schema[identity2.SCALAR];
    } else if (tagName)
      tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
    else if (token.type === "scalar")
      tag = findScalarTagByTest(ctx, value, token, onError);
    else
      tag = ctx.schema[identity2.SCALAR];
    let scalar;
    try {
      const res = tag.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
      scalar = identity2.isScalar(res) ? res : new Scalar2.Scalar(res);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
      scalar = new Scalar2.Scalar(value);
    }
    scalar.range = range;
    scalar.source = value;
    if (type)
      scalar.type = type;
    if (tagName)
      scalar.tag = tagName;
    if (tag.format)
      scalar.format = tag.format;
    if (comment)
      scalar.comment = comment;
    return scalar;
  }
  function findScalarTagByName(schema2, value, tagName, tagToken, onError) {
    if (tagName === "!")
      return schema2[identity2.SCALAR];
    const matchWithTest = [];
    for (const tag of schema2.tags) {
      if (!tag.collection && tag.tag === tagName) {
        if (tag.default && tag.test)
          matchWithTest.push(tag);
        else
          return tag;
      }
    }
    for (const tag of matchWithTest)
      if (tag.test?.test(value))
        return tag;
    const kt = schema2.knownTags[tagName];
    if (kt && !kt.collection) {
      schema2.tags.push(Object.assign({}, kt, { default: false, test: void 0 }));
      return kt;
    }
    onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
    return schema2[identity2.SCALAR];
  }
  function findScalarTagByTest({ atKey, directives: directives2, schema: schema2 }, value, token, onError) {
    const tag = schema2.tags.find((tag2) => (tag2.default === true || atKey && tag2.default === "key") && tag2.test?.test(value)) || schema2[identity2.SCALAR];
    if (schema2.compat) {
      const compat = schema2.compat.find((tag2) => tag2.default && tag2.test?.test(value)) ?? schema2[identity2.SCALAR];
      if (tag.tag !== compat.tag) {
        const ts = directives2.tagString(tag.tag);
        const cs = directives2.tagString(compat.tag);
        const msg = `Value may be parsed as either ${ts} or ${cs}`;
        onError(token, "TAG_RESOLVE_FAILED", msg, true);
      }
    }
    return tag;
  }
  composeScalar.composeScalar = composeScalar$1;
  return composeScalar;
}
var utilEmptyScalarPosition = {};
var hasRequiredUtilEmptyScalarPosition;
function requireUtilEmptyScalarPosition() {
  if (hasRequiredUtilEmptyScalarPosition) return utilEmptyScalarPosition;
  hasRequiredUtilEmptyScalarPosition = 1;
  function emptyScalarPosition(offset, before, pos) {
    if (before) {
      pos ?? (pos = before.length);
      for (let i = pos - 1; i >= 0; --i) {
        let st = before[i];
        switch (st.type) {
          case "space":
          case "comment":
          case "newline":
            offset -= st.source.length;
            continue;
        }
        st = before[++i];
        while (st?.type === "space") {
          offset += st.source.length;
          st = before[++i];
        }
        break;
      }
    }
    return offset;
  }
  utilEmptyScalarPosition.emptyScalarPosition = emptyScalarPosition;
  return utilEmptyScalarPosition;
}
var hasRequiredComposeNode;
function requireComposeNode() {
  if (hasRequiredComposeNode) return composeNode;
  hasRequiredComposeNode = 1;
  var Alias2 = requireAlias();
  var identity2 = requireIdentity();
  var composeCollection2 = requireComposeCollection();
  var composeScalar2 = requireComposeScalar();
  var resolveEnd2 = requireResolveEnd();
  var utilEmptyScalarPosition2 = requireUtilEmptyScalarPosition();
  const CN = { composeNode: composeNode$1, composeEmptyNode };
  function composeNode$1(ctx, token, props, onError) {
    const atKey = ctx.atKey;
    const { spaceBefore, comment, anchor, tag } = props;
    let node;
    let isSrcToken = true;
    switch (token.type) {
      case "alias":
        node = composeAlias(ctx, token, onError);
        if (anchor || tag)
          onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        node = composeScalar2.composeScalar(ctx, token, tag, onError);
        if (anchor)
          node.anchor = anchor.source.substring(1);
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          node = composeCollection2.composeCollection(CN, ctx, token, props, onError);
          if (anchor)
            node.anchor = anchor.source.substring(1);
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          onError(token, "RESOURCE_EXHAUSTION", message);
        }
        break;
      default: {
        const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
        onError(token, "UNEXPECTED_TOKEN", message);
        isSrcToken = false;
      }
    }
    node ?? (node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
    if (anchor && node.anchor === "")
      onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
    if (atKey && ctx.options.stringKeys && (!identity2.isScalar(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) {
      const msg = "With stringKeys, all keys must be strings";
      onError(tag ?? token, "NON_STRING_KEY", msg);
    }
    if (spaceBefore)
      node.spaceBefore = true;
    if (comment) {
      if (token.type === "scalar" && token.source === "")
        node.comment = comment;
      else
        node.commentBefore = comment;
    }
    if (ctx.options.keepSourceTokens && isSrcToken)
      node.srcToken = token;
    return node;
  }
  function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
    const token = {
      type: "scalar",
      offset: utilEmptyScalarPosition2.emptyScalarPosition(offset, before, pos),
      indent: -1,
      source: ""
    };
    const node = composeScalar2.composeScalar(ctx, token, tag, onError);
    if (anchor) {
      node.anchor = anchor.source.substring(1);
      if (node.anchor === "")
        onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
    }
    if (spaceBefore)
      node.spaceBefore = true;
    if (comment) {
      node.comment = comment;
      node.range[2] = end;
    }
    return node;
  }
  function composeAlias({ options }, { offset, source, end }, onError) {
    const alias = new Alias2.Alias(source.substring(1));
    if (alias.source === "")
      onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
    if (alias.source.endsWith(":"))
      onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const valueEnd = offset + source.length;
    const re = resolveEnd2.resolveEnd(end, valueEnd, options.strict, onError);
    alias.range = [offset, valueEnd, re.offset];
    if (re.comment)
      alias.comment = re.comment;
    return alias;
  }
  composeNode.composeEmptyNode = composeEmptyNode;
  composeNode.composeNode = composeNode$1;
  return composeNode;
}
var hasRequiredComposeDoc;
function requireComposeDoc() {
  if (hasRequiredComposeDoc) return composeDoc;
  hasRequiredComposeDoc = 1;
  var Document2 = requireDocument();
  var composeNode2 = requireComposeNode();
  var resolveEnd2 = requireResolveEnd();
  var resolveProps2 = requireResolveProps();
  function composeDoc$1(options, directives2, { offset, start, value, end }, onError) {
    const opts = Object.assign({ _directives: directives2 }, options);
    const doc = new Document2.Document(void 0, opts);
    const ctx = {
      atKey: false,
      atRoot: true,
      directives: doc.directives,
      options: doc.options,
      schema: doc.schema
    };
    const props = resolveProps2.resolveProps(start, {
      indicator: "doc-start",
      next: value ?? end?.[0],
      offset,
      onError,
      parentIndent: 0,
      startOnNewline: true
    });
    if (props.found) {
      doc.directives.docStart = true;
      if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
        onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
    }
    doc.contents = value ? composeNode2.composeNode(ctx, value, props, onError) : composeNode2.composeEmptyNode(ctx, props.end, start, null, props, onError);
    const contentEnd = doc.contents.range[2];
    const re = resolveEnd2.resolveEnd(end, contentEnd, false, onError);
    if (re.comment)
      doc.comment = re.comment;
    doc.range = [offset, contentEnd, re.offset];
    return doc;
  }
  composeDoc.composeDoc = composeDoc$1;
  return composeDoc;
}
var hasRequiredComposer;
function requireComposer() {
  if (hasRequiredComposer) return composer;
  hasRequiredComposer = 1;
  var node_process = require$$0;
  var directives2 = requireDirectives();
  var Document2 = requireDocument();
  var errors2 = requireErrors();
  var identity2 = requireIdentity();
  var composeDoc2 = requireComposeDoc();
  var resolveEnd2 = requireResolveEnd();
  function getErrorPos(src) {
    if (typeof src === "number")
      return [src, src + 1];
    if (Array.isArray(src))
      return src.length === 2 ? src : [src[0], src[1]];
    const { offset, source } = src;
    return [offset, offset + (typeof source === "string" ? source.length : 1)];
  }
  function parsePrelude(prelude) {
    let comment = "";
    let atComment = false;
    let afterEmptyLine = false;
    for (let i = 0; i < prelude.length; ++i) {
      const source = prelude[i];
      switch (source[0]) {
        case "#":
          comment += (comment === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
          atComment = true;
          afterEmptyLine = false;
          break;
        case "%":
          if (prelude[i + 1]?.[0] !== "#")
            i += 1;
          atComment = false;
          break;
        default:
          if (!atComment)
            afterEmptyLine = true;
          atComment = false;
      }
    }
    return { comment, afterEmptyLine };
  }
  class Composer {
    constructor(options = {}) {
      this.doc = null;
      this.atDirectives = false;
      this.prelude = [];
      this.errors = [];
      this.warnings = [];
      this.onError = (source, code, message, warning) => {
        const pos = getErrorPos(source);
        if (warning)
          this.warnings.push(new errors2.YAMLWarning(pos, code, message));
        else
          this.errors.push(new errors2.YAMLParseError(pos, code, message));
      };
      this.directives = new directives2.Directives({ version: options.version || "1.2" });
      this.options = options;
    }
    decorate(doc, afterDoc) {
      const { comment, afterEmptyLine } = parsePrelude(this.prelude);
      if (comment) {
        const dc = doc.contents;
        if (afterDoc) {
          doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
        } else if (afterEmptyLine || doc.directives.docStart || !dc) {
          doc.commentBefore = comment;
        } else if (identity2.isCollection(dc) && !dc.flow && dc.items.length > 0) {
          let it = dc.items[0];
          if (identity2.isPair(it))
            it = it.key;
          const cb = it.commentBefore;
          it.commentBefore = cb ? `${comment}
${cb}` : comment;
        } else {
          const cb = dc.commentBefore;
          dc.commentBefore = cb ? `${comment}
${cb}` : comment;
        }
      }
      if (afterDoc) {
        for (let i = 0; i < this.errors.length; ++i)
          doc.errors.push(this.errors[i]);
        for (let i = 0; i < this.warnings.length; ++i)
          doc.warnings.push(this.warnings[i]);
      } else {
        doc.errors = this.errors;
        doc.warnings = this.warnings;
      }
      this.prelude = [];
      this.errors = [];
      this.warnings = [];
    }
    /**
     * Current stream status information.
     *
     * Mostly useful at the end of input for an empty stream.
     */
    streamInfo() {
      return {
        comment: parsePrelude(this.prelude).comment,
        directives: this.directives,
        errors: this.errors,
        warnings: this.warnings
      };
    }
    /**
     * Compose tokens into documents.
     *
     * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
     * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
     */
    *compose(tokens, forceDoc = false, endOffset = -1) {
      for (const token of tokens)
        yield* this.next(token);
      yield* this.end(forceDoc, endOffset);
    }
    /** Advance the composer by one CST token. */
    *next(token) {
      if (node_process.env.LOG_STREAM)
        console.dir(token, { depth: null });
      switch (token.type) {
        case "directive":
          this.directives.add(token.source, (offset, message, warning) => {
            const pos = getErrorPos(token);
            pos[0] += offset;
            this.onError(pos, "BAD_DIRECTIVE", message, warning);
          });
          this.prelude.push(token.source);
          this.atDirectives = true;
          break;
        case "document": {
          const doc = composeDoc2.composeDoc(this.options, this.directives, token, this.onError);
          if (this.atDirectives && !doc.directives.docStart)
            this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
          this.decorate(doc, false);
          if (this.doc)
            yield this.doc;
          this.doc = doc;
          this.atDirectives = false;
          break;
        }
        case "byte-order-mark":
        case "space":
          break;
        case "comment":
        case "newline":
          this.prelude.push(token.source);
          break;
        case "error": {
          const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
          const error = new errors2.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
          if (this.atDirectives || !this.doc)
            this.errors.push(error);
          else
            this.doc.errors.push(error);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const msg = "Unexpected doc-end without preceding document";
            this.errors.push(new errors2.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
            break;
          }
          this.doc.directives.docEnd = true;
          const end = resolveEnd2.resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
          this.decorate(this.doc, true);
          if (end.comment) {
            const dc = this.doc.comment;
            this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
          }
          this.doc.range[2] = end.offset;
          break;
        }
        default:
          this.errors.push(new errors2.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
      }
    }
    /**
     * Call at end of input to yield any remaining document.
     *
     * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
     * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
     */
    *end(forceDoc = false, endOffset = -1) {
      if (this.doc) {
        this.decorate(this.doc, true);
        yield this.doc;
        this.doc = null;
      } else if (forceDoc) {
        const opts = Object.assign({ _directives: this.directives }, this.options);
        const doc = new Document2.Document(void 0, opts);
        if (this.atDirectives)
          this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
        doc.range = [0, endOffset, endOffset];
        this.decorate(doc, false);
        yield doc;
      }
    }
  }
  composer.Composer = Composer;
  return composer;
}
var cst = {};
var cstScalar = {};
var hasRequiredCstScalar;
function requireCstScalar() {
  if (hasRequiredCstScalar) return cstScalar;
  hasRequiredCstScalar = 1;
  var resolveBlockScalar2 = requireResolveBlockScalar();
  var resolveFlowScalar2 = requireResolveFlowScalar();
  var errors2 = requireErrors();
  var stringifyString2 = requireStringifyString();
  function resolveAsScalar(token, strict = true, onError) {
    if (token) {
      const _onError = (pos, code, message) => {
        const offset = typeof pos === "number" ? pos : Array.isArray(pos) ? pos[0] : pos.offset;
        if (onError)
          onError(offset, code, message);
        else
          throw new errors2.YAMLParseError([offset, offset + 1], code, message);
      };
      switch (token.type) {
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
          return resolveFlowScalar2.resolveFlowScalar(token, strict, _onError);
        case "block-scalar":
          return resolveBlockScalar2.resolveBlockScalar({ options: { strict } }, token, _onError);
      }
    }
    return null;
  }
  function createScalarToken(value, context) {
    const { implicitKey = false, indent, inFlow = false, offset = -1, type = "PLAIN" } = context;
    const source = stringifyString2.stringifyString({ type, value }, {
      implicitKey,
      indent: indent > 0 ? " ".repeat(indent) : "",
      inFlow,
      options: { blockQuote: true, lineWidth: -1 }
    });
    const end = context.end ?? [
      { type: "newline", offset: -1, indent, source: "\n" }
    ];
    switch (source[0]) {
      case "|":
      case ">": {
        const he = source.indexOf("\n");
        const head = source.substring(0, he);
        const body = source.substring(he + 1) + "\n";
        const props = [
          { type: "block-scalar-header", offset, indent, source: head }
        ];
        if (!addEndtoBlockProps(props, end))
          props.push({ type: "newline", offset: -1, indent, source: "\n" });
        return { type: "block-scalar", offset, indent, props, source: body };
      }
      case '"':
        return { type: "double-quoted-scalar", offset, indent, source, end };
      case "'":
        return { type: "single-quoted-scalar", offset, indent, source, end };
      default:
        return { type: "scalar", offset, indent, source, end };
    }
  }
  function setScalarValue(token, value, context = {}) {
    let { afterKey = false, implicitKey = false, inFlow = false, type } = context;
    let indent = "indent" in token ? token.indent : null;
    if (afterKey && typeof indent === "number")
      indent += 2;
    if (!type)
      switch (token.type) {
        case "single-quoted-scalar":
          type = "QUOTE_SINGLE";
          break;
        case "double-quoted-scalar":
          type = "QUOTE_DOUBLE";
          break;
        case "block-scalar": {
          const header = token.props[0];
          if (header.type !== "block-scalar-header")
            throw new Error("Invalid block scalar header");
          type = header.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
          break;
        }
        default:
          type = "PLAIN";
      }
    const source = stringifyString2.stringifyString({ type, value }, {
      implicitKey: implicitKey || indent === null,
      indent: indent !== null && indent > 0 ? " ".repeat(indent) : "",
      inFlow,
      options: { blockQuote: true, lineWidth: -1 }
    });
    switch (source[0]) {
      case "|":
      case ">":
        setBlockScalarValue(token, source);
        break;
      case '"':
        setFlowScalarValue(token, source, "double-quoted-scalar");
        break;
      case "'":
        setFlowScalarValue(token, source, "single-quoted-scalar");
        break;
      default:
        setFlowScalarValue(token, source, "scalar");
    }
  }
  function setBlockScalarValue(token, source) {
    const he = source.indexOf("\n");
    const head = source.substring(0, he);
    const body = source.substring(he + 1) + "\n";
    if (token.type === "block-scalar") {
      const header = token.props[0];
      if (header.type !== "block-scalar-header")
        throw new Error("Invalid block scalar header");
      header.source = head;
      token.source = body;
    } else {
      const { offset } = token;
      const indent = "indent" in token ? token.indent : -1;
      const props = [
        { type: "block-scalar-header", offset, indent, source: head }
      ];
      if (!addEndtoBlockProps(props, "end" in token ? token.end : void 0))
        props.push({ type: "newline", offset: -1, indent, source: "\n" });
      for (const key of Object.keys(token))
        if (key !== "type" && key !== "offset")
          delete token[key];
      Object.assign(token, { type: "block-scalar", indent, props, source: body });
    }
  }
  function addEndtoBlockProps(props, end) {
    if (end)
      for (const st of end)
        switch (st.type) {
          case "space":
          case "comment":
            props.push(st);
            break;
          case "newline":
            props.push(st);
            return true;
        }
    return false;
  }
  function setFlowScalarValue(token, source, type) {
    switch (token.type) {
      case "scalar":
      case "double-quoted-scalar":
      case "single-quoted-scalar":
        token.type = type;
        token.source = source;
        break;
      case "block-scalar": {
        const end = token.props.slice(1);
        let oa = source.length;
        if (token.props[0].type === "block-scalar-header")
          oa -= token.props[0].source.length;
        for (const tok of end)
          tok.offset += oa;
        delete token.props;
        Object.assign(token, { type, source, end });
        break;
      }
      case "block-map":
      case "block-seq": {
        const offset = token.offset + source.length;
        const nl = { type: "newline", offset, indent: token.indent, source: "\n" };
        delete token.items;
        Object.assign(token, { type, source, end: [nl] });
        break;
      }
      default: {
        const indent = "indent" in token ? token.indent : -1;
        const end = "end" in token && Array.isArray(token.end) ? token.end.filter((st) => st.type === "space" || st.type === "comment" || st.type === "newline") : [];
        for (const key of Object.keys(token))
          if (key !== "type" && key !== "offset")
            delete token[key];
        Object.assign(token, { type, indent, source, end });
      }
    }
  }
  cstScalar.createScalarToken = createScalarToken;
  cstScalar.resolveAsScalar = resolveAsScalar;
  cstScalar.setScalarValue = setScalarValue;
  return cstScalar;
}
var cstStringify = {};
var hasRequiredCstStringify;
function requireCstStringify() {
  if (hasRequiredCstStringify) return cstStringify;
  hasRequiredCstStringify = 1;
  const stringify2 = (cst2) => "type" in cst2 ? stringifyToken(cst2) : stringifyItem(cst2);
  function stringifyToken(token) {
    switch (token.type) {
      case "block-scalar": {
        let res = "";
        for (const tok of token.props)
          res += stringifyToken(tok);
        return res + token.source;
      }
      case "block-map":
      case "block-seq": {
        let res = "";
        for (const item of token.items)
          res += stringifyItem(item);
        return res;
      }
      case "flow-collection": {
        let res = token.start.source;
        for (const item of token.items)
          res += stringifyItem(item);
        for (const st of token.end)
          res += st.source;
        return res;
      }
      case "document": {
        let res = stringifyItem(token);
        if (token.end)
          for (const st of token.end)
            res += st.source;
        return res;
      }
      default: {
        let res = token.source;
        if ("end" in token && token.end)
          for (const st of token.end)
            res += st.source;
        return res;
      }
    }
  }
  function stringifyItem({ start, key, sep: sep2, value }) {
    let res = "";
    for (const st of start)
      res += st.source;
    if (key)
      res += stringifyToken(key);
    if (sep2)
      for (const st of sep2)
        res += st.source;
    if (value)
      res += stringifyToken(value);
    return res;
  }
  cstStringify.stringify = stringify2;
  return cstStringify;
}
var cstVisit = {};
var hasRequiredCstVisit;
function requireCstVisit() {
  if (hasRequiredCstVisit) return cstVisit;
  hasRequiredCstVisit = 1;
  const BREAK = /* @__PURE__ */ Symbol("break visit");
  const SKIP = /* @__PURE__ */ Symbol("skip children");
  const REMOVE = /* @__PURE__ */ Symbol("remove item");
  function visit2(cst2, visitor) {
    if ("type" in cst2 && cst2.type === "document")
      cst2 = { start: cst2.start, value: cst2.value };
    _visit(Object.freeze([]), cst2, visitor);
  }
  visit2.BREAK = BREAK;
  visit2.SKIP = SKIP;
  visit2.REMOVE = REMOVE;
  visit2.itemAtPath = (cst2, path) => {
    let item = cst2;
    for (const [field, index] of path) {
      const tok = item?.[field];
      if (tok && "items" in tok) {
        item = tok.items[index];
      } else
        return void 0;
    }
    return item;
  };
  visit2.parentCollection = (cst2, path) => {
    const parent = visit2.itemAtPath(cst2, path.slice(0, -1));
    const field = path[path.length - 1][0];
    const coll = parent?.[field];
    if (coll && "items" in coll)
      return coll;
    throw new Error("Parent collection not found");
  };
  function _visit(path, item, visitor) {
    let ctrl = visitor(item, path);
    if (typeof ctrl === "symbol")
      return ctrl;
    for (const field of ["key", "value"]) {
      const token = item[field];
      if (token && "items" in token) {
        for (let i = 0; i < token.items.length; ++i) {
          const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
          if (typeof ci === "number")
            i = ci - 1;
          else if (ci === BREAK)
            return BREAK;
          else if (ci === REMOVE) {
            token.items.splice(i, 1);
            i -= 1;
          }
        }
        if (typeof ctrl === "function" && field === "key")
          ctrl = ctrl(item, path);
      }
    }
    return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
  }
  cstVisit.visit = visit2;
  return cstVisit;
}
var hasRequiredCst;
function requireCst() {
  if (hasRequiredCst) return cst;
  hasRequiredCst = 1;
  var cstScalar2 = requireCstScalar();
  var cstStringify2 = requireCstStringify();
  var cstVisit2 = requireCstVisit();
  const BOM = "\uFEFF";
  const DOCUMENT = "";
  const FLOW_END = "";
  const SCALAR = "";
  const isCollection = (token) => !!token && "items" in token;
  const isScalar = (token) => !!token && (token.type === "scalar" || token.type === "single-quoted-scalar" || token.type === "double-quoted-scalar" || token.type === "block-scalar");
  function prettyToken(token) {
    switch (token) {
      case BOM:
        return "<BOM>";
      case DOCUMENT:
        return "<DOC>";
      case FLOW_END:
        return "<FLOW_END>";
      case SCALAR:
        return "<SCALAR>";
      default:
        return JSON.stringify(token);
    }
  }
  function tokenType(source) {
    switch (source) {
      case BOM:
        return "byte-order-mark";
      case DOCUMENT:
        return "doc-mode";
      case FLOW_END:
        return "flow-error-end";
      case SCALAR:
        return "scalar";
      case "---":
        return "doc-start";
      case "...":
        return "doc-end";
      case "":
      case "\n":
      case "\r\n":
        return "newline";
      case "-":
        return "seq-item-ind";
      case "?":
        return "explicit-key-ind";
      case ":":
        return "map-value-ind";
      case "{":
        return "flow-map-start";
      case "}":
        return "flow-map-end";
      case "[":
        return "flow-seq-start";
      case "]":
        return "flow-seq-end";
      case ",":
        return "comma";
    }
    switch (source[0]) {
      case " ":
      case "	":
        return "space";
      case "#":
        return "comment";
      case "%":
        return "directive-line";
      case "*":
        return "alias";
      case "&":
        return "anchor";
      case "!":
        return "tag";
      case "'":
        return "single-quoted-scalar";
      case '"':
        return "double-quoted-scalar";
      case "|":
      case ">":
        return "block-scalar-header";
    }
    return null;
  }
  cst.createScalarToken = cstScalar2.createScalarToken;
  cst.resolveAsScalar = cstScalar2.resolveAsScalar;
  cst.setScalarValue = cstScalar2.setScalarValue;
  cst.stringify = cstStringify2.stringify;
  cst.visit = cstVisit2.visit;
  cst.BOM = BOM;
  cst.DOCUMENT = DOCUMENT;
  cst.FLOW_END = FLOW_END;
  cst.SCALAR = SCALAR;
  cst.isCollection = isCollection;
  cst.isScalar = isScalar;
  cst.prettyToken = prettyToken;
  cst.tokenType = tokenType;
  return cst;
}
var lexer = {};
var hasRequiredLexer;
function requireLexer() {
  if (hasRequiredLexer) return lexer;
  hasRequiredLexer = 1;
  var cst2 = requireCst();
  function isEmpty(ch) {
    switch (ch) {
      case void 0:
      case " ":
      case "\n":
      case "\r":
      case "	":
        return true;
      default:
        return false;
    }
  }
  const hexDigits = new Set("0123456789ABCDEFabcdef");
  const tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
  const flowIndicatorChars = new Set(",[]{}");
  const invalidAnchorChars = new Set(" ,[]{}\n\r	");
  const isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
  class Lexer {
    constructor() {
      this.atEnd = false;
      this.blockScalarIndent = -1;
      this.blockScalarKeep = false;
      this.buffer = "";
      this.flowKey = false;
      this.flowLevel = 0;
      this.indentNext = 0;
      this.indentValue = 0;
      this.lineEndPos = null;
      this.next = null;
      this.pos = 0;
    }
    /**
     * Generate YAML tokens from the `source` string. If `incomplete`,
     * a part of the last line may be left as a buffer for the next call.
     *
     * @returns A generator of lexical tokens
     */
    *lex(source, incomplete = false) {
      if (source) {
        if (typeof source !== "string")
          throw TypeError("source is not a string");
        this.buffer = this.buffer ? this.buffer + source : source;
        this.lineEndPos = null;
      }
      this.atEnd = !incomplete;
      let next = this.next ?? "stream";
      while (next && (incomplete || this.hasChars(1)))
        next = yield* this.parseNext(next);
    }
    atLineEnd() {
      let i = this.pos;
      let ch = this.buffer[i];
      while (ch === " " || ch === "	")
        ch = this.buffer[++i];
      if (!ch || ch === "#" || ch === "\n")
        return true;
      if (ch === "\r")
        return this.buffer[i + 1] === "\n";
      return false;
    }
    charAt(n) {
      return this.buffer[this.pos + n];
    }
    continueScalar(offset) {
      let ch = this.buffer[offset];
      if (this.indentNext > 0) {
        let indent = 0;
        while (ch === " ")
          ch = this.buffer[++indent + offset];
        if (ch === "\r") {
          const next = this.buffer[indent + offset + 1];
          if (next === "\n" || !next && !this.atEnd)
            return offset + indent + 1;
        }
        return ch === "\n" || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
      }
      if (ch === "-" || ch === ".") {
        const dt = this.buffer.substr(offset, 3);
        if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
          return -1;
      }
      return offset;
    }
    getLine() {
      let end = this.lineEndPos;
      if (typeof end !== "number" || end !== -1 && end < this.pos) {
        end = this.buffer.indexOf("\n", this.pos);
        this.lineEndPos = end;
      }
      if (end === -1)
        return this.atEnd ? this.buffer.substring(this.pos) : null;
      if (this.buffer[end - 1] === "\r")
        end -= 1;
      return this.buffer.substring(this.pos, end);
    }
    hasChars(n) {
      return this.pos + n <= this.buffer.length;
    }
    setNext(state) {
      this.buffer = this.buffer.substring(this.pos);
      this.pos = 0;
      this.lineEndPos = null;
      this.next = state;
      return null;
    }
    peek(n) {
      return this.buffer.substr(this.pos, n);
    }
    *parseNext(next) {
      switch (next) {
        case "stream":
          return yield* this.parseStream();
        case "line-start":
          return yield* this.parseLineStart();
        case "block-start":
          return yield* this.parseBlockStart();
        case "doc":
          return yield* this.parseDocument();
        case "flow":
          return yield* this.parseFlowCollection();
        case "quoted-scalar":
          return yield* this.parseQuotedScalar();
        case "block-scalar":
          return yield* this.parseBlockScalar();
        case "plain-scalar":
          return yield* this.parsePlainScalar();
      }
    }
    *parseStream() {
      let line = this.getLine();
      if (line === null)
        return this.setNext("stream");
      if (line[0] === cst2.BOM) {
        yield* this.pushCount(1);
        line = line.substring(1);
      }
      if (line[0] === "%") {
        let dirEnd = line.length;
        let cs = line.indexOf("#");
        while (cs !== -1) {
          const ch = line[cs - 1];
          if (ch === " " || ch === "	") {
            dirEnd = cs - 1;
            break;
          } else {
            cs = line.indexOf("#", cs + 1);
          }
        }
        while (true) {
          const ch = line[dirEnd - 1];
          if (ch === " " || ch === "	")
            dirEnd -= 1;
          else
            break;
        }
        const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
        yield* this.pushCount(line.length - n);
        this.pushNewline();
        return "stream";
      }
      if (this.atLineEnd()) {
        const sp = yield* this.pushSpaces(true);
        yield* this.pushCount(line.length - sp);
        yield* this.pushNewline();
        return "stream";
      }
      yield cst2.DOCUMENT;
      return yield* this.parseLineStart();
    }
    *parseLineStart() {
      const ch = this.charAt(0);
      if (!ch && !this.atEnd)
        return this.setNext("line-start");
      if (ch === "-" || ch === ".") {
        if (!this.atEnd && !this.hasChars(4))
          return this.setNext("line-start");
        const s = this.peek(3);
        if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
          yield* this.pushCount(3);
          this.indentValue = 0;
          this.indentNext = 0;
          return s === "---" ? "doc" : "stream";
        }
      }
      this.indentValue = yield* this.pushSpaces(false);
      if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
        this.indentNext = this.indentValue;
      return yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [ch0, ch1] = this.peek(2);
      if (!ch1 && !this.atEnd)
        return this.setNext("block-start");
      if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
        const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
        this.indentNext = this.indentValue + 1;
        this.indentValue += n;
        return "block-start";
      }
      return "doc";
    }
    *parseDocument() {
      yield* this.pushSpaces(true);
      const line = this.getLine();
      if (line === null)
        return this.setNext("doc");
      let n = yield* this.pushIndicators();
      switch (line[n]) {
        case "#":
          yield* this.pushCount(line.length - n);
        // fallthrough
        case void 0:
          yield* this.pushNewline();
          return yield* this.parseLineStart();
        case "{":
        case "[":
          yield* this.pushCount(1);
          this.flowKey = false;
          this.flowLevel = 1;
          return "flow";
        case "}":
        case "]":
          yield* this.pushCount(1);
          return "doc";
        case "*":
          yield* this.pushUntil(isNotAnchorChar);
          return "doc";
        case '"':
        case "'":
          return yield* this.parseQuotedScalar();
        case "|":
        case ">":
          n += yield* this.parseBlockScalarHeader();
          n += yield* this.pushSpaces(true);
          yield* this.pushCount(line.length - n);
          yield* this.pushNewline();
          return yield* this.parseBlockScalar();
        default:
          return yield* this.parsePlainScalar();
      }
    }
    *parseFlowCollection() {
      let nl, sp;
      let indent = -1;
      do {
        nl = yield* this.pushNewline();
        if (nl > 0) {
          sp = yield* this.pushSpaces(false);
          this.indentValue = indent = sp;
        } else {
          sp = 0;
        }
        sp += yield* this.pushSpaces(true);
      } while (nl + sp > 0);
      const line = this.getLine();
      if (line === null)
        return this.setNext("flow");
      if (indent !== -1 && indent < this.indentNext && line[0] !== "#" || indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
        const atFlowEndMarker = indent === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
        if (!atFlowEndMarker) {
          this.flowLevel = 0;
          yield cst2.FLOW_END;
          return yield* this.parseLineStart();
        }
      }
      let n = 0;
      while (line[n] === ",") {
        n += yield* this.pushCount(1);
        n += yield* this.pushSpaces(true);
        this.flowKey = false;
      }
      n += yield* this.pushIndicators();
      switch (line[n]) {
        case void 0:
          return "flow";
        case "#":
          yield* this.pushCount(line.length - n);
          return "flow";
        case "{":
        case "[":
          yield* this.pushCount(1);
          this.flowKey = false;
          this.flowLevel += 1;
          return "flow";
        case "}":
        case "]":
          yield* this.pushCount(1);
          this.flowKey = true;
          this.flowLevel -= 1;
          return this.flowLevel ? "flow" : "doc";
        case "*":
          yield* this.pushUntil(isNotAnchorChar);
          return "flow";
        case '"':
        case "'":
          this.flowKey = true;
          return yield* this.parseQuotedScalar();
        case ":": {
          const next = this.charAt(1);
          if (this.flowKey || isEmpty(next) || next === ",") {
            this.flowKey = false;
            yield* this.pushCount(1);
            yield* this.pushSpaces(true);
            return "flow";
          }
        }
        // fallthrough
        default:
          this.flowKey = false;
          return yield* this.parsePlainScalar();
      }
    }
    *parseQuotedScalar() {
      const quote = this.charAt(0);
      let end = this.buffer.indexOf(quote, this.pos + 1);
      if (quote === "'") {
        while (end !== -1 && this.buffer[end + 1] === "'")
          end = this.buffer.indexOf("'", end + 2);
      } else {
        while (end !== -1) {
          let n = 0;
          while (this.buffer[end - 1 - n] === "\\")
            n += 1;
          if (n % 2 === 0)
            break;
          end = this.buffer.indexOf('"', end + 1);
        }
      }
      const qb = this.buffer.substring(0, end);
      let nl = qb.indexOf("\n", this.pos);
      if (nl !== -1) {
        while (nl !== -1) {
          const cs = this.continueScalar(nl + 1);
          if (cs === -1)
            break;
          nl = qb.indexOf("\n", cs);
        }
        if (nl !== -1) {
          end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
        }
      }
      if (end === -1) {
        if (!this.atEnd)
          return this.setNext("quoted-scalar");
        end = this.buffer.length;
      }
      yield* this.pushToIndex(end + 1, false);
      return this.flowLevel ? "flow" : "doc";
    }
    *parseBlockScalarHeader() {
      this.blockScalarIndent = -1;
      this.blockScalarKeep = false;
      let i = this.pos;
      while (true) {
        const ch = this.buffer[++i];
        if (ch === "+")
          this.blockScalarKeep = true;
        else if (ch > "0" && ch <= "9")
          this.blockScalarIndent = Number(ch) - 1;
        else if (ch !== "-")
          break;
      }
      return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
    }
    *parseBlockScalar() {
      let nl = this.pos - 1;
      let indent = 0;
      let ch;
      loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2) {
        switch (ch) {
          case " ":
            indent += 1;
            break;
          case "\n":
            nl = i2;
            indent = 0;
            break;
          case "\r": {
            const next = this.buffer[i2 + 1];
            if (!next && !this.atEnd)
              return this.setNext("block-scalar");
            if (next === "\n")
              break;
          }
          // fallthrough
          default:
            break loop;
        }
      }
      if (!ch && !this.atEnd)
        return this.setNext("block-scalar");
      if (indent >= this.indentNext) {
        if (this.blockScalarIndent === -1)
          this.indentNext = indent;
        else {
          this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
        }
        do {
          const cs = this.continueScalar(nl + 1);
          if (cs === -1)
            break;
          nl = this.buffer.indexOf("\n", cs);
        } while (nl !== -1);
        if (nl === -1) {
          if (!this.atEnd)
            return this.setNext("block-scalar");
          nl = this.buffer.length;
        }
      }
      let i = nl + 1;
      ch = this.buffer[i];
      while (ch === " ")
        ch = this.buffer[++i];
      if (ch === "	") {
        while (ch === "	" || ch === " " || ch === "\r" || ch === "\n")
          ch = this.buffer[++i];
        nl = i - 1;
      } else if (!this.blockScalarKeep) {
        do {
          let i2 = nl - 1;
          let ch2 = this.buffer[i2];
          if (ch2 === "\r")
            ch2 = this.buffer[--i2];
          const lastChar = i2;
          while (ch2 === " ")
            ch2 = this.buffer[--i2];
          if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent > lastChar)
            nl = i2;
          else
            break;
        } while (true);
      }
      yield cst2.SCALAR;
      yield* this.pushToIndex(nl + 1, true);
      return yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const inFlow = this.flowLevel > 0;
      let end = this.pos - 1;
      let i = this.pos - 1;
      let ch;
      while (ch = this.buffer[++i]) {
        if (ch === ":") {
          const next = this.buffer[i + 1];
          if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
            break;
          end = i;
        } else if (isEmpty(ch)) {
          let next = this.buffer[i + 1];
          if (ch === "\r") {
            if (next === "\n") {
              i += 1;
              ch = "\n";
              next = this.buffer[i + 1];
            } else
              end = i;
          }
          if (next === "#" || inFlow && flowIndicatorChars.has(next))
            break;
          if (ch === "\n") {
            const cs = this.continueScalar(i + 1);
            if (cs === -1)
              break;
            i = Math.max(i, cs - 2);
          }
        } else {
          if (inFlow && flowIndicatorChars.has(ch))
            break;
          end = i;
        }
      }
      if (!ch && !this.atEnd)
        return this.setNext("plain-scalar");
      yield cst2.SCALAR;
      yield* this.pushToIndex(end + 1, true);
      return inFlow ? "flow" : "doc";
    }
    *pushCount(n) {
      if (n > 0) {
        yield this.buffer.substr(this.pos, n);
        this.pos += n;
        return n;
      }
      return 0;
    }
    *pushToIndex(i, allowEmpty) {
      const s = this.buffer.slice(this.pos, i);
      if (s) {
        yield s;
        this.pos += s.length;
        return s.length;
      } else if (allowEmpty)
        yield "";
      return 0;
    }
    *pushIndicators() {
      let n = 0;
      loop: while (true) {
        switch (this.charAt(0)) {
          case "!":
            n += yield* this.pushTag();
            n += yield* this.pushSpaces(true);
            continue loop;
          case "&":
            n += yield* this.pushUntil(isNotAnchorChar);
            n += yield* this.pushSpaces(true);
            continue loop;
          case "-":
          // this is an error
          case "?":
          // this is an error outside flow collections
          case ":": {
            const inFlow = this.flowLevel > 0;
            const ch1 = this.charAt(1);
            if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
              if (!inFlow)
                this.indentNext = this.indentValue + 1;
              else if (this.flowKey)
                this.flowKey = false;
              n += yield* this.pushCount(1);
              n += yield* this.pushSpaces(true);
              continue loop;
            }
          }
        }
        break loop;
      }
      return n;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let i = this.pos + 2;
        let ch = this.buffer[i];
        while (!isEmpty(ch) && ch !== ">")
          ch = this.buffer[++i];
        return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
      } else {
        let i = this.pos + 1;
        let ch = this.buffer[i];
        while (ch) {
          if (tagChars.has(ch))
            ch = this.buffer[++i];
          else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
            ch = this.buffer[i += 3];
          } else
            break;
        }
        return yield* this.pushToIndex(i, false);
      }
    }
    *pushNewline() {
      const ch = this.buffer[this.pos];
      if (ch === "\n")
        return yield* this.pushCount(1);
      else if (ch === "\r" && this.charAt(1) === "\n")
        return yield* this.pushCount(2);
      else
        return 0;
    }
    *pushSpaces(allowTabs) {
      let i = this.pos - 1;
      let ch;
      do {
        ch = this.buffer[++i];
      } while (ch === " " || allowTabs && ch === "	");
      const n = i - this.pos;
      if (n > 0) {
        yield this.buffer.substr(this.pos, n);
        this.pos = i;
      }
      return n;
    }
    *pushUntil(test) {
      let i = this.pos;
      let ch = this.buffer[i];
      while (!test(ch))
        ch = this.buffer[++i];
      return yield* this.pushToIndex(i, false);
    }
  }
  lexer.Lexer = Lexer;
  return lexer;
}
var lineCounter = {};
var hasRequiredLineCounter;
function requireLineCounter() {
  if (hasRequiredLineCounter) return lineCounter;
  hasRequiredLineCounter = 1;
  class LineCounter {
    constructor() {
      this.lineStarts = [];
      this.addNewLine = (offset) => this.lineStarts.push(offset);
      this.linePos = (offset) => {
        let low = 0;
        let high = this.lineStarts.length;
        while (low < high) {
          const mid = low + high >> 1;
          if (this.lineStarts[mid] < offset)
            low = mid + 1;
          else
            high = mid;
        }
        if (this.lineStarts[low] === offset)
          return { line: low + 1, col: 1 };
        if (low === 0)
          return { line: 0, col: offset };
        const start = this.lineStarts[low - 1];
        return { line: low, col: offset - start + 1 };
      };
    }
  }
  lineCounter.LineCounter = LineCounter;
  return lineCounter;
}
var parser = {};
var hasRequiredParser;
function requireParser() {
  if (hasRequiredParser) return parser;
  hasRequiredParser = 1;
  var node_process = require$$0;
  var cst2 = requireCst();
  var lexer2 = requireLexer();
  function includesToken(list, type) {
    for (let i = 0; i < list.length; ++i)
      if (list[i].type === type)
        return true;
    return false;
  }
  function findNonEmptyIndex(list) {
    for (let i = 0; i < list.length; ++i) {
      switch (list[i].type) {
        case "space":
        case "comment":
        case "newline":
          break;
        default:
          return i;
      }
    }
    return -1;
  }
  function isFlowToken(token) {
    switch (token?.type) {
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "flow-collection":
        return true;
      default:
        return false;
    }
  }
  function getPrevProps(parent) {
    switch (parent.type) {
      case "document":
        return parent.start;
      case "block-map": {
        const it = parent.items[parent.items.length - 1];
        return it.sep ?? it.start;
      }
      case "block-seq":
        return parent.items[parent.items.length - 1].start;
      /* istanbul ignore next should not happen */
      default:
        return [];
    }
  }
  function getFirstKeyStartProps(prev) {
    if (prev.length === 0)
      return [];
    let i = prev.length;
    loop: while (--i >= 0) {
      switch (prev[i].type) {
        case "doc-start":
        case "explicit-key-ind":
        case "map-value-ind":
        case "seq-item-ind":
        case "newline":
          break loop;
      }
    }
    while (prev[++i]?.type === "space") {
    }
    return prev.splice(i, prev.length);
  }
  function arrayPushArray(target, source) {
    if (source.length < 1e5)
      Array.prototype.push.apply(target, source);
    else
      for (let i = 0; i < source.length; ++i)
        target.push(source[i]);
  }
  function fixFlowSeqItems(fc) {
    if (fc.start.type === "flow-seq-start") {
      for (const it of fc.items) {
        if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
          if (it.key)
            it.value = it.key;
          delete it.key;
          if (isFlowToken(it.value)) {
            if (it.value.end)
              arrayPushArray(it.value.end, it.sep);
            else
              it.value.end = it.sep;
          } else
            arrayPushArray(it.start, it.sep);
          delete it.sep;
        }
      }
    }
  }
  class Parser {
    /**
     * @param onNewLine - If defined, called separately with the start position of
     *   each new line (in `parse()`, including the start of input).
     */
    constructor(onNewLine) {
      this.atNewLine = true;
      this.atScalar = false;
      this.indent = 0;
      this.offset = 0;
      this.onKeyLine = false;
      this.stack = [];
      this.source = "";
      this.type = "";
      this.lexer = new lexer2.Lexer();
      this.onNewLine = onNewLine;
    }
    /**
     * Parse `source` as a YAML stream.
     * If `incomplete`, a part of the last line may be left as a buffer for the next call.
     *
     * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
     *
     * @returns A generator of tokens representing each directive, document, and other structure.
     */
    *parse(source, incomplete = false) {
      if (this.onNewLine && this.offset === 0)
        this.onNewLine(0);
      for (const lexeme of this.lexer.lex(source, incomplete))
        yield* this.next(lexeme);
      if (!incomplete)
        yield* this.end();
    }
    /**
     * Advance the parser by the `source` of one lexical token.
     */
    *next(source) {
      this.source = source;
      if (node_process.env.LOG_TOKENS)
        console.log("|", cst2.prettyToken(source));
      if (this.atScalar) {
        this.atScalar = false;
        yield* this.step();
        this.offset += source.length;
        return;
      }
      const type = cst2.tokenType(source);
      if (!type) {
        const message = `Not a YAML token: ${source}`;
        yield* this.pop({ type: "error", offset: this.offset, message, source });
        this.offset += source.length;
      } else if (type === "scalar") {
        this.atNewLine = false;
        this.atScalar = true;
        this.type = "scalar";
      } else {
        this.type = type;
        yield* this.step();
        switch (type) {
          case "newline":
            this.atNewLine = true;
            this.indent = 0;
            if (this.onNewLine)
              this.onNewLine(this.offset + source.length);
            break;
          case "space":
            if (this.atNewLine && source[0] === " ")
              this.indent += source.length;
            break;
          case "explicit-key-ind":
          case "map-value-ind":
          case "seq-item-ind":
            if (this.atNewLine)
              this.indent += source.length;
            break;
          case "doc-mode":
          case "flow-error-end":
            return;
          default:
            this.atNewLine = false;
        }
        this.offset += source.length;
      }
    }
    /** Call at end of input to push out any remaining constructions */
    *end() {
      while (this.stack.length > 0)
        yield* this.pop();
    }
    get sourceToken() {
      const st = {
        type: this.type,
        offset: this.offset,
        indent: this.indent,
        source: this.source
      };
      return st;
    }
    *step() {
      const top = this.peek(1);
      if (this.type === "doc-end" && top?.type !== "doc-end") {
        while (this.stack.length > 0)
          yield* this.pop();
        this.stack.push({
          type: "doc-end",
          offset: this.offset,
          source: this.source
        });
        return;
      }
      if (!top)
        return yield* this.stream();
      switch (top.type) {
        case "document":
          return yield* this.document(top);
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
          return yield* this.scalar(top);
        case "block-scalar":
          return yield* this.blockScalar(top);
        case "block-map":
          return yield* this.blockMap(top);
        case "block-seq":
          return yield* this.blockSequence(top);
        case "flow-collection":
          return yield* this.flowCollection(top);
        case "doc-end":
          return yield* this.documentEnd(top);
      }
      yield* this.pop();
    }
    peek(n) {
      return this.stack[this.stack.length - n];
    }
    *pop(error) {
      const token = error ?? this.stack.pop();
      if (!token) {
        const message = "Tried to pop an empty stack";
        yield { type: "error", offset: this.offset, source: "", message };
      } else if (this.stack.length === 0) {
        yield token;
      } else {
        const top = this.peek(1);
        if (token.type === "block-scalar") {
          token.indent = "indent" in top ? top.indent : 0;
        } else if (token.type === "flow-collection" && top.type === "document") {
          token.indent = 0;
        }
        if (token.type === "flow-collection")
          fixFlowSeqItems(token);
        switch (top.type) {
          case "document":
            top.value = token;
            break;
          case "block-scalar":
            top.props.push(token);
            break;
          case "block-map": {
            const it = top.items[top.items.length - 1];
            if (it.value) {
              top.items.push({ start: [], key: token, sep: [] });
              this.onKeyLine = true;
              return;
            } else if (it.sep) {
              it.value = token;
            } else {
              Object.assign(it, { key: token, sep: [] });
              this.onKeyLine = !it.explicitKey;
              return;
            }
            break;
          }
          case "block-seq": {
            const it = top.items[top.items.length - 1];
            if (it.value)
              top.items.push({ start: [], value: token });
            else
              it.value = token;
            break;
          }
          case "flow-collection": {
            const it = top.items[top.items.length - 1];
            if (!it || it.value)
              top.items.push({ start: [], key: token, sep: [] });
            else if (it.sep)
              it.value = token;
            else
              Object.assign(it, { key: token, sep: [] });
            return;
          }
          /* istanbul ignore next should not happen */
          default:
            yield* this.pop();
            yield* this.pop(token);
        }
        if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
          const last = token.items[token.items.length - 1];
          if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
            if (top.type === "document")
              top.end = last.start;
            else
              top.items.push({ start: last.start });
            token.items.splice(-1, 1);
          }
        }
      }
    }
    *stream() {
      switch (this.type) {
        case "directive-line":
          yield { type: "directive", offset: this.offset, source: this.source };
          return;
        case "byte-order-mark":
        case "space":
        case "comment":
        case "newline":
          yield this.sourceToken;
          return;
        case "doc-mode":
        case "doc-start": {
          const doc = {
            type: "document",
            offset: this.offset,
            start: []
          };
          if (this.type === "doc-start")
            doc.start.push(this.sourceToken);
          this.stack.push(doc);
          return;
        }
      }
      yield {
        type: "error",
        offset: this.offset,
        message: `Unexpected ${this.type} token in YAML stream`,
        source: this.source
      };
    }
    *document(doc) {
      if (doc.value)
        return yield* this.lineEnd(doc);
      switch (this.type) {
        case "doc-start": {
          if (findNonEmptyIndex(doc.start) !== -1) {
            yield* this.pop();
            yield* this.step();
          } else
            doc.start.push(this.sourceToken);
          return;
        }
        case "anchor":
        case "tag":
        case "space":
        case "comment":
        case "newline":
          doc.start.push(this.sourceToken);
          return;
      }
      const bv = this.startBlockValue(doc);
      if (bv)
        this.stack.push(bv);
      else {
        yield {
          type: "error",
          offset: this.offset,
          message: `Unexpected ${this.type} token in YAML document`,
          source: this.source
        };
      }
    }
    *scalar(scalar) {
      if (this.type === "map-value-ind") {
        const prev = getPrevProps(this.peek(2));
        const start = getFirstKeyStartProps(prev);
        let sep2;
        if (scalar.end) {
          sep2 = scalar.end;
          sep2.push(this.sourceToken);
          delete scalar.end;
        } else
          sep2 = [this.sourceToken];
        const map2 = {
          type: "block-map",
          offset: scalar.offset,
          indent: scalar.indent,
          items: [{ start, key: scalar, sep: sep2 }]
        };
        this.onKeyLine = true;
        this.stack[this.stack.length - 1] = map2;
      } else
        yield* this.lineEnd(scalar);
    }
    *blockScalar(scalar) {
      switch (this.type) {
        case "space":
        case "comment":
        case "newline":
          scalar.props.push(this.sourceToken);
          return;
        case "scalar":
          scalar.source = this.source;
          this.atNewLine = true;
          this.indent = 0;
          if (this.onNewLine) {
            let nl = this.source.indexOf("\n") + 1;
            while (nl !== 0) {
              this.onNewLine(this.offset + nl);
              nl = this.source.indexOf("\n", nl) + 1;
            }
          }
          yield* this.pop();
          break;
        /* istanbul ignore next should not happen */
        default:
          yield* this.pop();
          yield* this.step();
      }
    }
    *blockMap(map2) {
      const it = map2.items[map2.items.length - 1];
      switch (this.type) {
        case "newline":
          this.onKeyLine = false;
          if (it.value) {
            const end = "end" in it.value ? it.value.end : void 0;
            const last = Array.isArray(end) ? end[end.length - 1] : void 0;
            if (last?.type === "comment")
              end?.push(this.sourceToken);
            else
              map2.items.push({ start: [this.sourceToken] });
          } else if (it.sep) {
            it.sep.push(this.sourceToken);
          } else {
            it.start.push(this.sourceToken);
          }
          return;
        case "space":
        case "comment":
          if (it.value) {
            map2.items.push({ start: [this.sourceToken] });
          } else if (it.sep) {
            it.sep.push(this.sourceToken);
          } else {
            if (this.atIndentedComment(it.start, map2.indent)) {
              const prev = map2.items[map2.items.length - 2];
              const end = prev?.value?.end;
              if (Array.isArray(end)) {
                arrayPushArray(end, it.start);
                end.push(this.sourceToken);
                map2.items.pop();
                return;
              }
            }
            it.start.push(this.sourceToken);
          }
          return;
      }
      if (this.indent >= map2.indent) {
        const atMapIndent = !this.onKeyLine && this.indent === map2.indent;
        const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
        let start = [];
        if (atNextItem && it.sep && !it.value) {
          const nl = [];
          for (let i = 0; i < it.sep.length; ++i) {
            const st = it.sep[i];
            switch (st.type) {
              case "newline":
                nl.push(i);
                break;
              case "space":
                break;
              case "comment":
                if (st.indent > map2.indent)
                  nl.length = 0;
                break;
              default:
                nl.length = 0;
            }
          }
          if (nl.length >= 2)
            start = it.sep.splice(nl[1]);
        }
        switch (this.type) {
          case "anchor":
          case "tag":
            if (atNextItem || it.value) {
              start.push(this.sourceToken);
              map2.items.push({ start });
              this.onKeyLine = true;
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              it.start.push(this.sourceToken);
            }
            return;
          case "explicit-key-ind":
            if (!it.sep && !it.explicitKey) {
              it.start.push(this.sourceToken);
              it.explicitKey = true;
            } else if (atNextItem || it.value) {
              start.push(this.sourceToken);
              map2.items.push({ start, explicitKey: true });
            } else {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: [this.sourceToken], explicitKey: true }]
              });
            }
            this.onKeyLine = true;
            return;
          case "map-value-ind":
            if (it.explicitKey) {
              if (!it.sep) {
                if (includesToken(it.start, "newline")) {
                  Object.assign(it, { key: null, sep: [this.sourceToken] });
                } else {
                  const start2 = getFirstKeyStartProps(it.start);
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: start2, key: null, sep: [this.sourceToken] }]
                  });
                }
              } else if (it.value) {
                map2.items.push({ start: [], key: null, sep: [this.sourceToken] });
              } else if (includesToken(it.sep, "map-value-ind")) {
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start, key: null, sep: [this.sourceToken] }]
                });
              } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
                const start2 = getFirstKeyStartProps(it.start);
                const key = it.key;
                const sep2 = it.sep;
                sep2.push(this.sourceToken);
                delete it.key;
                delete it.sep;
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: start2, key, sep: sep2 }]
                });
              } else if (start.length > 0) {
                it.sep = it.sep.concat(start, this.sourceToken);
              } else {
                it.sep.push(this.sourceToken);
              }
            } else {
              if (!it.sep) {
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              } else if (it.value || atNextItem) {
                map2.items.push({ start, key: null, sep: [this.sourceToken] });
              } else if (includesToken(it.sep, "map-value-ind")) {
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: [], key: null, sep: [this.sourceToken] }]
                });
              } else {
                it.sep.push(this.sourceToken);
              }
            }
            this.onKeyLine = true;
            return;
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar": {
            const fs = this.flowScalar(this.type);
            if (atNextItem || it.value) {
              map2.items.push({ start, key: fs, sep: [] });
              this.onKeyLine = true;
            } else if (it.sep) {
              this.stack.push(fs);
            } else {
              Object.assign(it, { key: fs, sep: [] });
              this.onKeyLine = true;
            }
            return;
          }
          default: {
            const bv = this.startBlockValue(map2);
            if (bv) {
              if (bv.type === "block-seq") {
                if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                  yield* this.pop({
                    type: "error",
                    offset: this.offset,
                    message: "Unexpected block-seq-ind on same line with key",
                    source: this.source
                  });
                  return;
                }
              } else if (atMapIndent) {
                map2.items.push({ start });
              }
              this.stack.push(bv);
              return;
            }
          }
        }
      }
      yield* this.pop();
      yield* this.step();
    }
    *blockSequence(seq2) {
      const it = seq2.items[seq2.items.length - 1];
      switch (this.type) {
        case "newline":
          if (it.value) {
            const end = "end" in it.value ? it.value.end : void 0;
            const last = Array.isArray(end) ? end[end.length - 1] : void 0;
            if (last?.type === "comment")
              end?.push(this.sourceToken);
            else
              seq2.items.push({ start: [this.sourceToken] });
          } else
            it.start.push(this.sourceToken);
          return;
        case "space":
        case "comment":
          if (it.value)
            seq2.items.push({ start: [this.sourceToken] });
          else {
            if (this.atIndentedComment(it.start, seq2.indent)) {
              const prev = seq2.items[seq2.items.length - 2];
              const end = prev?.value?.end;
              if (Array.isArray(end)) {
                arrayPushArray(end, it.start);
                end.push(this.sourceToken);
                seq2.items.pop();
                return;
              }
            }
            it.start.push(this.sourceToken);
          }
          return;
        case "anchor":
        case "tag":
          if (it.value || this.indent <= seq2.indent)
            break;
          it.start.push(this.sourceToken);
          return;
        case "seq-item-ind":
          if (this.indent !== seq2.indent)
            break;
          if (it.value || includesToken(it.start, "seq-item-ind"))
            seq2.items.push({ start: [this.sourceToken] });
          else
            it.start.push(this.sourceToken);
          return;
      }
      if (this.indent > seq2.indent) {
        const bv = this.startBlockValue(seq2);
        if (bv) {
          this.stack.push(bv);
          return;
        }
      }
      yield* this.pop();
      yield* this.step();
    }
    *flowCollection(fc) {
      const it = fc.items[fc.items.length - 1];
      if (this.type === "flow-error-end") {
        let top;
        do {
          yield* this.pop();
          top = this.peek(1);
        } while (top?.type === "flow-collection");
      } else if (fc.end.length === 0) {
        switch (this.type) {
          case "comma":
          case "explicit-key-ind":
            if (!it || it.sep)
              fc.items.push({ start: [this.sourceToken] });
            else
              it.start.push(this.sourceToken);
            return;
          case "map-value-ind":
            if (!it || it.value)
              fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
            else if (it.sep)
              it.sep.push(this.sourceToken);
            else
              Object.assign(it, { key: null, sep: [this.sourceToken] });
            return;
          case "space":
          case "comment":
          case "newline":
          case "anchor":
          case "tag":
            if (!it || it.value)
              fc.items.push({ start: [this.sourceToken] });
            else if (it.sep)
              it.sep.push(this.sourceToken);
            else
              it.start.push(this.sourceToken);
            return;
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar": {
            const fs = this.flowScalar(this.type);
            if (!it || it.value)
              fc.items.push({ start: [], key: fs, sep: [] });
            else if (it.sep)
              this.stack.push(fs);
            else
              Object.assign(it, { key: fs, sep: [] });
            return;
          }
          case "flow-map-end":
          case "flow-seq-end":
            fc.end.push(this.sourceToken);
            return;
        }
        const bv = this.startBlockValue(fc);
        if (bv)
          this.stack.push(bv);
        else {
          yield* this.pop();
          yield* this.step();
        }
      } else {
        const parent = this.peek(2);
        if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
          yield* this.pop();
          yield* this.step();
        } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
          const prev = getPrevProps(parent);
          const start = getFirstKeyStartProps(prev);
          fixFlowSeqItems(fc);
          const sep2 = fc.end.splice(1, fc.end.length);
          sep2.push(this.sourceToken);
          const map2 = {
            type: "block-map",
            offset: fc.offset,
            indent: fc.indent,
            items: [{ start, key: fc, sep: sep2 }]
          };
          this.onKeyLine = true;
          this.stack[this.stack.length - 1] = map2;
        } else {
          yield* this.lineEnd(fc);
        }
      }
    }
    flowScalar(type) {
      if (this.onNewLine) {
        let nl = this.source.indexOf("\n") + 1;
        while (nl !== 0) {
          this.onNewLine(this.offset + nl);
          nl = this.source.indexOf("\n", nl) + 1;
        }
      }
      return {
        type,
        offset: this.offset,
        indent: this.indent,
        source: this.source
      };
    }
    startBlockValue(parent) {
      switch (this.type) {
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
          return this.flowScalar(this.type);
        case "block-scalar-header":
          return {
            type: "block-scalar",
            offset: this.offset,
            indent: this.indent,
            props: [this.sourceToken],
            source: ""
          };
        case "flow-map-start":
        case "flow-seq-start":
          return {
            type: "flow-collection",
            offset: this.offset,
            indent: this.indent,
            start: this.sourceToken,
            items: [],
            end: []
          };
        case "seq-item-ind":
          return {
            type: "block-seq",
            offset: this.offset,
            indent: this.indent,
            items: [{ start: [this.sourceToken] }]
          };
        case "explicit-key-ind": {
          this.onKeyLine = true;
          const prev = getPrevProps(parent);
          const start = getFirstKeyStartProps(prev);
          start.push(this.sourceToken);
          return {
            type: "block-map",
            offset: this.offset,
            indent: this.indent,
            items: [{ start, explicitKey: true }]
          };
        }
        case "map-value-ind": {
          this.onKeyLine = true;
          const prev = getPrevProps(parent);
          const start = getFirstKeyStartProps(prev);
          return {
            type: "block-map",
            offset: this.offset,
            indent: this.indent,
            items: [{ start, key: null, sep: [this.sourceToken] }]
          };
        }
      }
      return null;
    }
    atIndentedComment(start, indent) {
      if (this.type !== "comment")
        return false;
      if (this.indent <= indent)
        return false;
      return start.every((st) => st.type === "newline" || st.type === "space");
    }
    *documentEnd(docEnd) {
      if (this.type !== "doc-mode") {
        if (docEnd.end)
          docEnd.end.push(this.sourceToken);
        else
          docEnd.end = [this.sourceToken];
        if (this.type === "newline")
          yield* this.pop();
      }
    }
    *lineEnd(token) {
      switch (this.type) {
        case "comma":
        case "doc-start":
        case "doc-end":
        case "flow-seq-end":
        case "flow-map-end":
        case "map-value-ind":
          yield* this.pop();
          yield* this.step();
          break;
        case "newline":
          this.onKeyLine = false;
        // fallthrough
        case "space":
        case "comment":
        default:
          if (token.end)
            token.end.push(this.sourceToken);
          else
            token.end = [this.sourceToken];
          if (this.type === "newline")
            yield* this.pop();
      }
    }
  }
  parser.Parser = Parser;
  return parser;
}
var publicApi = {};
var hasRequiredPublicApi;
function requirePublicApi() {
  if (hasRequiredPublicApi) return publicApi;
  hasRequiredPublicApi = 1;
  var composer2 = requireComposer();
  var Document2 = requireDocument();
  var errors2 = requireErrors();
  var log2 = requireLog();
  var identity2 = requireIdentity();
  var lineCounter2 = requireLineCounter();
  var parser2 = requireParser();
  function parseOptions(options) {
    const prettyErrors = options.prettyErrors !== false;
    const lineCounter$1 = options.lineCounter || prettyErrors && new lineCounter2.LineCounter() || null;
    return { lineCounter: lineCounter$1, prettyErrors };
  }
  function parseAllDocuments(source, options = {}) {
    const { lineCounter: lineCounter3, prettyErrors } = parseOptions(options);
    const parser$1 = new parser2.Parser(lineCounter3?.addNewLine);
    const composer$1 = new composer2.Composer(options);
    const docs = Array.from(composer$1.compose(parser$1.parse(source)));
    if (prettyErrors && lineCounter3)
      for (const doc of docs) {
        doc.errors.forEach(errors2.prettifyError(source, lineCounter3));
        doc.warnings.forEach(errors2.prettifyError(source, lineCounter3));
      }
    if (docs.length > 0)
      return docs;
    return Object.assign([], { empty: true }, composer$1.streamInfo());
  }
  function parseDocument(source, options = {}) {
    const { lineCounter: lineCounter3, prettyErrors } = parseOptions(options);
    const parser$1 = new parser2.Parser(lineCounter3?.addNewLine);
    const composer$1 = new composer2.Composer(options);
    let doc = null;
    for (const _doc of composer$1.compose(parser$1.parse(source), true, source.length)) {
      if (!doc)
        doc = _doc;
      else if (doc.options.logLevel !== "silent") {
        doc.errors.push(new errors2.YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
        break;
      }
    }
    if (prettyErrors && lineCounter3) {
      doc.errors.forEach(errors2.prettifyError(source, lineCounter3));
      doc.warnings.forEach(errors2.prettifyError(source, lineCounter3));
    }
    return doc;
  }
  function parse2(src, reviver, options) {
    let _reviver = void 0;
    if (typeof reviver === "function") {
      _reviver = reviver;
    } else if (options === void 0 && reviver && typeof reviver === "object") {
      options = reviver;
    }
    const doc = parseDocument(src, options);
    if (!doc)
      return null;
    doc.warnings.forEach((warning) => log2.warn(doc.options.logLevel, warning));
    if (doc.errors.length > 0) {
      if (doc.options.logLevel !== "silent")
        throw doc.errors[0];
      else
        doc.errors = [];
    }
    return doc.toJS(Object.assign({ reviver: _reviver }, options));
  }
  function stringify2(value, replacer, options) {
    let _replacer = null;
    if (typeof replacer === "function" || Array.isArray(replacer)) {
      _replacer = replacer;
    } else if (options === void 0 && replacer) {
      options = replacer;
    }
    if (typeof options === "string")
      options = options.length;
    if (typeof options === "number") {
      const indent = Math.round(options);
      options = indent < 1 ? void 0 : indent > 8 ? { indent: 8 } : { indent };
    }
    if (value === void 0) {
      const { keepUndefined } = options ?? replacer ?? {};
      if (!keepUndefined)
        return void 0;
    }
    if (identity2.isDocument(value) && !_replacer)
      return value.toString(options);
    return new Document2.Document(value, _replacer, options).toString(options);
  }
  publicApi.parse = parse2;
  publicApi.parseAllDocuments = parseAllDocuments;
  publicApi.parseDocument = parseDocument;
  publicApi.stringify = stringify2;
  return publicApi;
}
var hasRequiredDist;
function requireDist() {
  if (hasRequiredDist) return dist;
  hasRequiredDist = 1;
  var composer2 = requireComposer();
  var Document2 = requireDocument();
  var Schema2 = requireSchema();
  var errors2 = requireErrors();
  var Alias2 = requireAlias();
  var identity2 = requireIdentity();
  var Pair2 = requirePair();
  var Scalar2 = requireScalar();
  var YAMLMap2 = requireYAMLMap();
  var YAMLSeq2 = requireYAMLSeq();
  var cst2 = requireCst();
  var lexer2 = requireLexer();
  var lineCounter2 = requireLineCounter();
  var parser2 = requireParser();
  var publicApi2 = requirePublicApi();
  var visit2 = requireVisit();
  dist.Composer = composer2.Composer;
  dist.Document = Document2.Document;
  dist.Schema = Schema2.Schema;
  dist.YAMLError = errors2.YAMLError;
  dist.YAMLParseError = errors2.YAMLParseError;
  dist.YAMLWarning = errors2.YAMLWarning;
  dist.Alias = Alias2.Alias;
  dist.isAlias = identity2.isAlias;
  dist.isCollection = identity2.isCollection;
  dist.isDocument = identity2.isDocument;
  dist.isMap = identity2.isMap;
  dist.isNode = identity2.isNode;
  dist.isPair = identity2.isPair;
  dist.isScalar = identity2.isScalar;
  dist.isSeq = identity2.isSeq;
  dist.Pair = Pair2.Pair;
  dist.Scalar = Scalar2.Scalar;
  dist.YAMLMap = YAMLMap2.YAMLMap;
  dist.YAMLSeq = YAMLSeq2.YAMLSeq;
  dist.CST = cst2;
  dist.Lexer = lexer2.Lexer;
  dist.LineCounter = lineCounter2.LineCounter;
  dist.Parser = parser2.Parser;
  dist.parse = publicApi2.parse;
  dist.parseAllDocuments = publicApi2.parseAllDocuments;
  dist.parseDocument = publicApi2.parseDocument;
  dist.stringify = publicApi2.stringify;
  dist.visit = visit2.visit;
  dist.visitAsync = visit2.visitAsync;
  return dist;
}
var distExports = requireDist();
const HEADER = /^---[ \t]*\r?\n((?:.*\r?\n)*?)---[ \t]*(?:\r?\n|$)/u;
const KEY = /^([A-Za-z][\w-]*):/u;
const HEADER_LIMIT = 16384;
const AS_IT_STANDS = { logLevel: "error", maxAliasCount: 0, uniqueKeys: false };
function readSkillText(text) {
  const whole = text.replace(/^\uFEFF/u, "");
  const [head = "", header = ""] = HEADER.exec(whole) ?? [];
  if (header.length > HEADER_LIMIT) {
    throw new TektuError("skill_header_too_long", "the header of its SKILL.md is longer than 16 KiB", 400);
  }
  const said = saidIn(header);
  const word = (key) => wordOf(said.find((each) => each.key === key));
  const name = word("name");
  const description = word("description");
  const license = word("license");
  const others = said.filter(({ key }) => !FROM_THE_ITEM.has(key)).map(asYaml).join("\n");
  return {
    ...name === void 0 ? {} : { name },
    ...description === void 0 ? {} : { description },
    ...license === void 0 ? {} : { license },
    ...word("disable-model-invocation") === "true" ? { starts: "when-asked" } : {},
    ...SkillHeaderSchema.safeParse(others).success ? { header: others } : {},
    content: whole.slice(head.length).replace(/^(?:[ \t]*\r?\n)+/u, "")
  };
}
function skillOf(called, text, files) {
  const { content, description, header, license, name = called, starts } = readSkillText(text);
  const [firstLine = ""] = content.split("\n");
  const says = description ?? (firstLine.replace(/^#+\s*/u, "").trim() || name);
  return {
    type: "skill",
    name: name.slice(0, 128),
    description: says.slice(0, 4096),
    ...license === void 0 ? {} : { license: license.slice(0, 128) },
    entry: {
      kind: "skill",
      content,
      ...files.length === 0 ? {} : { files: [...files] },
      ...starts === void 0 ? {} : { starts },
      ...header === void 0 ? {} : { header }
    }
  };
}
function saidIn(header) {
  const said = [];
  for (const line of header.split(/\r?\n/u)) {
    const key = KEY.exec(line)?.[1];
    if (key === void 0)
      said.at(-1)?.lines.push(line);
    else if (said.some((each) => each.key === key))
      said.push({ key: "", lines: [] });
    else
      said.push({ key, lines: [line] });
  }
  return said.filter(({ key }) => key !== "");
}
function valueOf({ key, lines }) {
  try {
    const read2 = distExports.parse(lines.join("\n"), AS_IT_STANDS);
    return { value: read2[key] };
  } catch {
    return void 0;
  }
}
const asWritten = ({ key, lines }) => lines.join("\n").slice(key.length + 1).trim();
function wordOf(said) {
  if (said === void 0)
    return void 0;
  const read2 = valueOf(said);
  const value = read2 === void 0 ? asWritten(said) : read2.value;
  if (value === null || typeof value === "object")
    return void 0;
  const word = String(value).replace(/\s+/gu, " ").trim();
  return word === "" ? void 0 : word;
}
const asYaml = (said) => valueOf(said) === void 0 ? `${said.key}: ${JSON.stringify(asWritten(said))}` : said.lines.join("\n").trimEnd();
const DESCRIPTION_LENGTH = 200;
function foundBy(harnessId, skills, env) {
  const its = skills.flatMap((skill) => {
    const places = skill.places.filter(({ finders }) => finders.some((folder) => folder.harnessId === harnessId));
    return places.length === 0 ? [] : [{ ...skill, places }];
  });
  return its.sort((one, other) => Number("problem" in one.holds) - Number("problem" in other.holds)).slice(0, MACHINE_SKILL_LIMIT).map((skill) => {
    const { holds: holds2, key, leftBy, name, places } = skill;
    const { description, starts } = whatItSays(skill);
    return {
      key,
      name,
      folders: places.map(({ folder }) => spoken(folder, env)),
      ..."problem" in holds2 ? { files: 0, problem: holds2.problem } : { files: holds2.files.length },
      ...description === void 0 ? {} : { description },
      ...starts === void 0 ? {} : { starts },
      ...leftBy === void 0 ? {} : { leftBy }
    };
  });
}
function whatItSays({ holds: holds2, name, starts }) {
  if ("problem" in holds2)
    return { starts };
  try {
    const { description, entry } = skillOf(name, holds2.text, []);
    const said = description.replace(/\s+/gu, " ");
    const isLong = said.length > DESCRIPTION_LENGTH;
    return {
      description: isLong ? `${said.slice(0, DESCRIPTION_LENGTH - 1)}…` : said,
      starts: starts ?? entry.starts
    };
  } catch {
    return { starts };
  }
}
async function serversIn(folders, env) {
  const byName = /* @__PURE__ */ new Map();
  for (const folder of folders) {
    const path = spoken(folder.path, env);
    for (const [name, isInProjects] of await namesIn(folder)) {
      const before = byName.get(name);
      const inProjects = isInProjects && (before === void 0 || before.inProjects === true);
      const its = [...before?.folders ?? [], path];
      byName.set(name, { name, folders: its, ...inProjects && { inProjects } });
    }
  }
  return [...byName.values()].sort((one, other) => one.name.localeCompare(other.name)).slice(0, MACHINE_SERVER_LIMIT);
}
async function namesIn({ harnessId, isUsual, path }) {
  const { besideUsual, files, inProjects, inSettings } = keepsServersIn(harnessId);
  const homes = besideUsual && isUsual ? [dirname(path), path] : [path];
  const names = /* @__PURE__ */ new Map();
  for (const file of homes.flatMap((home) => files.map((each) => join(home, each)))) {
    const settings = await settingsAt(file);
    for (const its of inProjects?.(settings) ?? []) {
      for (const name of namesOf$3(its))
        names.set(name, names.get(name) ?? true);
    }
    for (const name of namesOf$3(inSettings(settings)))
      names.set(name, false);
  }
  return names;
}
const namesOf$3 = (servers) => Object.entries(tableOf(servers)).flatMap(([name, its]) => isTable(its) && mayBeSaid(name) ? [name] : []);
const mayBeSaid = (name) => FoundServerSchema.shape.name.safeParse(name).success && !looksLikeCredentialValue(name);
function canonicalJson(value) {
  if (value === null || typeof value !== "object")
    return JSON.stringify(value) ?? "null";
  if (Array.isArray(value))
    return `[${value.map(canonicalJson).join(",")}]`;
  const entries = Object.entries(value).filter(([, entryValue]) => entryValue !== void 0).sort(([left], [right]) => left < right ? -1 : left > right ? 1 : 0);
  return `{${entries.map(([key, entryValue]) => `${JSON.stringify(key)}:${canonicalJson(entryValue)}`).join(",")}}`;
}
function contentFingerprint(value) {
  return `sha256:${createHash("sha256").update(canonicalJson(value), "utf8").digest("hex")}`;
}
const machineSkillKey = (name, { files = [], text }) => contentFingerprint({ name, text, files });
async function tektuRecords(tektuFolder, folders) {
  const wrote = /* @__PURE__ */ new Map();
  for (const records of await everyRecordsFolder(tektuFolder)) {
    const listed2 = await Promise.all(folders.map((folder) => listedIn(folder, records, folders)));
    for (const { entries, folder } of listed2.flat()) {
      const root = await realpath(folder).catch(() => folder);
      for (const entry of entries) {
        const [name = "", ...path] = entry.path.split("/");
        const skill = join(root, name);
        const files = new Map(wrote.get(skill)?.files).set(path.join("/") || SKILL_TEXT, entry);
        wrote.set(skill, { server: basename(records), itemId: entry.itemId, files });
      }
    }
  }
  return wrote;
}
async function listedIn(folder, records, folders) {
  const own = HarnessManifest.of(records, folder);
  const others = folders.filter(({ harnessId, key }) => harnessId === folder.harnessId && key !== folder.key);
  const lists = [...others.map((other) => HarnessManifest.of(records, other)), own];
  const entries = (await Promise.all(lists.map((list) => list.read()))).flat();
  const former = await Promise.all(own.former.map(({ from }) => from.read()));
  return [
    ...folder.formerSkills === void 0 ? [] : [{ folder: folder.formerSkills, entries: former.flat() }],
    ...[...folder.roots].map(([root, path]) => ({
      folder: path,
      entries: entries.filter((entry) => entry.root === root)
    }))
  ];
}
class OwnSkills {
  context;
  #folders;
  constructor(context) {
    this.context = context;
    this.#folders = new HarnessFolders(context);
  }
  /** Every one that a harness here finds, by name. */
  async list() {
    const folders = await this.#folders.searched();
    const all = [...await skillPlaces(folders), ...await commandPlaces(folders)];
    const listed2 = (await this.#folders.listed()).map((its) => its.folder);
    const wrote = await tektuRecords(this.context.tektuFolder, listed2);
    const places = await this.#withoutSignedIn(all.map((place) => ({ ...place, wrote: wrote.get(place.real) })));
    const held = await Promise.all(places.map(({ folder }) => whatIsAt(folder)));
    const byKey = /* @__PURE__ */ new Map();
    for (const [at, { finders, folder, name, wrote: wrote2, ...place }] of places.entries()) {
      const holds2 = held[at];
      if (holds2 === void 0)
        continue;
      const text = "problem" in holds2 ? "" : holds2.text;
      const finding2 = finders.filter(({ harnessId }) => !passesBy(harnessId, { folder, text }));
      if (finding2.length === 0)
        continue;
      const key = keyOf(name, holds2);
      const before = byKey.get(key);
      const its = [...before?.places ?? [], { folder, finders: finding2 }];
      const leftBy = before === void 0 ? leftIn(holds2, wrote2) : before.leftBy;
      const starts = before === void 0 ? place.starts : before.starts && place.starts;
      byKey.set(key, { key, name, places: its, holds: holds2, starts, leftBy });
    }
    return [...byKey.values()].sort((one, other) => one.name.localeCompare(other.name));
  }
  /**
   * Where each folder is that is called as none of Tektu's, without a look at what it holds. A link
   * under one of those names would be in the way of what Tektu writes.
   */
  async places() {
    const places = await skillPlaces(await this.#folders.searched());
    return places.filter(({ name }) => !name.startsWith("tektu-"));
  }
  /** Where the harnesses here find skills and commands, by the folder of theirs that leads there. */
  async looksIn() {
    const folders = await this.#folders.searched();
    const all = await Promise.all([byRealPath(folders, SKILLS), byRealPath(folders, COMMANDS)]);
    const byKey = /* @__PURE__ */ new Map();
    for (const { finders, folder } of all.flatMap((places) => [...places.values()])) {
      for (const { key } of finders)
        byKey.set(key, [...byKey.get(key) ?? [], folder]);
    }
    return byKey;
  }
  /** Without what a Tektu wrote that is signed in here, which looks after its own. */
  async #withoutSignedIn(places) {
    const { server, store } = this.context;
    const signedIn = /* @__PURE__ */ new Map([[server.host, true]]);
    for (const { wrote } of places) {
      if (wrote === void 0 || signedIn.has(wrote.server))
        continue;
      signedIn.set(wrote.server, await store.read(wrote.server) !== void 0);
    }
    return places.filter(({ wrote }) => wrote === void 0 || !signedIn.get(wrote.server));
  }
}
const SKILLS = ({ skills }) => skills;
const COMMANDS = ({ commands }) => commands;
const skillPlaces = (folders) => placesIn(folders, SKILLS, skillsIn);
const commandPlaces = (folders) => placesIn(folders, COMMANDS, commandsIn, "when-asked");
async function placesIn(folders, looksIn, those, starts) {
  const places = [];
  for (const [real, { finders, folder }] of await byRealPath(folders, looksIn)) {
    for (const { name, path } of await those(folder)) {
      const at = { folder: join(folder, path), real: join(real, path) };
      places.push({ ...at, name, finders, starts });
    }
  }
  return places;
}
async function byRealPath(folders, looksIn) {
  const places = /* @__PURE__ */ new Map();
  for (const finder of folders) {
    for (const folder of looksIn(finder)) {
      const real = await realpath(folder).catch(unlessMissing);
      if (real === void 0)
        continue;
      const known = places.get(real) ?? { folder, finders: [] };
      places.set(real, { ...known, finders: [.../* @__PURE__ */ new Set([...known.finders, finder])] });
    }
  }
  return places;
}
function leftIn(holds2, wrote) {
  if (wrote === void 0)
    return void 0;
  const { files, itemId, server } = wrote;
  const now = "problem" in holds2 ? [] : hashesOf(holds2);
  const isWhole = now.length === files.size && now.every(([path, hash]) => {
    const entry = files.get(path);
    return entry !== void 0 && isAsWritten(entry, hash);
  });
  return { server, itemId, ...isWhole ? {} : { changed: true } };
}
const hashesOf = ({ files, text }) => [
  [SKILL_TEXT, contentHash(text)],
  ...files.map((file) => [file.path, file.contentHash])
];
async function leadingTo({ places }, others) {
  const foldersOf2 = (skill) => Promise.all(skill.places.map(({ folder }) => realpath(folder).catch(unlessMissing)));
  const its = (await foldersOf2({ places })).filter((folder) => folder !== void 0);
  const theirs = await Promise.all(others.map(foldersOf2));
  return others.filter((_other, at) => theirs[at].some((folder) => folder !== void 0 && its.some((top) => within(top, folder))));
}
const keyOf = (name, holds2) => "problem" in holds2 ? contentFingerprint({ name, ...holds2 }) : machineSkillKey(name, holds2);
const failureOf = ({ failed }, harnessId) => failed.find((failure) => failure.harnessId === harnessId);
class Machine {
  context;
  #folders;
  #originals;
  #own;
  #terminal;
  constructor(context) {
    this.context = context;
    this.#folders = new HarnessFolders(context);
    this.#originals = new Originals(context);
    this.#own = new OwnSkills(context);
    this.#terminal = new TerminalCommand(context.layout);
  }
  /** The folders that the harnesses here use. */
  folders() {
    return this.#folders.list();
  }
  /** The harnesses here: each that has a folder, and the one this runs in. */
  harnesses() {
    return this.#folders.harnesses();
  }
  /** Each folder that a sync has something to do in, and for what: another one here calls for a sync. */
  async folderUses() {
    const inWork = (await this.#folders.known()).filter(isWorkedIn);
    return inWork.map(({ folder: { key, use } }) => use === "items" ? key : `${key}:${use}`);
  }
  /** Keep where the harness that this runs in has its folder: another one may not know that. */
  note() {
    return this.#folders.note();
  }
  /** Do with folders here what the person chose, from the next sync on. */
  choose(chosen) {
    return this.#folders.choose(chosen);
  }
  /**
   * Keep what the person chose for folders here in their browser, for the next sync to say that it is
   * so. What they chose here `since` goes before it. Where the server does not say it now, that is
   * for the next sync, and this one says itself what stops it.
   */
  async takeOver(since = []) {
    const { api, signIn } = this.context;
    const { folders = [] } = await signIn.use((access2) => api.latestVersion(access2)).catch((error) => {
      if (error instanceof NotSignedIn)
        throw error;
      return {};
    });
    await this.choose([...folders, ...since]);
    return folders;
  }
  /** Bring every harness here up to date, and say what stopped each that is not. */
  async sync({ chosen = [], hook } = {}) {
    const running = this.context.harnessId;
    await this.note();
    const inWork = (await this.#folders.known()).filter(isWorkedIn);
    const waiting = chosen.map(({ harness }) => harness);
    const here = /* @__PURE__ */ new Set([...inWork.map(({ folder }) => folder.harnessId), ...waiting]);
    const harnesses = HARNESS_IDS.filter((id) => here.has(id));
    const effects = EnvironmentResolver.nodeProbeEffects(this.context.env);
    const folderFiles = new FolderFiles(this.context, hook && HOOK_FILES_MS);
    const run2 = { effects, folderFiles };
    const [found, looksIn, putAside, withItems] = await Promise.all([
      this.#own.list().catch(() => void 0),
      this.#own.looksIn().catch(() => /* @__PURE__ */ new Map()),
      this.#originals.skills().catch(() => void 0),
      this.#folders.list()
    ]);
    const synced = /* @__PURE__ */ new Map();
    const errors2 = /* @__PURE__ */ new Map();
    const syncOf = async (harnessId) => {
      const its = withItems.filter((folder) => folder.harnessId === harnessId);
      return new SyncEngine(this.context.with({ harnessId })).sync({
        ...run2,
        folders: () => this.#folders.known(),
        chosen: chosen.filter(({ harness }) => harness === harnessId).map(({ path, use }) => ({ path, use })),
        looksIn,
        ...harnessId === running ? { hook } : { syncedBy: running },
        own: {
          servers: await serversIn(its, this.context.env),
          ...found && { found: foundBy(harnessId, found, this.context.env) },
          ...putAside && { putAside: putAside.slice(0, MACHINE_SKILL_LIMIT) }
        }
      });
    };
    await Promise.all(inTurns(harnesses, inWork).map(async (turns) => {
      for (const id of turns) {
        await syncOf(id).then((its) => synced.set(id, its), (error) => errors2.set(id, error));
      }
    }));
    if (synced.has(running)) {
      await this.context.signIn.whileSignedIn(() => this.#terminal.keep()).catch(() => void 0);
    }
    return {
      synced: harnesses.flatMap((id) => synced.get(id) ?? []),
      failed: harnesses.flatMap((harnessId) => errors2.has(harnessId) ? [{ harnessId, error: errors2.get(harnessId) }] : [])
    };
  }
  /** How each harness here stands, without asking the server. */
  async state() {
    const folders = await this.folders();
    return Promise.all(harnessesOf(folders).map((id) => this.#standingOf(id, folders)));
  }
  /** The items whose files are still here, in any harness. */
  async itemsLeft() {
    const folders = (await this.#folders.listed()).map(({ folder }) => folder);
    const all = await Promise.all(HARNESS_IDS.map((id) => this.#standingOf(id, folders)));
    return new Set(all.flatMap(({ held = [] }) => held.map(({ itemId }) => itemId)));
  }
  /** Take away every file Tektu wrote here, and name the ones that stay: a person changed them. */
  async clean() {
    const folders = await this.#folders.listed();
    const kept = await Promise.all(HARNESS_IDS.map((harnessId) => new SyncEngine(this.context.with({ harnessId })).clean(folders)));
    for (const its of [
      usedItemsFolder(this.context),
      runningChatsFolder(this.context.tektuFolder)
    ]) {
      await rm(its, { recursive: true, force: true });
    }
    await this.#terminal.remove();
    return kept.flat();
  }
  async #standingOf(harnessId, all) {
    const its = this.context.with({ harnessId });
    const folders = all.filter((folder) => folder.harnessId === harnessId);
    const held = Promise.all(folders.map((folder) => new FolderSync(its, folder).held())).catch(() => void 0);
    return {
      harnessId,
      health: await its.syncRecord.health(),
      held: (await held)?.flat(),
      folders: folders.length
    };
  }
}
const placeOf = async (path) => join(await realOf(dirname(path)), basename(path));
async function make({ path, to }) {
  await mkdir(dirname(path), { recursive: true });
  await symlink(to, path, "junction");
}
async function sorted(links, inUse) {
  const living = [];
  const dead = [];
  for (const link2 of links) {
    if (!await isThere(link2))
      continue;
    const isNeeded = inUse.has(await realOf(dirname(link2.path))) && await isSkill(link2.to);
    (isNeeded ? living : dead).push(link2);
  }
  return { living, dead };
}
async function takeDown(link2) {
  if (!await isThere(link2))
    return false;
  await unlink(link2.path);
  return true;
}
const NO_LINK = /* @__PURE__ */ new Set([
  "ENOENT",
  "ENOTDIR",
  "EINVAL",
  "UNKNOWN"
]);
async function isThere({ path, to }) {
  try {
    return resolve(dirname(path), await readlink(path)) === resolve(to);
  } catch (error) {
    if (NO_LINK.has(errnoOf(error)?.code))
      return false;
    throw error;
  }
}
const isFree = (path) => lstat(path).then(() => false, (error) => errnoOf(error)?.code === "ENOENT");
const NOTHING = { links: [], every: false, but: [] };
const isShared = (name, { but, every }) => every !== but.includes(name);
const namesOf$2 = (links) => [...new Set(links.map(({ path }) => basename(path)))].sort();
class SharedSkills {
  #folders;
  #own;
  /** Lists the links where every skill is shared, which an earlier Tektu reads too. */
  #every;
  /** Holds the rest: what is shared where that is not every skill. Without either, it is none. */
  #some;
  constructor(context) {
    this.#folders = new HarnessFolders(context);
    this.#own = new OwnSkills(context);
    this.#every = join(context.tektuFolder, "shared.json");
    this.#some = join(context.tektuFolder, "shared-some.json");
  }
  /** The skills that are shared, by name, or nothing where the person does not share. */
  async names() {
    const sharing = await this.#read();
    return sharing && namesOf$2(sharing.links);
  }
  /** The skills that some harness here does not find, by name. */
  async unshared() {
    const looking = await this.#looking();
    return namesOf$2(await this.#missing({ ...NOTHING, every: true }, looking));
  }
  /** Every skill the person has here, by name. */
  async list() {
    const sharing = await this.#read() ?? NOTHING;
    const finding2 = /* @__PURE__ */ new Map();
    for (const { finders, name } of await this.#own.places()) {
      finding2.set(name, [...finding2.get(name) ?? [], ...finders]);
    }
    return [...finding2].map(([name, finders]) => ({
      name,
      harnesses: harnessesOf(finders),
      shared: isShared(name, sharing)
    })).sort((one, other) => one.name.localeCompare(other.name));
  }
  /** Share every skill from now on, those that come later as well. */
  async start() {
    await this.#alone(async () => {
      const { links } = await this.#read() ?? NOTHING;
      await this.#follow({ links, every: true, but: [] });
    });
  }
  /** Share one skill, or no more. */
  async turn(name, on) {
    await this.#alone(async () => {
      const { but, every, links } = await this.#read() ?? NOTHING;
      const others = but.filter((each) => each !== name);
      const isIts = ({ path }) => basename(path) === name;
      if (!on)
        for (const link2 of links.filter(isIts))
          await takeDown(link2);
      await this.#follow({
        links: on ? links : links.filter((link2) => !isIts(link2)),
        every,
        but: every === on ? others : [...others, name]
      });
    });
  }
  /** Where the person shares, have the links be as their skills are now. Says whether they do. */
  async update() {
    const sharing = await this.#read();
    if (sharing === void 0)
      return false;
    const looking = await this.#looking();
    const { dead, living } = await sorted(sharing.links, reallyIn(looking));
    const missing = await this.#missing({ ...sharing, links: living }, looking);
    if (dead.length + missing.length === 0)
      return true;
    return this.#alone(async () => {
      const now = await this.#read();
      if (now !== void 0)
        await this.#follow(now);
      return now !== void 0;
    });
  }
  /** Take away what is at `path` where it is one of these links, and say whether it was. */
  takeAway(path) {
    return this.#alone(async () => {
      const sharing = await this.#read();
      const link2 = (await byPlace(sharing?.links ?? [])).get(await placeOf(path));
      if (sharing === void 0 || link2 === void 0 || !await takeDown(link2))
        return false;
      await this.#save({ ...sharing, links: sharing.links.filter((each) => each !== link2) });
      return true;
    });
  }
  /** Share no more: every link goes, and the skills stay where they are. Says whether they were shared. */
  stop() {
    return this.#alone(async () => {
      const sharing = await this.#read();
      for (const link2 of sharing?.links ?? [])
        await takeDown(link2);
      await this.#forget();
      return sharing !== void 0;
    });
  }
  /** Make the links that are missing, and take away those that nobody needs any more. */
  async #follow(sharing) {
    const looking = await this.#looking();
    const { dead, living } = await sorted(sharing.links, reallyIn(looking));
    for (const link2 of dead)
      await takeDown(link2);
    const missing = await this.#missing({ ...sharing, links: living }, looking);
    await this.#save({ ...sharing, links: [...living, ...missing] });
    const made2 = await Promise.allSettled(missing.map(make));
    const failed = made2.find((each) => each.status === "rejected");
    if (failed !== void 0)
      throw failed.reason;
  }
  async #looking() {
    const known = (await this.#folders.known()).filter(isUsable);
    const all = known.filter(isForItems).map(async ({ folder: { key, skills } }) => {
      const named = known.filter(({ namedBy }) => namedBy.includes(key));
      const looksIn = skills.map(async (folder) => [folder, await realOf(folder)]);
      return {
        looksIn: new Map(await Promise.all(looksIn)),
        keys: /* @__PURE__ */ new Set([key, ...named.map(({ folder }) => folder.key)])
      };
    });
    return Promise.all(all);
  }
  /** A link for each shared skill that a harness here does not find with one of its folders. */
  async #missing(sharing, looking) {
    const links = await byPlace(sharing.links);
    const skills = (await this.#own.places()).map((skill) => ({
      ...skill,
      original: links.get(skill.real)?.to ?? skill.folder
    }));
    const folderOf = /* @__PURE__ */ new Map();
    for (const { name, original } of skills) {
      if (isShared(name, sharing) && !folderOf.has(name))
        folderOf.set(name, original);
    }
    const here = looking.map(({ keys, looksIn }) => ({
      looksIn,
      really: new Set(looksIn.values()),
      finds: skills.filter(({ finders }) => finders.some(({ key }) => keys.has(key)))
    }));
    const missing = [];
    for (const { finds, looksIn } of here) {
      for (const [name, to] of folderOf) {
        if (finds.some((skill) => skill.name === name))
          continue;
        const place = [...looksIn].find(([, real2]) => here.every((other) => !other.really.has(real2) || other.finds.every((skill) => skill.name !== name || skill.original === to)));
        if (place === void 0)
          continue;
        const [folder, real] = place;
        const path = join(folder, name);
        if (!await isFree(path))
          continue;
        missing.push({ path, to });
        const link2 = { name, folder: path, real: join(real, name), original: to, finders: [] };
        for (const other of here)
          if (other.really.has(real))
            other.finds.push(link2);
      }
    }
    return missing;
  }
  #alone(work) {
    return alone(`${this.#every}.lock`, work);
  }
  async #read() {
    const every = await read(this.#every);
    const some = await read(this.#some);
    if (every === void 0)
      return some;
    return { links: [...every, ...some?.links ?? []], every: true, but: [] };
  }
  async #save(sharing) {
    const { but, every, links } = sharing;
    if (but.length === 0 && !every)
      return this.#forget();
    const [kept, gone, holds2] = but.length === 0 ? [this.#every, this.#some, links] : [this.#some, this.#every, { every, but, links }];
    await writeAtomically(kept, `${JSON.stringify(holds2, null, 2)}
`, 384);
    await rm(gone, { force: true });
  }
  async #forget() {
    await rm(this.#every, { force: true });
    await rm(this.#some, { force: true });
  }
}
const reallyIn = (looking) => new Set(looking.flatMap(({ looksIn }) => [...looksIn.values()]));
const byPlace = async (links) => new Map(await Promise.all(links.map(async (link2) => [await placeOf(link2.path), link2])));
async function read(list) {
  try {
    return JSON.parse(await readFile(list, "utf8"));
  } catch (error) {
    if (errnoOf(error)?.code === "ENOENT")
      return void 0;
    throw error;
  }
}
const ANSWER_MS = 2500;
const projectHere = async (env) => projectIn(await projectOf(process.cwd(), env));
async function folderWords({ api, env, signIn }) {
  const place = await signIn.known() && await projectHere(env);
  if (place === void 0)
    return void 0;
  const address = addressOf(place);
  try {
    const { items } = await signIn.use((accessToken) => api.items(accessToken, { op: "list", place }, ANSWER_MS));
    const here = items.filter(({ from = [], on }) => !from.includes("everywhere") && (on || from.length > 0));
    if (here.length === 0)
      return address;
    return `${address}, where chats also get ${listed(here.map(({ name }) => name))}`;
  } catch {
    return `${address} (Tektu did not say what is on there)`;
  }
}
function syncLine(health) {
  return health === void 0 ? "Updating, not synced yet" : `${machineStateLabel(health.state)}, ${machineStateDetail(health, Date.now())}`;
}
const accountOf = (kept) => kept.account ?? "an account Tektu did not name";
const namesOf$1 = (harnesses) => listed(harnesses.map(({ harnessId }) => harnessName(harnessId)));
const total = (counts) => counts.reduce((sum, count) => sum + count, 0);
class SyncCommand {
  context;
  #errors;
  #machine;
  #shared;
  constructor(context, errors2 = new ErrorFormatter()) {
    this.context = context;
    this.#errors = errors2;
    this.#machine = new Machine(context);
    this.#shared = new SharedSkills(context);
  }
  /** `tektu sync [--hook]`: bring every harness here up to date with the active Profile. */
  async sync({ folders, hook } = {}) {
    const shares = await this.#share();
    if (await this.context.signIn.current() === void 0) {
      if (!shares)
        throw new NotSignedIn({ unshared: await this.#shared.unshared() });
      if (hook === void 0) {
        this.context.print("The skills you share on this machine are up to date. It is not signed in to Tektu.");
      }
      return 0;
    }
    try {
      await ensureWritable(this.context.tektuFolder);
      const chosen = hook === void 0 ? await this.#machine.takeOver(folders) : [];
      const done = await this.#machine.sync({ chosen, hook });
      const own = failureOf(done, this.context.harnessId);
      if (own !== void 0)
        throw own.error;
      const { synced, failed } = done;
      this.#saySynced(synced, hook);
      for (const { harnessId, error } of failed) {
        this.context.print(`Tektu could not sync ${harnessName(harnessId)}: ${await this.#why(harnessId, error, hook)}`);
      }
      return failed.length === 0 ? 0 : 1;
    } catch (error) {
      if (!(error instanceof NotSignedIn)) {
        this.context.print(`Tektu on this machine: ${syncLine(await this.context.syncRecord.health())}.`);
      }
      throw error;
    }
  }
  /** Bring the skills that the person shares here up to date, and say whether they share any. */
  async #share() {
    try {
      return await this.#shared.update();
    } catch (error) {
      this.context.print(`Tektu could not share every skill: ${error.message}`);
      return true;
    }
  }
  /** `tektu login [--no-open]`: sign this machine in, in a browser, then sync. */
  async login({ open: open2 }) {
    const { print, signIn } = this.context;
    const already = await signIn.current();
    if (already !== void 0) {
      try {
        const synced = await this.sync();
        print(`This machine was signed in to Tektu already, as ${accountOf(already)}.`);
        return synced;
      } catch (error) {
        if (!(error instanceof NotSignedIn))
          throw error;
      }
    }
    return (await this.startSignIn({ open: open2 })).finished;
  }
  /** Name the page to sign this machine in on; `finished` syncs once the person continued there. */
  async startSignIn({ open: open2 }) {
    const { env, print, signIn, tektuFolder } = this.context;
    await ensureWritable(tektuFolder);
    const { page, userCode, finish } = await signIn.start();
    print(`To sign this machine in to Tektu, continue in your browser: ${page}`);
    print(`The page shows the code ${userCode}.`);
    if (open2)
      await showInBrowser(new URL(page), env);
    return { finished: finish().then((kept) => this.#signedIn(kept)) };
  }
  async #signedIn(kept) {
    if (kept === void 0) {
      throw new Error(`nobody continued in the browser, and the code is over. Run \`${this.context.command} login\` again.`);
    }
    await this.context.syncRecord.forget();
    this.context.print(`Tektu is signed in on this machine as ${accountOf(kept)}.`);
    return this.sync();
  }
  /**
   * `tektu logout [--clean]`: end this machine's sign-in, here and on the server. What Tektu wrote
   * stays, as it was chosen last, or goes.
   */
  async logout({ clean }) {
    const { command, print, signIn, tektuFolder } = this.context;
    if (await signIn.known() !== void 0) {
      await ensureWritable(tektuFolder);
      if (!clean)
        await this.#machine.sync().catch(() => void 0);
    }
    const ended = await signIn.end();
    print(ended === void 0 ? "Tektu is not signed in on this machine, so there is nothing to sign out." : `This machine is signed out of Tektu. ${this.#toldLine(ended.untold)}`);
    if (!clean) {
      const { size } = await this.#machine.itemsLeft();
      if (size === 0)
        return 0;
      print(`${counted(size, "item")} ${size === 1 ? "stays" : "stay"} on this machine, and nothing updates ${size === 1 ? "it" : "them"} now. \`${command} logout --clean\` takes ${size === 1 ? "it" : "them"} away.`);
      return 0;
    }
    await this.#shared.stop();
    const kept = await this.#machine.clean();
    print(`What Tektu wrote on this machine is gone${kept.length === 0 ? "." : ", but for:"}`);
    for (const file of kept)
      print(`- ${file}: you changed it, so it is yours to keep or delete.`);
    const { length } = await new Originals(this.context).all();
    if (length > 0) {
      print(`${counted(length, "skill")} of your own ${length === 1 ? "is" : "are"} still put aside: \`${command} originals restore\` puts ${length === 1 ? "it" : "them"} back.`);
    }
    return 0;
  }
  /**
   * `tektu status`: how this machine stands, from what it holds itself, and what the chats in this
   * folder get, which a chat hears from `tektu_use`.
   */
  async status({ inChat = false } = {}) {
    const { command, harnessId, machineLabel, print, server, signIn } = this.context;
    const folder = inChat ? void 0 : await folderWords(this.context);
    const kept = await signIn.known();
    const harnesses = await this.#machine.state();
    const found = await new OwnSkills(this.context).list();
    const shared = await this.#shared.names();
    const rows = [
      ["Server", server.origin],
      ["Machine", machineLabel],
      ["Signed in", kept === void 0 ? "no" : `as ${accountOf(kept)}`],
      ...shared === void 0 ? [] : [["Shared", `${counted(shared.length, "skill")} of your own, in every harness here`]],
      ...harnesses.map(({ folders, harnessId: id, health, held }) => [
        harnessName(id),
        [
          ...kept === void 0 ? [] : [syncLine(health)],
          `${this.#heldWords(held)}${folders > 1 ? ` in ${String(folders)} folders` : ""}`,
          ...this.#foundWords(foundBy(id, found, this.context.env))
        ].join(", ")
      ]),
      ...folder === void 0 ? [] : [["This folder", folder]]
    ];
    const width = Math.max(...rows.map(([label]) => label.length)) + 1;
    print("Tektu on this machine");
    for (const [label, said] of rows)
      print(`  ${`${label}:`.padEnd(width)} ${said}`);
    const own = harnesses.find((each) => each.harnessId === harnessId)?.health;
    const next = kept === void 0 ? `To sign in, ${inChat ? `type \`${openCommand(harnessId)}\`` : `run \`${command} login\``}.` : own && machineNextStep(own.state, harnessId);
    if (next !== void 0)
      print(next);
    return 0;
  }
  #saySynced(synced, hook) {
    const { harnessId, print } = this.context;
    const written = total(synced.map((each) => each.written));
    const deleted = total(synced.map((each) => each.deleted));
    const changed = written + deleted === 0 ? "" : `: ${counted(written, "file")} written, ${String(deleted)} removed`;
    print(`Tektu is up to date in ${namesOf$1(synced)}${changed}.`);
    const own = synced.find((each) => each.harnessId === harnessId);
    const { delivered = [], hints = [] } = own ?? {};
    hook?.notices.push(...hints);
    for (const file of synced.flatMap((each) => each.putAside)) {
      print(`Put your ${file} aside and used Tektu's, as you chose.`);
    }
    for (const line of [...synced.flatMap((each) => each.conflicts), ...delivered, ...hints]) {
      print(line);
    }
  }
  /** Why a harness other than this one was not synced. */
  async #why(harnessId, error, hook) {
    const { command, server } = this.context;
    const folders = await this.#machine.folders();
    return this.#errors.commandRefusal(error, {
      ...this.context,
      folders: folders.filter((folder) => folder.harnessId === harnessId),
      asked: "sync"
    }) ?? this.#errors.failureText(error, {
      host: server.host,
      command,
      hook: hook !== void 0,
      harness: this.context.harnessId
    });
  }
  #toldLine(untold) {
    const { host } = this.context.server;
    return untold === void 0 ? `The Tektu server at ${host} ended its sign-in, and your Tektu Account no longer lists it.` : `The server was not told: ${this.#errors.whatHappened(untold, { host })}. Your Tektu Account lists this machine until you sign it out there.`;
  }
  #heldWords(held) {
    if (held === void 0)
      return "its list of files cannot be read";
    const items = new Set(held.map(({ itemId }) => itemId)).size;
    return items === 0 ? "no items" : counted(items, "item");
  }
  /** The skills that a harness finds beside this Tektu's, the person's own first. */
  #foundWords(found) {
    const left = found.filter(({ leftBy }) => leftBy !== void 0).length;
    const own = found.length - left;
    return [
      ...own === 0 ? [] : [`${counted(own, "skill")} of your own`],
      ...left === 0 ? [] : [`${String(left)} left by another Tektu`]
    ];
  }
}
class EnvCommand {
  context;
  #syncCommand;
  constructor(context, syncCommand = new SyncCommand(context)) {
    this.context = context;
    this.#syncCommand = syncCommand;
  }
  /** Read the variables cached by the last sync, adding recovery advice if corrupted. */
  async lastSync() {
    try {
      return await this.context.envResolver.keptVariables();
    } catch (error) {
      if (!(error instanceof UnreadableVariables))
        throw error;
      throw new Error(`${error.message}. Run \`${this.context.command} sync\` to write them again.`, { cause: error });
    }
  }
  /** `tektu env list`: print applied variables, secrets, and unsatisfied needs offline. */
  async list() {
    const kept = await this.lastSync();
    const applied = EnvironmentResolver.applying(kept.variables, await keptSecrets(this.context));
    const needs = new Map(kept.needs.map((need) => [need.name, need.neededBy]));
    const here = `${harnessName(this.context.harnessId)} on ${this.context.machineLabel}`;
    if (applied.length === 0) {
      this.context.print(`No variable or secret applies to ${here}.`);
    } else {
      this.context.print(`Variables and secrets for ${here}, with the variables as of the last sync:`);
      for (const value of applied) {
        this.context.print(this.#appliedLine(value, needs.get(value.name)));
      }
    }
    const applies = new Set(applied.map((value) => value.name));
    const missing = kept.needs.filter((need) => !applies.has(need.name));
    if (missing.length > 0)
      this.context.print("Needed here, and not set by Tektu:");
    for (const need of missing) {
      const howToSet = refusedVariableName(need.name) === void 0 ? ` Set it in Tektu's Variables, or keep it as a secret on this machine: ${this.context.command} env set ${need.name}` : "";
      this.context.print(`- ${need.name}, needed by ${need.neededBy.join(", ")}.${howToSet}`);
    }
    return 0;
  }
  /** `tektu env set NAME [--harness] [--stdin]`: store a secret locally and sync. */
  async set(asked, sources) {
    this.#checkName(asked.name);
    if (asked.stdin)
      return this.#keep(asked, await readValue(sources.stdin));
    if (sources.terminal === void 0) {
      throw new Error(`no terminal is attached to ask for ${asked.name}'s value. Run \`${this.context.command} env set ${asked.name}\` in a terminal, where it asks for the value, or give the value on standard input with --stdin.`);
    }
    const prompted = await promptHidden(asked.name, sources.terminal);
    if (prompted.kind === "cancelled") {
      this.context.print("Cancelled: nothing was kept.");
      return 130;
    }
    return this.#keep(asked, prompted.value);
  }
  /** `tektu env unset NAME [--harness]`: remove a local secret and sync. */
  async unset(asked) {
    this.#checkName(asked.name);
    const scope = this.#scopeOf(asked);
    await ensureWritable(this.context.tektuFolder);
    if (await forgetSecret(this.context, scope, asked.name)) {
      this.context.print(`Removed the secret ${asked.name} ${this.#appliesWhere(scope)}.`);
      return this.#syncIfSignedIn();
    }
    const variable = (await this.lastSync()).variables.find((kept) => kept.name === asked.name);
    if (variable !== void 0) {
      this.context.print(`${asked.name} is a variable, set in Tektu's Variables (${scopeWords(variable.scope, this.context.machineLabel, this.context.harnessId)}). Remove it there.`);
      return 1;
    }
    this.context.print(`No secret ${asked.name} is kept ${this.#appliesWhere(scope)}; nothing changed.`);
    return 0;
  }
  #scopeOf(asked) {
    return asked.harnessScope ? "harness" : "machine";
  }
  #appliesWhere(scope) {
    const where = scopeWords(scope, this.context.machineLabel, this.context.harnessId);
    const harnesses = scope === "machine" ? "every harness" : harnessName(this.context.harnessId);
    return `for ${harnesses} on this machine (${where})`;
  }
  #appliedLine(applied, neededBy) {
    const shown = applied.from === "secret" ? "secret" : applied.value;
    const where = scopeWords(applied.scope, this.context.machineLabel, this.context.harnessId);
    const needs = neededBy === void 0 ? "" : ` Needed by ${neededBy.join(", ")}.`;
    return `- ${applied.name}: ${shown} (${where}).${needs}`;
  }
  #checkName(name) {
    const checked = VariableNameSchema.safeParse(name);
    if (!checked.success)
      throw new Error(checked.error.issues[0]?.message ?? "not a name");
    return checked.data;
  }
  #keptLine(asked, replaced) {
    return `${replaced ? "Replaced" : "Kept"} the secret ${asked.name} ${this.#appliesWhere(this.#scopeOf(asked))}. A command gets it when it runs as \`${this.context.layout.command} run -- <command>\`.`;
  }
  async #keep(asked, value) {
    const problem = valueProblem(value);
    if (problem !== void 0)
      throw new Error(problem);
    await ensureWritable(this.context.tektuFolder);
    const replaced = await keepSecret(this.context, this.#scopeOf(asked), asked.name, value);
    this.context.print(this.#keptLine(asked, replaced));
    return this.#syncIfSignedIn();
  }
  /** The server hears that a check is met now. A secret works without a sign-in too. */
  async #syncIfSignedIn() {
    return await this.context.signIn.known() === void 0 ? 0 : this.#syncCommand.sync();
  }
}
const CALL_REFUSED = 125;
const TIMED_OUT = 124;
const PASSED_ON = ["SIGINT", "SIGTERM", "SIGHUP", "SIGQUIT"];
const KILL_AFTER_MS = 5e3;
const DONE_TIMEOUT_MS = 6e4;
const PROBLEMS_SAID = 5;
function parseJsonObject(input) {
  let value;
  try {
    value = JSON.parse(input);
  } catch (error) {
    return `The input is not JSON (${error instanceof Error ? error.message : String(error)}).`;
  }
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value : `The input is one JSON object of the tool's input, such as '{"text":"hi"}'.`;
}
function asArgument(name, value) {
  if (value === void 0) {
    return { refused: `The command needs \`${name}\`, which the input leaves out.` };
  }
  if (typeof value === "number" || typeof value === "boolean")
    return JSON.stringify(value);
  if (typeof value !== "string") {
    return {
      refused: `\`${name}\` fills one argument, so it is a string, a number or a boolean.`
    };
  }
  if (value.includes("\0"))
    return { refused: `\`${name}\` holds a NUL character.` };
  return value;
}
function fillArgument(argument, input, optionsEnded) {
  const name = COMMAND_PLACEHOLDER.exec(argument)?.[1];
  if (name === void 0)
    return argument;
  const one = asArgument(name, Object.hasOwn(input, name) ? input[name] : void 0);
  if (typeof one !== "string" || optionsEnded || !one.startsWith("-"))
    return one;
  return {
    refused: `\`${name}\` starts with \`-\`, so the program could read it as an option. A value may start with \`-\` only after a \`--\` in the tool's command.`
  };
}
function formatSchemaMismatch(issues) {
  const problems = issues.slice(0, PROBLEMS_SAID).map(({ path, message }) => path.length === 0 ? message : `\`${path.map(String).join(".")}\`: ${message}`);
  return `The input does not match what the tool takes: ${problems.join("; ")}.`;
}
class ExecCommands {
  context;
  #engine;
  #envCommand;
  constructor(context, deps = {}) {
    this.context = context;
    this.#engine = deps.engine ?? new SyncEngine(context);
    this.#envCommand = deps.envCommand ?? new EnvCommand(context);
  }
  /** Validate a tool call's JSON input against its schema and bind argv placeholders. */
  static bindCallArguments(tool, input) {
    const value = parseJsonObject(input);
    if (typeof value === "string")
      return { refused: value };
    const checked = jsonObjectSchemaToZod(tool.inputSchema).safeParse(value);
    if (!checked.success)
      return { refused: formatSchemaMismatch(checked.error.issues) };
    const argv = [];
    for (const argument of tool.argv) {
      const one = fillArgument(argument, value, argv.includes("--"));
      if (typeof one !== "string")
        return one;
      argv.push(one);
    }
    return { argv };
  }
  /** Propagate child exit code or re-raise its terminating signal on this process. */
  static endAs(ended) {
    if ("code" in ended)
      return ended.code;
    process.kill(process.pid, ended.signal);
    return 128 + (constants$1.signals[ended.signal] ?? 0);
  }
  /** `tektu run -- <command>` and the execution core of `tektu call`. */
  async runWithValues(argv, tool) {
    const variables = tool?.variables ?? (await this.#envCommand.lastSync()).variables;
    const applied = EnvironmentResolver.applying(variables, await keptSecrets(this.context));
    const { values, lost } = await this.context.envResolver.resolved(applied);
    for (const name of lost) {
      this.context.io.stderr.write(`tektu: the secret ${name} is listed as kept here, but its value is gone; run \`${this.context.command} env set ${name}\` to keep it again.
`);
    }
    const env = {
      ...this.context.env,
      ...Object.fromEntries(values.map((v) => [v.name, v.value]))
    };
    return this.#startChild(argv, env, tool);
  }
  /** `tektu call <id> '<json>'`: verify tool against live plan, bind args, and execute. */
  async call(itemId, input) {
    const plan = await this.#planHere();
    const tool = plan.tools?.find((each) => each.itemId === itemId);
    if (tool === void 0) {
      return fail(this.#notCallable(plan, itemId), CALL_REFUSED, this.context.io.stderr);
    }
    const command = ExecCommands.bindCallArguments(tool, input);
    if ("refused" in command) {
      return fail(`${command.refused} Nothing ran.`, CALL_REFUSED, this.context.io.stderr);
    }
    return ExecCommands.endAs(await this.runWithValues(command.argv, {
      tool: itemId,
      variables: plan.variables ?? [],
      limitSeconds: tool.timeoutSeconds
    }));
  }
  /** `tektu check <id>`: run one check as the last sync planned it, or as it is on in this project. */
  async check(itemId) {
    const isIt = (each) => each.prerequisiteItemId === itemId;
    const kept = (await this.context.envResolver.keptChecks()).filter(isIt);
    const checks = kept.length > 0 ? kept : ((await this.#planHere()).checks ?? []).filter(isIt);
    if (checks.length === 0) {
      this.context.print(`No check ${itemId} is on here. Its page in the Tektu catalog shows its id, and where it is on.`);
      return 1;
    }
    const results = await this.context.envResolver.checkNow(checks);
    for (const line of EnvironmentResolver.checkReport(checks, results, this.context.command)) {
      this.context.print(line);
    }
    return results.every((result) => result.reasonCode === "satisfied") ? 0 : 1;
  }
  /** `tektu open [--item <id> | --profile <id>] [--no-open]`: print and optionally open URL. */
  async open(options = {}) {
    const url = new URL("/", this.context.server.origin);
    url.hash = openAtFragment(options.at ?? {});
    this.context.print(`Tektu catalog: ${url.href}`);
    if (options.open === false)
      return 0;
    if (!await showInBrowser(url, this.context.env)) {
      this.context.print("No browser opener was found on this machine: open the address above yourself.");
    }
    return 0;
  }
  /** `tektu source read <rr_…>`: read a private Git repository on this machine and upload parts. */
  async sourceRead(requestId) {
    const ask = (request, timeoutMs) => this.context.signIn.use((access2) => this.context.api.sourceRead(access2, request, timeoutMs));
    try {
      const started = await ask({ op: "start", requestId });
      if (started.op !== "start") {
        throw new Error("Tektu answered a start with another call's answer.");
      }
      const target = { host: started.host, ref: started.ref };
      const read2 = await this.context.gitReader.readRepository({
        url: started.url,
        sshUrl: started.sshUrl,
        ref: started.ref,
        tektuFolder: this.context.tektuFolder,
        deadlineAt: started.deadlineAt,
        env: this.context.env
      });
      if (!read2.ok) {
        await ask({ op: "failed", requestId, failure: read2.failure });
        return fail(machineReadFailureSentence(read2.failure, target), 1, this.context.io.stderr);
      }
      const parts = this.context.gitReader.partsOf(read2.files);
      for (const [part, slices] of parts.entries()) {
        await ask({ op: "put", requestId, part, slices });
      }
      const done = await ask({ op: "done", requestId, parts: parts.length, revision: read2.revision }, DONE_TIMEOUT_MS);
      this.context.print("sentence" in done ? done.sentence : "Read sent.");
      return 0;
    } catch (error) {
      if (error instanceof ServerRefusal && error.said !== void 0 && error.status !== 429 && error.status < 500 && error.code !== "invalid_cli_request") {
        return fail(error.said, 1, this.context.io.stderr);
      }
      throw error;
    }
  }
  /** What is on in the project and the chat that this runs in, as the server has it now. */
  async #planHere() {
    return this.#engine.plan({ chat: await placeOfCommand(this.context) });
  }
  #notCallable(plan, itemId) {
    if (plan.stoppedTools?.includes(itemId) === true) {
      return `${itemId} is stopped on this machine. Undo the stop from the tool's page in the Tektu catalog (\`${this.context.command} open --item ${itemId}\` opens it there), then call it again.`;
    }
    return `no tool ${itemId} that runs a command is on here. Check the id, as the tool's page in the Tektu catalog shows it, and where it is on.`;
  }
  #spawnChild(argv, env, tool) {
    const [program, ...args] = argv;
    const child = tool === void 0 ? spawn(program, args, { stdio: "inherit", env }) : spawn(program, args, { stdio: ["ignore", "inherit", "inherit"], env, detached: true });
    const signal = (name) => {
      if (tool === void 0 || child.pid === void 0) {
        child.kill(name);
        return;
      }
      try {
        process.kill(-child.pid, name);
      } catch {
      }
    };
    return { child, signal };
  }
  #startChild(argv, env, tool) {
    const [program] = argv;
    return new Promise((resolve2) => {
      const { child, signal } = this.#spawnChild(argv, env, tool);
      for (const name of PASSED_ON)
        process.on(name, signal);
      let overran;
      let killing;
      const limit = tool === void 0 ? void 0 : setTimeout(() => {
        overran = `tektu: ${tool.tool} ran past its ${String(tool.limitSeconds)}-second limit, so it was stopped.
`;
        signal("SIGTERM");
        killing = setTimeout(() => signal("SIGKILL"), KILL_AFTER_MS);
      }, tool.limitSeconds * 1e3);
      const done = () => {
        clearTimeout(limit);
        clearTimeout(killing);
        for (const name of PASSED_ON)
          process.removeListener(name, signal);
      };
      child.on("error", (error) => {
        done();
        const missing = error.code === "ENOENT";
        this.context.io.stderr.write(`tektu: could not start \`${program}\`: ${missing ? "no such command" : error.message}.
`);
        resolve2({ code: missing ? 127 : 126 });
      });
      child.on("exit", (code, ended) => {
        done();
        if (tool !== void 0)
          signal("SIGKILL");
        if (overran !== void 0) {
          this.context.io.stderr.write(overran);
          resolve2({ code: TIMED_OUT });
          return;
        }
        resolve2(ended === null ? { code: code ?? 1 } : { signal: ended });
      });
    });
  }
}
const ORIGIN = {
  usual: "its usual folder",
  chat: "a chat ran there",
  settings: "its settings name it",
  alike: "looks like one",
  person: "you added it"
};
const USE = {
  items: [],
  skills: ["only looked in for skills"],
  none: ["not used"]
};
class FoldersCommand {
  context;
  syncCommand;
  #folders;
  constructor(context, syncCommand) {
    this.context = context;
    this.syncCommand = syncCommand;
    this.#folders = new HarnessFolders(context);
  }
  /** `tektu folders`: each folder of each harness here, and why it is one. */
  async list() {
    const { command, print } = this.context;
    const all = await this.#folders.known();
    const paths = all.map(({ folder }) => this.#spoken(folder.path));
    const width = Math.max(...paths.map(({ length }) => length));
    for (const harnessId of harnessesOf(all.map(({ folder }) => folder))) {
      print(harnessName(harnessId));
      for (const [at, known] of all.entries()) {
        if (known.folder.harnessId !== harnessId)
          continue;
        print(`  ${paths[at].padEnd(width)}  ${aboutIt(known)}`);
      }
    }
    print(`\`${command} folders add <folder> --harness <id>\` adds one.`);
    return 0;
  }
  /** `tektu folders add`: have the harness that this is for use one more folder. */
  async add(path, use) {
    const { env, harnessId, print } = this.context;
    const chosen = { harness: harnessId, path: absolute(path, env), use };
    const [name, folder] = [harnessName(harnessId), this.#spoken(chosen.path)];
    const known = (await this.#knownAt(chosen.path)).find((each) => each.folder.harnessId === harnessId);
    if (known?.origin === "usual")
      return this.#refuse(`${folder} is the usual folder of ${name}.`);
    const problem = await this.#folders.whyNot(chosen);
    if (problem !== void 0)
      return this.#refuse(`${name} cannot use ${folder}. ${problem}`);
    print(use === "items" ? `${name} has your items in ${folder} too.` : `Tektu finds the skills in ${folder} for ${name}, and changes nothing there.`);
    return this.#do([chosen]);
  }
  /** `tektu folders remove`: use a folder no more, for whichever harness has it. */
  async remove(path) {
    const { command, env, print } = this.context;
    const at = absolute(path, env);
    const folder = this.#spoken(at);
    const known = await this.#knownAt(at);
    if (known.length === 0) {
      return this.#refuse(`Tektu knows no folder ${folder}. \`${command} folders\` lists them.`);
    }
    const names = (those) => listed(those.map((each) => harnessName(each.folder.harnessId)));
    const others = known.filter(({ origin }) => origin !== "usual");
    if (others.length === 0) {
      return this.#refuse(`${folder} is the usual folder of ${names(known)}, and stays in use.`);
    }
    print(`Tektu no longer uses ${folder} for ${names(others)}.`);
    return this.#do(others.map(({ folder: { harnessId, path: its } }) => ({
      harness: harnessId,
      path: its,
      use: "none"
    })));
  }
  async #do(chosen) {
    await this.#folders.choose(chosen);
    if (await this.context.signIn.known() !== void 0) {
      return this.syncCommand.sync({ folders: chosen });
    }
    await new SharedSkills(this.context).update();
    return 0;
  }
  async #knownAt(path) {
    return (await this.#folders.known()).filter(({ folder }) => folder.path === path);
  }
  #refuse(why) {
    this.context.print(why);
    return 1;
  }
  #spoken(path) {
    return spoken(path, this.context.env);
  }
}
const aboutIt = ({ folder, origin, problem, real }) => {
  const isMissing = real === void 0 ? ["not there now"] : [];
  const about = [ORIGIN[origin], ...USE[folder.use], ...isMissing].join(", ");
  return problem === void 0 ? about : `${about}. ${problem}`;
};
const KEYS = "↑↓ move · space on or off · o open in the browser · q quit";
const KEYS_WITH_PLACES = `←→ where · ${KEYS}`;
const WIDEST_NAME = 32;
const OTHER_LINES = 4;
const ENDINGS = ["SIGINT", "SIGTERM", "SIGHUP"];
const SIZE = { columns: 80, rows: 24 };
const ENTER = "\x1B[?1049h\x1B[?25l\x1B[?7l";
const LEAVE = "\x1B[?7h\x1B[?25h\x1B[?1049l";
const HOME = "\x1B[H";
const REST_OF_LINE = "\x1B[K";
const REST_OF_SCREEN = "\x1B[J";
const dim = (text) => `\x1B[2m${text}\x1B[22m`;
const marked = (text) => `\x1B[7m${text}\x1B[27m`;
const plain = (text) => text.replace(/[\s\p{Cc}\p{Cf}\p{Zl}\p{Zp}]+/gu, " ").trim();
const isQuit = ({ ctrl, name }) => name === "q" || ctrl === true && ["c", "d"].includes(name ?? "");
function fitted(text, width) {
  const characters = [...text];
  return characters.length <= width ? text : `${characters.slice(0, Math.max(0, width - 1)).join("")}…`;
}
function placesLine({ at, names }, width) {
  const said = names.map((name, place) => place === at ? `[${plain(name)}]` : ` ${plain(name)} `);
  let first = 0;
  while (first < at && [...said.slice(first, at + 1).join(" ")].length > width)
    first += 1;
  return fitted(said.slice(first).join(" "), width);
}
async function showSwitchList(terminal, source, whatWentWrong) {
  const list = new SwitchList(terminal, source, whatWentWrong, await source.read());
  const { input, output } = terminal;
  const leave = () => {
    output.write(LEAVE);
    input.setRawMode(false);
  };
  const end = (signal) => {
    leave();
    process.kill(process.pid, signal);
  };
  emitKeypressEvents(input);
  input.setRawMode(true);
  output.write(ENTER);
  for (const signal of ENDINGS)
    process.once(signal, end);
  try {
    return await list.untilQuit();
  } finally {
    for (const signal of ENDINGS)
      process.off(signal, end);
    leave();
    input.pause();
  }
}
class SwitchList {
  terminal;
  source;
  whatWentWrong;
  shown;
  #at = 0;
  #changed = false;
  #said = "";
  #top = 0;
  /** What the last key started, and is not done. */
  #work;
  constructor(terminal, source, whatWentWrong, shown) {
    this.terminal = terminal;
    this.source = source;
    this.whatWentWrong = whatWentWrong;
    this.shown = shown;
  }
  async untilQuit() {
    const { input, output } = this.terminal;
    const draw = () => this.#draw();
    const onKey = (press) => {
      input.removeAllListeners("keypress");
      input.on("keypress", (_text, key) => press(key));
    };
    output.on("resize", draw);
    try {
      await new Promise((quit) => {
        onKey((key) => isQuit(key) ? quit() : this.#press(key.name));
        input.on("end", quit);
        input.resume();
        draw();
      });
      if (this.#work !== void 0) {
        onKey((key) => isQuit(key) && process.kill(process.pid, "SIGINT"));
        this.#said = "Finishing what you started. Press q again to leave it.";
        draw();
      }
      await this.#work;
      return this.#changed;
    } finally {
      input.removeAllListeners("keypress");
      output.off("resize", draw);
    }
  }
  #press(key) {
    const row = this.shown.rows[this.#at];
    const isFree2 = this.#work === void 0;
    if (key === "up" || key === "k")
      this.#at -= 1;
    else if (key === "down" || key === "j")
      this.#at += 1;
    else if (key === "pageup")
      this.#at -= this.#height;
    else if (key === "pagedown")
      this.#at += this.#height;
    else if (key === "left" || key === "h")
      this.#go(-1);
    else if (key === "right" || key === "l")
      this.#go(1);
    else if (key === "space" && isFree2 && row !== void 0)
      this.#start(() => this.#turn(row));
    else if (key === "o" && isFree2) {
      this.#start(async () => {
        this.#said = await this.source.open(row);
      });
    } else
      return;
    this.#draw();
  }
  /** On to the place beside this one, and from the last to the first; pressed twice, two on. */
  #go(step) {
    if (this.shown.places === void 0)
      return;
    this.#start(async () => {
      const { at, names } = this.shown.places;
      this.shown = await this.source.go((at + step + names.length) % names.length);
      this.#said = "";
    });
  }
  /** Does it, once what goes on is done. */
  #start(work) {
    const done = (this.#work === void 0 ? work() : this.#work.then(work)).catch((error) => {
      this.#said = `${this.whatWentWrong(error)}.`;
    }).finally(() => {
      if (this.#work === done)
        this.#work = void 0;
      this.#draw();
    });
    this.#work = done;
  }
  async #turn(row) {
    this.#said = `Turning ${row.name} ${row.on ? "off" : "on"}…`;
    const { now, said = "" } = await this.source.turn(row);
    this.#changed = true;
    this.shown = now;
    this.#said = said;
  }
  get #height() {
    const others = OTHER_LINES + (this.shown.places === void 0 ? 0 : 1);
    return Math.max(1, (this.terminal.output.rows || SIZE.rows) - others);
  }
  #draw() {
    const { output } = this.terminal;
    const { head, none, places, rows } = this.shown;
    const width = output.columns || SIZE.columns;
    const last = Math.max(0, rows.length - this.#height);
    this.#at = Math.max(0, Math.min(this.#at, rows.length - 1));
    this.#top = Math.min(Math.max(this.#top, this.#at - this.#height + 1), this.#at, last);
    const names = rows.map(({ name }) => [...plain(name)].length);
    const nameWidth = Math.min(WIDEST_NAME, Math.max(0, ...names));
    const drawn = rows.slice(this.#top, this.#top + this.#height).map((row, place) => {
      const name = fitted(plain(row.name), nameWidth);
      const gap = " ".repeat(nameWidth - [...name].length + 2);
      const line = fitted(`${row.on ? "●" : "○"} ${name}${gap}${plain(row.about)}`, width);
      return this.#top + place === this.#at ? marked(line) : line;
    });
    const lines = [
      dim(fitted(plain(head), width)),
      ...places === void 0 ? [] : [placesLine(places, width)],
      ...drawn.length === 0 ? [fitted(none, width)] : drawn,
      "",
      fitted(plain(this.#said), width),
      dim(fitted(places === void 0 ? KEYS : KEYS_WITH_PLACES, width))
    ].slice(0, output.rows || SIZE.rows);
    output.write(`${HOME}${lines.map((line) => `${line}${REST_OF_LINE}`).join("\r\n")}${REST_OF_SCREEN}`);
  }
}
class ListCommand {
  context;
  syncCommand;
  errors;
  constructor(context, syncCommand, errors2) {
    this.context = context;
    this.syncCommand = syncCommand;
    this.errors = errors2;
  }
  /** Show the list until the person quits. What they changed in their Profile is then synced. */
  async show(terminal) {
    const { server, signIn } = this.context;
    const kept = await signIn.current();
    const source = kept === void 0 ? new OwnSkillSwitches(this.context) : new ItemSwitches(this.context, accountOf(kept), await this.#places());
    const changed = await showSwitchList(terminal, source, (error) => this.errors.whatHappened(error, { host: server.host }));
    return changed && kept !== void 0 ? this.syncCommand.sync() : 0;
  }
  /** Where the person may want something on, who is in a folder of this machine. */
  async #places() {
    const here = await projectHere(this.context.env);
    const harnesses = await new Machine(this.context).harnesses();
    return [
      "everywhere",
      ...here === void 0 ? [] : [here],
      ...harnesses.map((harnessId) => `harness:${harnessId}`)
    ];
  }
}
async function openCatalog({ env, server }, { itemId, place = "everywhere" } = {}) {
  const url = new URL("/", server.origin);
  url.hash = openAtFragment({ itemId });
  if (place !== "everywhere")
    url.searchParams.set("in", place);
  return await showInBrowser(url, env) ? "Your browser shows it now." : `No browser opener was found on this machine: open ${url.href} yourself.`;
}
class ItemSwitches {
  context;
  account;
  places;
  /** What is shown: the server refuses a change once the machines use another Profile. */
  #reply;
  #at = 0;
  constructor(context, account, places) {
    this.context = context;
    this.account = account;
    this.places = places;
  }
  async read() {
    return this.#shown(await this.#ask({ op: "list", ...this.#where }));
  }
  async go(place) {
    const before = this.#at;
    this.#at = place;
    try {
      return await this.read();
    } catch (error) {
      this.#at = before;
      throw error;
    }
  }
  async turn(row) {
    const { items, profile } = this.#reply;
    const item = items.find(({ id }) => id === row.id);
    const wider = this.#widerOf(item);
    if (!item.on && wider !== void 0) {
      const said = `${row.name} is on from ${wider}. Turn it off there.`;
      return { now: this.#shown(this.#reply), said };
    }
    const on = !item.on;
    try {
      const reply = await this.#ask({
        op: "turn",
        ...this.#where,
        profileId: profile.id,
        itemId: row.id,
        on
      });
      return { now: this.#shown(reply), said: this.#became(row, on, reply) };
    } catch (error) {
      if (!(error instanceof ServerRefusal) || error.code !== "profile_changed")
        throw error;
      const now = await this.read();
      const { name } = this.#reply.profile;
      return { now, said: `Your machines use ${name} now. This is what it holds.` };
    }
  }
  open(row) {
    const place = this.places[this.#at];
    return openCatalog(this.context, { place, ...row === void 0 ? {} : { itemId: row.id } });
  }
  get #where() {
    const place = this.places[this.#at];
    return place === "everywhere" ? {} : { place };
  }
  #ask(call) {
    const { api, signIn } = this.context;
    return signIn.use((accessToken) => api.items(accessToken, call));
  }
  #shown(reply) {
    this.#reply = reply;
    const names = this.places.map((place) => isProject(place) ? `${lastPartOf(place)} (this folder)` : this.#nameOf(place));
    return {
      head: `${this.context.machineLabel} · signed in as ${this.account}`,
      places: { names, at: this.#at },
      rows: reply.items.map((item) => {
        const { description, id, name, on } = item;
        const wider = on ? void 0 : this.#widerOf(item);
        const about = wider === void 0 ? description : `from ${wider} · ${description}`;
        return { id, name, on: on || wider !== void 0, about };
      }),
      none: "Your catalog is empty."
    };
  }
  #nameOf(place) {
    if (place === "everywhere")
      return this.#reply.profile.name;
    return isProject(place) ? lastPartOf(place) : harnessName(harnessOf(place));
  }
  #widerOf({ from = [] }) {
    return from.length === 0 ? void 0 : listed(from.map((place) => this.#nameOf(place)));
  }
  #became(row, on, { items }) {
    const item = items.find(({ id }) => id === row.id);
    if (item === void 0)
      return `${row.name} is not in your catalog any more.`;
    if (item.on && !on)
      return `${row.name} stays on, needed by ${listed(item.broughtBy)}.`;
    const wider = this.#widerOf(item);
    if (!on && wider !== void 0)
      return `${row.name} stays on, from ${wider}.`;
    return `${row.name} is ${on ? "on" : "off"}.`;
  }
}
class OwnSkillSwitches {
  context;
  #shared;
  constructor(context) {
    this.context = context;
    this.#shared = new SharedSkills(context);
  }
  async read() {
    const here = await new Machine(this.context).harnesses();
    const skills = await this.#shared.list();
    return {
      head: `${this.context.machineLabel} · no account · your own skills`,
      rows: skills.map(({ harnesses, name, shared }) => {
        const everywhere = here.length > 1 && here.every((each) => harnesses.includes(each));
        const where = namesOf(harnesses);
        const alone2 = shared ? `in ${where} and each harness you add` : `only in ${where}`;
        const about = everywhere ? "in every harness here" : alone2;
        return { id: name, name, on: shared || everywhere, about };
      }),
      none: "No skill of your own is on this machine."
    };
  }
  async turn(row) {
    const on = !row.on;
    await this.#shared.turn(row.name, on);
    const now = await this.read();
    const after = now.rows.find(({ id }) => id === row.id);
    if (after === void 0)
      return { now, said: `${row.name} is not on this machine any more.` };
    if (after.on !== on) {
      return { now, said: `${row.name} stays: each harness here has a folder of its own with it.` };
    }
    return { now, said: `${row.name} is ${after.about}${on ? " from the next chat on" : ""}.` };
  }
  open() {
    return openCatalog(this.context);
  }
}
const namesOf = (harnesses) => listed(harnesses.map(harnessName));
class LeftOut extends Error {
}
class ChosenSkills {
  own;
  leftOut = [];
  constructor(own) {
    this.own = own;
  }
  /** Do `work` for each of these, but for those where that says why not; those it was done for. */
  async each(keys, work) {
    const all = await this.own.list();
    const done = [];
    for (const key of keys) {
      const skill = all.find((each) => each.key === key);
      try {
        if (skill === void 0)
          throw new LeftOut("It changed after you chose it.");
        await work(skill, all);
        done.push(key);
      } catch (error) {
        const why = lastWordOf(error);
        if (why === void 0)
          throw error;
        this.leftOut.push({ key, name: skill?.name ?? "A skill", why });
      }
    }
    return done;
  }
}
class SkillRequests {
  context;
  machine;
  #originals;
  #own;
  #shared;
  constructor(context, machine) {
    this.context = context;
    this.machine = machine;
    this.#originals = new Originals(context);
    this.#own = new OwnSkills(context);
    this.#shared = new SharedSkills(context);
  }
  /** Do what the person wants, and say what came of it, unless another CLI here did. */
  async answer(wants) {
    const lock = join(this.context.tektuFolder, "skills", `${this.context.server.host}.lock`);
    try {
      return await alone(lock, (still) => this.#do(wants, still));
    } catch (error) {
      if (isEnded(error))
        return void 0;
      const why = lastWordOf(error);
      if (why === void 0)
        throw error;
      await this.#tell(wants, { op: "failed", why }).catch((refusal) => {
        if (!isEnded(refusal))
          throw refusal;
      });
      return void 0;
    }
  }
  async #do(wants, still) {
    const done = await this.#settle(wants, still);
    if (done === void 0)
      return void 0;
    const isOfOriginals = wants.op === "put-back" || wants.op === "purge";
    if (isOfOriginals || done.putAside.length > 0)
      await this.machine.sync();
    const leftOut = done.leftOut.map(({ key, why }) => ({ key, why }));
    await this.#tell(wants, { op: "done", leftOut, putAside: [...done.putAside] });
    return done;
  }
  #settle(wants, still) {
    if (wants.op === "put-back")
      return this.#putBack(wants);
    return wants.op === "purge" ? this.#purge(wants, still) : this.#makeWay(wants, still);
  }
  /** Put the skills aside, those that make way for Tektu's once that is here. */
  async #makeWay(wants, still) {
    const { instead = [], op } = wants;
    const chosen = new ChosenSkills(this.#own);
    const { leftOut } = chosen;
    const inTektu = new Map(instead.map(({ key, ...its }) => [key, its]));
    let going = wants.keys;
    if (op === "bring") {
      const kept = /* @__PURE__ */ new Set();
      going = await chosen.each(wants.keys, async (skill) => {
        inTektu.set(skill.key, await this.#send(wants, skill, kept));
      });
      if (going.length === 0)
        return { skills: 0, putAside: [], leftOut };
    }
    const sent = going.length;
    if (inTektu.size > 0) {
      await this.#tell(wants, { op: "sent" });
      const { synced } = await this.machine.sync();
      going = await chosen.each(going, async (skill) => {
        const its = inTektu.get(skill.key);
        if (its !== void 0)
          assertPlaced(skill, its, synced);
      });
    }
    const free = await chosen.each(going, (skill, all) => assertNoneLeadsTo(skill, all.filter(({ key }) => !going.includes(key))));
    await still();
    if (!await this.#isWanted(wants))
      return void 0;
    const putAside = [];
    const gone = await chosen.each(free, async ({ key, name, places }) => {
      const theirs = [];
      for (const { folder } of places) {
        if (!await this.#shared.takeAway(folder))
          theirs.push(folder);
      }
      if (theirs.length === 0)
        return;
      const its = inTektu.get(key);
      const harnesses = /* @__PURE__ */ new Set([...finding(places), ...its?.harnesses ?? []]);
      const of = { name, ...its && { itemId: its.itemId, harnesses: [...harnesses] } };
      putAside.push(await this.#originals.putAside(theirs, { of }));
    });
    return { skills: op === "bring" ? sent : gone.length, putAside, leftOut };
  }
  /** Put these back where they were, and have Tektu's go. */
  async #putBack(wants) {
    const { done, left } = await this.#originals.putBack(wants.keys);
    const keys = [...new Set(done.map(({ key }) => key))];
    if (keys.length > 0)
      await this.#tell(wants, { op: "back", keys });
    return { skills: keys.length, putAside: [], leftOut: left.map(leftAside) };
  }
  /** Delete these for good, as long as the person still wants that: nothing brings one back. */
  async #purge(wants, still) {
    await still();
    if (!await this.#isWanted(wants))
      return void 0;
    const { done, left } = await this.#originals.purge(wants.keys);
    const skills = new Set(done.map(({ key }) => key)).size;
    return { skills, putAside: [], leftOut: left.map(leftAside) };
  }
  /** Send a skill with the files that the server does not have of an earlier one. */
  async #send(wants, { holds: holds2, key, places }, kept) {
    const [place] = places;
    if ("problem" in holds2 || place === void 0)
      throw new LeftOut("Tektu cannot hold it.");
    for (const { path, contentHash: hash } of holds2.files) {
      if (kept.has(hash))
        continue;
      const bytes = await readFile(join(place.folder, path));
      if (contentHash(bytes) !== hash)
        throw new LeftOut(`${path} changes while it is read.`);
      await this.#tell(wants, { op: "file", base64: bytes.toString("base64") });
      kept.add(hash);
    }
    const files = holds2.files.length === 0 ? {} : { files: [...holds2.files] };
    const became = await this.#tell(wants, { op: "skill", key, text: holds2.text, ...files });
    const { harnesses = HARNESS_IDS, itemId } = became;
    if (itemId === void 0)
      throw new Error("the server did not say what a skill became");
    return { itemId, harnesses };
  }
  /** Say it to the server, as soon as that takes it: a skill may have more files than it takes in a minute. */
  async #tell({ request }, call) {
    const { api, signIn } = this.context;
    for (; ; ) {
      try {
        return await signIn.use((access2) => api.skills(access2, { request, call }));
      } catch (error) {
        const wait = error instanceof ServerRefusal ? error.retryAfterSeconds : void 0;
        if (wait === void 0)
          throw error;
        await setTimeout$1(wait * 1e3);
      }
    }
  }
  /** Whether the person still waits for it: they may have taken it back, or asked for something else. */
  async #isWanted({ request }) {
    const { api, signIn } = this.context;
    const { wants } = await signIn.use((access2) => api.latestVersion(access2));
    return wants?.request === request;
  }
}
const leftAside = ({ original, why }) => {
  const { from, key, name = basename(from) } = original;
  return { key, name, why };
};
const finding = (places) => harnessesOf(places.flatMap(({ finders }) => finders));
function assertPlaced({ places }, { harnesses: wanted, itemId }, synced) {
  const has = (harness) => synced.some(({ harnessId, whole }) => harnessId === harness && whole.has(itemId));
  const without = finding(places).filter((harness) => wanted.includes(harness) && !has(harness)).map(harnessName);
  if (without.length === 0)
    return;
  throw new LeftOut(`Tektu's copy is not in ${listed(without)} yet, so yours stays where it is.`);
}
async function assertNoneLeadsTo(skill, others) {
  const names = (await leadingTo(skill, others)).map(({ name }) => name);
  if (names.length === 0)
    return;
  const stay = names.length === 1 ? "leads to it, and stays" : "lead to it, and stay";
  throw new LeftOut(`${listed(names)} ${stay}.`);
}
const isEnded = (error) => error instanceof ServerRefusal && error.code === "machine_skills_ended";
function lastWordOf(error) {
  if (error instanceof LeftOut)
    return error.message;
  if (error instanceof ServerRefusal) {
    const isLast = !error.mayPass && error.status !== 401 && !isEnded(error);
    return isLast ? error.said ?? error.message : void 0;
  }
  return errnoOf(error)?.code && error.message.slice(0, 512);
}
const DONE = {
  bring: (skills) => `Brought in ${skills}.`,
  "put-aside": (skills) => `Put ${skills} aside.`,
  "put-back": (skills) => `Put ${skills} back.`,
  purge: (skills) => `Deleted ${skills} for good.`
};
const isDeleted = ({ itemId, name }) => name !== void 0 && isDeletedThere({ itemId });
class SkillsCommand {
  context;
  constructor(context) {
    this.context = context;
  }
  /**
   * `tektu share` and `tektu unshare`: have the skills of one harness in every one here, or no more.
   * It asks no server.
   */
  async share({ inChat = false, stop }) {
    const { layout, print } = this.context;
    const shared = new SharedSkills(this.context);
    if (stop) {
      print(await shared.stop() ? "Your skills are no longer shared on this machine: the links are gone, and each skill is where you had it." : "Your skills are not shared on this machine.");
      return 0;
    }
    await shared.start();
    const terminal = new TerminalCommand(layout);
    await layout.keepLauncher();
    await terminal.keep().catch(() => void 0);
    const names = await shared.names() ?? [];
    const command = await terminal.word();
    print(this.#sayShared(names, await new Machine(this.context).harnesses()));
    print("The other harnesses have links to your own folders, so what you change shows everywhere. Skills you add later are shared too, and nothing leaves this machine. " + (inChat ? "To stop, ask for it in a chat." : `\`${command}\` lists them, each to turn on or off, and \`${command} unshare\` takes the links away.`));
    return 0;
  }
  #sayShared(names, harnesses) {
    const all = listed(harnesses.map(harnessName));
    if (harnesses.length === 1) {
      return `Only ${all} is on this machine. Once another harness is, it finds your skills too.`;
    }
    return names.length === 0 ? `${all} find the same skills of yours already.` : `${all} find ${names.length === 1 ? "this skill" : "these skills"} of yours from their next chat on: ${listed(names)}.`;
  }
  /** Do what the person asked of this machine in their browser, and say how each went. */
  async answer() {
    const { api, signIn } = this.context;
    if (await signIn.known() === void 0)
      return;
    const requests = new SkillRequests(this.context, new Machine(this.context));
    for (; ; ) {
      const { wants } = await signIn.use((access2) => api.latestVersion(access2));
      if (wants === void 0)
        return;
      const done = await requests.answer(wants);
      if (done === void 0)
        return;
      this.#say(wants, done);
    }
  }
  /** `tektu originals [restore]`: name the folders that are put aside, or put them back. */
  async originals({ restore }) {
    const { command, print } = this.context;
    const originals = new Originals(this.context);
    const all = await originals.all();
    if (all.length === 0) {
      print("No skill of yours is put aside.");
      return 0;
    }
    if (!restore) {
      print("These skills and files of yours are put aside:");
      for (const original of all) {
        const { from, to } = original;
        const deleted = isDeleted(original) ? ", deleted in the catalog" : "";
        print(`- ${this.#spoken(from)}, now in ${this.#spoken(to)}${deleted}`);
      }
      print(`\`${command} originals restore\` puts them back.`);
      return 0;
    }
    const { done, left } = await originals.putBack();
    for (const { from } of done)
      print(`${this.#spoken(from)} is back.`);
    for (const { original, why } of left)
      print(`Left ${this.#spoken(original.to)}. ${why}`);
    if (!done.every(isDeleted)) {
      print("Tektu's copies stay beside them until you switch those skills off in the catalog.");
    }
    return left.length === 0 ? 0 : 1;
  }
  #say({ instead, op }, { leftOut, putAside, skills }) {
    const { command, print } = this.context;
    const all = counted(skills, "skill");
    if (op === "put-aside" && instead === void 0) {
      const them = skills === 1 ? "it" : "them";
      if (skills > 0)
        print(`Deleted ${all}. You can restore ${them} from Deleted in the catalog.`);
    } else {
      if (skills > 0)
        print(DONE[op](all));
      if (putAside.length > 0) {
        print(`The originals are put aside, not deleted: \`${command} originals\` says where.`);
      }
    }
    for (const { name, why } of leftOut)
      print(`- ${name} stays as it is. ${why}`);
  }
  #spoken(path) {
    return spoken(path, this.context.env);
  }
}
const LOOK_AGAIN_MS = 1e4;
const LONGEST_PAUSE_MS = 5 * 6e4;
const SYNC_AGAIN_MS = 6 * 60 * 6e4;
class MachineWatch {
  context;
  machine;
  changed;
  #path;
  /** Held by the one that asks. */
  #lead;
  #failures = 0;
  constructor(context, machine, changed) {
    this.context = context;
    this.machine = machine;
    this.changed = changed;
    this.#path = join(context.tektuFolder, "watch", `${context.server.host}.json`);
  }
  /** Go on for as long as the chat is `open`. */
  async run(open2, pause = (ms) => setTimeout$1(ms, void 0, { signal: open2 }).catch(() => void 0)) {
    await this.machine.note().catch(() => void 0);
    let seen = (await this.#brought())?.version;
    while (!open2.aborted) {
      const pauseMs = await this.#look(open2);
      const version = (await this.#brought())?.version;
      if (version !== seen)
        this.changed();
      seen = version;
      await pause(pauseMs);
    }
    await this.#lead?.release();
  }
  /** Ask once, if it is for this chat to ask, and say how long to leave it then. */
  async #look(open2) {
    try {
      if (!await this.#leads())
        return LOOK_AGAIN_MS;
      await this.machine.share().catch(() => void 0);
      if (await this.context.signIn.known() === void 0)
        return LOOK_AGAIN_MS;
      await this.#keepUp(open2);
      this.#failures = 0;
      return 0;
    } catch (error) {
      this.#failures += 1;
      const asked = error instanceof ServerRefusal ? (error.retryAfterSeconds ?? 0) * 1e3 : 0;
      const own = Math.min(LONGEST_PAUSE_MS, LOOK_AGAIN_MS * 2 ** (this.#failures - 1));
      return Math.max(asked, own);
    }
  }
  /** The first chat's CLI that asks to lead does, until it ends or another had to take over. */
  async #leads() {
    if (await this.#lead?.isOwn())
      return true;
    await this.#lead?.release();
    const lock = await Lock.take(`${this.#path}.lock`);
    this.#lead = lock instanceof Lock ? lock : void 0;
    return this.#lead !== void 0;
  }
  async #keepUp(open2) {
    const { api, signIn } = this.context;
    const before = await this.#brought();
    const latest = await signIn.use((access2) => api.latestVersion(access2, before?.version));
    if (latest.wants !== void 0 && !open2.aborted)
      await this.machine.answer(latest.wants);
    if (latest.wants !== void 0 || open2.aborted)
      return;
    const { folders: chosen = [], version } = latest;
    await this.machine.choose(chosen);
    const now = {
      version,
      folders: await this.machine.folderUses(),
      harnesses: await this.machine.harnesses(),
      at: Date.now()
    };
    if (open2.aborted || before !== void 0 && holds(before, now))
      return;
    await this.#sync(chosen);
    if (!await this.#lead?.isOwn())
      return;
    await writeAtomically(this.#path, `${JSON.stringify(now)}
`, 384);
  }
  /** Sync, and throw what is worth another try: the server's no stays one until something changes. */
  async #sync(chosen) {
    const { failed } = await this.machine.sync({ chosen }).catch((error) => ({ failed: [{ error }] }));
    const passing = failed.find(({ error }) => !(error instanceof ServerRefusal) || error.mayPass);
    if (passing !== void 0)
      throw passing.error;
  }
  /** Nothing before the first time, or where something cut the file short. */
  async #brought() {
    try {
      return JSON.parse(await readFile(this.#path, "utf8"));
    } catch {
      return void 0;
    }
  }
}
function holds(before, now) {
  const age = now.at - before.at;
  return before.version === now.version && now.folders.every((folder) => before.folders?.includes(folder)) && // A clock that was set back tells nothing of how long ago it was.
  age >= 0 && age < SYNC_AGAIN_MS;
}
const TELL = "Tell the person once: ";
class ChatTools {
  context;
  errors;
  /** Why this machine could not sync or be signed in, the last time this chat tried. */
  #trouble;
  /** The sync beside this chat. */
  #syncing = Promise.resolve();
  #items;
  constructor(context, errors2 = new ErrorFormatter()) {
    this.context = context;
    this.errors = errors2;
    this.#items = new ChatItems(context);
  }
  /** What to offer this chat, which from then on has what changes in Tektu while it is open. */
  async offer() {
    const said = (answer) => answer.catch((error) => {
      throw new Error(this.#why(error), { cause: error });
    });
    return offerOf({
      open: (input, told) => said(this.#open(input, told)),
      share: (input) => said(this.#share(input)),
      use: (input, told) => said(this.#use(input, told)),
      status: () => this.#status(),
      resources: () => said(this.#resources()),
      watch: (changed, open2) => void this.#watch(changed).run(open2)
    }, hasStartHook(this.context.harnessId) ? {} : await this.#atStart());
  }
  /** What a hook would tell this chat's model as it starts. */
  async #atStart() {
    const first = this.#items.askFirst().catch(() => void 0);
    return { told: await this.#orWhy(this.#start()), first: await first };
  }
  /** What this machine itself knows to tell it. */
  async #start() {
    const { harnessId, signIn, syncRecord } = this.context;
    if (await signIn.known() === void 0) {
      const shared = new SharedSkills(this.context);
      if (await shared.names() !== void 0)
        return [];
      return [TELL + this.#why(new NotSignedIn({ unshared: await shared.unshared() }))];
    }
    const health = await syncRecord.health();
    const amiss = health !== void 0 && machineNeedsYou(health.state) ? [
      `${TELL}Tektu on this machine: ${syncLine(health)}. ` + String(machineNextStep(health.state, harnessId))
    ] : [];
    return [...amiss, ...await this.#delivery()];
  }
  async #open(input, told) {
    if (await this.context.signIn.current() === void 0)
      return this.#signIn();
    const synced = await this.#sync();
    if (synced === void 0)
      return this.#signIn();
    const chat = await this.#items.introduce(told).catch(() => void 0);
    const lines = [];
    await new ExecCommands(this.#sayingTo(lines)).open({ at: { ...catalogOpenAt(input), chat } });
    return [...lines, ...synced];
  }
  async #share(input) {
    const { stop } = input ?? {};
    const lines = [];
    const skills = new SkillsCommand(this.#sayingTo(lines));
    await skills.share({ stop: stop === true, inChat: true });
    return lines;
  }
  async #use(input, told) {
    const { name } = input ?? {};
    return this.#items.use(told, typeof name === "string" && name !== "" ? name : void 0);
  }
  /** Open the page to continue on. What waits for the person, and then syncs, goes on beside the chat. */
  async #signIn() {
    const lines = [];
    const { finished } = await this.#command(lines).startSignIn({ open: true });
    void finished.then(() => this.#trouble = void 0, (error) => this.#trouble = this.#why(error));
    return [
      "This machine is not signed in to Tektu.",
      ...lines,
      "After that the person's items arrive on this machine by themselves."
    ];
  }
  /** Bring this machine up to date and say what that did, or nothing where it is not signed in. */
  async #sync() {
    const lines = [];
    try {
      await this.#command(lines).sync();
      this.#noteSync(void 0);
    } catch (error) {
      this.#noteSync({ error });
      if (error instanceof NotSignedIn)
        return void 0;
      lines.push(this.#trouble);
    }
    return lines;
  }
  /** What brings this machine up to date beside the chat. */
  #watch(changed) {
    const machine = new Machine(this.context);
    const sync = async (options) => {
      const done = await machine.sync(options);
      this.#noteSync(failureOf(done, this.context.harnessId));
      return done;
    };
    const noting = {
      choose: (chosen) => machine.choose(chosen),
      folderUses: () => machine.folderUses(),
      harnesses: () => machine.harnesses(),
      note: () => machine.note(),
      sync: (options) => {
        const syncing = sync(options);
        this.#syncing = syncing.catch(() => void 0);
        return syncing;
      }
    };
    const skills = new SkillRequests(this.context, noting);
    const shared = new SharedSkills(this.context);
    const itself = {
      ...noting,
      answer: (wants) => skills.answer(wants),
      share: () => shared.update()
    };
    return new MachineWatch(this.context, itself, changed);
  }
  /** Keep for this chat why its harness could not be synced, until it is. */
  #noteSync(failure) {
    this.#trouble = failure && `Tektu could not sync: ${this.#why(failure.error)}`;
  }
  /** How this machine stands, once the sync that goes on is over. */
  async #status() {
    await this.#syncing;
    const lines = [];
    await this.#command(lines).status({ inChat: true });
    return [
      ...lines,
      ...await this.#orWhy(this.#checks()),
      ...hasStartHook(this.context.harnessId) ? [] : await this.#orWhy(this.#delivery()),
      ...this.#trouble === void 0 ? [] : [this.#trouble]
    ];
  }
  /** What the last sync's prerequisite checks find amiss now. */
  async #checks() {
    const { command, envResolver } = this.context;
    const checks = await envResolver.keptChecks();
    return EnvironmentResolver.checkLines(checks, await envResolver.checkNow(checks), command);
  }
  /** How a command in this chat gets the variables and secrets that apply here. */
  async #delivery() {
    const { envResolver, layout } = this.context;
    return layout.deliveryLines(await envResolver.applyingNow(), false);
  }
  async #resources() {
    if (await this.context.signIn.current() === void 0)
      return [];
    return new SyncEngine(this.context).resources(await placeOfChat(this.context, {}));
  }
  #orWhy(lines) {
    return lines.catch((error) => [this.#why(error)]);
  }
  #command(lines) {
    return new SyncCommand(this.#sayingTo(lines), this.errors);
  }
  #sayingTo(lines) {
    return this.context.with({ print: (line) => lines.push(line) });
  }
  #why(error) {
    const { command, harnessId: harness, server } = this.context;
    return this.errors.failureText(error, { host: server.host, command, hook: true, harness });
  }
}
const HOOK_INPUT_MS = 300;
function hookInput(stdin) {
  if (stdin.isTTY === true)
    return Promise.resolve({});
  return new Promise((resolve2) => {
    let text = "";
    const done = (input) => {
      clearTimeout(timer);
      stdin.removeAllListeners("data").removeAllListeners("end").removeAllListeners("error");
      stdin.pause();
      resolve2(typeof input === "object" && input !== null ? { ...input } : {});
    };
    const timer = setTimeout(() => done({}), HOOK_INPUT_MS);
    stdin.setEncoding("utf8");
    stdin.on("data", (chunk) => text += chunk);
    stdin.on("end", () => {
      try {
        done(JSON.parse(text));
      } catch {
        done({});
      }
    });
    stdin.on("error", () => done({}));
  });
}
const LAST_WORK_MS = 5e3;
class CliApp {
  #usage = new UsageParser();
  #errors = new ErrorFormatter();
  /** What a command line that failed ends with. */
  failedExitCode(argv) {
    return this.#usage.commandOf(argv) === "call" ? CALL_REFUSED : 1;
  }
  /** Run a command line; `said` is what a session start already has to tell the model. */
  async run(argv, said = []) {
    const asked = this.#usage.parse(argv);
    const command = commandWord(process.env.TEKTU_COMMAND);
    const failed = this.failedExitCode(argv);
    const terminal = this.#listTerminal();
    if (asked.kind === "help")
      return this.#say(this.#usage.helpText(command));
    if (asked.kind === "version")
      return this.#say(`tektu ${CLI_VERSION}`);
    if (asked.kind === "misunderstood" || asked.kind === "list" && terminal === void 0) {
      const problem = asked.kind === "list" ? NO_COMMAND : asked.problem;
      return fail(`${problem}

${this.#usage.helpText(command)}`, failed);
    }
    const address = asked.server ?? process.env.TEKTU_SERVER;
    const harness = asked.harness ?? process.env.TEKTU_HARNESS;
    if (address === void 0) {
      return fail("name the Tektu server with --server or TEKTU_SERVER.", failed);
    }
    const server = this.#parseServerUrl(address);
    if (server === void 0) {
      return fail(`the Tektu server's address is not one of a server: ${address}`, failed);
    }
    if (!isHarnessId(harness)) {
      return fail(`name the harness with --harness or TEKTU_HARNESS: ${HARNESS_CHOICE}.`, failed);
    }
    const stopped = this.#refusable(asked);
    const sandbox = new SandboxGuard(process.env);
    if (stopped !== void 0 && sandbox.wantsProxy()) {
      const ended = sandbox.runThroughProxy(argv);
      if (ended !== void 0)
        return ended;
    }
    const context = await CliContext.create(server, harness, process.env, void 0, sandbox);
    try {
      return await this.#dispatch(asked, context, said, terminal);
    } catch (error) {
      const refusal = stopped === void 0 ? void 0 : this.#errors.commandRefusal(error, {
        server: context.server,
        tektuFolder: context.tektuFolder,
        env: context.env,
        folders: await new Machine(context).folders(),
        sandbox: context.sandbox,
        asked: stopped
      });
      const where = { host: server.host, command: context.command, hook: false, harness };
      return fail(refusal ?? this.#errors.failureText(error, where), failed);
    }
  }
  #say(text) {
    process.stdout.write(`${text}
`);
    return 0;
  }
  /** Its host names folders of Tektu's own, so it is none that leads out of one. */
  #parseServerUrl(address) {
    const url = URL.canParse(address) ? new URL(address) : void 0;
    return url === void 0 || ["", ".", ".."].includes(url.host) ? void 0 : url;
  }
  #refusable(asked) {
    if (asked.kind === "env")
      return asked.action === "list" ? void 0 : `env ${asked.action}`;
    if (asked.kind === "check")
      return void 0;
    if (asked.kind === "call" || asked.kind === "login" || asked.kind === "logout") {
      return asked.kind;
    }
    if (asked.kind === "source")
      return "source read";
    return asked.kind === "command" && asked.command === "sync" ? asked.command : void 0;
  }
  /** The terminal of a person who sees a list in it and types to it; a harness's own is "dumb". */
  #listTerminal() {
    const { env, stdin, stdout } = process;
    const canList = stdin.isTTY && stdout.isTTY && env.TERM !== "dumb";
    return canList ? { input: stdin, output: stdout } : void 0;
  }
  #valueSources() {
    const terminal = process.stdin.isTTY && process.stderr.isTTY;
    return {
      ...terminal ? { terminal: { input: process.stdin, output: process.stderr } } : {},
      stdin: process.stdin
    };
  }
  async #dispatch(asked, context, said, terminal) {
    const syncCommand = new SyncCommand(context, this.#errors);
    const envCommand = new EnvCommand(context, syncCommand);
    const execCommands = new ExecCommands(context, { envCommand });
    if (asked.kind === "list") {
      return new ListCommand(context, syncCommand, this.#errors).show(terminal);
    }
    if (asked.kind === "run")
      return ExecCommands.endAs(await execCommands.runWithValues(asked.argv));
    if (asked.kind === "check")
      return execCommands.check(asked.itemId);
    if (asked.kind === "call")
      return execCommands.call(asked.itemId, asked.input);
    if (asked.kind === "source")
      return execCommands.sourceRead(asked.requestId);
    if (asked.kind === "open") {
      return execCommands.open({
        open: asked.open,
        ...asked.at === void 0 ? {} : { at: asked.at }
      });
    }
    if (asked.kind === "folders") {
      const folders = new FoldersCommand(context, syncCommand);
      if (asked.action === "list")
        return folders.list();
      if (asked.action === "remove")
        return folders.remove(asked.path);
      return folders.add(asked.path, asked.use);
    }
    if (asked.kind === "originals")
      return new SkillsCommand(context).originals(asked);
    if (asked.kind === "share")
      return new SkillsCommand(context).share(asked);
    if (asked.kind === "env") {
      if (asked.action === "list")
        return envCommand.list();
      if (asked.action === "unset")
        return envCommand.unset(asked);
      return envCommand.set(asked, this.#valueSources());
    }
    if (asked.kind === "login")
      return syncCommand.login(asked);
    if (asked.kind === "logout")
      return syncCommand.logout(asked);
    if (asked.command === "status")
      return syncCommand.status();
    if (asked.command === "mcp")
      return this.#serveChat(context);
    if (asked.hook && hasStartHook(context.harnessId)) {
      return this.#hookSync(context.harnessId, context, said);
    }
    const synced = await syncCommand.sync();
    await new SkillsCommand(context).answer();
    return synced;
  }
  /** Serve the harness that started this until it goes, and end with it, whatever still waits. */
  async #serveChat(context) {
    const server = new LocalServer(async (client) => new ChatTools(await this.#contextFor(client, context), this.#errors).offer());
    await server.serve(process.stdin, process.stdout);
    await lastWorkDone(LAST_WORK_MS);
    process.exit(0);
  }
  /** This run as the harness that says it is `client`: one package serves several. */
  async #contextFor(client, context) {
    const harnessId = harnessOfClient(client) ?? context.harnessId;
    if (harnessId === context.harnessId)
      return context;
    const { env, io, sandbox, server } = context;
    return CliContext.create(server, harnessId, startedAs(harnessId, env), io, sandbox);
  }
  /**
   * Session-start hook sync: deliver sync lines and what is on in the chat and its project to the model,
   * and to the person check hints and, once in a chat, why it could not sync. It never stops the chat.
   */
  async #hookSync(harness, context, said) {
    const lines = [...said];
    const hook = { envFile: context.env.CLAUDE_ENV_FILE, notices: [] };
    const told = await hookInput(process.stdin);
    const hookContext = context.with({ print: (line) => lines.push(line) });
    const chatId = await chatIdOf(context, told);
    const [synced, here] = await Promise.allSettled([
      new SyncCommand(hookContext, this.#errors).sync({ hook }),
      new ChatItems(context).told(told),
      this.#noteChat(context, chatId)
    ]);
    const { command, server } = context;
    const whyNot = (error) => this.#errors.failureText(error, { host: server.host, command, hook: true, harness });
    if (synced.status === "rejected") {
      const failure = whyNot(synced.reason);
      const isSignedOut = synced.reason instanceof NotSignedIn;
      const why = isSignedOut ? failure : `Tektu could not sync: ${failure}`;
      lines.push(why);
      if (await this.#toBeTold(hookContext, chatId))
        hook.notices.push(why);
    }
    if (here.status === "fulfilled")
      lines.push(...here.value);
    else if (synced.status === "fulfilled") {
      lines.push(`Tektu cannot tell what is on in this project or chat: ${whyNot(here.reason)}`);
    }
    return answerHook(harness, lines.join("\n"), hook.notices);
  }
  /** Leave this chat's id for the server of a Claude Code that went on with it after `/clear`. */
  async #noteChat(context, chatId) {
    const { env, harnessId, tektuFolder } = context;
    if (harnessId !== "claude-code" || !env.CLAUDE_PID || chatId === void 0)
      return;
    await noteRunningChat(tektuFolder, env.CLAUDE_PID, chatId);
  }
  /** Whether this chat has not said yet that it can't sync; one that can't be remembered says it again. */
  async #toBeTold(context, chatId) {
    if (chatId === void 0)
      return true;
    return context.syncRecord.firstFailureIn(chatId).catch(() => true);
  }
}
export {
  CliApp
};
