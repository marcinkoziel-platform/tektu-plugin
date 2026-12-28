import { _ as _endsWith, d as _gt, e as _gte, f as _includes, g as _length, i as _lowercase, j as _lt, k as _lte, l as _maxLength, m as _maxSize, o as _mime, p as _minLength, q as _minSize, u as _multipleOf, v as _negative, w as _nonnegative, x as _nonpositive, y as _normalize, z as _overwrite, A as _positive, B as _properties, D as _property, E as _regex, F as _size, G as _slugify, H as _startsWith, I as _toLowerCase, J as _toUpperCase, K as _trim, M as _uppercase, N as _schemas, O as _iso, P as assignProp, Q as isPlainObject, R as globalRegistry, S as HARNESS_IDS, T as isPlainRecord, U as CatalogItemIdSchema, n as nodeReaches, V as CLI_PROXY_NODE_FLOOR, W as thisCli, X as rootDirectory, Y as commandAvailable, Z as MachineIdSchema, $ as DEVICE_CODE_GRANT, a0 as TOKEN_EXCHANGE_GRANT, a1 as MACHINE_CLIENT_ID, a2 as SyncPlanSchema, a3 as FILES_ASKED_LIMIT, a4 as FilesReplySchema, a5 as VERSION_WAIT_LIMIT_MS, a6 as MachineVersionSchema, a7 as MachineSkillsReplySchema, a8 as MachineItemsReplySchema, a9 as SyncReportReplySchema, aa as SourceReadToolResponseSchema, ab as PLUGIN_BUILD_HEADER, ac as VariableNameSchema, ad as isHarnessId, ae as refusedVariableName, af as SyncPlanVariableSchema, ag as PrerequisiteProbeSchema, ah as SCOPE_RANK, ai as gitProgram, aj as SOURCE_READ_LIMITS, ak as importerManifests, al as importerEntries, am as importerSkillFiles, an as isMoved, ao as withHome, h as harnessHome, ap as readPluginBuild, aq as PLUGIN_BUILD_FILE, ar as machineHealth, as as movedSkills, t as tektuFolderOf, at as CLI_VERSION, a as spokenNode, au as syncedFolders, av as HARNESS_CHOICE, aw as HOME_VARIABLES, ax as placeOfChat, ay as CHAT_TOOLS, az as skillsFolders, aA as SKILL_TEXT, aB as isProgram, aC as SkillFilesSchema, aD as isLeftBehind, aE as SKILL_FILE_LIMITS, aF as pathIn, aG as mayBeSecret, aH as showInBrowser, aI as machineReadFailureSentence, aJ as projectOf, aK as COMMAND_PLACEHOLDER, aL as MACHINE_SKILL_LIMIT, aM as offerOf, b as hasStartHook, L as LocalServer, aN as startedAs, c as answerHook } from "./shared.mjs";
import { constants, homedir, hostname } from "node:os";
import { relative, isAbsolute, join, resolve, dirname, delimiter, parse, basename } from "node:path";
import { spawnSync, execFile, spawn } from "node:child_process";
import { randomBytes, createHash, randomUUID } from "node:crypto";
import { appendFile, mkdir, writeFile, rm, rename, link, readFile, mkdtemp, stat, open, symlink, access, constants as constants$1, readlink, lstat, rmdir, realpath, readdir, unlink } from "node:fs/promises";
import { promisify, parseArgs } from "node:util";
import { existsSync, readFileSync } from "node:fs";
import { setTimeout as setTimeout$1 } from "node:timers/promises";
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
function detectVersion(schema, defaultTarget) {
  const $schema = schema.$schema;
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
function convertBaseSchema(schema, ctx) {
  if (schema.not !== void 0) {
    if (typeof schema.not === "object" && Object.keys(schema.not).length === 0) {
      return z.never();
    }
    throw new Error("not is not supported in Zod (except { not: {} } for never)");
  }
  if (schema.unevaluatedItems !== void 0) {
    throw new Error("unevaluatedItems is not supported");
  }
  if (schema.unevaluatedProperties !== void 0) {
    throw new Error("unevaluatedProperties is not supported");
  }
  if (schema.if !== void 0 || schema.then !== void 0 || schema.else !== void 0) {
    throw new Error("Conditional schemas (if/then/else) are not supported");
  }
  if (schema.dependentSchemas !== void 0 || schema.dependentRequired !== void 0) {
    throw new Error("dependentSchemas and dependentRequired are not supported");
  }
  if (schema.$ref) {
    const refPath = schema.$ref;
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
  if (schema.enum !== void 0) {
    const enumValues = schema.enum;
    if (ctx.version === "openapi-3.0" && schema.nullable === true && enumValues.length === 1 && enumValues[0] === null) {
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
  if (schema.const !== void 0) {
    return z.literal(schema.const);
  }
  const type = schema.type;
  if (Array.isArray(type)) {
    const typeSchemas = type.map((t) => {
      const typeSchema = { ...schema, type: t };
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
      if (schema.format) {
        const format = schema.format;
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
      if (typeof schema.minLength === "number") {
        stringSchema = stringSchema.min(schema.minLength);
      }
      if (typeof schema.maxLength === "number") {
        stringSchema = stringSchema.max(schema.maxLength);
      }
      if (schema.pattern) {
        stringSchema = stringSchema.regex(new RegExp(schema.pattern));
      }
      zodSchema = stringSchema;
      break;
    }
    case "number":
    case "integer": {
      let numberSchema = type === "integer" ? z.number().int() : z.number();
      if (typeof schema.minimum === "number" && schema.exclusiveMinimum !== true) {
        numberSchema = numberSchema.min(schema.minimum);
      }
      if (typeof schema.maximum === "number" && schema.exclusiveMaximum !== true) {
        numberSchema = numberSchema.max(schema.maximum);
      }
      if (typeof schema.exclusiveMinimum === "number") {
        numberSchema = numberSchema.gt(schema.exclusiveMinimum);
      } else if (schema.exclusiveMinimum === true && typeof schema.minimum === "number") {
        numberSchema = numberSchema.gt(schema.minimum);
      }
      if (typeof schema.exclusiveMaximum === "number") {
        numberSchema = numberSchema.lt(schema.exclusiveMaximum);
      } else if (schema.exclusiveMaximum === true && typeof schema.maximum === "number") {
        numberSchema = numberSchema.lt(schema.maximum);
      }
      if (typeof schema.multipleOf === "number") {
        numberSchema = numberSchema.multipleOf(schema.multipleOf);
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
      const properties = schema.properties || {};
      const requiredSet = new Set(schema.required || []);
      const additionalSchema = typeof schema.additionalProperties === "object" ? convertSchema(schema.additionalProperties, ctx) : void 0;
      for (const [key, propSchema] of Object.entries(properties)) {
        const propZodSchema = convertSchema(propSchema, ctx);
        assignProp(shape, key, requiredSet.has(key) ? propZodSchema : propZodSchema.optional());
      }
      if (schema.patternProperties) {
        const patternProps = schema.patternProperties;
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
        if (schema.additionalProperties === false) {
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
        if (schema.additionalProperties === false) {
          zodSchema = objectSchema.strict();
        } else if (additionalSchema) {
          zodSchema = objectSchema.catchall(additionalSchema);
        } else {
          zodSchema = objectSchema.passthrough();
        }
      }
      const hasKeyGuard = schema.propertyNames !== void 0 && schema.propertyNames !== true;
      const minProperties = typeof schema.minProperties === "number" ? schema.minProperties : void 0;
      const maxProperties = typeof schema.maxProperties === "number" ? schema.maxProperties : void 0;
      if (hasKeyGuard || minProperties !== void 0 || maxProperties !== void 0) {
        let keySchema;
        if (hasKeyGuard) {
          const keyJSONSchema = typeof schema.propertyNames === "object" && schema.propertyNames.type === void 0 ? { type: "string", ...schema.propertyNames } : schema.propertyNames;
          keySchema = convertSchema(keyJSONSchema, ctx);
        }
        zodSchema = checkObjectGuards(zodSchema, { keySchema, minProperties, maxProperties });
      }
      break;
    }
    case "array": {
      const prefixItems = schema.prefixItems;
      const items = schema.items;
      if (prefixItems && Array.isArray(prefixItems)) {
        const minItems = typeof schema.minItems === "number" ? schema.minItems : 0;
        const tupleItems = prefixItems.map((item) => convertSchema(item, ctx));
        const positionalItems = applyMinItems(tupleItems, minItems);
        const rest = !Array.isArray(items) ? getTupleRest(items, ctx) : void 0;
        const tupleSchema = z.tuple(positionalItems);
        zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema;
        if (typeof schema.minItems === "number") {
          zodSchema = zodSchema.check(z.minLength(schema.minItems));
        }
        if (typeof schema.maxItems === "number") {
          zodSchema = zodSchema.check(z.maxLength(schema.maxItems));
        }
      } else if (Array.isArray(items)) {
        const minItems = typeof schema.minItems === "number" ? schema.minItems : 0;
        const tupleItems = items.map((item) => convertSchema(item, ctx));
        const positionalItems = applyMinItems(tupleItems, minItems);
        const rest = getTupleRest(schema.additionalItems, ctx);
        const tupleSchema = z.tuple(positionalItems);
        zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema;
        if (typeof schema.minItems === "number") {
          zodSchema = zodSchema.check(z.minLength(schema.minItems));
        }
        if (typeof schema.maxItems === "number") {
          zodSchema = zodSchema.check(z.maxLength(schema.maxItems));
        }
      } else if (items !== void 0) {
        const element = convertSchema(items, ctx);
        let arraySchema = z.array(element);
        if (typeof schema.minItems === "number") {
          arraySchema = arraySchema.min(schema.minItems);
        }
        if (typeof schema.maxItems === "number") {
          arraySchema = arraySchema.max(schema.maxItems);
        }
        zodSchema = arraySchema;
      } else {
        zodSchema = z.array(z.any());
      }
      if (schema.uniqueItems === true || schema.contains !== void 0) {
        zodSchema = checkArrayGuards(zodSchema, {
          uniqueItems: schema.uniqueItems === true,
          containsSchema: schema.contains !== void 0 ? convertSchema(schema.contains, ctx) : void 0,
          minContains: typeof schema.minContains === "number" ? schema.minContains : void 0,
          maxContains: typeof schema.maxContains === "number" ? schema.maxContains : void 0
        });
      }
      break;
    }
    default:
      throw new Error(`Unsupported type: ${type}`);
  }
  return zodSchema;
}
function convertSchema(schema, ctx) {
  if (typeof schema === "boolean") {
    return schema ? z.any() : z.never();
  }
  let baseSchema = convertBaseSchema(schema, ctx);
  const hasExplicitType = schema.type || schema.enum !== void 0 || schema.const !== void 0;
  if (schema.anyOf && Array.isArray(schema.anyOf)) {
    const options = schema.anyOf.map((s) => convertSchema(s, ctx));
    const anyOfUnion = z.union(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, anyOfUnion) : anyOfUnion;
  }
  if (schema.oneOf && Array.isArray(schema.oneOf)) {
    const options = schema.oneOf.map((s) => convertSchema(s, ctx));
    const oneOfUnion = z.xor(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, oneOfUnion) : oneOfUnion;
  }
  if (schema.allOf && Array.isArray(schema.allOf)) {
    if (schema.allOf.length === 0) {
      baseSchema = hasExplicitType ? baseSchema : z.any();
    } else {
      let result = hasExplicitType ? baseSchema : convertSchema(schema.allOf[0], ctx);
      const startIdx = hasExplicitType ? 0 : 1;
      for (let i = startIdx; i < schema.allOf.length; i++) {
        result = z.intersection(result, convertSchema(schema.allOf[i], ctx));
      }
      baseSchema = result;
    }
  }
  if (schema.nullable === true && ctx.version === "openapi-3.0") {
    baseSchema = z.nullable(baseSchema);
  }
  if (schema.readOnly === true) {
    baseSchema = z.readonly(baseSchema);
  }
  if (schema.default !== void 0) {
    baseSchema = baseSchema.default(schema.default);
  }
  const extraMeta = {};
  const coreMetadataKeys = ["$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor"];
  for (const key of coreMetadataKeys) {
    if (key in schema) {
      extraMeta[key] = schema[key];
    }
  }
  const contentMetadataKeys = ["contentEncoding", "contentMediaType", "contentSchema"];
  for (const key of contentMetadataKeys) {
    if (key in schema) {
      extraMeta[key] = schema[key];
    }
  }
  if (schema.type === "object" && schema.$ref === void 0) {
    if (schema.propertyNames !== void 0 && !containsRef(schema.propertyNames)) {
      extraMeta.propertyNames = schema.propertyNames;
    }
    for (const key of ["minProperties", "maxProperties"]) {
      if (schema[key] !== void 0)
        extraMeta[key] = schema[key];
    }
  }
  if (schema.type === "array" && schema.$ref === void 0) {
    if (schema.contains !== void 0 && !containsRef(schema.contains)) {
      extraMeta.contains = schema.contains;
    }
    for (const key of ["uniqueItems", "minContains", "maxContains"]) {
      if (schema[key] !== void 0)
        extraMeta[key] = schema[key];
    }
  }
  for (const key of Object.keys(schema)) {
    if (!RECOGNIZED_KEYS.has(key)) {
      assignProp(extraMeta, key, schema[key]);
    }
  }
  if (Object.keys(extraMeta).length > 0) {
    ctx.registry.add(baseSchema, extraMeta);
  }
  if (schema.description) {
    baseSchema = baseSchema.describe(schema.description);
  }
  return baseSchema;
}
function fromJSONSchema(schema, params) {
  if (typeof schema === "boolean") {
    return schema ? z.any() : z.never();
  }
  let normalized;
  try {
    normalized = JSON.parse(JSON.stringify(schema));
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
const HARNESSES = {
  "claude-code": {
    name: "Claude Code",
    clientNames: ["claude-code", "claude", "claude-ai"],
    updatePlugin: "In a terminal, run `claude plugin marketplace update tektu`, then `claude plugin update tektu@tektu`.",
    commandPrefix: "/tektu:",
    confirmsSessions: true
  },
  codex: {
    name: "Codex",
    clientNames: ["codex", "codex-cli", "openai-codex", "codex-mcp-client"],
    updatePlugin: "In a terminal, run `codex plugin marketplace upgrade tektu`.",
    commandPrefix: "$tektu:",
    confirmsSessions: true
  },
  copilot: {
    name: "GitHub Copilot",
    clientNames: ["copilot-cli"],
    updatePlugin: "In a terminal, run `copilot plugin update tektu@tektu`.",
    commandPrefix: "/tektu:"
  },
  cursor: {
    name: "Cursor",
    clientNames: ["cursor"],
    updatePlugin: "Install Tektu's plugin again, as you did the first time.",
    commandPrefix: "/",
    partly: true
  },
  antigravity: {
    name: "Antigravity",
    clientNames: ["antigravity-client"],
    updatePlugin: "Install Tektu's plugin again, as you did the first time.",
    commandPrefix: "/tektu:",
    partly: true
  },
  opencode: {
    name: "OpenCode",
    clientNames: ["opencode"],
    updatePlugin: "In a terminal, run `opencode plugin update`.",
    commandPrefix: "/tektu:"
  }
};
function harnessOfClient(clientName) {
  const named = clientName?.trim().toLowerCase() ?? "";
  return HARNESS_IDS.find((id) => HARNESSES[id].clientNames.includes(named));
}
function harnessName(harness) {
  return HARNESSES[harness].name;
}
function pluginUpdate(harness) {
  return HARNESSES[harness].updatePlugin;
}
function openCommand(harness) {
  return `${HARNESSES[harness].commandPrefix}open`;
}
function shareCommand(harness) {
  return `${HARNESSES[harness].commandPrefix}share`;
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
function auditJsonSchema(schema, pointer = "") {
  if (typeof schema === "boolean")
    return;
  if (!isPlainRecord(schema)) {
    throw new JsonSchemaCompileError("Schema must be an object or a boolean", pointer);
  }
  for (const [keyword, value] of Object.entries(schema)) {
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
function jsonObjectSchemaToZod(schema) {
  if (!isPlainRecord(schema)) {
    throw new JsonSchemaCompileError("Schema must be an object", "");
  }
  if (schema.type !== "object") {
    throw new JsonSchemaCompileError(`Root schema must be type "object", found ${JSON.stringify(schema.type)}`, "/type");
  }
  auditJsonSchema(schema);
  try {
    return fromJSONSchema(schema, {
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
  if (item !== void 0)
    return { itemId: item };
  const profile = openAtProfile(profileId);
  return profile === void 0 ? void 0 : { profileId: profile };
}
const openAtFragment = (at) => new URLSearchParams("itemId" in at ? { item: at.itemId } : { profile: at.profileId }).toString();
const QUIET_PROXY = "--disable-warning=UNDICI-EHPA";
const RUN_AGAIN_OUTSIDE = "Run this command again outside the sandbox: Claude Code asks you first.";
function errnoOf(error) {
  return error instanceof Error && typeof error.code === "string" ? error : void 0;
}
function refusedCall(error) {
  return error.code === "EPERM" || error.code === "EACCES";
}
function within(folder, path) {
  const inside = relative(folder, path);
  return !inside.startsWith("..") && !isAbsolute(inside);
}
function spoken(path, env) {
  const home = env.HOME ?? homedir();
  const inside = relative(home, path);
  return inside === "" || inside.startsWith("..") || isAbsolute(inside) ? path : `~/${inside}`;
}
function listed(items) {
  if (items.length <= 1)
    return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items.at(-1) ?? ""}`;
}
function sandboxSettings(who, needs) {
  const folders = listed(needs.folders.map((folder) => `\`${folder}\``));
  return `If your Claude Code settings keep every command in the sandbox, ${who} needs these in them: ${folders} in \`sandbox.filesystem.allowWrite\`, and \`${needs.domain}\` in \`sandbox.network.allowedDomains\`.`;
}
class SandboxGuard {
  env;
  nodeVersion;
  constructor(env, nodeVersion = process.versions.node) {
    this.env = env;
    this.nodeVersion = nodeVersion;
  }
  /** Whether a command runs in Claude Code's sandbox (`SANDBOX_RUNTIME=1`). */
  inClaudeCode() {
    return this.env.SANDBOX_RUNTIME === "1";
  }
  /** Whether a command runs in Codex's macOS Seatbelt sandbox (`CODEX_SANDBOX=seatbelt`). */
  inCodex() {
    return this.env.CODEX_SANDBOX === "seatbelt";
  }
  /** Whether a command runs inside either Claude Code's or Codex's sandbox. */
  isSandboxed() {
    return this.inClaudeCode() || this.inCodex();
  }
  /** Whether network access requires Claude Code's sandbox proxy. */
  behindProxy() {
    return this.inClaudeCode() && (this.env.HTTPS_PROXY !== void 0 || this.env.HTTP_PROXY !== void 0);
  }
  /** Whether a proxy is the only way out, and this Node.js is too old to take it. */
  shutIn() {
    return this.behindProxy() && !nodeReaches(this.nodeVersion, CLI_PROXY_NODE_FLOOR);
  }
  /** Whether this run should relaunch itself once through the sandbox's proxy. */
  wantsProxy() {
    return this.behindProxy() && !this.shutIn() && this.env.NODE_USE_ENV_PROXY !== "1";
  }
  /** This run's environment, with Node told to use the proxy without experimental warnings. */
  proxiedEnvironment() {
    const options = this.env.NODE_OPTIONS?.trim() ?? "";
    return {
      ...this.env,
      NODE_USE_ENV_PROXY: "1",
      NODE_OPTIONS: options === "" ? QUIET_PROXY : `${options} ${QUIET_PROXY}`
    };
  }
  /**
   * Relaunch this command through the sandbox's proxy with inherited stdio.
   * Returns `undefined` if the subprocess could not be started.
   */
  runThroughProxy(argv) {
    const cli = thisCli();
    const ran = spawnSync(cli.file, [...cli.args, ...argv], {
      stdio: "inherit",
      env: this.proxiedEnvironment()
    });
    if (ran.error !== void 0)
      return void 0;
    if (ran.signal !== null)
      return 128 + (constants.signals[ran.signal] ?? 0);
    return ran.status ?? 1;
  }
  /** Format `path` with `~` relative to this environment's home folder. */
  spokenPath(path) {
    return spoken(path, this.env);
  }
}
function commandWord(path, platform = process.platform) {
  if (path === void 0 || path === "")
    return "tektu";
  if (platform === "win32")
    return `node "${path.replaceAll("\\", "/")}"`;
  return /^[A-Za-z0-9_./+-]+$/.test(path) ? path : `'${path.replaceAll("'", `'\\''`)}'`;
}
function contentHash(content) {
  return `sha256:${createHash("sha256").update(content).digest("hex")}`;
}
async function writeAtomically(path, content, mode = 420) {
  await mkdir(dirname(path), { recursive: true, mode: 493 });
  const temporary = join(dirname(path), `.tektu-tmp-${randomBytes(6).toString("hex")}`);
  try {
    await writeFile(temporary, content, { encoding: "utf8", mode, flag: "wx" });
    await rename(temporary, path);
  } catch (error) {
    await rm(temporary, { force: true });
    throw error;
  }
}
async function ensureWritable(folder) {
  await mkdir(folder, { recursive: true, mode: 493 });
  const probe = join(folder, `.tektu-tmp-${randomBytes(6).toString("hex")}`);
  await writeFile(probe, "", { mode: 384, flag: "wx" });
  await rm(probe, { force: true });
}
async function writeIfAbsent(path, content, mode = 420) {
  await mkdir(dirname(path), { recursive: true, mode: 493 });
  const temporary = join(dirname(path), `.tektu-tmp-${randomBytes(6).toString("hex")}`);
  try {
    await writeFile(temporary, content, { encoding: "utf8", mode, flag: "wx" });
    await link(temporary, path);
    return true;
  } catch (error) {
    if (error.code === "EEXIST")
      return false;
    throw error;
  } finally {
    await rm(temporary, { force: true });
  }
}
function shellQuoted(value) {
  return `'${value.replaceAll("'", `'\\''`)}'`;
}
function asCommand(path, env) {
  const short = spoken(path, env);
  if (/^[\w./~:-]+$/u.test(short))
    return short;
  return `'${path.replaceAll("'", `'\\''`)}'`;
}
class HarnessLayout {
  server;
  harnessId;
  tektuFolder;
  env;
  /** What starts this harness's own CLI, for a model to run: a chat of another one has other values. */
  command;
  platform;
  constructor(target) {
    this.server = target.server;
    this.harnessId = target.harnessId;
    this.tektuFolder = target.tektuFolder;
    this.env = target.env;
    this.platform = target.platform ?? process.platform;
    this.command = commandWord(target.env.TEKTU_COMMAND, this.platform);
  }
  /** Export lines for a chat's environment file: one per variable, never a secret. */
  static exportLines(applied) {
    return applied.flatMap((value) => value.from === "variable" ? [`export ${value.name}=${shellQuoted(value.value)}
`] : []).join("");
  }
  /** The command words that start this CLI: the plugin wrapper or node + script. */
  static thisCliCommand(env, argv = process.argv) {
    if (env.TEKTU_COMMAND !== void 0 && env.TEKTU_COMMAND !== "") {
      return commandWord(env.TEKTU_COMMAND);
    }
    return [argv[0] ?? process.execPath, argv[1] ?? ""].map((word) => commandWord(word)).join(" ");
  }
  rootDirectory(rootId) {
    return rootDirectory(this.harnessId, rootId, this.env);
  }
  /** Path of a harness's launcher for this server: `~/.tektu/bin/<host>/<harness>/tektu`. */
  launcherPath(harnessId = this.harnessId) {
    return join(this.tektuFolder, "bin", this.server.host, harnessId, "tektu");
  }
  /** The launcher script contents wrapping `command`. */
  launcherScript(command = HarnessLayout.thisCliCommand(this.env)) {
    return [
      "#!/bin/sh",
      `: "\${TEKTU_SERVER:=${this.server.href}}"`,
      `: "\${TEKTU_HARNESS:=${this.harnessId}}"`,
      `: "\${TEKTU_HOME:=${this.tektuFolder}}"`,
      "export TEKTU_SERVER TEKTU_HARNESS TEKTU_HOME",
      `exec ${command} "$@"`,
      ""
    ].join("\n");
  }
  /** Write or update the launcher script for this installation; Windows would not run one. */
  async keepLauncher() {
    if (this.platform === "win32")
      return;
    await writeAtomically(this.launcherPath(), this.launcherScript(), 493);
  }
  /**
   * Rewrite server-named `~/.tektu/bin/...` launcher references when `TEKTU_HOME`
   * is custom, and on Windows, where an entry names this CLI instead.
   */
  withThisMachinesLauncher(files) {
    const windows = this.platform === "win32";
    const home = join(this.env.HOME ?? homedir(), ".tektu");
    if (!windows && resolve(this.tektuFolder) === resolve(home))
      return [...files];
    const named = `~/.tektu/bin/${this.server.host}/${this.harnessId}/tektu`;
    const here = windows ? this.command : asCommand(this.launcherPath(), this.env);
    return files.map((file) => {
      if (!file.content.includes(named))
        return file;
      const content = file.content.replaceAll(named, () => here);
      return { ...file, content, contentHash: contentHash(content) };
    });
  }
  /** Append applied variables to Claude Code's session env file; returns whether one was provided. */
  async deliverToChat(envFile, applied) {
    if (this.harnessId !== "claude-code" || envFile === void 0 || envFile === "")
      return false;
    const lines = HarnessLayout.exportLines(applied);
    if (lines !== "")
      await appendFile(envFile, lines, "utf8");
    return true;
  }
  /** Lines telling the model how applied variables and secrets reach commands in this harness. */
  deliveryLines(applied, inChatCommands) {
    if (applied.length === 0)
      return [];
    const run2 = `\`${this.command} run -- <command>\``;
    const variables = applied.filter((v) => v.from === "variable").map((v) => v.name);
    const secrets = applied.filter((v) => v.from === "secret").map((v) => v.name);
    if (!inChatCommands) {
      const why = this.harnessId !== "claude-code" ? `: ${harnessName(this.harnessId)} does not give them to commands itself` : "";
      return [
        `A command that needs Tektu's ${listed(applied.map((v) => v.name))} gets ${applied.length === 1 ? "it" : "them"} only when it runs as ${run2}${why}.`
      ];
    }
    const lines = [];
    if (variables.length > 0) {
      lines.push(`Tektu's ${variables.length === 1 ? "variable" : "variables"} ${listed(variables)} ${variables.length === 1 ? "is" : "are"} set in every command of this chat.`);
    }
    if (secrets.length > 0) {
      lines.push(`A command that needs the ${secrets.length === 1 ? "secret" : "secrets"} ${listed(secrets)} gets ${secrets.length === 1 ? "it" : "them"} only when it runs as ${run2}.`);
    }
    return lines;
  }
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
    const asked = { after, waitMs: VERSION_WAIT_LIMIT_MS, accepts: ["skills"] };
    const timeoutMs = VERSION_WAIT_LIMIT_MS + this.defaultTimeoutMs;
    const raw = await this.#postJson("/api/cli/sync/version", accessToken, asked, timeoutMs);
    const parsed = MachineVersionSchema.safeParse(raw);
    if (!parsed.success)
      throw new UnreadableReply("answer", { cause: parsed.error });
    return parsed.data;
  }
  /** Say which skills the person has here, or send one they chose (`POST /api/cli/skills`). */
  async skills(accessToken, said) {
    const raw = await this.#postJson("/api/cli/skills", accessToken, said, FILES_TIMEOUT_MS);
    const parsed = MachineSkillsReplySchema.safeParse(raw);
    if (!parsed.success)
      throw new UnreadableReply("answer", { cause: parsed.error });
    return parsed.data;
  }
  /** The items of the active Profile, after one was turned on or off (`POST /api/cli/items`). */
  async items(accessToken, call) {
    const raw = await this.#postJson("/api/cli/items", accessToken, call, this.defaultTimeoutMs);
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
    const met = results.every((result) => result.reasonCode === "satisfied");
    return [
      `${EnvironmentResolver.itemLabel(first)} ${met ? "is met on this machine." : "is not met on this machine yet:"}`,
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
    const finding = probeFindingText(check.probe, result.reasonCode, result.httpStatus);
    const line = `- ${EnvironmentResolver.itemLabel(check)}: ${finding}`;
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
class HarnessHomes {
  target;
  constructor(target) {
    this.target = target;
  }
  /** Keep where the harness this runs in has its folder; only its own hook surely knows. */
  async keep(harnessId) {
    const home = this.#homeNow(harnessId);
    if (await this.#kept(harnessId) === home)
      return;
    await writeAtomically(this.#path(harnessId), `${home}
`, 384);
  }
  /** Keep where a variable moves these, unless they said it themselves: their files go there now. */
  async keepMoved(harnesses) {
    for (const harnessId of harnesses) {
      if (!isMoved(harnessId, this.target.env))
        continue;
      await writeIfAbsent(this.#path(harnessId), `${this.#homeNow(harnessId)}
`, 384);
    }
  }
  /** The environment as the harness itself last had it, as far as its folder goes. */
  async envOf(harnessId) {
    const home = await this.#kept(harnessId);
    return home === void 0 ? this.target.env : withHome(harnessId, this.target.env, home);
  }
  /** The harnesses on this machine: each whose own folder is there, and the one this runs in. */
  async here(running) {
    const here = await Promise.all(HARNESS_IDS.map(async (id) => id === running || await this.#isHere(id)));
    return HARNESS_IDS.filter((_id, at) => here[at]);
  }
  async #isHere(harnessId) {
    return stat(harnessHome(harnessId, await this.envOf(harnessId))).then((found) => found.isDirectory(), () => false);
  }
  /** Where this run finds its folder. A variable may say that from the folder a chat is in. */
  #homeNow(harnessId) {
    return resolve(harnessHome(harnessId, this.target.env));
  }
  #path(harnessId) {
    return join(this.target.tektuFolder, "homes", harnessId);
  }
  async #kept(harnessId) {
    try {
      return (await readFile(this.#path(harnessId), "utf8")).trim();
    } catch (error) {
      if (errnoOf(error)?.code === "ENOENT")
        return void 0;
      throw error;
    }
  }
}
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
    const { harnessId, machineLabel, tektuFolder } = this.target;
    return {
      label: machineLabel,
      machineId: await machineId(tektuFolder),
      harnesses: await new HarnessHomes(this.target).here(harnessId)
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
      const runs = await access(file, constants$1.X_OK).then(() => true, () => false);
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
  folder;
  /** The files that a plan has the text of: all that a CLI older than {@link folderFiles} knows. */
  texts;
  /** The other files in skills' folders, apart: an older CLI takes away what its plan does not name. */
  folderFiles;
  /**
   * The same two of a folder that was the harness's before. An older CLI on the machine still writes
   * there, and knows no other lists.
   */
  former;
  /** Held by the one CLI that changes this harness's files. */
  lock;
  constructor(folder, harnessId, hasMoved = false) {
    this.folder = folder;
    const list = (name) => new FileList(join(folder, `${name}.json`), harnessId);
    const [texts, folderFiles] = [list(harnessId), list(`${harnessId}.folders`)];
    this.texts = hasMoved ? list(`${harnessId}.own`) : texts;
    this.folderFiles = hasMoved ? list(`${harnessId}.own.folders`) : folderFiles;
    this.former = hasMoved ? [
      { from: folderFiles, to: this.folderFiles },
      { from: texts, to: this.texts }
    ] : [];
    this.lock = join(folder, `${harnessId}.json.lock`);
  }
  async read() {
    const { inFolders, texts } = await this.#lists();
    return [...texts, ...inFolders];
  }
  /**
   * What is in each list. A file in both is as the texts say: an older CLI knows no other list, and
   * wrote it last.
   */
  async #lists() {
    const texts = await this.texts.read();
    const [, inFolders] = parted(await this.folderFiles.read(), texts);
    return { texts, inFolders };
  }
  /**
   * Have each file in the list that `plan` has it in. What Tektu wrote in a skill's folder may be
   * the skill's own file from now on, or the other way round.
   */
  async follow({ files, folderFiles = [] }) {
    const { inFolders, texts } = await this.#lists();
    const [toFolders, staying] = parted(texts, folderFiles);
    const [toTexts, left] = parted(inFolders, files);
    if (toFolders.length + toTexts.length === 0)
      return;
    await this.texts.save([...texts, ...toTexts]);
    await this.folderFiles.save([...left, ...toFolders]);
    await this.texts.save([...staying, ...toTexts]);
  }
}
function parted(entries, places) {
  const named = new Set(places.map(fileKey));
  const isNamed = (entry) => named.has(fileKey(entry));
  return [entries.filter(isNamed), entries.filter((entry) => !isNamed(entry))];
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
  manifest;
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
    this.manifest = new HarnessManifest(join(this.tektuFolder, "manifests", this.server.host), this.harnessId, movedSkills(this.harnessId, this.env) !== void 0);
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
      ...syncs2 ? where.harnesses.flatMap((id) => syncedFolders(id, where.env)) : []
    ].map((folder) => spoken(folder, where.env));
    const again = where.asked === "sync" ? `${RUN_AGAIN_OUTSIDE} A new chat syncs as well, as it starts.` : RUN_AGAIN_OUTSIDE;
    return `${again} ${sandboxSettings(`\`tektu ${where.asked}\``, { folders, domain: where.server.hostname })}`;
  }
  #refusedAction(error, where) {
    const errno = errnoOf(error);
    if (errno === void 0 || !refusedCall(errno) || errno.path === void 0)
      return void 0;
    const { path } = errno;
    const synced = where.harnesses.flatMap((id) => syncedFolders(id, where.env).map((folder2) => ({
      folder: folder2,
      holds: `where Tektu puts what it syncs for ${harnessName(id)}`
    })));
    const folder = within(where.tektuFolder, path) ? {
      folder: where.tektuFolder,
      holds: `where Tektu keeps ${KEPT_UNDER_TEKTU_FOLDER[where.asked]}`
    } : synced.find(({ folder: its }) => within(its, path));
    return folder === void 0 ? void 0 : { what: `write \`${spoken(folder.folder, where.env)}\``, why: folder.holds, errno };
  }
}
const COMMANDS = [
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
  help: { type: "boolean", short: "h" },
  version: { type: "boolean" }
};
const NO_COMMAND = "no command was given.";
const misunderstood = (problem) => ({ kind: "misunderstood", problem });
const isCommand = (word) => COMMANDS.includes(word);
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
    if (extra !== void 0)
      return misunderstood(`did not understand \`${extra}\`.`);
    if (given.has("stdin"))
      return misunderstood("`--stdin` goes with `env set`.");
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
      "active Profile or, without an account, your own skills in every harness on this machine.",
      "",
      "Commands:",
      "  sync                  Bring every harness on this machine up to date with your active",
      "                        Profile.",
      "  login                 Sign this machine in, once for every harness on it: it opens a page",
      "                        in your browser, waits while you continue there, then syncs.",
      "  status                Say whether this machine is signed in, and for each harness how it",
      "                        stands and how many files Tektu holds. Changes nothing and needs no",
      "                        network.",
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
      "  originals             The skills of yours that Tektu put aside when you brought them in,",
      "                        and where they are. originals restore puts them back.",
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
  const absolute = resolve(rootDir, ...segments);
  if (relative(rootDir, absolute).startsWith("..")) {
    throw new Error(`refusing a path that leaves its folder: ${path}`);
  }
  return absolute;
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
  /** Move folders away from where harnesses find them: all of them, or none where one cannot be. */
  putAside(folders, now = /* @__PURE__ */ new Date()) {
    return this.#alone(async () => {
      const top = await this.#newFolder(now);
      const moves = folders.map((from) => ({ from, to: join(top, this.#shortened(from)) }));
      const before = await this.#listed();
      await this.#save([...before, ...moves]);
      const moved = [];
      try {
        for (const each of moves) {
          await move(each.from, each.to);
          moved.push(each);
        }
      } catch (error) {
        for (const { from, to } of moved)
          await move(to, from);
        await this.#save(before);
        throw error;
      }
    });
  }
  /** Those that are put aside now. */
  async all() {
    const listed2 = await this.#listed();
    const gone = await Promise.all(listed2.map(({ to }) => isFree$1(to)));
    return listed2.filter((_each, at) => !gone[at]);
  }
  /** Put each back where it was, but for those with something else in their place by now. */
  putBack() {
    return this.#alone(async () => {
      const back = [];
      const left = [];
      for (const original of await this.all()) {
        const { from, to } = original;
        try {
          if (await isFree$1(from)) {
            await move(to, from);
            back.push(original);
          } else
            left.push({ original, why: "taken" });
        } catch (error) {
          left.push({ original, why: error });
        }
      }
      await this.#save(left.map(({ original }) => original));
      return { back, left };
    });
  }
  /** A folder of its own for what is put aside now, whatever else is at the same second. */
  async #newFolder(now) {
    const day = now.toISOString().slice(0, 19).replaceAll(":", "-");
    for (let nth = 1; ; nth += 1) {
      const folder = join(this.#folder, nth === 1 ? day : `${day}-${String(nth)}`);
      if (await isFree$1(folder))
        return folder;
    }
  }
  /** Its path from the person's home, or from the top of its disk. */
  #shortened(folder) {
    const inHome = relative(this.target.env.HOME ?? homedir(), folder);
    const isInHome = !inHome.startsWith("..") && !isAbsolute(inHome);
    return isInHome ? inHome : folder.slice(parse(folder).root.length);
  }
  #alone(work) {
    return alone(`${this.#list}.lock`, work);
  }
  async #listed() {
    try {
      return JSON.parse(await readFile(this.#list, "utf8"));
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
async function move(from, to) {
  await mkdir(dirname(to), { recursive: true });
  await rename(from, to);
}
const isFree$1 = (path) => lstat(path).then(() => false, (error) => ["ENOENT", "ENOTDIR"].includes(errnoOf(error)?.code ?? ""));
const isPut = (step) => step.kind === "write" || step.kind === "replace";
const isAsPlanned = (file, found, entry) => found.hash === file.contentHash && (file.executable === true ? found.executable !== false : found.executable !== true || entry?.executable !== true);
const mayBeOurs = (file, found) => isAsPlanned(file, found) && (file.executable === true || found.executable !== true);
function reconcile(plan, manifest, foundAt, takesTektus = /* @__PURE__ */ new Set()) {
  const known = new Map(manifest.map((entry) => [fileKey(entry), entry]));
  const planned = new Set(plan.map(fileKey));
  const steps = [];
  for (const file of plan) {
    const was = foundAt(fileKey(file));
    if (!isTektuOwned(file) || was.kind === "link") {
      steps.push({ kind: "conflict", file, reason: "foreign" });
    } else if (was.kind !== "file") {
      steps.push({ kind: "write", file, was: NOTHING$1 });
    } else {
      const entry = known.get(fileKey(file));
      if (entry !== void 0 && !isAsWritten(entry, was.hash)) {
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
    const was = foundAt(fileKey(entry));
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
async function filesToFetch(plan, { manifest, rootDirectory: rootDirectory2, takesTektus }) {
  const { steps } = await stepsToward(plan, manifest, foldersOf(rootDirectory2), takesTektus);
  return steps.filter(isPut).flatMap(({ file }) => file.content === void 0 ? [file.contentHash] : []);
}
async function applyPlan(plan, { bytes, manifest, putAside, rootDirectory: rootDirectory2, still, takesTektus }) {
  for (const file of plan) {
    if (file.content !== void 0 && contentHash(file.content) !== file.contentHash) {
      throw new Error(`the plan's ${fileKey(file)} does not match its hash; nothing was written`);
    }
  }
  const folders = foldersOf(rootDirectory2);
  const { entries, steps } = await stepsToward(plan, manifest, folders, takesTektus);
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
  const files = plan.filter((file) => !left.has(fileKey(file))).map(({ root, path, contentHash: hash }) => ({ root, path, contentHash: hash }));
  const planned = new Map(plan.map((file) => [fileKey(file), file]));
  const kept = [...entries].flatMap(([key, entry]) => left.get(key) === "edited" || left.has(key) && !planned.has(key) ? [entry] : []);
  const held = files.map((file) => {
    const { executable, itemId } = planned.get(fileKey(file));
    return { ...file, itemId, executable };
  });
  await still();
  await manifest.save([...held, ...kept]);
  return { files, conflicts, putAside: theirs, ...counts };
}
async function stepsToward(plan, manifest, folders, takesTektus) {
  const before = await respelled(await manifest.read(), plan, folders);
  const places = [...plan, ...before];
  const found = await inTurn(places, (place) => lookAt(folders(place), place.path));
  const foundAt = new Map(places.map((place, at) => [fileKey(place), found[at]]));
  return {
    entries: new Map(before.map((entry) => [fileKey(entry), entry])),
    steps: reconcile(plan, before, (key) => foundAt.get(key) ?? NOTHING$1, takesTektus)
  };
}
const foldersOf = (rootDirectory2) => ({ root }) => {
  const folder = rootDirectory2(root);
  if (folder === void 0)
    throw new Error(`this harness has no folder named ${root}`);
  return folder;
};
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
const chosenAs = ({ edits = [] }, which) => new Set(edits.filter(({ choice }) => choice === which).map(({ itemId }) => itemId));
function pathOnDisk(machine, { path, root }) {
  const folder = rootDirectory(machine.harnessId, root, machine.env);
  return join(folder ?? root, ...path.split("/"));
}
function conflictLine(machine, plan, conflict) {
  const file = pathOnDisk(machine, conflict);
  if (conflict.reason === "foreign")
    return `Left ${file} alone: Tektu did not write it.`;
  const planned = [...plan.files, ...plan.folderFiles ?? []].some(({ itemId }) => itemId === conflict.itemId);
  return `Kept your edit to ${file}; Tektu will not change it. ` + (planned ? `Which stays, yours or Tektu's? \`${machine.command} open --item ${conflict.itemId}\` asks.` : "Your Profile no longer has its item, so the file is yours to keep or delete.");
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
const TURNS = 5;
function wholeItems({ files, folderFiles = [] }, { conflicts }) {
  const left = new Set(conflicts.map(fileKey));
  const planned = [...files, ...folderFiles];
  const broken = new Set(planned.filter((file) => left.has(fileKey(file))).map(itemOf));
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
    const known = (root) => this.context.layout.rootDirectory(root) !== void 0;
    const { files, folderFiles = [] } = plan.data;
    if (![...files, ...folderFiles].every((file) => known(file.root))) {
      throw new UnreadableReply("plan");
    }
    return plan.data;
  }
  /** Execute one complete sync cycle for this harness. */
  async sync({ effects, folderFiles, hook, syncedBy }) {
    await this.context.syncRecord.tried();
    const { plan, files } = await this.#bring(folderFiles);
    const secrets = await keptSecrets(this.context);
    const applied = EnvironmentResolver.applying(plan.variables ?? [], secrets);
    const checks = plan.checks ?? [];
    const results = await EnvironmentResolver.runChecks(checks, effects, await this.context.envResolver.suppliedFor(checks, applied));
    const inChat = hook !== void 0 && await this.context.layout.deliverToChat(hook.envFile, applied);
    const ran = { plan, files, results, secrets };
    const report = { ...await this.#reportOf(ran), ...syncedBy && { syncedBy } };
    const { outdatedPluginSince } = await this.context.signIn.use((access2) => this.context.api.syncReport(access2, report));
    await this.context.syncRecord.synced(files.conflicts.length, outdatedPluginSince);
    const kept = chosenAs(plan, "mine");
    return {
      harnessId: this.context.harnessId,
      written: files.written,
      deleted: files.deleted,
      whole: wholeItems(plan, files),
      conflicts: files.conflicts.filter(({ itemId, reason }) => reason === "foreign" || !kept.has(itemId)).map((conflict) => conflictLine(this.context, plan, conflict)),
      putAside: files.putAside.map((file) => pathOnDisk(this.context, file)),
      delivered: this.context.layout.deliveryLines(applied, inChat),
      hints: EnvironmentResolver.checkLines(checks, results, this.context.command)
    };
  }
  /**
   * Take away what was synced for this harness, and what is kept here to sync it. The files that
   * stay are named: a person changed them.
   */
  async clean() {
    const { envResolver, layout, manifest, syncRecord } = this.context;
    const isNew = await stat(manifest.folder).then(() => false, (error) => {
      if (errnoOf(error)?.code === "ENOENT")
        return true;
      throw error;
    });
    if (isNew) {
      await rm(layout.launcherPath(), { force: true });
      return [];
    }
    return alone(manifest.lock, async (still) => {
      await this.#leaveFormerFolder(still);
      const { conflicts } = await this.#apply({ files: [] }, /* @__PURE__ */ new Map(), still);
      const kept = [layout.launcherPath(), envResolver.variablesPath(), envResolver.checksPath()];
      for (const path of kept)
        await rm(path, { force: true });
      await syncRecord.forget();
      return conflicts.map((conflict) => pathOnDisk(this.context, conflict));
    });
  }
  /** Bring this harness to its plan, with what its chats need of it, while no other CLI does. */
  async #bring(folderFiles) {
    let bytes = /* @__PURE__ */ new Map();
    for (let turns = 1; turns <= TURNS; turns += 1) {
      const turn = await alone(this.context.manifest.lock, (still) => this.#turn(bytes, still));
      if (turn.lacking === void 0)
        return turn;
      bytes = await folderFiles.bytesOf(turn.lacking);
    }
    throw new Error("your skills kept changing while Tektu synced; the next sync goes on");
  }
  /**
   * One try, which changes nothing where the bytes of files are still `lacking`. It asks for the
   * plan itself, so that no older one takes the place of a newer one, nor comes after a sign-out.
   */
  async #turn(bytes, still) {
    const { envResolver, layout, manifest } = this.context;
    const plan = await this.plan();
    await this.#leaveFormerFolder(still);
    await manifest.follow(plan);
    const needed = await filesToFetch(plan.folderFiles ?? [], this.#where(manifest.folderFiles, plan));
    const lacking = needed.filter((hash) => !bytes.has(hash));
    if (lacking.length > 0)
      return { lacking };
    const files = await this.#apply(plan, bytes, still);
    await envResolver.keepVariables(plan);
    await envResolver.keepChecks(plan);
    await layout.keepLauncher();
    return { plan, files };
  }
  /** Have the files of a harness whose folder was another one before in the one it has now. */
  async #leaveFormerFolder(still) {
    const { env, harnessId, manifest } = this.context;
    const folders = movedSkills(harnessId, env);
    if (folders === void 0)
      return;
    for (const lists of manifest.former)
      await moveFiles(lists, folders, still);
  }
  /** A skill's own files first: once a harness finds its SKILL.md, what that names is there. */
  async #apply(plan, bytes, still) {
    const { layout, manifest } = this.context;
    const originals = new Originals(this.context);
    const how = { bytes, still, putAside: (paths) => originals.putAside(paths) };
    const inFolders = await applyPlan(plan.folderFiles ?? [], {
      ...this.#where(manifest.folderFiles, plan),
      ...how
    });
    const texts = await applyPlan(layout.withThisMachinesLauncher(plan.files), {
      ...this.#where(manifest.texts, plan),
      ...how
    });
    return {
      files: [...inFolders.files, ...texts.files],
      conflicts: [...inFolders.conflicts, ...texts.conflicts],
      putAside: [...inFolders.putAside, ...texts.putAside],
      written: inFolders.written + texts.written,
      deleted: inFolders.deleted + texts.deleted
    };
  }
  #where(manifest, plan) {
    const rootDirectory2 = (rootId) => this.context.layout.rootDirectory(rootId);
    return { manifest, rootDirectory: rootDirectory2, takesTektus: chosenAs(plan, "tektu") };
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
const ON_HERE = `On in this project from Tektu. Before you do what one of these is about, call ${CHAT_TOOLS.use} with its name and follow what it says:`;
const ON_REQUEST = "Only when the person asks for it:";
const NOTHING_HERE = "Nothing is on in this project beside what is on everywhere.";
const ASK_FIRST = `Before you start on a task, call ${CHAT_TOOLS.use} without a name: it lists the instructions that are on for this project. Then call it with the name of each one that fits the task, and follow it.`;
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
  /** What a chat's model should know of its project from the start. */
  async told(told) {
    if (await this.context.signIn.known() === void 0)
      return [];
    const chat = await this.#placeOf(told);
    if (chat === void 0)
      return [];
    const { chatItems = [] } = await this.#engine.plan({ chat });
    return linesOf(chatItems.filter(({ personStarts }) => !personStarts), ON_HERE);
  }
  /** What to say first to a model whose harness does not say where it is, where any project has items. */
  async askFirst() {
    const over = setTimeout$1(this.askFirstMs, void 0, { ref: false });
    return await Promise.race([this.#hasProjects(), over]) ? ASK_FIRST : void 0;
  }
  /** The item that a model asks for by its name, or what there is to ask for. */
  async use(told, asked) {
    const chat = await this.#placeOf(told);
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
      throw new Error(`No ${asked} is on in this project alone. What is on everywhere is among your skills. ${others}`);
    }
    return [this.#textOf(plan, item), ...await this.#filesOf(plan, item)];
  }
  async #hasProjects() {
    if (await this.context.signIn.known() === void 0)
      return false;
    return (await this.#engine.plan({ chat: {} })).hasProjects === true;
  }
  #placeOf(told) {
    return placeOfChat(this.context.harnessId, told, this.context.env);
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
const failureOf = ({ failed }, harnessId) => failed.find((failure) => failure.harnessId === harnessId);
class Machine {
  context;
  #homes;
  #terminal;
  constructor(context) {
    this.context = context;
    this.#homes = new HarnessHomes(context);
    this.#terminal = new TerminalCommand(context.layout);
  }
  /** The harnesses here: each whose own folder is there, and the one this runs in. */
  harnesses() {
    return this.#homes.here(this.context.harnessId);
  }
  /** Bring every harness here up to date, and say what stopped each that is not. */
  async sync(hook) {
    const running = this.context.harnessId;
    if (hook !== void 0)
      await this.#homes.keep(running);
    const harnesses = await this.harnesses();
    await this.#homes.keepMoved(harnesses);
    const effects = EnvironmentResolver.nodeProbeEffects(this.context.env);
    const folderFiles = new FolderFiles(this.context, hook && HOOK_FILES_MS);
    const run2 = { effects, folderFiles };
    const ended = await Promise.allSettled(harnesses.map(async (harnessId) => new SyncEngine(await this.#contextOf(harnessId)).sync(harnessId === running ? { ...run2, hook } : { ...run2, syncedBy: running })));
    if (ended[harnesses.indexOf(running)]?.status === "fulfilled") {
      await this.context.signIn.whileSignedIn(() => this.#terminal.keep()).catch(() => void 0);
    }
    return {
      synced: ended.flatMap((end) => end.status === "fulfilled" ? [end.value] : []),
      failed: ended.flatMap((end, at) => end.status === "rejected" ? [{ harnessId: harnesses[at], error: end.reason }] : [])
    };
  }
  /** How each harness here stands, without asking the server. */
  async state() {
    return Promise.all((await this.harnesses()).map((harnessId) => this.#standingOf(harnessId)));
  }
  /** The items whose files are still here, in any harness. */
  async itemsLeft() {
    const all = await Promise.all(HARNESS_IDS.map((harnessId) => this.#standingOf(harnessId)));
    return new Set(all.flatMap(({ held = [] }) => held.map(({ itemId }) => itemId)));
  }
  /** Take away every file Tektu wrote here, and name the ones that stay: a person changed them. */
  async clean() {
    const kept = await Promise.all(HARNESS_IDS.map(async (harnessId) => new SyncEngine(await this.#contextOf(harnessId)).clean()));
    await rm(usedItemsFolder(this.context), { recursive: true, force: true });
    await this.#terminal.remove();
    return kept.flat();
  }
  /** This run for `harnessId`, with its files where it keeps them. */
  async #contextOf(harnessId) {
    return this.context.with({ harnessId, env: await this.#homes.envOf(harnessId) });
  }
  async #standingOf(harnessId) {
    const its = this.context.with({ harnessId });
    const held = its.manifest.read().catch(() => void 0);
    return { harnessId, health: await its.syncRecord.health(), held: await held };
  }
}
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
class NotForTektu extends Error {
}
class OwnSkills {
  homes;
  running;
  constructor(homes, running) {
    this.homes = homes;
    this.running = running;
  }
  /** Every one, by name. */
  async list() {
    const byKey = /* @__PURE__ */ new Map();
    for (const { name, ...place } of await this.places()) {
      const holds2 = await whatIsIn(place.folder);
      const key = keyOf(name, holds2);
      const places = [...byKey.get(key)?.places ?? [], place];
      byKey.set(key, { key, name, places, holds: holds2 });
    }
    return [...byKey.values()].sort((one, other) => one.name.localeCompare(other.name));
  }
  /** Where each is, without a look at what it holds. */
  async places() {
    const places = [];
    for (const { folder, harnesses } of await this.#folders()) {
      for (const name of await namesIn(folder)) {
        places.push({ name, folder: join(folder, name), harnesses });
      }
    }
    return places;
  }
  /** The folders that hold skills, each once whatever links lead to it. */
  async #folders() {
    const byRealPath = /* @__PURE__ */ new Map();
    for (const harnessId of await this.homes.here(this.running)) {
      for (const folder of skillsFolders(harnessId, await this.homes.envOf(harnessId))) {
        const real = await realpath(folder).catch(unlessMissing);
        if (real === void 0)
          continue;
        const known = byRealPath.get(real) ?? { folder, harnesses: [] };
        const harnesses = [.../* @__PURE__ */ new Set([...known.harnesses, harnessId])];
        byRealPath.set(real, { ...known, harnesses });
      }
    }
    return byRealPath.values();
  }
}
async function leadingTo({ places }, others) {
  const foldersOf2 = (skill) => Promise.all(skill.places.map(({ folder }) => realpath(folder).catch(unlessMissing)));
  const its = (await foldersOf2({ places })).filter((folder) => folder !== void 0);
  const theirs = await Promise.all(others.map(foldersOf2));
  return others.filter((_other, at) => theirs[at].some((folder) => folder !== void 0 && its.some((top) => within(top, folder))));
}
const keyOf = (name, holds2) => "problem" in holds2 ? contentFingerprint({ name, ...holds2 }) : machineSkillKey(name, holds2);
function unlessMissing(error) {
  if (!["ENOENT", "ENOTDIR"].includes(errnoOf(error)?.code ?? ""))
    throw error;
}
async function namesIn(folder) {
  const names = await readdir(folder).catch(unlessMissing) ?? [];
  const ofTheirs = names.filter((name) => !name.startsWith("tektu-") && !name.startsWith("."));
  const areSkills = await Promise.all(ofTheirs.map((name) => isSkill(join(folder, name))));
  return ofTheirs.filter((_name, at) => areSkills[at]);
}
const isSkill = (folder) => stat(join(folder, SKILL_TEXT)).then((text) => text.isFile(), () => false);
async function whatIsIn(folder) {
  try {
    return await skillIn(folder);
  } catch (error) {
    if (error instanceof NotForTektu)
      return { problem: error.message };
    const code = errnoOf(error)?.code;
    if (code === void 0)
      throw error;
    return { problem: `It could not be read (${code}).` };
  }
}
async function skillIn(folder) {
  let text = "";
  const files = [];
  for (const [path, { mode }] of await filesUnder(folder)) {
    const bytes = await readFile(join(folder, path));
    if (path === SKILL_TEXT) {
      text = textOf(bytes);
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
      const path = pathIn(folder, name);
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
function textOf(bytes) {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch (error) {
    throw new NotForTektu("Its SKILL.md is not text.", { cause: error });
  }
}
const NOTHING = { links: [], every: false, but: [] };
const isShared = (name, { but, every }) => every !== but.includes(name);
const namesOf$2 = (links) => [...new Set(links.map(({ path }) => basename(path)))].sort();
class SharedSkills {
  context;
  #homes;
  #own;
  /** Lists the links where every skill is shared, which an earlier Tektu reads too. */
  #every;
  /** Holds the rest: what is shared where that is not every skill. Without either, it is none. */
  #some;
  constructor(context) {
    this.context = context;
    this.#homes = new HarnessHomes(context);
    this.#own = new OwnSkills(this.#homes, context.harnessId);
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
    return namesOf$2(await this.#missing({ ...NOTHING, every: true }));
  }
  /** Every skill the person has here, by name. */
  async list() {
    const sharing = await this.#read() ?? NOTHING;
    const finding = /* @__PURE__ */ new Map();
    for (const { harnesses, name } of await this.#own.places()) {
      finding.set(name, [.../* @__PURE__ */ new Set([...finding.get(name) ?? [], ...harnesses])]);
    }
    return [...finding].map(([name, harnesses]) => ({ name, harnesses, shared: isShared(name, sharing) })).sort((one, other) => one.name.localeCompare(other.name));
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
    const { dead, living } = await sorted(sharing.links);
    const missing = await this.#missing({ ...sharing, links: living });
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
      const link2 = sharing?.links.find((each) => each.path === path);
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
  /** Make the links that are missing, and take away those whose skill is gone. */
  async #follow(sharing) {
    const { dead, living } = await sorted(sharing.links);
    for (const link2 of dead)
      await takeDown(link2);
    const missing = await this.#missing({ ...sharing, links: living });
    await this.#save({ ...sharing, links: [...living, ...missing] });
    const made2 = await Promise.allSettled(missing.map(make));
    const failed = made2.find((each) => each.status === "rejected");
    if (failed !== void 0)
      throw failed.reason;
  }
  /** A link for each shared skill that a harness here finds in none of its folders. */
  async #missing(sharing) {
    const skills = (await this.#own.places()).map((skill) => ({
      ...skill,
      original: sharing.links.find(({ path }) => path === skill.folder)?.to ?? skill.folder
    }));
    const folderOf = /* @__PURE__ */ new Map();
    for (const { name, original } of skills) {
      if (isShared(name, sharing) && !folderOf.has(name))
        folderOf.set(name, original);
    }
    const here = await Promise.all((await this.#homes.here(this.context.harnessId)).map(async (harnessId) => ({
      looksIn: skillsFolders(harnessId, await this.#homes.envOf(harnessId)),
      finds: skills.filter(({ harnesses }) => harnesses.includes(harnessId))
    })));
    const missing = [];
    for (const { finds, looksIn } of here) {
      for (const [name, to] of folderOf) {
        if (finds.some((skill) => skill.name === name))
          continue;
        const folder = looksIn.find((each) => here.every((other) => !other.looksIn.includes(each) || other.finds.every((skill) => skill.name !== name || skill.original === to)));
        if (folder === void 0)
          continue;
        const path = join(folder, name);
        if (!await isFree(path))
          continue;
        missing.push({ path, to });
        const link2 = { name, folder: path, original: to, harnesses: [] };
        for (const other of here)
          if (other.looksIn.includes(folder))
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
async function read(list) {
  try {
    return JSON.parse(await readFile(list, "utf8"));
  } catch (error) {
    if (errnoOf(error)?.code === "ENOENT")
      return void 0;
    throw error;
  }
}
async function make({ path, to }) {
  await mkdir(dirname(path), { recursive: true });
  await symlink(to, path, "junction");
}
async function sorted(links) {
  const living = [];
  const dead = [];
  for (const link2 of links) {
    if (await isThere(link2))
      (await isSkill(link2.to) ? living : dead).push(link2);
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
  constructor(context, errors = new ErrorFormatter()) {
    this.context = context;
    this.#errors = errors;
    this.#machine = new Machine(context);
    this.#shared = new SharedSkills(context);
  }
  /** `tektu sync [--hook]`: bring every harness here up to date with the active Profile. */
  async sync(hook) {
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
      const done = await this.#machine.sync(hook);
      const own = failureOf(done, this.context.harnessId);
      if (own !== void 0)
        throw own.error;
      const { synced, failed } = done;
      this.#saySynced(synced, hook);
      for (const { harnessId, error } of failed) {
        this.context.print(`Tektu could not sync ${harnessName(harnessId)}: ${this.#why(harnessId, error, hook)}`);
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
  /** `tektu status`: offline status summary from local store and manifest. */
  async status({ inChat = false } = {}) {
    const { command, harnessId, machineLabel, print, server, signIn } = this.context;
    const kept = await signIn.known();
    const harnesses = await this.#machine.state();
    const shared = await this.#shared.names();
    const rows = [
      ["Server", server.origin],
      ["Machine", machineLabel],
      ["Signed in", kept === void 0 ? "no" : `as ${accountOf(kept)}`],
      ...shared === void 0 ? [] : [["Shared", `${counted(shared.length, "skill")} of your own, in every harness here`]],
      ...harnesses.map(({ harnessId: id, health, held }) => [
        harnessName(id),
        [...kept === void 0 ? [] : [syncLine(health)], this.#heldWords(held)].join(", ")
      ])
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
  #why(harnessId, error, hook) {
    const { command, server } = this.context;
    return this.#errors.commandRefusal(error, {
      ...this.context,
      harnesses: [harnessId],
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
    return held.length === 0 ? "no files" : counted(held.length, "file");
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
    return 128 + (constants.signals[ended.signal] ?? 0);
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
    if (options.at !== void 0)
      url.hash = openAtFragment(options.at);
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
  /** What is on in the project that this runs in, as the server has it now. */
  async #planHere() {
    return this.#engine.plan({ chat: await projectOf(process.cwd(), this.context.env) });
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
const KEYS = "↑↓ move · space on or off · o open in the browser · q quit";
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
  /** What the last key started. Another one that starts something waits for it to be done. */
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
    if (key === "up" || key === "k")
      this.#at -= 1;
    else if (key === "down" || key === "j")
      this.#at += 1;
    else if (key === "pageup")
      this.#at -= this.#height;
    else if (key === "pagedown")
      this.#at += this.#height;
    else if (key === "space" && row !== void 0)
      this.#start(() => this.#turn(row));
    else if (key === "o") {
      this.#start(async () => {
        this.#said = await this.source.open(row);
      });
    } else
      return;
    this.#draw();
  }
  #start(work) {
    this.#work ??= work().catch((error) => {
      this.#said = `${this.whatWentWrong(error)}.`;
    }).finally(() => {
      this.#work = void 0;
      this.#draw();
    });
  }
  async #turn(row) {
    this.#said = `Turning ${row.name} ${row.on ? "off" : "on"}…`;
    const { now, said = "" } = await this.source.turn(row);
    this.#changed = true;
    this.shown = now;
    this.#said = said;
  }
  get #height() {
    return Math.max(1, (this.terminal.output.rows || SIZE.rows) - OTHER_LINES);
  }
  #draw() {
    const { output } = this.terminal;
    const { head, none, rows } = this.shown;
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
      ...drawn.length === 0 ? [fitted(none, width)] : drawn,
      "",
      fitted(plain(this.#said), width),
      dim(fitted(KEYS, width))
    ].slice(0, output.rows || SIZE.rows);
    output.write(`${HOME}${lines.map((line) => `${line}${REST_OF_LINE}`).join("\r\n")}${REST_OF_SCREEN}`);
  }
}
class ListCommand {
  context;
  syncCommand;
  errors;
  constructor(context, syncCommand, errors) {
    this.context = context;
    this.syncCommand = syncCommand;
    this.errors = errors;
  }
  /** Show the list until the person quits. What they changed in their Profile is then synced. */
  async show(terminal) {
    const { server, signIn } = this.context;
    const kept = await signIn.current();
    const source = kept === void 0 ? new OwnSkillSwitches(this.context) : new ItemSwitches(this.context, accountOf(kept));
    const changed = await showSwitchList(terminal, source, (error) => this.errors.whatHappened(error, { host: server.host }));
    return changed && kept !== void 0 ? this.syncCommand.sync() : 0;
  }
}
async function openCatalog({ env, server }, fragment = "") {
  const url = new URL("/", server.origin);
  url.hash = fragment;
  return await showInBrowser(url, env) ? "Your browser shows it now." : `No browser opener was found on this machine: open ${url.href} yourself.`;
}
class ItemSwitches {
  context;
  account;
  /** The Profile that is shown: the server refuses a change once the machines use another. */
  #profile;
  constructor(context, account) {
    this.context = context;
    this.account = account;
  }
  async read() {
    return this.#shown(await this.#ask({ op: "list" }));
  }
  async turn(row) {
    const on = !row.on;
    try {
      const profileId = this.#profile.id;
      const reply = await this.#ask({ op: "turn", profileId, itemId: row.id, on });
      return { now: this.#shown(reply), said: became(row, on, reply) };
    } catch (error) {
      if (!(error instanceof ServerRefusal) || error.code !== "profile_changed")
        throw error;
      const now = await this.read();
      return { now, said: `Your machines use ${this.#profile.name} now. This is what it holds.` };
    }
  }
  open(row) {
    return openCatalog(this.context, row && openAtFragment({ itemId: row.id }));
  }
  #ask(call) {
    const { api, signIn } = this.context;
    return signIn.use((accessToken) => api.items(accessToken, call));
  }
  #shown({ items, profile }) {
    this.#profile = profile;
    return {
      head: `${profile.name} · ${this.context.machineLabel} · signed in as ${this.account}`,
      rows: items.map(({ description, id, name, on }) => ({ id, name, on, about: description })),
      none: "Your catalog is empty."
    };
  }
}
function became(row, on, { items }) {
  const item = items.find(({ id }) => id === row.id);
  if (item === void 0)
    return `${row.name} is not in your catalog any more.`;
  return item.on && !on ? `${row.name} stays on, needed by ${listed(item.broughtBy)}.` : `${row.name} is ${item.on ? "on" : "off"}.`;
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
class BringSkills {
  context;
  machine;
  #originals;
  #own;
  #shared;
  constructor(context, machine) {
    this.context = context;
    this.machine = machine;
    this.#originals = new Originals(context);
    this.#own = new OwnSkills(new HarnessHomes(context), context.harnessId);
    this.#shared = new SharedSkills(context);
  }
  /** Do what the person wants, unless another CLI here did; what came of it where they had chosen. */
  async answer(wants) {
    const lock = join(this.context.tektuFolder, "skills", `${this.context.server.host}.lock`);
    try {
      return await alone(lock, (still) => wants.op === "look" ? this.#sayWhichThereAre(wants) : this.#bring(wants, still));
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
  async #sayWhichThereAre(wants) {
    const skills = [...await this.#own.list()].sort((one, other) => Number("problem" in one.holds) - Number("problem" in other.holds)).slice(0, MACHINE_SKILL_LIMIT);
    await this.#tell(wants, { op: "found", skills: skills.map((skill) => this.#shown(skill)) });
  }
  #shown({ holds: holds2, key, name, places }) {
    const folders = places.map(({ folder }) => spoken(folder, this.context.env));
    return "problem" in holds2 ? { key, name, folders, files: 0, problem: holds2.problem } : { key, name, folders, files: holds2.files.length };
  }
  async #bring(wants, still) {
    const itemIds = /* @__PURE__ */ new Map();
    const leftOut = [];
    const forEach = async (keys, work) => {
      const all = await this.#own.list();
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
          leftOut.push({ key, name: skill?.name ?? "A skill", why });
        }
      }
      return done;
    };
    const kept = /* @__PURE__ */ new Set();
    const sent = await forEach(wants.keys, async (skill) => {
      itemIds.set(skill.key, await this.#send(wants, skill, kept));
    });
    let putAside = 0;
    if (sent.length > 0) {
      await this.#tell(wants, { op: "sent" });
      const { synced } = await this.machine.sync();
      const placed = await forEach(sent, async (skill) => assertPlaced(skill, itemIds.get(skill.key), synced));
      const free = await forEach(placed, (skill, all) => assertNoneLeadsTo(skill, all.filter(({ key }) => !placed.includes(key))));
      await still();
      if (!await this.#isWanted(wants))
        return void 0;
      await forEach(free, async ({ places }) => {
        const theirs = [];
        for (const { folder } of places) {
          if (!await this.#shared.takeAway(folder))
            theirs.push(folder);
        }
        await this.#originals.putAside(theirs);
        putAside += theirs.length;
      });
    }
    await this.#tell(wants, {
      op: "done",
      leftOut: leftOut.map(({ key, why }) => ({ key, why })),
      putAside
    });
    return { skills: sent.length, putAside, leftOut };
  }
  /** Send a skill with the files that the server does not have of an earlier one, and say its item. */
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
    const { itemId } = await this.#tell(wants, { op: "skill", key, text: holds2.text, ...files });
    if (itemId === void 0)
      throw new Error("the server did not say what a skill became");
    return itemId;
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
function assertPlaced({ places }, itemId, synced) {
  const has = (harness) => synced.some(({ harnessId, whole }) => harnessId === harness && whole.has(itemId));
  const finding = new Set(places.flatMap(({ harnesses }) => harnesses));
  const without = [...finding].filter((harness) => !has(harness)).map(harnessName);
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
const CHOICE_MS = 10 * 6e4;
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
  /** Where the person asked for the skills here in their browser, do that; else nothing. */
  async bring() {
    const { api, command, io, print, signIn } = this.context;
    if (await signIn.known() === void 0)
      return;
    const skills = new BringSkills(this.context, new Machine(this.context));
    const isTerminal = io.stdin.isTTY === true && io.stderrIsTTY === true;
    const until = Date.now() + CHOICE_MS;
    let shownAt;
    do {
      const { version, wants } = await signIn.use((access2) => api.latestVersion(access2, shownAt));
      if (shownAt === void 0 && wants === void 0)
        return;
      shownAt = version;
      if (wants === void 0)
        continue;
      const brought = await skills.answer(wants);
      if (wants.op === "bring")
        return brought && this.#sayBrought(brought);
      print("Your browser shows the skills on this machine now: choose there which to bring in. " + (isTerminal ? "This waits for you; Ctrl-C ends it." : `Then run \`${command} sync\` again.`));
    } while (isTerminal && Date.now() < until);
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
      print("These skills of yours are put aside, with Tektu's in their place:");
      for (const { from, to } of all)
        print(`- ${this.#spoken(from)}, now in ${this.#spoken(to)}`);
      print(`\`${command} originals restore\` puts them back.`);
      return 0;
    }
    const { back, left } = await originals.putBack();
    for (const { from } of back)
      print(`${this.#spoken(from)} is back.`);
    for (const { original, why } of left) {
      const { from, to } = original;
      const reason = why === "taken" ? `there is something at ${this.#spoken(from)} already.` : why.message;
      print(`Left ${this.#spoken(to)}: ${reason}`);
    }
    if (back.length > 0) {
      print("Tektu's copies stay beside them until you switch those skills off in the catalog.");
    }
    return left.length === 0 ? 0 : 1;
  }
  #sayBrought({ leftOut, putAside, skills }) {
    const { command, print } = this.context;
    print(`Brought in ${counted(skills, "skill")}.`);
    if (putAside > 0) {
      print(`The originals are put aside, not deleted: \`${command} originals\` says where.`);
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
    if (latest.wants !== void 0)
      return;
    const { version } = latest;
    const now = { version, harnesses: await this.machine.harnesses(), at: Date.now() };
    if (open2.aborted || before !== void 0 && holds(before, now))
      return;
    await this.#sync();
    if (!await this.#lead?.isOwn())
      return;
    await writeAtomically(this.#path, `${JSON.stringify(now)}
`, 384);
  }
  /** Sync, and throw what is worth another try: the server's no stays one until something changes. */
  async #sync() {
    const { failed } = await this.machine.sync().catch((error) => ({ failed: [{ error }] }));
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
  return before.version === now.version && now.harnesses.every((harnessId) => before.harnesses.includes(harnessId)) && // A clock that was set back tells nothing of how long ago it was.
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
  constructor(context, errors = new ErrorFormatter()) {
    this.context = context;
    this.errors = errors;
    this.#items = new ChatItems(context);
  }
  /** What to offer this chat, which from then on has what changes in Tektu while it is open. */
  async offer() {
    const said = (answer) => answer.catch((error) => {
      throw new Error(this.#why(error), { cause: error });
    });
    return offerOf({
      open: (input) => said(this.#open(input)),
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
  async #open(input) {
    if (await this.context.signIn.current() === void 0)
      return this.#signIn();
    const synced = await this.#sync();
    if (synced === void 0)
      return this.#signIn();
    const at = catalogOpenAt(input);
    const lines = [];
    await new ExecCommands(this.#sayingTo(lines)).open(at === void 0 ? {} : { at });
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
    const sync = async () => {
      const done = await machine.sync();
      this.#noteSync(failureOf(done, this.context.harnessId));
      return done;
    };
    const noting = {
      harnesses: () => machine.harnesses(),
      state: () => machine.state(),
      sync: () => {
        const syncing = sync();
        this.#syncing = syncing.catch(() => void 0);
        return syncing;
      }
    };
    const skills = new BringSkills(this.context, noting);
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
    const { env, harnessId, signIn } = this.context;
    if (await signIn.current() === void 0)
      return [];
    return new SyncEngine(this.context).resources(await placeOfChat(harnessId, {}, env));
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
const CHAT_ID = /^[A-Za-z0-9_-]{8,128}$/u;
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
function chatOfHook({ session_id }, env) {
  const chat = env.CLAUDE_CODE_SESSION_ID ?? session_id;
  return typeof chat === "string" && CHAT_ID.test(chat) ? chat : void 0;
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
        harnesses: await new Machine(context).harnesses(),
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
    await new SkillsCommand(context).bring();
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
   * Session-start hook sync: deliver sync lines and what is on in the chat's project to the model, and
   * to the person check hints and, once in a chat, why it could not sync. It never stops the chat.
   */
  async #hookSync(harness, context, said) {
    const lines = [...said];
    const hook = { envFile: context.env.CLAUDE_ENV_FILE, notices: [] };
    const told = await hookInput(process.stdin);
    const hookContext = context.with({ print: (line) => lines.push(line) });
    const [synced, here] = await Promise.allSettled([
      new SyncCommand(hookContext, this.#errors).sync(hook),
      new ChatItems(context).told(told)
    ]);
    const { command, server } = context;
    const whyNot = (error) => this.#errors.failureText(error, { host: server.host, command, hook: true, harness });
    if (synced.status === "rejected") {
      const failure = whyNot(synced.reason);
      const isSignedOut = synced.reason instanceof NotSignedIn;
      const why = isSignedOut ? failure : `Tektu could not sync: ${failure}`;
      lines.push(why);
      const chat = chatOfHook(told, context.env);
      if (await this.#toBeTold(hookContext, chat))
        hook.notices.push(why);
    }
    if (here.status === "fulfilled")
      lines.push(...here.value);
    else if (synced.status === "fulfilled") {
      lines.push(`Tektu cannot tell what is on in this project: ${whyNot(here.reason)}`);
    }
    return answerHook(harness, lines.join("\n"), hook.notices);
  }
  /** Whether this chat has not said yet that it can't sync; one that can't be remembered says it again. */
  async #toBeTold(context, chat) {
    if (chat === void 0)
      return true;
    return context.syncRecord.firstFailureIn(chat).catch(() => true);
  }
}
export {
  CliApp
};
