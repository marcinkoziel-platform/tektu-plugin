import { createInterface } from "node:readline";
import { setTimeout } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { execFile, spawn, spawnSync } from "node:child_process";
import { accessSync, constants, existsSync } from "node:fs";
import { realpath, appendFile, mkdir, writeFile, rm, rename, link, readdir, stat, readFile } from "node:fs/promises";
import { homedir, constants as constants$1 } from "node:os";
import { delimiter, join, relative, sep, isAbsolute, dirname, resolve } from "node:path";
import { promisify } from "node:util";
import { randomBytes, createHash } from "node:crypto";
const CLI_NODE_FLOOR = "20.0.0";
const CLI_PROXY_NODE_FLOOR = "22.21.0";
function nodeReaches(version2, floor) {
  const [major = 0, minor = 0] = version2.split(".").map(Number);
  const [oldestMajor = 0, oldestMinor = 0] = floor.split(".").map(Number);
  return major > oldestMajor || major === oldestMajor && minor >= oldestMinor;
}
const spokenNode = (floor) => floor.replace(/(?:\.0)+$/u, "");
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function joinValues(array2, separator = "|") {
  return array2.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
class Cached {
  constructor(getter) {
    this._getter = getter;
    this._value = void 0;
  }
  get value() {
    const getter = this._getter;
    if (getter !== void 0) {
      this._value = getter();
      this._getter = void 0;
    }
    return this._value;
  }
}
function cached(getter) {
  return new Cached(getter);
}
function nullish$1(input) {
  return input === null || input === void 0;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
const EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object2, key, getter) {
  let value = void 0;
  Object.defineProperty(object2, key, {
    get() {
      if (value === EVALUATING) {
        return void 0;
      }
      if (value === void 0) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object2, key, {
        value: v
        // configurable: true,
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function rawShape(def) {
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
  return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
  Object.defineProperty(target, key, {
    get() {
      const value = getter();
      assignProp(this, key, value);
      return value;
    },
    enumerable: true,
    configurable: true
  });
}
function putProp(target, key, value) {
  if (key in target)
    assignProp(target, key, value);
  else
    target[key] = value;
}
function mirrorShape(target, source, keys, wrap) {
  const raw = sourceShape(source);
  for (const key of keys) {
    const desc = Object.getOwnPropertyDescriptor(raw, key);
    if (!desc.enumerable)
      continue;
    if (desc.get) {
      deferProp(target, key, () => {
        const value = source._zod.def.shape[key];
        return wrap ? wrap(value, key) : value;
      });
    } else
      putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
  }
}
function mirrorProps(target, source) {
  for (const key of Reflect.ownKeys(source)) {
    const desc = Object.getOwnPropertyDescriptor(source, key);
    if (!desc.enumerable)
      continue;
    if (desc.get)
      deferProp(target, key, () => source[key]);
    else
      putProp(target, key, desc.value);
  }
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {
};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
const allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === void 0)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
const propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
const primitiveTypes = /* @__PURE__ */ new Set([
  "string",
  "number",
  "bigint",
  "boolean",
  "symbol",
  "undefined"
]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== void 0) {
    if (params?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function stringifyPrimitive(value) {
  if (typeof value === "bigint")
    return value.toString() + "n";
  if (typeof value === "string")
    return `"${value}"`;
  return `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional";
  });
}
const NUMBER_FORMAT_RANGES = /* @__PURE__ */ (() => ({
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
const BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const newShape = {};
  mirrorShape(newShape, schema, maskedKeys(schema, mask));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function maskedKeys(schema, mask) {
  const raw = sourceShape(schema);
  const keys = [];
  for (const key of Reflect.ownKeys(mask)) {
    if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) {
      throw new Error(`Unrecognized key: "${String(key)}"`);
    }
    if (mask[key])
      keys.push(key);
  }
  return keys;
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const omitted = new Set(maskedKeys(schema, mask));
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = sourceShape(schema);
    for (const key of Reflect.ownKeys(shape)) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
  mirrorProps(newShape, shape);
  return newShape;
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
  if (!b?._zod?.def) {
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  }
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const newShape = {};
  mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
  mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
  const def = mergeDefs(a._zod.def, {
    shape: newShape,
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class, schema, mask, name = "partial") {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
  }
  const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class && ((value, key) => selected && !selected.has(key) ? value : new Class({ type: "optional", innerType: value })));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape, checks: [] }));
}
function required(Class, schema, mask) {
  const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => (
    // overwrite with non-optional
    selected && !selected.has(key) ? value : new Class({ type: "nonoptional", innerType: value })
  ));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a2;
    (_a2 = iss).path ?? (_a2.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function sizeCaps(defChecks) {
  const caps = [];
  for (const ch of defChecks ?? []) {
    const d = ch._zod.def;
    if (!/_(length|size)$|_equals$/.test(d.check))
      break;
    const max = d.maximum ?? d.length ?? d.size;
    if (max >= 0)
      caps.push([max, ch]);
  }
  return caps;
}
function attachSchema(issues, start, inst) {
  var _a2;
  for (let i = start; i < issues.length; i++) {
    (_a2 = issues[i]).schema ?? (_a2.schema = inst);
  }
}
function finalizeIssue(iss, ctx, config2) {
  var _a2;
  const traits = iss.inst?._zod?.traits;
  if (traits?.has("$ZodType")) {
    if (traits.has("$ZodCheck"))
      (_a2 = iss).schema ?? (_a2.schema = iss.inst);
    else
      iss.schema = iss.inst;
  }
  const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0;
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config2.customError?.(iss)) ?? unwrapMessage(config2.localeError?.(iss)) ?? "Invalid input";
  const full = {};
  for (const k of Object.keys(iss)) {
    if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__")
      continue;
    full[k] = iss[k];
  }
  full.path ?? (full.path = []);
  full.message = message;
  if (ctx?.reportInput) {
    full.input = iss.input;
  }
  return full;
}
function getSizableOrigin(input) {
  if (input instanceof Set)
    return "set";
  if (input instanceof Map)
    return "map";
  if (input instanceof File)
    return "file";
  return "unknown";
}
const highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
  const units = str.length;
  if (!highSurrogate.test(str))
    return units;
  let count = units;
  for (let i = 0; i < units - 1; i++) {
    if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
      count--;
      i++;
    }
  }
  return count;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function parsedType(data) {
  const t = typeof data;
  switch (t) {
    case "number": {
      return Number.isNaN(data) ? "nan" : "number";
    }
    case "object": {
      if (data === null) {
        return "null";
      }
      if (Array.isArray(data)) {
        return "array";
      }
      const obj = data;
      if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) {
        return obj.constructor.name;
      }
    }
  }
  return t;
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}
function members(proto, table) {
  for (const key in table) {
    const desc = Object.getOwnPropertyDescriptor(table, key);
    if (desc.get)
      Object.defineProperty(proto, key, { ...desc, enumerable: false });
    else
      defineBound(proto, key, desc.value);
  }
}
function own(inst, key, value, enumerable = true) {
  Object.defineProperty(inst, key, { configurable: true, writable: true, enumerable, value });
  return value;
}
function hide(inst, key, value) {
  return own(inst, key, value, false);
}
function derived(computes, table) {
  for (const key in computes) {
    const compute = computes[key];
    Object.defineProperty(table, key, {
      configurable: true,
      enumerable: true,
      get() {
        return own(this, key, compute(this));
      },
      set(value) {
        own(this, key, value);
      }
    });
  }
  return table;
}
function defineBound(proto, key, fn) {
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      return this == null ? fn : own(this, key, fn.bind(this));
    },
    set(value) {
      own(this, key, value);
    }
  });
}
function claim(inst, sentinel) {
  const proto = Object.getPrototypeOf(inst);
  return sentinel in proto ? void 0 : proto;
}
let installing;
let broke = false;
const breaker = {
  configurable: true,
  get() {
    broke = true;
    return void 0;
  }
};
function defineLazyInternal(inst, key, compute) {
  const proto = Object.getPrototypeOf(inst._zod);
  if (key in proto && installing !== inst._zod) {
    installing = void 0;
    return;
  }
  installing = inst._zod;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      Object.defineProperty(this, key, breaker);
      const outer = broke;
      broke = false;
      try {
        const value = compute(this);
        if (broke)
          delete this[key];
        else
          Object.defineProperty(this, key, { configurable: true, writable: true, value });
        broke = broke || outer;
        return value;
      } catch (err) {
        delete this[key];
        broke = broke || outer;
        throw err;
      }
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, value });
    }
  });
}
function installLazyProp(inst, key, make, enumerable) {
  const proto = claim(inst, key);
  if (!proto)
    return;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      const desc = { configurable: true, writable: true, enumerable, value: void 0 };
      Object.defineProperty(this, key, desc);
      desc.value = make(this);
      Object.defineProperty(this, key, desc);
      return desc.value;
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, enumerable, value });
    }
  });
}
const CONSTANT_CATCH = "~constantCatch";
function constantCatch(value) {
  const fn = () => value;
  fn[CONSTANT_CATCH] = true;
  return fn;
}
var _a$1;
const NEVER = /* @__PURE__ */ Object.freeze({
  status: "aborted"
});
const _zodDesc = { value: void 0, enumerable: false };
let _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
  const E = _E;
  if (E) {
    const saved = E.stackTraceLimit;
    if (typeof saved === "number") {
      try {
        E.stackTraceLimit = 0;
      } catch {
        _E = null;
        return new Definition();
      }
      try {
        return new Definition();
      } finally {
        E.stackTraceLimit = saved;
      }
    }
  }
  return new Definition();
}
function $constructor(name, initializer2, proto, params) {
  const zodProto = {};
  function Internals(def) {
    this.def = def;
    this.constr = _;
    this.traits = /* @__PURE__ */ new Set();
  }
  Internals.prototype = zodProto;
  const protoMembers = proto;
  const initialized = protoMembers && /* @__PURE__ */ new WeakSet();
  function init(inst, def) {
    if (!inst._zod) {
      _zodDesc.value = new Internals(def);
      try {
        Object.defineProperty(inst, "_zod", _zodDesc);
      } finally {
        _zodDesc.value = void 0;
      }
    } else if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer2(inst, def);
    if (initialized) {
      const own2 = Object.getPrototypeOf(inst);
      const ctorProto = inst._zod.constr.prototype;
      let up = own2;
      while (up && up !== ctorProto)
        up = Object.getPrototypeOf(up);
      const target = up ?? own2;
      if (!initialized.has(target)) {
        initialized.add(target);
        members(target, protoMembers);
      }
    }
    const proto2 = _.prototype;
    for (const k in proto2) {
      if (!Object.prototype.hasOwnProperty.call(proto2, k))
        continue;
      if (!(k in inst)) {
        inst[k] = proto2[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;
  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    const inst = params?.Parent ? newError(Definition) : this;
    init(inst, def);
    const deferred = inst._zod.deferred;
    if (deferred) {
      for (const fn of deferred) {
        fn();
      }
      inst._zod.deferred = void 0;
    }
    const pp = globalThis.__zod_globalConfig?.postProcessor;
    if (pp)
      pp(inst);
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}
class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a$1 = globalThis).__zod_globalConfig ?? (_a$1.__zod_globalConfig = {});
const globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
function _getMessage() {
  const internals = this._zod;
  internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));
  return internals.message;
}
function _setMessage(value) {
  this._zod.message = value;
}
const _messageDesc = {
  get: _getMessage,
  set: _setMessage,
  enumerable: true,
  configurable: true
};
const _issuesDesc = { value: void 0, enumerable: false };
const _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
const initializer$1 = (inst, def) => {
  inst.name = "$ZodError";
  _issuesDesc.value = def;
  Object.defineProperty(inst, "issues", _issuesDesc);
  _issuesDesc.value = void 0;
  Object.defineProperty(inst, "message", _messageDesc);
  const proto = Object.getPrototypeOf(inst);
  if (!_installedToString.has(proto)) {
    _installedToString.add(proto);
    Object.defineProperty(proto, "toString", {
      configurable: true,
      enumerable: false,
      get() {
        const value = () => this.message;
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
        return value;
      },
      set(value) {
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
      }
    });
  }
};
const $ZodError = $constructor("$ZodError", initializer$1);
const $ZodRealError = $constructor("$ZodError", initializer$1, void 0, {
  Parent: Error
});
function node(obj, key, make) {
  if (!Object.prototype.hasOwnProperty.call(obj, key)) {
    if (key === "__proto__") {
      Object.defineProperty(obj, key, { value: make(), writable: true, enumerable: true, configurable: true });
    } else {
      obj[key] = make();
    }
  }
  return obj[key];
}
function flattenError(error2, mapper = (issue2) => issue2.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error2.issues) {
    if (sub.path.length > 0) {
      node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error2, mapper = (issue2) => issue2.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error3, path = []) => {
    for (const issue2 of error3.issues) {
      if (issue2.code === "invalid_union" && issue2.errors.length) {
        issue2.errors.map((issues) => processError({ issues }, [...path, ...issue2.path]));
      } else if (issue2.code === "invalid_key") {
        processError({ issues: issue2.issues }, [...path, ...issue2.path]);
      } else if (issue2.code === "invalid_element") {
        processError({ issues: issue2.issues }, [...path, ...issue2.path]);
      } else {
        const fullpath = [...path, ...issue2.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue2));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (el === "_errors") {
              if (terminal)
                curr._errors.push(mapper(issue2));
              i++;
              continue;
            }
            if (!Object.prototype.hasOwnProperty.call(curr, el)) {
              Object.defineProperty(curr, el, {
                value: { _errors: [] },
                enumerable: true,
                writable: true,
                configurable: true
              });
            }
            const node2 = curr[el];
            if (terminal) {
              node2._errors.push(mapper(issue2));
            }
            curr = node2;
            i++;
          }
        }
      }
    }
  };
  processError(error2);
  return fieldErrors;
}
function finalizeParams(callee, params) {
  return { callee: params?.callee ?? callee, Err: params?.Err };
}
const _parse = (_Err) => {
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
    const result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise) {
      throw new $ZodAsyncError();
    }
    if (result.issues.length) {
      const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, _params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
const parse$2 = /* @__PURE__ */ _parse($ZodRealError);
const _parseAsync = (_Err) => {
  const fn = async (schema, value, _ctx, params) => {
    const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
    let result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise)
      result = await result;
    if (result.issues.length) {
      const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
const parseAsync$1 = /* @__PURE__ */ _parseAsync($ZodRealError);
const _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
function failure(Err, issues, ctx) {
  let error2;
  return {
    success: false,
    get error() {
      if (!error2) {
        error2 = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));
        issues = void 0;
        ctx = void 0;
      }
      return error2;
    },
    set error(e) {
      error2 = e;
      issues = void 0;
      ctx = void 0;
    }
  };
}
const _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
const COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
const COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
const validate = ((schema, value, _ctx) => {
  const validator = schema._zod.bag.validator;
  if (validator !== void 0) {
    if (validator(value) !== COMPILE_INVALID)
      return true;
    if (validator.definite === true && _ctx === void 0)
      return false;
  }
  return validateFallback(schema, value, _ctx);
});
function validateFallback(schema, value, _ctx) {
  const ctx = _ctx ? { ..._ctx, async: false, abortEarly: true } : { async: false, abortEarly: true };
  const fallbackRun = schema._zod.bag.fallbackRun;
  let result;
  if (fallbackRun) {
    ctx[COMPILE_FALLBACK] = true;
    result = fallbackRun({ value, issues: [] }, ctx);
  } else {
    result = schema._zod.run({ value, issues: [] }, ctx);
  }
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  return result.issues.length === 0;
}
const validateAsync$1 = async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true, abortEarly: true } : { async: true, abortEarly: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length === 0;
};
const _encode = (_Err) => {
  const parse2 = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return parse2(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
const _decode = (_Err) => {
  const parse2 = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    return parse2(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
const _encodeAsync = (_Err) => {
  const parseAsync2 = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return await parseAsync2(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
const _decodeAsync = (_Err) => {
  const parseAsync2 = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    return await parseAsync2(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
const _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
const _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
const _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
const _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
const cuid$1 = /^[cC][0-9a-z]{6,}$/;
const cuid2$1 = /^[0-9a-z]+$/;
const ulid$1 = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
const xid$1 = /^[0-9a-vA-V]{20}$/;
const ksuid$1 = /^[A-Za-z0-9]{27}$/;
const nanoid$1 = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
  return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
const duration$1 = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
const extendedDuration = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
const guid$1 = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
const uuid$1 = (version2) => {
  if (!version2)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version2}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
const uuid4 = /* @__PURE__ */ uuid$1(4);
const uuid6 = /* @__PURE__ */ uuid$1(6);
const uuid7 = /* @__PURE__ */ uuid$1(7);
const email$1 = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
const html5Email = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
const rfc5322Email = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const unicodeEmail = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u;
const idnEmail = unicodeEmail;
const browserEmail = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
const _emoji$1 = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji$1() {
  return new RegExp(_emoji$1, "u");
}
const ipv4$1 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
const ipv6$1 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
const mac$1 = (delimiter2) => {
  const escapedDelim = escapeRegex(delimiter2 ?? ":");
  return new RegExp(`^(?:[0-9A-F]{2}${escapedDelim}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${escapedDelim}){5}[0-9a-f]{2}$`);
};
const cidrv4$1 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
const cidrv6$1 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
const base64$1 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
const base64url$1 = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
const hostname$1 = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/;
const domain = /^(?=.{1,253}$)([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/;
const httpProtocol = /^https?$/;
const e164$1 = /^\+[1-9]\d{6,14}$/;
const creditCard$1 = /^\d(?:[ -]?\d){11,18}$/;
const currencyCode$1 = /^(?:AED|AFN|ALL|AMD|AOA|ARS|AUD|AWG|AZN|BAM|BBD|BDT|BHD|BIF|BMD|BND|BOB|BOV|BRL|BSD|BTN|BWP|BYN|BZD|CAD|CDF|CHE|CHF|CHW|CLF|CLP|CNY|COP|COU|CRC|CUP|CVE|CZK|DJF|DKK|DOP|DZD|EGP|ERN|ETB|EUR|FJD|FKP|GBP|GEL|GHS|GIP|GMD|GNF|GTQ|GYD|HKD|HNL|HTG|HUF|IDR|ILS|INR|IQD|IRR|ISK|JMD|JOD|JPY|KES|KGS|KHR|KMF|KPW|KRW|KWD|KYD|KZT|LAK|LBP|LKR|LRD|LSL|LYD|MAD|MDL|MGA|MKD|MMK|MNT|MOP|MRU|MUR|MVR|MWK|MXN|MXV|MYR|MZN|NAD|NGN|NIO|NOK|NPR|NZD|OMR|PAB|PEN|PGK|PHP|PKR|PLN|PYG|QAR|RON|RSD|RUB|RWF|SAR|SBD|SCR|SDG|SEK|SGD|SHP|SLE|SOS|SRD|SSP|STN|SVC|SYP|SZL|THB|TJS|TMT|TND|TOP|TRY|TTD|TWD|TZS|UAH|UGX|USD|USN|UYI|UYU|UYW|UZS|VED|VES|VND|VUV|WST|XAD|XAF|XAG|XAU|XBA|XBB|XBC|XBD|XCD|XCG|XDR|XOF|XPD|XPF|XPT|XSU|XTS|XUA|XXX|YER|ZAR|ZMW|ZWG)$/;
const iban$1 = /^[A-Z]{2}(?!00|01|99)\d{2}[A-Z0-9]{11,30}$/;
const dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
function anchor(source) {
  return new RegExp(`^${source}$`);
}
const date$2 = /* @__PURE__ */ anchor(dateSource);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time$1(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime$1(args) {
  const opts = ["Z"];
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const qualified = `${timeSource({ precision: args.precision, seconds: true })}(?:${opts.join("|")})`;
  const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
const anyString = /^[\s\S]{0,}$/;
const string$1 = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
const bigint$1 = /^-?\d+n?$/;
const integer = /^-?\d+$/;
const number$1 = /^-?\d+(?:\.\d+)?$/;
const boolean$1 = /^(?:true|false)$/i;
const _null$2 = /^null$/i;
const _undefined$2 = /^undefined$/i;
const lowercase = /^[^A-Z]*$/;
const uppercase = /^[^a-z]*$/;
const hex$1 = /^[0-9a-fA-F]*$/;
function fixedBase64(bodyLength, padding) {
  return new RegExp(`^[A-Za-z0-9+/]{${bodyLength}}${padding}$`);
}
function fixedBase64url(length) {
  return new RegExp(`^[A-Za-z0-9_-]{${length}}$`);
}
const md5_hex = /^[0-9a-fA-F]{32}$/;
const md5_base64 = /* @__PURE__ */ fixedBase64(22, "==");
const md5_base64url = /* @__PURE__ */ fixedBase64url(22);
const sha1_hex = /^[0-9a-fA-F]{40}$/;
const sha1_base64 = /* @__PURE__ */ fixedBase64(27, "=");
const sha1_base64url = /* @__PURE__ */ fixedBase64url(27);
const sha256_hex = /^[0-9a-fA-F]{64}$/;
const sha256_base64 = /* @__PURE__ */ fixedBase64(43, "=");
const sha256_base64url = /* @__PURE__ */ fixedBase64url(43);
const sha384_hex = /^[0-9a-fA-F]{96}$/;
const sha384_base64 = /* @__PURE__ */ fixedBase64(64, "");
const sha384_base64url = /* @__PURE__ */ fixedBase64url(64);
const sha512_hex = /^[0-9a-fA-F]{128}$/;
const sha512_base64 = /* @__PURE__ */ fixedBase64(86, "==");
const sha512_base64url = /* @__PURE__ */ fixedBase64url(86);
const regexes = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  anyString,
  base64: base64$1,
  base64url: base64url$1,
  bigint: bigint$1,
  boolean: boolean$1,
  browserEmail,
  cidrv4: cidrv4$1,
  cidrv6: cidrv6$1,
  creditCard: creditCard$1,
  cuid: cuid$1,
  cuid2: cuid2$1,
  currencyCode: currencyCode$1,
  date: date$2,
  datetime: datetime$1,
  domain,
  duration: duration$1,
  e164: e164$1,
  email: email$1,
  emoji: emoji$1,
  extendedDuration,
  guid: guid$1,
  hex: hex$1,
  hostname: hostname$1,
  html5Email,
  httpProtocol,
  iban: iban$1,
  idnEmail,
  integer,
  ipv4: ipv4$1,
  ipv6: ipv6$1,
  ksuid: ksuid$1,
  lowercase,
  mac: mac$1,
  md5_base64,
  md5_base64url,
  md5_hex,
  nanoid: nanoid$1,
  nanoidOfLength,
  null: _null$2,
  number: number$1,
  rfc5322Email,
  sha1_base64,
  sha1_base64url,
  sha1_hex,
  sha256_base64,
  sha256_base64url,
  sha256_hex,
  sha384_base64,
  sha384_base64url,
  sha384_hex,
  sha512_base64,
  sha512_base64url,
  sha512_hex,
  string: string$1,
  time: time$1,
  ulid: ulid$1,
  undefined: _undefined$2,
  unicodeEmail,
  uppercase,
  uuid: uuid$1,
  uuid4,
  uuid6,
  uuid7,
  xid: xid$1
}, Symbol.toStringTag, { value: "Module" }));
const $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a2;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a2 = inst._zod).onattach ?? (_a2.onattach = []);
});
const _whenHasSize = (payload) => {
  const val = payload.value;
  return !nullish$1(val) && val.size !== void 0;
};
const _whenHasLength = (payload) => {
  const val = payload.value;
  return !nullish$1(val) && val.length !== void 0;
};
const numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
const $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      def.value !== BigInt(0) && payload.value % def.value === BigInt(0)
    ) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
const $ZodCheckBigIntFormat = /* @__PURE__ */ $constructor("$ZodCheckBigIntFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  const [minimum, maximum] = BIGINT_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (input < minimum) {
      payload.issues.push({
        origin: "bigint",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "bigint",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
const $ZodCheckMaxSize = /* @__PURE__ */ $constructor("$ZodCheckMaxSize", (inst, def) => {
  var _a2;
  $ZodCheck.init(inst, def);
  (_a2 = inst._zod.def).when ?? (_a2.when = _whenHasSize);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const size = input.size;
    if (size <= def.maximum)
      return;
    payload.issues.push({
      origin: getSizableOrigin(input),
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCheckMinSize = /* @__PURE__ */ $constructor("$ZodCheckMinSize", (inst, def) => {
  var _a2;
  $ZodCheck.init(inst, def);
  (_a2 = inst._zod.def).when ?? (_a2.when = _whenHasSize);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const size = input.size;
    if (size >= def.minimum)
      return;
    payload.issues.push({
      origin: getSizableOrigin(input),
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCheckSizeEquals = /* @__PURE__ */ $constructor("$ZodCheckSizeEquals", (inst, def) => {
  var _a2;
  $ZodCheck.init(inst, def);
  (_a2 = inst._zod.def).when ?? (_a2.when = _whenHasSize);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const size = input.size;
    if (size === def.size)
      return;
    const tooBig = size > def.size;
    payload.issues.push({
      origin: getSizableOrigin(input),
      ...tooBig ? { code: "too_big", maximum: def.size } : { code: "too_small", minimum: def.size },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a2;
  $ZodCheck.init(inst, def);
  (_a2 = inst._zod.def).when ?? (_a2.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units > def.maximum ? codePointLength(input) : units;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a2;
  $ZodCheck.init(inst, def);
  (_a2 = inst._zod.def).when ?? (_a2.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a2;
  $ZodCheck.init(inst, def);
  (_a2 = inst._zod.def).when ?? (_a2.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a2, _b;
  $ZodCheck.init(inst, def);
  if (def.pattern)
    (_a2 = inst._zod).check ?? (_a2.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {
    });
});
const $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
const $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
const $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function handleCheckPropertyResult(result, payload, property) {
  if (result.issues.length) {
    payload.issues.push(...prefixIssues(property, result.issues));
  }
}
const $ZodCheckProperty = /* @__PURE__ */ $constructor("$ZodCheckProperty", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    const result = def.schema._zod.run({
      value: payload.value[def.property],
      issues: []
    }, {});
    if (result instanceof Promise) {
      return result.then((result2) => handleCheckPropertyResult(result2, payload, def.property));
    }
    handleCheckPropertyResult(result, payload, def.property);
    return;
  };
});
const $ZodCheckProperties = /* @__PURE__ */ $constructor("$ZodCheckProperties", (inst, def) => {
  $ZodCheck.init(inst, def);
  hide(inst, Symbol.iterator, function* () {
    yield inst;
  });
  let entries;
  inst._zod.check = (payload) => {
    if (payload.value == null) {
      payload.issues.push({ expected: "object", code: "invalid_type", input: payload.value, inst });
      return void 0;
    }
    entries ?? (entries = Reflect.ownKeys(def.shape).map((key) => [key, def.shape[key]]));
    const input = payload.value;
    let proms;
    for (const [key, schema] of entries) {
      const result = schema._zod.run({ value: input[key], issues: [] }, {});
      if (result instanceof Promise) {
        proms ?? (proms = []);
        proms.push(result.then((result2) => handleCheckPropertyResult(result2, payload, key)));
      } else {
        handleCheckPropertyResult(result, payload, key);
      }
    }
    if (proms)
      return Promise.all(proms).then(() => void 0);
    return void 0;
  };
});
const $ZodCheckMimeType = /* @__PURE__ */ $constructor("$ZodCheckMimeType", (inst, def) => {
  $ZodCheck.init(inst, def);
  const mimeSet = new Set(def.mime);
  inst._zod.check = (payload) => {
    if (mimeSet.has(payload.value.type))
      return;
    payload.issues.push({
      code: "invalid_value",
      values: def.mime,
      input: payload.value.type,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});
class Doc {
  constructor(args = [], closed = {}) {
    this.content = [];
    this.indent = 0;
    this.args = args;
    this.closed = closed;
  }
  // the compiler catches a child's throw and keeps writing into this doc, so the indent has to unwind with it
  indented(fn) {
    this.indent += 1;
    try {
      fn(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split("\n").filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const content = this?.content ?? [``];
    const factory = new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${content.join("\n")}
};`);
    return factory(...Object.values(this.closed));
  }
}
const version = {
  major: 4,
  minor: 6,
  patch: 7
};
const $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a2;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const defChecks = inst._zod.def.checks;
  const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a2 = inst._zod).deferred ?? (_a2.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks2, ctx) => {
      if (payload.memo)
        return payload;
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks2) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError();
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            attachSchema(payload.issues, currLen, inst);
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          attachSchema(payload.issues, currLen, inst);
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return checkResult.then((checkResult2) => inst._zod.parse(checkResult2, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary2) => {
            return handleCanaryResult(canary2, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return result.then((result2) => runChecks(result2, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return hide(this, "~standard", standardProps(this));
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  }
});
const toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync(inst, value) {
  const ctx = { async: true };
  return toStandardResult(await inst._zod.run({ value, issues: [] }, ctx), ctx);
}
function standardProps(inst) {
  return {
    validate: (value) => {
      const ctx = { async: false };
      try {
        const r = inst._zod.run({ value, issues: [] }, ctx);
        if (!(r instanceof Promise))
          return toStandardResult(r, ctx);
      } catch (_) {
      }
      return validateAsync(inst, value);
    },
    vendor: "zod",
    version: 1
  };
}
const $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = def.pattern ?? anyString;
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_2) {
      }
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
const $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
const $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid$1);
  $ZodStringFormat.init(inst, def);
});
const $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === void 0)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid$1(v));
  } else
    def.pattern ?? (def.pattern = uuid$1());
  $ZodStringFormat.init(inst, def);
});
const $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email$1);
  $ZodStringFormat.init(inst, def);
});
const URL_BAD_FORMAT = 1;
const URL_UNPARSEABLE = 2;
function canParseURL(input) {
  try {
    if (typeof URL !== "undefined" && typeof URL.canParse === "function")
      return URL.canParse(input);
    new URL(input);
    return true;
  } catch {
    return false;
  }
}
function validateURL(trimmed, def) {
  if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) {
    return canParseURL(trimmed) || URL_UNPARSEABLE;
  }
  return parseURLObject(trimmed, def);
}
function parseURLObject(trimmed, def) {
  if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed)) {
    return URL_BAD_FORMAT;
  }
  try {
    if (typeof URL !== "undefined") {
      const URLStatic = URL;
      if (typeof URLStatic.parse === "function")
        return URLStatic.parse(trimmed) ?? URL_UNPARSEABLE;
    }
    return new URL(trimmed);
  } catch {
    return URL_UNPARSEABLE;
  }
}
const asciiTabOrNewline = /[\t\n\r]/g;
function stripTabAndNewline(value) {
  return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url2, hostname2) {
  hostname2.lastIndex = 0;
  return hostname2.test(url2.hostname);
}
function urlProtocolOk(url2, protocol) {
  protocol.lastIndex = 0;
  return protocol.test(url2.protocol.endsWith(":") ? url2.protocol.slice(0, -1) : url2.protocol);
}
const $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      const url2 = validateURL(trimmed, def);
      if (url2 === URL_BAD_FORMAT) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url2 === URL_UNPARSEABLE) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url2 === true) {
        payload.value = stripTabAndNewline(trimmed);
        return;
      }
      if (def.hostname && !urlHostnameOk(url2, def.hostname)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid hostname",
          pattern: def.hostname.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      if (def.protocol && !urlProtocolOk(url2, def.protocol)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid protocol",
          pattern: def.protocol.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      payload.value = def.normalize ? url2.href : stripTabAndNewline(trimmed);
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
const $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji$1());
  $ZodStringFormat.init(inst, def);
});
const $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1))
    throw new Error(`Invalid nanoid length: ${def.length}`);
  def.pattern ?? (def.pattern = def.length === void 0 ? nanoid$1 : nanoidOfLength(def.length));
  $ZodStringFormat.init(inst, def);
});
const $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid$1);
  $ZodStringFormat.init(inst, def);
});
const $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2$1);
  $ZodStringFormat.init(inst, def);
});
const $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid$1);
  $ZodStringFormat.init(inst, def);
});
const $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid$1);
  $ZodStringFormat.init(inst, def);
});
const $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid$1);
  $ZodStringFormat.init(inst, def);
});
const $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime$1(def));
  $ZodStringFormat.init(inst, def);
});
const $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date$2);
  $ZodStringFormat.init(inst, def);
});
const $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time$1(def));
  $ZodStringFormat.init(inst, def);
});
const $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration$1);
  $ZodStringFormat.init(inst, def);
});
const $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4$1);
  $ZodStringFormat.init(inst, def);
});
const ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
  if (!ipv6Alphabet.test(value))
    return false;
  return canParseURL(`http://[${value}]`);
}
const $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6$1);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidIPv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
const $ZodMAC = /* @__PURE__ */ $constructor("$ZodMAC", (inst, def) => {
  def.pattern ?? (def.pattern = mac$1(def.delimiter));
  $ZodStringFormat.init(inst, def);
});
const $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4$1);
  $ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
  const parts = value.split("/");
  if (parts.length !== 2)
    return false;
  const [address, prefix] = parts;
  if (!prefix)
    return false;
  const prefixNum = Number(prefix);
  if (`${prefixNum}` !== prefix)
    return false;
  if (prefixNum < 0 || prefixNum > 128)
    return false;
  return isValidIPv6(address);
}
const $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6$1);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidCIDRv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
const base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
const $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64Charset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
const base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
  if (!base64urlCharset.test(data))
    return false;
  const base642 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base642.padEnd(Math.ceil(base642.length / 4) * 4, "=");
  return isValidBase64(padded);
}
const $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64urlCharset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164$1);
  $ZodStringFormat.init(inst, def);
});
const CC_SANITIZE = /[- ]/g;
function isLuhnAlgo(digits) {
  let length = digits.length;
  let bit = 1;
  let sum = 0;
  while (length) {
    const value = digits.charCodeAt(--length) - 48;
    bit ^= 1;
    sum += bit ? [0, 2, 4, 6, 8, 1, 3, 5, 7, 9][value] : value;
  }
  return sum % 10 === 0;
}
function isValidCreditCard(input) {
  if (!creditCard$1.test(input))
    return false;
  return isLuhnAlgo(input.replace(CC_SANITIZE, ""));
}
const $ZodCreditCard = /* @__PURE__ */ $constructor("$ZodCreditCard", (inst, def) => {
  def.pattern ?? (def.pattern = creditCard$1);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidCreditCard(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "credit_card",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isIso7064Mod97(iban2) {
  let remainder = 0;
  const len = iban2.length;
  for (let i = 4; i < len; i++) {
    const code = iban2.charCodeAt(i);
    remainder = (code >= 65 ? remainder * 100 + (code - 55) : remainder * 10 + (code - 48)) % 97;
  }
  for (let i = 0; i < 4; i++) {
    const code = iban2.charCodeAt(i);
    remainder = (code >= 65 ? remainder * 100 + (code - 55) : remainder * 10 + (code - 48)) % 97;
  }
  return remainder === 1;
}
function isValidIBAN(input) {
  if (!iban$1.test(input))
    return false;
  return isIso7064Mod97(input);
}
const $ZodIBAN = /* @__PURE__ */ $constructor("$ZodIBAN", (inst, def) => {
  def.pattern ?? (def.pattern = iban$1);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidIBAN(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "iban",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
const $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodCustomStringFormat = /* @__PURE__ */ $constructor("$ZodCustomStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (def.fn(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: def.format,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
const $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = number$1;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {
      }
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : void 0 : void 0;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
const $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
const $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean$1;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {
      }
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
const $ZodBigInt = /* @__PURE__ */ $constructor("$ZodBigInt", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = bigint$1;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = BigInt(payload.value);
      } catch (_) {
      }
    if (typeof payload.value === "bigint")
      return payload;
    payload.issues.push({
      expected: "bigint",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
const $ZodBigIntFormat = /* @__PURE__ */ $constructor("$ZodBigIntFormat", (inst, def) => {
  $ZodCheckBigIntFormat.init(inst, def);
  $ZodBigInt.init(inst, def);
});
const $ZodSymbol = /* @__PURE__ */ $constructor("$ZodSymbol", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "symbol")
      return payload;
    payload.issues.push({
      expected: "symbol",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
const $ZodUndefined = /* @__PURE__ */ $constructor("$ZodUndefined", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _undefined$2;
  inst._zod.values = /* @__PURE__ */ new Set([void 0]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "undefined")
      return payload;
    payload.issues.push({
      expected: "undefined",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
const $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null$2;
  inst._zod.values = /* @__PURE__ */ new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
const $ZodAny = /* @__PURE__ */ $constructor("$ZodAny", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
const $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
const $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
const $ZodVoid = /* @__PURE__ */ $constructor("$ZodVoid", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "undefined")
      return payload;
    payload.issues.push({
      expected: "void",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
const $ZodDate = /* @__PURE__ */ $constructor("$ZodDate", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce) {
      try {
        payload.value = new Date(payload.value);
      } catch (_err) {
      }
    }
    const input = payload.value;
    const isDate = input instanceof Date;
    const isValidDate = isDate && !Number.isNaN(input.getTime());
    if (isValidDate)
      return payload;
    payload.issues.push({
      expected: "date",
      code: "invalid_type",
      input,
      ...isDate ? { received: "Invalid Date" } : {},
      inst
    });
    return payload;
  };
});
function capSize(inst, size) {
  const caps = sizeCaps(inst._zod.def.checks);
  if (!caps.length)
    return;
  const cap = Math.min(...caps.map((c) => c[0]));
  const parse2 = inst._zod.parse;
  inst._zod.parse = (payload, ctx) => {
    const n = size(payload.value);
    if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
      for (const [max, ch] of sizeCaps(inst._zod.def.checks)) {
        if (n > max && ch._zod.def.when(payload)) {
          const start = payload.issues.length;
          ch._zod.check(payload);
          payload.issues[start].continue = false;
          attachSchema(payload.issues, start, inst);
          return payload;
        }
      }
    }
    return parse2(payload, ctx);
  };
}
const arraySize = (input) => Array.isArray(input) ? input.length : -1;
const mapSize = (input) => input instanceof Map ? input.size : -1;
const setSize = (input) => input instanceof Set ? input.size : -1;
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
const $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo2 ? memo2.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
    const proms = [];
    const abortEarly = ctx?.abortEarly;
    for (let i = 0; i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result2) => handleArrayResult(result2, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
        if (abortEarly && result.issues.length !== 0 && aborted(result))
          break;
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
  capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input, optin, optout) {
  const isPresent = key in input;
  const isOptionalOut = optout === "optional";
  if (!isPresent && isOptionalOut && optin === "optional") {
    return;
  }
  if (result.issues.length) {
    if (optin !== void 0 && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && optin === void 0) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [key]
      });
    }
    return;
  }
  if (result.value === void 0) {
    if (isPresent || optin === "defaulted" && !isOptionalOut) {
      final.value[key] = void 0;
    }
  } else {
    final.value[key] = result.value;
  }
}
const NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  const ownSymbols = Object.getOwnPropertySymbols(def.shape);
  const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
  const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
  for (const k of allKeys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    allKeys,
    symbolKeys,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const optin = _catchall.optin;
  const optout = _catchall.optout;
  let seen = 0;
  for (const key in input) {
    if (abortEarly && payload.issues.length !== seen) {
      if (aborted(payload, seen))
        break;
      seen = payload.issues.length;
    }
    if (keySet.has(key))
      continue;
    if (key === "__proto__") {
      if (t === "never")
        unrecognized.push(key);
      continue;
    }
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input, optin, optout)));
    } else {
      handlePropertyResult(r, payload, key, input, optin, optout);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst,
      // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
      continue: true
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
const $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  const sh = desc?.get ? desc.get.raw : def.shape ?? {};
  if (sh) {
    const get = () => {
      const newSh = { ...sh };
      Object.defineProperty(def, "shape", { value: newSh });
      get.raw = newSh;
      return newSh;
    };
    get.raw = sh;
    Object.defineProperty(def, "shape", { get });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazyInternal(inst, "propValues", (zod) => {
    const shape = zod.def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        if (!Object.prototype.hasOwnProperty.call(propValues, key)) {
          assignProp(propValues, key, /* @__PURE__ */ new Set());
        }
        for (const v of field.values)
          propValues[key].add(v);
        if (field.optin !== void 0)
          propValues[key].add(void 0);
      }
    }
    return propValues;
  });
  const isObject$1 = isObject;
  const catchall = def.catchall;
  let value;
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject$1(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
    const proms = [];
    const shape = value.shape;
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const key of value.allKeys) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      if (key === "__proto__")
        continue;
      const el = shape[key];
      const optin = el._zod.optin;
      const optout = el._zod.optout;
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input, optin, optout)));
      } else {
        handlePropertyResult(r, payload, key, input, optin, optout);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
  };
});
const $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const memo2 = globalConfig.memoizer;
  const generateFastpass = (shape) => {
    const normalized = _normalized.value;
    const syms = normalized.symbolKeys;
    const doc = new Doc(["payload", "ctx"], { shape, inst, memo: memo2, syms });
    const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    doc.write(`const input = payload.value;`);
    const ids = /* @__PURE__ */ Object.create(null);
    let counter = 0;
    for (const key of normalized.allKeys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(memo2 ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
    for (const key of normalized.allKeys) {
      if (key === "__proto__")
        continue;
      const id = ids[key];
      const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
      const isPresent = `${k} in input`;
      const schema = shape[key];
      const optin = schema?._zod?.optin;
      const isOptionalIn = optin !== void 0;
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(k)};`);
      if (isOptionalIn && isOptionalOut) {
        const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
        doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
        if (optin === "defaulted") {
          doc.write(`newResult[${k}] = ${id}.value;`);
        } else {
          doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
        }
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    return doc.compile();
  };
  let fastpass;
  const isObject$1 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval$1 = allowsEval;
  const fastEnabled = jit && allowsEval$1.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject$1(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === true);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
const $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0);
  defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
  defineLazyInternal(inst, "values", (zod) => {
    if (zod.def.options.every((o) => o._zod.values)) {
      return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return void 0;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    if (zod.def.options.every((o) => o._zod.pattern)) {
      const patterns = zod.def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return void 0;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results2) => {
      return handleUnionResults(results2, payload, inst, ctx);
    });
  };
});
function handleExclusiveUnionResults(results, final, inst, ctx) {
  const matches = [];
  for (let i = 0; i < results.length; i++) {
    if (results[i].issues.length === 0)
      matches.push(i);
  }
  if (matches.length === 1) {
    final.value = results[matches[0]].value;
    return final;
  }
  if (matches.length === 0) {
    final.issues.push({
      code: "invalid_union",
      input: final.value,
      inst,
      errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
    });
  } else {
    final.issues.push({
      code: "invalid_union",
      input: final.value,
      inst,
      errors: [],
      inclusive: false,
      matches
    });
  }
  return final;
}
const $ZodXor = /* @__PURE__ */ $constructor("$ZodXor", (inst, def) => {
  $ZodUnion.init(inst, def);
  def.inclusive = false;
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        results.push(result);
      }
    }
    if (!async)
      return handleExclusiveUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results2) => {
      return handleExclusiveUnionResults(results2, payload, inst, ctx);
    });
  };
});
function discriminatorMap(def) {
  const map2 = /* @__PURE__ */ new Map();
  for (const option of def.options) {
    const values = option._zod.propValues?.[def.discriminator];
    if (!values || values.size === 0)
      throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
    for (const value of values) {
      if (map2.has(value)) {
        if (value !== void 0)
          throw new Error(`Duplicate discriminator value "${String(value)}"`);
        map2.set(value, null);
      } else {
        map2.set(value, option);
      }
    }
  }
  return map2;
}
const $ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
  def.inclusive = false;
  $ZodUnion.init(inst, def);
  const _super = inst._zod.parse;
  defineLazyInternal(inst, "propValues", (zod) => {
    const propValues = {};
    let undefinedCount = 0;
    for (const option of zod.def.options) {
      const pv = option._zod.propValues;
      if (!pv || Object.keys(pv).length === 0)
        throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
      if (pv[zod.def.discriminator]?.has(void 0))
        undefinedCount++;
      for (const [k, v] of Object.entries(pv)) {
        if (!Object.prototype.hasOwnProperty.call(propValues, k)) {
          assignProp(propValues, k, /* @__PURE__ */ new Set());
        }
        for (const val of v) {
          propValues[k].add(val);
        }
      }
    }
    if (!zod.def.unionFallback && undefinedCount > 1)
      propValues[zod.def.discriminator]?.delete(void 0);
    return propValues;
  });
  def.options.forEach((option, i) => {
    const propShape = rawShape(option._zod.def);
    if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator)) {
      throw new Error(`Invalid discriminated union option at index "${i}"`);
    }
  });
  const disc = cached(() => discriminatorMap(def));
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        code: "invalid_type",
        expected: "object",
        input,
        inst
      });
      return payload;
    }
    const value = input?.[def.discriminator];
    const opt = disc.value.get(value);
    if (opt && (value !== void 0 || ctx.direction !== "backward")) {
      return opt._zod.run(payload, ctx);
    }
    if (def.unionFallback || ctx.direction === "backward") {
      return _super(payload, ctx);
    }
    payload.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: def.discriminator,
      options: Array.from(disc.value.keys()).filter((value2) => disc.value.get(value2) !== null),
      input,
      path: [def.discriminator],
      inst
    });
    return payload;
  };
});
const $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left2, right2]) => {
        return handleIntersectionResults(payload, left2, right2);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    if (Object.prototype.hasOwnProperty.call(newObj, "__proto__"))
      delete newObj.__proto__;
    for (const key of sharedKeys) {
      if (key === "__proto__")
        continue;
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = /* @__PURE__ */ new Map();
  let unrecIssue;
  const keyIssues = /* @__PURE__ */ new Map();
  const collect = (iss, side) => {
    let keys;
    if (iss.code === "unrecognized_keys" && !iss.path?.length) {
      unrecIssue ?? (unrecIssue = iss);
      keys = iss.keys;
    } else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
      const k = String(iss.path[0]);
      if (!keyIssues.has(k))
        keyIssues.set(k, iss);
      keys = [k];
    } else {
      return false;
    }
    for (const k of keys) {
      if (!unrecKeys.has(k))
        unrecKeys.set(k, {});
      unrecKeys.get(k)[side] = true;
    }
    return true;
  };
  for (const iss of left.issues) {
    if (!collect(iss, "l"))
      result.issues.push(iss);
  }
  for (const iss of right.issues) {
    if (!collect(iss, "r"))
      result.issues.push(iss);
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length) {
    const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
    if (aggregated.length)
      result.issues.push({ ...unrecIssue, keys: aggregated });
    for (const k of bothKeys) {
      if (!aggregated.includes(k) && keyIssues.has(k))
        result.issues.push(keyIssues.get(k));
    }
  }
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    if (aborted(result))
      return result;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
const $ZodTuple = /* @__PURE__ */ $constructor("$ZodTuple", (inst, def) => {
  $ZodType.init(inst, def);
  const items = def.items;
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        input,
        inst,
        expected: "tuple",
        code: "invalid_type"
      });
      return payload;
    }
    payload.value = memo2 ? memo2.alloc(inst, payload, [], ctx) : [];
    const proms = [];
    const optinStart = getTupleOptStart(items, "optin");
    const optoutStart = getTupleOptStart(items, "optout");
    if (!def.rest) {
      if (input.length < optinStart) {
        payload.issues.push({
          code: "too_small",
          minimum: optinStart,
          inclusive: true,
          input,
          inst,
          origin: "array"
        });
        return payload;
      }
      if (input.length > items.length) {
        payload.issues.push({
          code: "too_big",
          maximum: items.length,
          inclusive: true,
          input,
          inst,
          origin: "array"
        });
      }
    }
    const itemResults = new Array(items.length);
    const abortEarly = def.rest ? ctx?.abortEarly : void 0;
    let itemAborted = false;
    for (let i = 0; i < items.length; i++) {
      const r = items[i]._zod.run({ value: input[i], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((rr) => {
          itemResults[i] = rr;
        }));
      } else {
        itemResults[i] = r;
        if (abortEarly && !itemAborted && r.issues.length)
          itemAborted = aborted(r);
      }
    }
    if (def.rest && !itemAborted) {
      let i = items.length - 1;
      const rest = input.slice(items.length);
      let seen = payload.issues.length;
      for (const el of rest) {
        if (abortEarly && payload.issues.length !== seen) {
          if (aborted(payload, seen))
            break;
          seen = payload.issues.length;
        }
        i++;
        const result = def.rest._zod.run({ value: el, issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((r) => handleTupleResult(r, payload, i)));
        } else {
          handleTupleResult(result, payload, i);
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => handleTupleResults(itemResults, payload, items, input, optoutStart));
    }
    return handleTupleResults(itemResults, payload, items, input, optoutStart);
  };
});
function getTupleOptStart(items, key) {
  for (let i = items.length - 1; i >= 0; i--) {
    const omittable = key === "optin" ? items[i]._zod.optin !== void 0 : items[i]._zod.optout === "optional";
    if (!omittable)
      return i + 1;
  }
  return 0;
}
function handleTupleResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
function handleTupleResults(itemResults, final, items, input, optoutStart) {
  for (let i = 0; i < items.length; i++) {
    const r = itemResults[i];
    const isPresent = i < input.length;
    if (!isPresent && i >= optoutStart && items[i]._zod.optin === "optional") {
      final.value.length = i;
      break;
    }
    if (r.issues.length) {
      if (!isPresent && i >= optoutStart) {
        final.value.length = i;
        break;
      }
      final.issues.push(...prefixIssues(i, r.issues));
    }
    final.value[i] = r.value;
  }
  for (let i = final.value.length - 1; i >= input.length; i--) {
    if (items[i]._zod.optout === "optional" && final.value[i] === void 0) {
      final.value.length = i;
    } else {
      break;
    }
  }
  return final;
}
const $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values && !def.partial) {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      const recordKeys = /* @__PURE__ */ new Set();
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          if (key === "__proto__")
            continue;
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          if (outKey === "__proto__")
            continue;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result2) => {
              if (result2.issues.length) {
                payload.issues.push(...prefixIssues(key, result2.issues));
              }
              payload.value[outKey] = result2.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          if (def.mode === "loose") {
            if (key === "__proto__")
              continue;
            payload.value[key] = input[key];
          } else {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          }
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    } else {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      let unrecognized;
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number$1.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else if (values) {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const outKey = keyResult.value;
        if (outKey === "__proto__")
          continue;
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result2) => {
            if (result2.issues.length) {
              payload.issues.push(...prefixIssues(key, result2.issues));
            }
            payload.value[outKey] = result2.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[outKey] = result.value;
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
const $ZodMap = /* @__PURE__ */ $constructor("$ZodMap", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!(input instanceof Map)) {
      payload.issues.push({
        expected: "map",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    payload.value = memo2 ? memo2.alloc(inst, payload, /* @__PURE__ */ new Map(), ctx) : /* @__PURE__ */ new Map();
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const [key, value] of input) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
      const valueResult = def.valueType._zod.run({ value, issues: [] }, ctx);
      if (keyResult instanceof Promise || valueResult instanceof Promise) {
        proms.push(Promise.all([keyResult, valueResult]).then(([keyResult2, valueResult2]) => {
          handleMapResult(keyResult2, valueResult2, payload, key, input, inst, ctx);
        }));
      } else {
        handleMapResult(keyResult, valueResult, payload, key, input, inst, ctx);
      }
    }
    if (proms.length)
      return Promise.all(proms).then(() => payload);
    return payload;
  };
  capSize(inst, mapSize);
});
function handleMapResult(keyResult, valueResult, final, key, input, inst, ctx) {
  if (keyResult.issues.length) {
    if (propertyKeyTypes.has(typeof key)) {
      final.issues.push(...prefixIssues(key, keyResult.issues));
    } else {
      final.issues.push({
        code: "invalid_key",
        origin: "map",
        input,
        inst,
        issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config()))
      });
    }
  }
  if (valueResult.issues.length) {
    if (propertyKeyTypes.has(typeof key)) {
      final.issues.push(...prefixIssues(key, valueResult.issues));
    } else {
      final.issues.push({
        origin: "map",
        code: "invalid_element",
        input,
        inst,
        key,
        issues: valueResult.issues.map((iss) => finalizeIssue(iss, ctx, config()))
      });
    }
  }
  final.value.set(keyResult.value, valueResult.value);
}
const $ZodSet = /* @__PURE__ */ $constructor("$ZodSet", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!(input instanceof Set)) {
      payload.issues.push({
        input,
        inst,
        expected: "set",
        code: "invalid_type"
      });
      return payload;
    }
    const proms = [];
    payload.value = memo2 ? memo2.alloc(inst, payload, /* @__PURE__ */ new Set(), ctx) : /* @__PURE__ */ new Set();
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const item of input) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      const result = def.valueType._zod.run({ value: item, issues: [] }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result2) => handleSetResult(result2, payload)));
      } else
        handleSetResult(result, payload);
    }
    if (proms.length)
      return Promise.all(proms).then(() => payload);
    return payload;
  };
  capSize(inst, setSize);
});
function handleSetResult(result, final) {
  if (result.issues.length) {
    final.issues.push(...result.issues);
  }
  final.value.add(result.value);
}
const $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  defineLazyInternal(inst, "pattern", (zod) => {
    const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
    return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
const $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const values = new Set(def.values);
  inst._zod.values = values;
  defineLazyInternal(inst, "pattern", (zod) => {
    const vals = zod.def.values;
    return new RegExp(vals.length ? `^(${vals.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
const $ZodFile = /* @__PURE__ */ $constructor("$ZodFile", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input instanceof File)
      return payload;
    payload.issues.push({
      expected: "file",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
const $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  globalConfig.memoizer?.guard(inst);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output2) => {
        payload.value = output2;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError();
    }
    payload.value = _out;
    return payload;
  };
});
function handleOptionalResult(payload, result) {
  payload.value = result.issues.length ? void 0 : result.value;
  return payload;
}
const $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  inst._zod.optout = "optional";
  defineLazyInternal(inst, "values", (zod) => {
    const values = zod.def.innerType._zod.values;
    return values ? /* @__PURE__ */ new Set([...values, void 0]) : void 0;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === void 0) {
      if (def.innerType._zod.optin !== "defaulted")
        return payload;
      const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
      if (result instanceof Promise)
        return result.then((result2) => handleOptionalResult(payload, result2));
      return handleOptionalResult(payload, result);
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
const $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
const $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
  });
  defineLazyInternal(inst, "values", (zod) => {
    return zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
const $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleDefaultResult(result2, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === void 0) {
    payload.value = def.defaultValue;
  }
  return payload;
}
const $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
const $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => {
    const v = zod.def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleNonOptionalResult(result2, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === void 0) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
const $ZodSuccess = /* @__PURE__ */ $constructor("$ZodSuccess", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError("ZodSuccess");
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => {
        payload.value = result2.issues.length === 0;
        return payload;
      });
    }
    payload.value = result.issues.length === 0;
    return payload;
  };
});
function handleCatchResult(payload, result, def, ctx) {
  if (!result.issues.length) {
    payload.value = result.value;
    if (result.memo)
      payload.memo = true;
    return payload;
  }
  payload.value = def.catchValue({
    ...result,
    value: payload.value,
    error: {
      issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
    },
    input: payload.value
  });
  return payload;
}
const $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleCatchResult(payload, result2, def, ctx));
    }
    return handleCatchResult(payload, result, def, ctx);
  };
});
const $ZodNaN = /* @__PURE__ */ $constructor("$ZodNaN", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "number" || !Number.isNaN(payload.value)) {
      payload.issues.push({
        input: payload.value,
        inst,
        expected: "nan",
        code: "invalid_type"
      });
      return payload;
    }
    return payload;
  };
});
const $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right2) => handlePipeResult(right2, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left2) => handlePipeResult(left2, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues }, ctx);
}
const $ZodCodec = /* @__PURE__ */ $constructor("$ZodCodec", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    const direction = ctx.direction || "forward";
    if (direction === "forward") {
      const left = def.in._zod.run(payload, ctx);
      if (left instanceof Promise) {
        return left.then((left2) => handleCodecAResult(left2, def, ctx));
      }
      return handleCodecAResult(left, def, ctx);
    } else {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right2) => handleCodecAResult(right2, def, ctx));
      }
      return handleCodecAResult(right, def, ctx);
    }
  };
});
function handleCodecAResult(result, def, ctx) {
  if (result.issues.length) {
    result.aborted = true;
    return result;
  }
  const direction = ctx.direction || "forward";
  if (direction === "forward") {
    const transformed = def.transform(result.value, result);
    if (transformed instanceof Promise) {
      return transformed.then((value) => handleCodecTxResult(result, value, def.out, ctx));
    }
    return handleCodecTxResult(result, transformed, def.out, ctx);
  } else {
    const transformed = def.reverseTransform(result.value, result);
    if (transformed instanceof Promise) {
      return transformed.then((value) => handleCodecTxResult(result, value, def.in, ctx));
    }
    return handleCodecTxResult(result, transformed, def.in, ctx);
  }
}
function handleCodecTxResult(left, value, nextSchema, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return nextSchema._zod.run({ value, issues: left.issues }, ctx);
}
const $ZodPreprocess = /* @__PURE__ */ $constructor("$ZodPreprocess", (inst, def) => {
  $ZodPipe.init(inst, def);
});
const $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  if (!payload.memo)
    payload.value = Object.freeze(payload.value);
  return payload;
}
function leafPattern(schema) {
  const def = schema._zod.def;
  let pattern = def.pattern;
  let isInt = !!def.format?.includes("int");
  let minimum;
  let maximum;
  for (const ch of def.checks ?? []) {
    const d = ch._zod.def;
    if (d.pattern)
      pattern = d.pattern;
    isInt || (isInt = !!d.format?.includes("int"));
    const lo = d.minimum ?? d.length;
    const hi = d.maximum ?? d.length;
    if (lo !== void 0 && (minimum === void 0 || lo > minimum))
      minimum = lo;
    if (hi !== void 0 && (maximum === void 0 || hi < maximum))
      maximum = hi;
  }
  if (pattern)
    return pattern.source;
  if (minimum !== void 0 && maximum !== void 0 && minimum > maximum)
    return "(?!)";
  if (minimum !== void 0 || maximum !== void 0)
    return string$1({ minimum, maximum }).source;
  const own2 = schema._zod.pattern;
  return (isInt && own2 === number$1 ? integer : own2)?.source;
}
function partPattern(schema) {
  const def = schema._zod.def;
  const own2 = schema._zod.pattern?.source;
  const inner = def.innerType ?? schema._zod.innerType;
  if (inner) {
    const before = inner._zod.pattern?.source;
    const after = partPattern(inner);
    if (own2 && before && after && after !== before) {
      return own2.replace(cleanRegex(before), () => cleanRegex(after));
    }
    return own2;
  }
  if (def.options) {
    const sources = def.options.map(partPattern);
    if (sources.every(Boolean))
      return `^(${sources.map((s) => cleanRegex(s)).join("|")})$`;
  }
  return leafPattern(schema);
}
const $ZodTemplateLiteral = /* @__PURE__ */ $constructor("$ZodTemplateLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const regexParts = [];
  for (const part of def.parts) {
    if (typeof part === "object" && part !== null) {
      const source = partPattern(part);
      if (!source) {
        throw new Error(`Invalid template literal part, no pattern found: ${[...part._zod.traits].shift()}`);
      }
      regexParts.push(cleanRegex(source));
    } else if (part === null || primitiveTypes.has(typeof part)) {
      regexParts.push(escapeRegex(`${part}`));
    } else {
      throw new Error(`Invalid template literal part: ${part}`);
    }
  }
  inst._zod.pattern = new RegExp(`^${regexParts.join("")}$`);
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "string") {
      payload.issues.push({
        input: payload.value,
        inst,
        expected: "string",
        code: "invalid_type"
      });
      return payload;
    }
    inst._zod.pattern.lastIndex = 0;
    if (!inst._zod.pattern.test(payload.value)) {
      payload.issues.push({
        input: payload.value,
        inst,
        code: "invalid_format",
        format: def.format ?? "template_literal",
        pattern: inst._zod.pattern.source
      });
      return payload;
    }
    return payload;
  };
});
const $ZodFunction = /* @__PURE__ */ $constructor("$ZodFunction", (inst, def) => {
  $ZodType.init(inst, def);
  Object.defineProperty(inst, "_def", { value: def });
  inst._zod.def = def;
  inst.implement = (func) => {
    if (typeof func !== "function") {
      throw new Error("implement() must be called with a function");
    }
    return Object.defineProperty(function(...args) {
      const parsedArgs = inst._def.input ? parse$2(inst._def.input, args) : args;
      const result = Reflect.apply(func, this, parsedArgs);
      if (inst._def.output) {
        return parse$2(inst._def.output, result);
      }
      return result;
    }, "_zod", { value: inst._zod, enumerable: false });
  };
  inst.implementAsync = (func) => {
    if (typeof func !== "function") {
      throw new Error("implementAsync() must be called with a function");
    }
    return Object.defineProperty(async function(...args) {
      const parsedArgs = inst._def.input ? await parseAsync$1(inst._def.input, args) : args;
      const result = await Reflect.apply(func, this, parsedArgs);
      if (inst._def.output) {
        return await parseAsync$1(inst._def.output, result);
      }
      return result;
    }, "_zod", { value: inst._zod, enumerable: false });
  };
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "function") {
      payload.issues.push({
        code: "invalid_type",
        expected: "function",
        input: payload.value,
        inst
      });
      return payload;
    }
    const hasPromiseOutput = inst._def.output && inst._def.output._zod.def.type === "promise";
    if (hasPromiseOutput) {
      payload.value = inst.implementAsync(payload.value);
    } else {
      payload.value = inst.implement(payload.value);
    }
    return payload;
  };
  inst.input = (...args) => {
    const F = inst.constructor;
    if (Array.isArray(args[0])) {
      return new F({
        type: "function",
        input: new $ZodTuple({
          type: "tuple",
          items: args[0],
          rest: args[1]
        }),
        output: inst._def.output
      });
    }
    return new F({
      type: "function",
      input: args[0],
      output: inst._def.output
    });
  };
  inst.output = (output) => {
    const F = inst.constructor;
    return new F({
      type: "function",
      input: inst._def.input,
      output
    });
  };
  return inst;
});
const $ZodPromise = /* @__PURE__ */ $constructor("$ZodPromise", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    return Promise.resolve(payload.value).then((inner) => def.innerType._zod.run({ value: inner, issues: [] }, ctx));
  };
});
const $ZodLazy = /* @__PURE__ */ $constructor("$ZodLazy", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "innerType", () => {
    const d = def;
    if (!d._cachedInner)
      d._cachedInner = def.getter();
    return d._cachedInner;
  });
  defineLazyInternal(inst, "pattern", (zod) => zod.innerType?._zod?.pattern);
  defineLazyInternal(inst, "propValues", (zod) => zod.innerType?._zod?.propValues);
  defineLazyInternal(inst, "optin", (zod) => zod.innerType?._zod?.optin ?? void 0);
  defineLazyInternal(inst, "optout", (zod) => zod.innerType?._zod?.optout ?? void 0);
  inst._zod.parse = (payload, ctx) => {
    const inner = inst._zod.innerType;
    return inner._zod.run(payload, ctx);
  };
});
const $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r2) => handleRefineResult(r2, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      // incorporates params.error into issue reporting
      path: [...inst._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !inst._zod.def.abort
      // params: inst._zod.def.params,
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
class $ZodCyclicError extends Error {
  constructor() {
    super(`Cannot parse a reference cycle that closes through a transform`);
    this.name = "ZodCyclicError";
  }
}
const STATE = "~memo";
const NO_ISSUES = [];
function isRef(value) {
  return value !== null && typeof value === "object";
}
function cloneIssues(issues) {
  return issues.map((iss) => iss.path ? { ...iss, path: iss.path.slice() } : { ...iss });
}
const recursive = /* @__PURE__ */ new WeakMap();
const NONE = 0;
const ASSUMED = 1;
const PROVEN = 2;
function isRecursive(inst, stack, resolve2) {
  const cached2 = recursive.get(inst);
  if (cached2 !== void 0)
    return cached2 ? PROVEN : NONE;
  if (stack.has(inst))
    return PROVEN;
  stack.add(inst);
  let result = NONE;
  const check2 = (child) => {
    if (result !== PROVEN && child?._zod) {
      const answer = isRecursive(child, stack);
      if (answer > result)
        result = answer;
    }
  };
  const shape = (sh, spread) => {
    let answer = NONE;
    for (const key of Reflect.ownKeys(sh)) {
      const desc = Object.getOwnPropertyDescriptor(sh, key);
      if (!desc.enumerable)
        continue;
      const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack) : NONE;
      if (child > answer)
        answer = child;
    }
    return answer;
  };
  const merge2 = (answer) => {
    if (answer > result)
      result = answer;
  };
  const def = inst._zod.def;
  const kind = def.type;
  switch (kind) {
    case "object": {
      const raw = rawShape(def);
      merge2(raw ? shape(raw) : ASSUMED);
      check2(def.catchall);
      break;
    }
    case "array":
      check2(def.element);
      break;
    case "tuple":
      for (const el of def.items)
        check2(el);
      check2(def.rest);
      break;
    case "record":
    case "map":
      check2(def.keyType);
      check2(def.valueType);
      break;
    case "set":
      check2(def.valueType);
      break;
    case "union":
      for (const el of def.options)
        check2(el);
      break;
    case "intersection":
      check2(def.left);
      check2(def.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      check2(def.innerType);
      break;
    case "pipe":
      check2(def.in);
      check2(def.out);
      break;
    case "function":
      check2(def.input);
      check2(def.output);
      break;
    // `$ZodLazy` caches its inner on the def, so a resolved edge is followed exactly
    case "lazy": {
      const inner = def._cachedInner ?? void 0;
      merge2(inner ? isRecursive(inner, stack) : ASSUMED);
      break;
    }
    // a leaf by choice: `parts` are regex fragments, not data positions
    case "template_literal":
    // leaves
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default: {
      for (const key in def) {
        const desc = Object.getOwnPropertyDescriptor(def, key);
        if (!desc || desc.get)
          continue;
        const value = desc.value;
        if (!value || typeof value !== "object")
          continue;
        if (value._zod)
          check2(value);
        else if (Array.isArray(value))
          for (const el of value)
            check2(el);
      }
    }
  }
  stack.delete(inst);
  return settle(inst, result);
}
function settle(inst, answer) {
  if (answer !== ASSUMED)
    recursive.set(inst, answer === PROVEN);
  return answer;
}
function bucketFor(state, inst) {
  let bucket = state.buckets.get(inst);
  if (!bucket) {
    bucket = /* @__PURE__ */ new WeakMap();
    state.buckets.set(inst, bucket);
  }
  return bucket;
}
let handoff;
const open = [];
const memo = {
  alloc(_inst, payload, empty) {
    const bucket = handoff;
    if (!bucket)
      return empty;
    handoff = void 0;
    const entry = { value: empty, issues: null };
    bucket.set(payload.value, entry);
    open.push(entry);
    return empty;
  },
  guard(inst) {
    var _a2;
    (_a2 = inst._zod).deferred ?? (_a2.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value))
          throw new $ZodCyclicError();
        return base(payload, ctx);
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  },
  attach(inst) {
    var _a2;
    let isRecursiveInst;
    let rechecked = false;
    let lastCtx;
    let lastBucket;
    (_a2 = inst._zod).deferred ?? (_a2.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (isRecursiveInst === void 0) {
          const walked = isRecursive(inst, /* @__PURE__ */ new Set());
          if (walked === NONE) {
            inst._zod.parse = base;
            if (inst._zod.run === wrapped)
              inst._zod.run = base;
            return base(payload, ctx);
          }
          if (walked === PROVEN || rechecked)
            isRecursiveInst = true;
          else
            rechecked = true;
        }
        const input = payload.value;
        if (!isRef(input))
          return base(payload, ctx);
        let state = ctx[STATE];
        if (!state) {
          state = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 };
          ctx[STATE] = state;
        }
        let bucket;
        if (lastCtx === ctx) {
          bucket = lastBucket;
        } else {
          bucket = bucketFor(state, inst);
          lastCtx = ctx;
          lastBucket = bucket;
        }
        const hit = bucket.get(input);
        if (hit) {
          payload.value = hit.value;
          if (hit.issues) {
            if (hit.issues.length)
              payload.issues.push(...cloneIssues(hit.issues));
          } else {
            payload.memo = true;
            state.backEdges ?? (state.backEdges = /* @__PURE__ */ new WeakSet());
            state.backEdges.add(hit.value);
          }
          return payload;
        }
        handoff = bucket;
        const depth = open.length;
        const result = base(payload, ctx);
        handoff = void 0;
        const entry = open.length > depth ? open.pop() : void 0;
        if (result instanceof Promise) {
          return result.then((r) => {
            if (entry)
              entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
            return r;
          });
        }
        if (entry)
          entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
        return result;
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  }
};
function memoizer() {
  return memo;
}
function isBackEdge(ctx, value) {
  const backEdges = ctx[STATE]?.backEdges;
  return backEdges !== void 0 && isRef(value) && backEdges.has(value);
}
const error = () => {
  const Sizable = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const FormatDictionary = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  };
  const TypeDictionary = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function getTypeName(type, input) {
    if (type === "number" && typeof input === "number" && !Number.isFinite(input)) {
      return String(input);
    }
    return TypeDictionary[type] ?? type;
  }
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type": {
        const expected = getTypeName(issue2.expected);
        const receivedType = parsedType(issue2.input);
        const received = getTypeName(receivedType, issue2.input);
        return `Invalid input: expected ${expected}, received ${received}`;
      }
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Invalid input: expected ${stringifyPrimitive(issue2.values[0])}`;
        return `Invalid option: expected one of ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.exact ? "exactly " : issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Too big: expected ${issue2.origin ?? "value"} to have ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elements"}`;
        return `Too big: expected ${issue2.origin ?? "value"} to be ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.exact ? "exactly " : issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Too small: expected ${issue2.origin} to have ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Too small: expected ${issue2.origin} to be ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `Invalid string: must start with "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Invalid string: must end with "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Invalid string: must include "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Invalid string: must match pattern ${_issue.pattern}`;
        return `Invalid ${FormatDictionary[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue2.origin}`;
      case "invalid_union":
        if (issue2.options && Array.isArray(issue2.options) && issue2.options.length > 0) {
          const opts = issue2.options.map((o) => `'${o}'`).join(" | ");
          return `Invalid discriminator value. Expected ${opts}`;
        }
        if (issue2.inclusive === false) {
          return "Invalid input: more than one option matched";
        }
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue2.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function en() {
  return {
    localeError: error()
  };
}
var _a;
class $ZodRegistry {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap();
    this._idmap = /* @__PURE__ */ new Map();
  }
  add(schema, ..._meta) {
    const meta2 = _meta[0];
    this._map.set(schema, meta2);
    if (meta2 && typeof meta2 === "object" && "id" in meta2) {
      this._idmap.set(meta2.id, schema);
    }
    return this;
  }
  clear() {
    this._map = /* @__PURE__ */ new WeakMap();
    this._idmap = /* @__PURE__ */ new Map();
    return this;
  }
  remove(schema) {
    const meta2 = this._map.get(schema);
    if (meta2 && typeof meta2 === "object" && "id" in meta2) {
      this._idmap.delete(meta2.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : void 0;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry();
}
(_a = globalThis).__zod_globalRegistry ?? (_a.__zod_globalRegistry = registry());
const globalRegistry = globalThis.__zod_globalRegistry;
function snapshotChecks(def) {
  if (def.checks)
    def.checks = [...def.checks];
  return def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class, params) {
  return new Class(snapshotChecks({ type: "string", ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _emoji(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _mac(Class, params) {
  return new Class({
    type: "string",
    format: "mac",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _creditCard(Class, params) {
  return new Class({
    type: "string",
    format: "credit_card",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _iban(Class, params) {
  return new Class({
    type: "string",
    format: "iban",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _number(Class, params) {
  return new Class(snapshotChecks({ type: "number", checks: [], ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _float32(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "float32",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _float64(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "float64",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _int32(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "int32",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uint32(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "uint32",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _bigint(Class, params) {
  return new Class({
    type: "bigint",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _int64(Class, params) {
  return new Class({
    type: "bigint",
    check: "bigint_format",
    abort: false,
    format: "int64",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uint64(Class, params) {
  return new Class({
    type: "bigint",
    check: "bigint_format",
    abort: false,
    format: "uint64",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _symbol(Class, params) {
  return new Class({
    type: "symbol",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _undefined$1(Class, params) {
  return new Class({
    type: "undefined",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _null$1(Class, params) {
  return new Class({
    type: "null",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _any(Class) {
  return new Class({
    type: "any"
  });
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _void$1(Class, params) {
  return new Class({
    type: "void",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _date(Class, params) {
  return new Class({
    type: "date",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nan(Class, params) {
  return new Class({
    type: "nan",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _positive(params) {
  return /* @__PURE__ */ _gt(0, params);
}
// @__NO_SIDE_EFFECTS__
function _negative(params) {
  return /* @__PURE__ */ _lt(0, params);
}
// @__NO_SIDE_EFFECTS__
function _nonpositive(params) {
  return /* @__PURE__ */ _lte(0, params);
}
// @__NO_SIDE_EFFECTS__
function _nonnegative(params) {
  return /* @__PURE__ */ _gte(0, params);
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
// @__NO_SIDE_EFFECTS__
function _maxSize(maximum, params) {
  return new $ZodCheckMaxSize({
    check: "max_size",
    ...normalizeParams(params),
    maximum
  });
}
// @__NO_SIDE_EFFECTS__
function _minSize(minimum, params) {
  return new $ZodCheckMinSize({
    check: "min_size",
    ...normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _size(size, params) {
  return new $ZodCheckSizeEquals({
    check: "size_equals",
    ...normalizeParams(params),
    size
  });
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
// @__NO_SIDE_EFFECTS__
function _property(property, schema, params) {
  return new $ZodCheckProperty({
    check: "property",
    property,
    schema,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _properties(shape, params) {
  return new $ZodCheckProperties({
    check: "properties",
    shape,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _mime(types, params) {
  return new $ZodCheckMimeType({
    check: "mime_type",
    mime: types,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
  return /* @__PURE__ */ _overwrite((input) => input.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
  return /* @__PURE__ */ _overwrite((input) => input.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
  return /* @__PURE__ */ _overwrite((input) => input.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
  return /* @__PURE__ */ _overwrite((input) => input.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
  return /* @__PURE__ */ _overwrite((input) => slugify(input));
}
// @__NO_SIDE_EFFECTS__
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    // get element() {
    //   return element;
    // },
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _file(Class, params) {
  return new Class({
    type: "file",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _custom(Class, fn, _params) {
  const norm = normalizeParams(_params);
  norm.abort ?? (norm.abort = true);
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...norm
  });
  return schema;
}
// @__NO_SIDE_EFFECTS__
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
  const ch = /* @__PURE__ */ _check((payload) => {
    payload.addIssue = (issue$1) => {
      if (typeof issue$1 === "string") {
        payload.issues.push(issue(issue$1, payload.value, ch._zod.def));
      } else {
        const _issue = issue$1;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
// @__NO_SIDE_EFFECTS__
function describe$1(description) {
  const ch = new $ZodCheck({ check: "describe" });
  ch._zod.onattach = [
    (inst) => {
      const existing = globalRegistry.get(inst) ?? {};
      globalRegistry.add(inst, { ...existing, description });
    }
  ];
  ch._zod.check = () => {
  };
  return ch;
}
// @__NO_SIDE_EFFECTS__
function meta$1(metadata) {
  const ch = new $ZodCheck({ check: "meta" });
  ch._zod.onattach = [
    (inst) => {
      const existing = globalRegistry.get(inst) ?? {};
      globalRegistry.add(inst, { ...existing, ...metadata });
    }
  ];
  ch._zod.check = () => {
  };
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _stringbool(Classes, _params) {
  const params = normalizeParams(_params);
  let truthyArray = params.truthy ?? ["true", "1", "yes", "on", "y", "enabled"];
  let falsyArray = params.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
  if (params.case !== "sensitive") {
    truthyArray = truthyArray.map((v) => typeof v === "string" ? v.toLowerCase() : v);
    falsyArray = falsyArray.map((v) => typeof v === "string" ? v.toLowerCase() : v);
  }
  const truthySet = new Set(truthyArray);
  const falsySet = new Set(falsyArray);
  const _Codec = Classes.Codec ?? $ZodCodec;
  const _Boolean = Classes.Boolean ?? $ZodBoolean;
  const _String = Classes.String ?? $ZodString;
  const stringSchema = new _String({ type: "string", error: params.error });
  const booleanSchema = new _Boolean({ type: "boolean", error: params.error });
  const codec2 = new _Codec({
    type: "pipe",
    in: stringSchema,
    out: booleanSchema,
    transform: ((input, payload) => {
      let data = input;
      if (params.case !== "sensitive")
        data = data.toLowerCase();
      if (truthySet.has(data)) {
        return true;
      } else if (falsySet.has(data)) {
        return false;
      } else {
        payload.issues.push({
          code: "invalid_value",
          expected: "stringbool",
          values: [...truthySet, ...falsySet],
          input: payload.value,
          inst: codec2,
          continue: false
        });
        return {};
      }
    }),
    reverseTransform: ((input, _payload) => {
      if (input === true) {
        return truthyArray[0] || "true";
      } else {
        return falsyArray[0] || "false";
      }
    }),
    error: params.error
  });
  codec2._zod.bag.truthy = truthyArray;
  codec2._zod.bag.falsy = falsyArray;
  codec2._zod.bag.case = params.case ?? "insensitive";
  return codec2;
}
// @__NO_SIDE_EFFECTS__
function _stringFormat(Class, format, fnOrRegex, _params = {}) {
  const params = normalizeParams(_params);
  const def = {
    check: "string_format",
    type: "string",
    format,
    fn: typeof fnOrRegex === "function" ? fnOrRegex : (val) => fnOrRegex.test(val),
    ...params
  };
  if (fnOrRegex instanceof RegExp) {
    def.pattern = fnOrRegex;
  }
  const inst = new Class(def);
  return inst;
}
function assignProps(target, ...sources) {
  for (const source of sources) {
    for (const key of Reflect.ownKeys(source)) {
      if (Object.prototype.propertyIsEnumerable.call(source, key)) {
        assignProp(target, key, source[key]);
      }
    }
  }
  return target;
}
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {
    }),
    io: params?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: params?.external ?? void 0
  };
}
function handleUnrepresentable(schema, ctx, json2, params, message) {
  const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({ zodSchema: schema, path: params.path, message }) : ctx.unrepresentable;
  if (result === "any")
    return false;
  if (result === void 0 || result === "throw")
    throw new Error(message);
  Object.assign(json2, result);
  return true;
}
function processSchema(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a2;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: void 0, path: _params.path };
  ctx.seen.set(schema, result);
  ctx.sharedDefsExtractedFor = void 0;
  ctx.sharedEmitDoneFor = void 0;
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      processSchema(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta2 = ctx.metadataRegistry.get(schema);
  if (meta2)
    assignProps(result.schema, meta2);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a2 = result.schema).default ?? (_a2.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function encodeJSONPointerSegment(segment) {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external)
    return;
  const idToSchema = /* @__PURE__ */ new Map();
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id2) => id2);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}` };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    if (entry[1] === root && !entry[1].schema.id) {
      return { ref: uriPrefix };
    }
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + encodeJSONPointerSegment(defId) };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema2 = seen.schema;
    for (const key in schema2) {
      delete schema2[key];
    }
    schema2.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
      }
    }
  }
  if (ctx.external)
    ctx.sharedDefsExtractedFor = ctx.external;
}
function compactTypeUnion(schema) {
  const options = schema.anyOf;
  if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0)
    return;
  const types = [];
  for (const option of options) {
    if (!option || typeof option !== "object")
      return;
    compactTypeUnion(option);
    const keys = Object.keys(option);
    if (keys.length !== 1 || keys[0] !== "type")
      return;
    const type = option.type;
    for (const member of Array.isArray(type) ? type : [type]) {
      if (typeof member !== "string")
        return;
      if (!types.includes(member))
        types.push(member);
    }
  }
  delete schema.anyOf;
  schema.type = types.length === 1 ? types[0] : types;
}
const FOLDABLE_KEYS = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]);
const UNION_KEYS = ["oneOf", "anyOf"];
function undeclaredConstraint(member) {
  const extra = member.additionalProperties;
  if (extra === void 0 || extra === false || typeof extra !== "object" || extra === null)
    return null;
  return Object.keys(extra).length ? extra : null;
}
function foldObjects(members2) {
  const objects = [];
  for (const member of members2) {
    if (typeof member !== "object" || member.type !== "object")
      return null;
    for (const key in member) {
      if (!FOLDABLE_KEYS.has(key))
        return null;
    }
    objects.push(member);
  }
  const properties = {};
  const required2 = /* @__PURE__ */ new Set();
  for (const object2 of objects) {
    for (const key in object2.properties) {
      if (Object.prototype.hasOwnProperty.call(properties, key))
        continue;
      const parts = [];
      for (const other of objects) {
        const part = other.properties?.[key] ?? undeclaredConstraint(other);
        if (part === null || part === void 0)
          continue;
        if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part)))
          parts.push(part);
      }
      const merged = parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts };
      assignProp(properties, key, merged);
    }
    for (const key of object2.required ?? [])
      required2.add(key);
  }
  const folded = { type: "object", properties };
  if (required2.size)
    folded.required = [...required2];
  if (objects.every((object2) => object2.additionalProperties === false)) {
    folded.additionalProperties = false;
  } else {
    const constraints = [];
    for (const object2 of objects) {
      const constraint = undeclaredConstraint(object2);
      if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint)))
        constraints.push(constraint);
    }
    if (constraints.length === 1)
      folded.additionalProperties = constraints[0];
    else if (constraints.length > 1)
      folded.additionalProperties = { allOf: constraints };
  }
  return folded;
}
function foldIntersection(json2) {
  const allOf = json2.allOf;
  if (!Array.isArray(allOf) || allOf.length < 2)
    return;
  for (const key of FOLDABLE_KEYS)
    if (key in json2)
      return;
  const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
  let folded = null;
  if (!unions.length) {
    folded = foldObjects(allOf);
  } else {
    const union2 = unions[0];
    const keyword = UNION_KEYS.find((k) => Array.isArray(union2[k]));
    if (Object.keys(union2).length !== 1)
      return;
    const rest = allOf.filter((m) => m !== union2);
    const branches = union2[keyword].map((branch) => foldObjects([...rest, branch]));
    if (branches.some((b) => !b))
      return;
    folded = { [keyword]: branches };
  }
  if (!folded)
    return;
  delete json2.allOf;
  assignProps(json2, folded);
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema2 = seen.def ?? seen.schema;
    const _cached = { ...schema2 };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema2.allOf = schema2.allOf ?? [];
        schema2.allOf.push(refSchema);
      } else {
        assignProps(schema2, refSchema);
      }
      assignProps(schema2, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema2) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema2[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema2) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema2[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema2.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema2) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema2[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema2,
      path: seen.path ?? []
    });
  };
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of [...ctx.seen.entries()].reverse()) {
      flattenRef(entry[0]);
    }
    if (ctx.target !== "openapi-3.0") {
      for (const entry of ctx.seen.entries()) {
        compactTypeUnion(entry[1].def ?? entry[1].schema);
      }
    }
    for (const rewrite of ctx.deferred)
      rewrite();
    if (ctx.intersections.length) {
      const carriers = /* @__PURE__ */ new Map();
      for (const seen of ctx.seen.values()) {
        for (const json2 of [seen.schema, seen.def]) {
          const allOf = json2?.allOf;
          if (!Array.isArray(allOf))
            continue;
          const existing = carriers.get(allOf);
          if (existing)
            existing.push(json2);
          else
            carriers.set(allOf, [json2]);
        }
      }
      for (const allOf of ctx.intersections) {
        for (const json2 of carriers.get(allOf) ?? [])
          foldIntersection(json2);
      }
    }
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") ;
  else ;
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== void 0 && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.def && seen.defId) {
        if (seen.def.id === seen.defId)
          delete seen.def.id;
        assignProp(defs, seen.defId, seen.def);
      }
    }
  }
  if (ctx.external)
    ctx.sharedEmitDoneFor = ctx.external;
  if (ctx.external) ;
  else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
const createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
const createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
const narrowMin = (agg, key, value) => {
  if (agg[key] === void 0 || value > agg[key])
    agg[key] = value;
};
const narrowMax = (agg, key, value) => {
  if (agg[key] === void 0 || value < agg[key])
    agg[key] = value;
};
const narrowBoth = (agg, value) => {
  narrowMin(agg, "minimum", value);
  narrowMax(agg, "maximum", value);
};
const addDivisor = (agg, value) => {
  agg.multipleOf ?? (agg.multipleOf = []);
  if (!agg.multipleOf.includes(value))
    agg.multipleOf.push(value);
};
const addPattern = (agg, pattern) => {
  agg.patterns ?? (agg.patterns = /* @__PURE__ */ new Set());
  agg.patterns.add(pattern);
};
const intersectMime = (agg, mime) => {
  agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
const setFormat = (agg, format) => {
  agg.format = format;
  if (format.includes("int"))
    agg.isInt = true;
};
const minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
const maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
const formatContributor = (ranges) => (agg, def) => {
  setFormat(agg, def.format);
  const [minimum, maximum] = ranges[def.format];
  narrowMin(agg, "minimum", minimum);
  narrowMax(agg, "maximum", maximum);
};
const contributors = {
  greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
  less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
  multiple_of: (agg, def) => addDivisor(agg, def.value),
  number_format: formatContributor(NUMBER_FORMAT_RANGES),
  bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
  min_length: minContributor,
  max_length: maxContributor,
  length_equals: (agg, def) => narrowBoth(agg, def.length),
  min_size: minContributor,
  max_size: maxContributor,
  size_equals: (agg, def) => narrowBoth(agg, def.size),
  string_format: (agg, def) => {
    setFormat(agg, def.format);
    if (def.pattern)
      addPattern(agg, def.pattern);
    if (def.format === "base64" || def.format === "base64url")
      agg.contentEncoding = def.format;
    if (def.local || def.precision === -1)
      agg.laxFormat = true;
  },
  mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
  const agg = {};
  const def = schema._zod.def;
  const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
  for (const ch of list)
    contributors[ch._zod.def.check]?.(agg, ch._zod.def);
  const bag = schema._zod.bag;
  if (bag.minimum !== void 0)
    narrowMin(agg, "minimum", bag.minimum);
  if (bag.exclusiveMinimum !== void 0)
    narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
  if (bag.maximum !== void 0)
    narrowMax(agg, "maximum", bag.maximum);
  if (bag.exclusiveMaximum !== void 0)
    narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
  if (bag.multipleOf !== void 0)
    addDivisor(agg, bag.multipleOf);
  if (bag.format !== void 0) {
    agg.format ?? (agg.format = bag.format);
    if (bag.format.includes("int"))
      agg.isInt = true;
  }
  if (bag.mime)
    intersectMime(agg, bag.mime);
  for (const pattern of bag.patterns ?? [])
    addPattern(agg, pattern);
  return agg;
}
const formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
};
const exactPatterns = /* @__PURE__ */ new Map([
  [base64Charset, base64$1],
  [base64urlCharset, base64url$1]
]);
const exactPattern = (p) => exactPatterns.get(p) ?? p;
const stringProcessor = (schema, ctx, _json, _params) => {
  const json2 = _json;
  json2.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json2.minLength = minimum;
  if (typeof maximum === "number")
    json2.maxLength = maximum;
  if (format) {
    json2.format = formatMap[format] ?? format;
    if (json2.format === "")
      delete json2.format;
    if (format === "time" || laxFormat) {
      delete json2.format;
    }
  }
  if (contentEncoding)
    json2.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const patternList = [...patterns].map(exactPattern);
    if (patternList.length === 1)
      json2.pattern = patternList[0].source;
    else if (patternList.length > 1) {
      json2.allOf = [
        ...patternList.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
const numberProcessor = (schema, ctx, _json, params) => {
  const json2 = _json;
  const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
  json2.type = isInt ? "integer" : "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json2.minimum = exclusiveMinimum;
      json2.exclusiveMinimum = true;
    } else {
      json2.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json2.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json2.maximum = exclusiveMaximum;
      json2.exclusiveMaximum = true;
    } else {
      json2.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json2.maximum = maximum;
  }
  if (multipleOf) {
    const divisors = /* @__PURE__ */ new Set();
    for (const divisor of multipleOf) {
      if (Number.isFinite(divisor) && divisor !== 0)
        divisors.add(Math.abs(divisor));
      else
        handleUnrepresentable(schema, ctx, json2, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
    }
    const [first, ...rest] = divisors;
    if (first !== void 0)
      json2.multipleOf = first;
    if (rest.length)
      json2.allOf = [...json2.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
  }
};
const booleanProcessor = (_schema, _ctx, json2, _params) => {
  json2.type = "boolean";
};
const bigintProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "BigInt cannot be represented in JSON Schema");
};
const symbolProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Symbols cannot be represented in JSON Schema");
};
const nullProcessor = (_schema, ctx, json2, _params) => {
  if (ctx.target === "openapi-3.0") {
    json2.type = "string";
    json2.nullable = true;
    json2.enum = [null];
  } else {
    json2.type = "null";
  }
};
const undefinedProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Undefined cannot be represented in JSON Schema");
};
const voidProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Void cannot be represented in JSON Schema");
};
const neverProcessor = (_schema, _ctx, json2, _params) => {
  json2.not = {};
};
const anyProcessor = (_schema, _ctx, _json, _params) => {
};
const unknownProcessor = (_schema, _ctx, _json, _params) => {
};
const dateProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Date cannot be represented in JSON Schema");
};
const enumProcessor = (schema, _ctx, json2, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.length === 0) {
    json2.not = {};
    return;
  }
  if (values.every((v) => typeof v === "number"))
    json2.type = "number";
  if (values.every((v) => typeof v === "string"))
    json2.type = "string";
  json2.enum = values;
};
const literalProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  if (def.values.length === 0) {
    json2.not = {};
    return;
  }
  const vals = [];
  for (const val of def.values) {
    if (val === void 0) {
      if (handleUnrepresentable(schema, ctx, json2, params, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof val === "bigint") {
      if (handleUnrepresentable(schema, ctx, json2, params, "BigInt literals cannot be represented in JSON Schema"))
        return;
      vals.push(Number(val));
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) ;
  else if (vals.length === 1) {
    const val = vals[0];
    json2.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json2.enum = [val];
    } else {
      json2.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json2.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json2.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json2.type = "boolean";
    if (vals.every((v) => v === null))
      json2.type = "null";
    json2.enum = vals;
  }
};
const nanProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "NaN cannot be represented in JSON Schema");
};
const templateLiteralProcessor = (schema, _ctx, json2, _params) => {
  const _json = json2;
  const pattern = schema._zod.pattern;
  if (!pattern)
    throw new Error("Pattern not found in template literal");
  _json.type = "string";
  _json.pattern = pattern.source;
};
const fileProcessor = (schema, _ctx, json2, _params) => {
  const _json = json2;
  _json.type = "string";
  _json.format = "binary";
  _json.contentEncoding = "binary";
  const { minimum, maximum, mime } = aggregateChecks(schema);
  if (minimum !== void 0)
    _json.minLength = minimum;
  if (maximum !== void 0)
    _json.maxLength = maximum;
  if (!mime)
    return;
  if (mime.length === 0)
    _json.not = {};
  else if (mime.length === 1)
    _json.contentMediaType = mime[0];
  else
    _json.anyOf = mime.map((m) => ({ contentMediaType: m }));
};
const successProcessor = (_schema, _ctx, json2, _params) => {
  json2.type = "boolean";
};
const customProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Custom types cannot be represented in JSON Schema");
};
const functionProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Function types cannot be represented in JSON Schema");
};
const transformProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Transforms cannot be represented in JSON Schema");
};
const mapProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Map cannot be represented in JSON Schema");
};
const setProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Set cannot be represented in JSON Schema");
};
const arrayProcessor = (schema, ctx, _json, params) => {
  const json2 = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json2.minItems = minimum;
  if (typeof maximum === "number")
    json2.maxItems = maximum;
  json2.type = "array";
  json2.items = processSchema(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
function inputOptin(schema) {
  const def = schema._zod.def;
  if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) {
    return inputOptin(def.out);
  }
  if (def.type === "catch") {
    return inputOptin(def.innerType);
  }
  return schema._zod.optin;
}
const objectProcessor = (schema, ctx, _json, params) => {
  const json2 = _json;
  const def = schema._zod.def;
  const shape = def.shape;
  const symbolKeys = Object.getOwnPropertySymbols(shape);
  if (symbolKeys.length && handleUnrepresentable(schema, ctx, json2, params, "Symbol keys cannot be represented in JSON Schema")) {
    return;
  }
  json2.type = "object";
  json2.properties = {};
  for (const key in shape) {
    assignProp(json2.properties, key, processSchema(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    }));
  }
  const requiredKeys = [];
  for (const key of Object.keys(shape)) {
    const field = def.shape[key];
    if (ctx.io === "input" ? inputOptin(field) === void 0 : field._zod.optout === void 0) {
      requiredKeys.push(key);
    }
  }
  if (requiredKeys.length > 0) {
    json2.required = requiredKeys;
  }
  if (def.catchall?._zod.def.type === "never") {
    json2.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json2.additionalProperties = false;
  } else if (def.catchall) {
    json2.additionalProperties = processSchema(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
const unionProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json2.oneOf = options;
  } else {
    json2.anyOf = options;
  }
};
const intersectionProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  const a = processSchema(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = processSchema(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json2.allOf = allOf;
  ctx.intersections.push(allOf);
};
const tupleProcessor = (schema, ctx, _json, params) => {
  const json2 = _json;
  const def = schema._zod.def;
  json2.type = "array";
  const prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items";
  const restPath = ctx.target === "draft-2020-12" ? "items" : ctx.target === "openapi-3.0" ? "items" : "additionalItems";
  const prefixItems = def.items.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, prefixPath, i]
  }));
  const rest = def.rest ? processSchema(def.rest, ctx, {
    ...params,
    path: [...params.path, restPath, ...ctx.target === "openapi-3.0" ? [def.items.length] : []]
  }) : null;
  let minItems = def.items.length;
  while (minItems > 0) {
    const item = def.items[minItems - 1];
    const optional2 = ctx.io === "input" ? inputOptin(item) !== void 0 : item._zod.optout === "optional";
    if (!optional2)
      break;
    minItems--;
  }
  const maxItems = def.items.length;
  const isClosed = !def.rest;
  if (ctx.target === "draft-2020-12") {
    json2.prefixItems = prefixItems;
    if (isClosed) {
      json2.items = false;
    } else if (rest) {
      json2.items = rest;
    }
    if (minItems > 0)
      json2.minItems = minItems;
    if (isClosed)
      json2.maxItems = maxItems;
  } else if (ctx.target === "openapi-3.0") {
    json2.items = {
      anyOf: prefixItems
    };
    if (rest) {
      json2.items.anyOf.push(rest);
    }
    if (minItems > 0)
      json2.minItems = minItems;
    if (isClosed)
      json2.maxItems = maxItems;
  } else {
    json2.items = prefixItems;
    if (isClosed) {
      json2.additionalItems = false;
    } else if (rest) {
      json2.additionalItems = rest;
    }
    if (minItems > 0)
      json2.minItems = minItems;
    if (isClosed)
      json2.maxItems = maxItems;
  }
  const { minimum, maximum } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json2.minItems = minimum;
  if (typeof maximum === "number")
    json2.maxItems = maximum;
};
function stringifyKeyNames(bySchema, json2, visited) {
  if (json2.$ref) {
    if (visited.has(json2))
      return json2;
    visited.add(json2);
    const def = bySchema.get(json2)?.def;
    if (!def)
      return json2;
    const inlined = stringifyKeyNames(bySchema, def, visited);
    return inlined === def ? json2 : inlined;
  }
  for (const keyword of ["anyOf", "oneOf"]) {
    const branches = json2[keyword];
    if (!Array.isArray(branches))
      continue;
    const mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
    if (mapped.some((branch, i) => branch !== branches[i]))
      json2 = { ...json2, [keyword]: mapped };
  }
  const types = Array.isArray(json2.type) ? json2.type : [json2.type];
  const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
  const values = json2.enum ?? (json2.const !== void 0 ? [json2.const] : void 0);
  if (!numericType && !values?.some((v) => typeof v === "number"))
    return json2;
  const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json2;
  if (rest.enum)
    rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
  else if (typeof rest.const === "number")
    rest.const = String(rest.const);
  if (!numericType)
    return rest;
  rest.type = "string";
  if (!values)
    rest.pattern = (types.includes("number") ? number$1 : integer).source;
  return rest;
}
const pendingRecords = /* @__PURE__ */ new WeakMap();
function rewriteKeyNames(ctx) {
  const bySchema = /* @__PURE__ */ new Map();
  for (const entry of ctx.seen.values()) {
    if (entry.def && !bySchema.has(entry.schema))
      bySchema.set(entry.schema, entry);
  }
  const rewrites = /* @__PURE__ */ new Map();
  for (const record2 of pendingRecords.get(ctx) ?? []) {
    const seen = ctx.seen.get(record2);
    const names = (seen?.def ?? seen?.schema)?.propertyNames;
    if (!names || names === true || rewrites.has(names))
      continue;
    const rewritten = stringifyKeyNames(bySchema, names, /* @__PURE__ */ new Set());
    if (rewritten !== names)
      rewrites.set(names, rewritten);
  }
  if (!rewrites.size)
    return;
  for (const entry of ctx.seen.values()) {
    for (const carrier of [entry.schema, entry.def]) {
      const rewritten = carrier && rewrites.get(carrier.propertyNames);
      if (rewritten)
        carrier.propertyNames = rewritten;
    }
  }
}
const recordProcessor = (schema, ctx, _json, params) => {
  const json2 = _json;
  const def = schema._zod.def;
  json2.type = "object";
  const keyType = def.keyType;
  const patterns = aggregateChecks(keyType).patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json2.patternProperties = {};
    for (const pattern of patterns) {
      assignProp(json2.patternProperties, exactPattern(pattern).source, valueSchema);
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json2.propertyNames = processSchema(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
      let pending = pendingRecords.get(ctx);
      if (!pending) {
        pending = [];
        pendingRecords.set(ctx, pending);
        ctx.deferred.push(() => rewriteKeyNames(ctx));
      }
      pending.push(schema);
    }
    json2.additionalProperties = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== void 0;
  if (keyValues && !def.partial && !omittableOnInput) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json2.required = validKeyValues.map(String);
    }
  }
};
const nullableProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  const inner = processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json2.nullable = true;
  } else {
    json2.anyOf = [inner, { type: "null" }];
  }
};
const nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
const UNREPRESENTABLE_DEFAULT = /* @__PURE__ */ Symbol();
function serializeDefaultValue(value, schema, ctx, json2, params) {
  let unrepresentable = false;
  const serialized = JSON.stringify(value, (_, val) => {
    if (typeof val !== "bigint")
      return val;
    unrepresentable = true;
    return null;
  });
  if (!unrepresentable)
    return JSON.parse(serialized);
  handleUnrepresentable(schema, ctx, json2, params, "BigInt defaults cannot be represented in JSON Schema");
  return UNREPRESENTABLE_DEFAULT;
}
const defaultProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json2, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json2.default = value;
};
const prefaultProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io !== "input")
    return;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json2, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json2._prefault = value;
};
const catchProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(void 0);
  } catch {
    handleUnrepresentable(schema, ctx, json2, params, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  json2.default = catchValue;
};
const pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  processSchema(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
const readonlyProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json2.readOnly = true;
};
const promiseProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
const optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
const lazyProcessor = (schema, ctx, _json, params) => {
  const innerType = schema._zod.innerType;
  processSchema(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
const _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
  Object.defineProperty(proto, key, {
    configurable: true,
    enumerable: false,
    get() {
      const value = make(this);
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
      return value;
    },
    set(value) {
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
    }
  });
}
const initializer = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  const proto = Object.getPrototypeOf(inst);
  if (_installedErrorProtos.has(proto))
    return;
  _installedErrorProtos.add(proto);
  _lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper));
  _lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper));
  _lazyMethod(proto, "addIssue", (self) => (issue2) => {
    self.issues.push(issue2);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  _lazyMethod(proto, "addIssues", (self) => (issues2) => {
    self.issues.push(...issues2);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  Object.defineProperty(proto, "isEmpty", {
    configurable: true,
    enumerable: false,
    get() {
      return this.issues.length === 0;
    }
  });
};
const ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer, void 0, {
  Parent: Error
});
const parse$1 = /* @__PURE__ */ _parse(ZodRealError);
const parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
const safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
const safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
const encode = /* @__PURE__ */ _encode(ZodRealError);
const decode = /* @__PURE__ */ _decode(ZodRealError);
const encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
const decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
const safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
const safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
const safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
const safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);
function _ensureDefaultLocale() {
  if (!globalConfig.localeError)
    config(en());
}
function _ensureDefaultMemoizer() {
  if (!globalConfig.memoizer)
    config({ memoizer: memoizer() });
}
const ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  _ensureDefaultLocale();
  $ZodType.init(inst, def);
  inst.def = def;
  inst.type = def.type;
  return inst;
}, {
  check(...chks) {
    const def = this.def;
    return this.clone(mergeDefs(def, {
      checks: [
        ...def.checks ?? [],
        ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
      ]
    }), { parent: true });
  },
  with(...chks) {
    return this.check(...chks);
  },
  clone(def, params) {
    return clone(this, def, params);
  },
  brand() {
    return this;
  },
  register(reg, meta2) {
    reg.add(this, meta2);
    return this;
  },
  refine(check2, params) {
    return this.check(refine(check2, params));
  },
  superRefine(refinement, params) {
    return this.check(superRefine(refinement, params));
  },
  overwrite(fn) {
    return this.check(/* @__PURE__ */ _overwrite(fn));
  },
  optional() {
    return optional(this);
  },
  exactOptional() {
    return exactOptional(this);
  },
  nullable() {
    return nullable(this);
  },
  nullish() {
    return optional(nullable(this));
  },
  nonoptional(params) {
    return nonoptional(this, params);
  },
  array() {
    return array(this);
  },
  or(arg) {
    return union([this, arg]);
  },
  and(arg) {
    return intersection(this, arg);
  },
  transform(tx) {
    return pipe(this, transform(tx));
  },
  default(d) {
    return _default(this, d);
  },
  prefault(d) {
    return prefault(this, d);
  },
  catch(params) {
    return _catch(this, params);
  },
  pipe(target) {
    return pipe(this, target);
  },
  readonly() {
    return readonly(this);
  },
  describe(description) {
    const cl = this.clone();
    globalRegistry.add(cl, { description });
    return cl;
  },
  meta(...args) {
    if (args.length === 0)
      return globalRegistry.get(this);
    const cl = this.clone();
    globalRegistry.add(cl, args[0]);
    return cl;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(fn, ...args) {
    return args.length === 0 ? fn(this) : fn(this, ...args);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return hide(this, "~standard", {
      ...standardProps(this),
      jsonSchema: {
        input: createStandardJSONSchemaMethod(this, "input"),
        output: createStandardJSONSchemaMethod(this, "output")
      }
    });
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  },
  parse: function _parse2(data, params) {
    return parse$1(this, data, params, { callee: _parse2 });
  },
  parseAsync: async function _parseAsync2(data, params) {
    return await parseAsync(this, data, params, { callee: _parseAsync2 });
  },
  safeParse(data, params) {
    return safeParse(this, data, params);
  },
  async safeParseAsync(data, params) {
    return safeParseAsync(this, data, params);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(value) {
    own(this, "spa", value);
  },
  validate(data, params) {
    return validate(this, data, params);
  },
  validateAsync(data, params) {
    return validateAsync$1(this, data, params);
  },
  encode: function _encode2(data, params) {
    return encode(this, data, params, { callee: _encode2 });
  },
  decode: function _decode2(data, params) {
    return decode(this, data, params, { callee: _decode2 });
  },
  encodeAsync: async function _encodeAsync2(data, params) {
    return await encodeAsync(this, data, params, { callee: _encodeAsync2 });
  },
  decodeAsync: async function _decodeAsync2(data, params) {
    return await decodeAsync(this, data, params, { callee: _decodeAsync2 });
  },
  safeEncode(data, params) {
    return safeEncode(this, data, params);
  },
  safeDecode(data, params) {
    return safeDecode(this, data, params);
  },
  async safeEncodeAsync(data, params) {
    return safeEncodeAsync(this, data, params);
  },
  async safeDecodeAsync(data, params) {
    return safeDecodeAsync(this, data, params);
  },
  toJSONSchema(params) {
    return createToJSONSchemaMethod(this, {})(params);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    return globalRegistry.get(this)?.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
});
const _ZodString = /* @__PURE__ */ $constructor(
  "_ZodString",
  (inst, def) => {
    $ZodString.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json2, params) => stringProcessor(inst, ctx, json2);
  },
  /* @__PURE__ */ derived({
    format: (inst) => aggregateChecks(inst).format ?? null,
    minLength: (inst) => aggregateChecks(inst).minimum ?? null,
    maxLength: (inst) => aggregateChecks(inst).maximum ?? null
  }, {
    regex(...args) {
      return this.check(/* @__PURE__ */ _regex(...args));
    },
    includes(...args) {
      return this.check(/* @__PURE__ */ _includes(...args));
    },
    startsWith(...args) {
      return this.check(/* @__PURE__ */ _startsWith(...args));
    },
    endsWith(...args) {
      return this.check(/* @__PURE__ */ _endsWith(...args));
    },
    min(...args) {
      return this.check(/* @__PURE__ */ _minLength(...args));
    },
    max(...args) {
      return this.check(/* @__PURE__ */ _maxLength(...args));
    },
    length(...args) {
      return this.check(/* @__PURE__ */ _length(...args));
    },
    nonempty(...args) {
      return this.check(/* @__PURE__ */ _minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(/* @__PURE__ */ _lowercase(params));
    },
    uppercase(params) {
      return this.check(/* @__PURE__ */ _uppercase(params));
    },
    trim() {
      return this.check(/* @__PURE__ */ _trim());
    },
    normalize(...args) {
      return this.check(/* @__PURE__ */ _normalize(...args));
    },
    toLowerCase() {
      return this.check(/* @__PURE__ */ _toLowerCase());
    },
    toUpperCase() {
      return this.check(/* @__PURE__ */ _toUpperCase());
    },
    slugify() {
      return this.check(/* @__PURE__ */ _slugify());
    }
  })
);
const ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
}, {
  email(params) {
    return this.check(/* @__PURE__ */ _email(ZodEmail, params));
  },
  url(params) {
    return this.check(/* @__PURE__ */ _url(ZodURL, params));
  },
  jwt(params) {
    return this.check(/* @__PURE__ */ _jwt(ZodJWT, params));
  },
  emoji(params) {
    return this.check(/* @__PURE__ */ _emoji(ZodEmoji, params));
  },
  guid(params) {
    return this.check(/* @__PURE__ */ _guid(ZodGUID, params));
  },
  uuid(params) {
    return this.check(/* @__PURE__ */ _uuid(ZodUUID, params));
  },
  uuidv4(params) {
    return this.check(/* @__PURE__ */ _uuidv4(ZodUUID, params));
  },
  uuidv6(params) {
    return this.check(/* @__PURE__ */ _uuidv6(ZodUUID, params));
  },
  uuidv7(params) {
    return this.check(/* @__PURE__ */ _uuidv7(ZodUUID, params));
  },
  nanoid(params) {
    return this.check(/* @__PURE__ */ _nanoid(ZodNanoID, params));
  },
  cuid(params) {
    return this.check(/* @__PURE__ */ _cuid(ZodCUID, params));
  },
  cuid2(params) {
    return this.check(/* @__PURE__ */ _cuid2(ZodCUID2, params));
  },
  ulid(params) {
    return this.check(/* @__PURE__ */ _ulid(ZodULID, params));
  },
  base64(params) {
    return this.check(/* @__PURE__ */ _base64(ZodBase64, params));
  },
  base64url(params) {
    return this.check(/* @__PURE__ */ _base64url(ZodBase64URL, params));
  },
  xid(params) {
    return this.check(/* @__PURE__ */ _xid(ZodXID, params));
  },
  ksuid(params) {
    return this.check(/* @__PURE__ */ _ksuid(ZodKSUID, params));
  },
  ipv4(params) {
    return this.check(/* @__PURE__ */ _ipv4(ZodIPv4, params));
  },
  ipv6(params) {
    return this.check(/* @__PURE__ */ _ipv6(ZodIPv6, params));
  },
  cidrv4(params) {
    return this.check(/* @__PURE__ */ _cidrv4(ZodCIDRv4, params));
  },
  cidrv6(params) {
    return this.check(/* @__PURE__ */ _cidrv6(ZodCIDRv6, params));
  },
  e164(params) {
    return this.check(/* @__PURE__ */ _e164(ZodE164, params));
  },
  datetime(params) {
    return this.check(/* @__PURE__ */ _isoDateTime(ZodISODateTime, params));
  },
  date(params) {
    return this.check(/* @__PURE__ */ _isoDate(ZodISODate, params));
  },
  time(params) {
    return this.check(/* @__PURE__ */ _isoTime(ZodISOTime, params));
  },
  duration(params) {
    return this.check(/* @__PURE__ */ _isoDuration(ZodISODuration, params));
  }
});
function string(params) {
  return /* @__PURE__ */ _string(ZodString, params);
}
const ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
const ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
const ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
const ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
const ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
const ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function email(params) {
  return /* @__PURE__ */ _email(ZodEmail, params);
}
const ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function guid(params) {
  return /* @__PURE__ */ _guid(ZodGUID, params);
}
const ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function uuid(params) {
  return /* @__PURE__ */ _uuid(ZodUUID, params);
}
function uuidv4(params) {
  return /* @__PURE__ */ _uuidv4(ZodUUID, params);
}
function uuidv6(params) {
  return /* @__PURE__ */ _uuidv6(ZodUUID, params);
}
function uuidv7(params) {
  return /* @__PURE__ */ _uuidv7(ZodUUID, params);
}
const ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function url(params) {
  return /* @__PURE__ */ _url(ZodURL, params);
}
function httpUrl(params) {
  return /* @__PURE__ */ _url(ZodURL, {
    protocol: httpProtocol,
    hostname: domain,
    ...normalizeParams(params)
  });
}
const ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function emoji(params) {
  return /* @__PURE__ */ _emoji(ZodEmoji, params);
}
const ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function nanoid(params) {
  return /* @__PURE__ */ _nanoid(ZodNanoID, params);
}
const ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cuid(params) {
  return /* @__PURE__ */ _cuid(ZodCUID, params);
}
const ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cuid2(params) {
  return /* @__PURE__ */ _cuid2(ZodCUID2, params);
}
const ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ulid(params) {
  return /* @__PURE__ */ _ulid(ZodULID, params);
}
const ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function xid(params) {
  return /* @__PURE__ */ _xid(ZodXID, params);
}
const ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ksuid(params) {
  return /* @__PURE__ */ _ksuid(ZodKSUID, params);
}
const ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ipv4(params) {
  return /* @__PURE__ */ _ipv4(ZodIPv4, params);
}
const ZodMAC = /* @__PURE__ */ $constructor("ZodMAC", (inst, def) => {
  $ZodMAC.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function mac(params) {
  return /* @__PURE__ */ _mac(ZodMAC, params);
}
const ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ipv6(params) {
  return /* @__PURE__ */ _ipv6(ZodIPv6, params);
}
const ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cidrv4(params) {
  return /* @__PURE__ */ _cidrv4(ZodCIDRv4, params);
}
const ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cidrv6(params) {
  return /* @__PURE__ */ _cidrv6(ZodCIDRv6, params);
}
const ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function base64(params) {
  return /* @__PURE__ */ _base64(ZodBase64, params);
}
const ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function base64url(params) {
  return /* @__PURE__ */ _base64url(ZodBase64URL, params);
}
const ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function e164(params) {
  return /* @__PURE__ */ _e164(ZodE164, params);
}
const ZodCreditCard = /* @__PURE__ */ $constructor("ZodCreditCard", (inst, def) => {
  $ZodCreditCard.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function creditCard(params) {
  return /* @__PURE__ */ _creditCard(ZodCreditCard, params);
}
const ZodIBAN = /* @__PURE__ */ $constructor("ZodIBAN", (inst, def) => {
  $ZodIBAN.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function iban(params) {
  return /* @__PURE__ */ _iban(ZodIBAN, params);
}
const ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function jwt(params) {
  return /* @__PURE__ */ _jwt(ZodJWT, params);
}
const ZodCustomStringFormat = /* @__PURE__ */ $constructor("ZodCustomStringFormat", (inst, def) => {
  $ZodCustomStringFormat.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function stringFormat(format, fnOrRegex, _params = {}) {
  return /* @__PURE__ */ _stringFormat(ZodCustomStringFormat, format, fnOrRegex, _params);
}
function hostname(_params) {
  return /* @__PURE__ */ _stringFormat(ZodCustomStringFormat, "hostname", hostname$1, _params);
}
function hex(_params) {
  return /* @__PURE__ */ _stringFormat(ZodCustomStringFormat, "hex", hex$1, _params);
}
function currencyCode(_params) {
  return /* @__PURE__ */ _stringFormat(ZodCustomStringFormat, "currency_code", currencyCode$1, _params);
}
function hash(alg, params) {
  const enc = params?.enc ?? "hex";
  const format = `${alg}_${enc}`;
  const regex = regexes[format];
  if (!regex)
    throw new Error(`Unrecognized hash format: ${format}`);
  return /* @__PURE__ */ _stringFormat(ZodCustomStringFormat, format, regex, params);
}
const ZodNumber = /* @__PURE__ */ $constructor(
  "ZodNumber",
  (inst, def) => {
    $ZodNumber.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json2, params) => numberProcessor(inst, ctx, json2, params);
    inst.isFinite = true;
  },
  /* @__PURE__ */ derived({
    minValue: (inst) => {
      const { minimum, exclusiveMinimum } = aggregateChecks(inst);
      return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (inst) => {
      const { maximum, exclusiveMaximum } = aggregateChecks(inst);
      return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
    },
    isInt: (inst) => {
      const { isInt, multipleOf } = aggregateChecks(inst);
      return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
    },
    format: (inst) => aggregateChecks(inst).format ?? null
  }, {
    gt(value, params) {
      return this.check(/* @__PURE__ */ _gt(value, params));
    },
    gte(value, params) {
      return this.check(/* @__PURE__ */ _gte(value, params));
    },
    min(value, params) {
      return this.check(/* @__PURE__ */ _gte(value, params));
    },
    lt(value, params) {
      return this.check(/* @__PURE__ */ _lt(value, params));
    },
    lte(value, params) {
      return this.check(/* @__PURE__ */ _lte(value, params));
    },
    max(value, params) {
      return this.check(/* @__PURE__ */ _lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(/* @__PURE__ */ _gt(0, params));
    },
    nonnegative(params) {
      return this.check(/* @__PURE__ */ _gte(0, params));
    },
    negative(params) {
      return this.check(/* @__PURE__ */ _lt(0, params));
    },
    nonpositive(params) {
      return this.check(/* @__PURE__ */ _lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(/* @__PURE__ */ _multipleOf(value, params));
    },
    step(value, params) {
      return this.check(/* @__PURE__ */ _multipleOf(value, params));
    },
    finite() {
      return this;
    }
  })
);
function number(params) {
  return /* @__PURE__ */ _number(ZodNumber, params);
}
const ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return /* @__PURE__ */ _int(ZodNumberFormat, params);
}
function float32(params) {
  return /* @__PURE__ */ _float32(ZodNumberFormat, params);
}
function float64(params) {
  return /* @__PURE__ */ _float64(ZodNumberFormat, params);
}
function int32(params) {
  return /* @__PURE__ */ _int32(ZodNumberFormat, params);
}
function uint32(params) {
  return /* @__PURE__ */ _uint32(ZodNumberFormat, params);
}
const ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => booleanProcessor(inst, ctx, json2);
});
function boolean(params) {
  return /* @__PURE__ */ _boolean(ZodBoolean, params);
}
const ZodBigInt = /* @__PURE__ */ $constructor(
  "ZodBigInt",
  (inst, def) => {
    $ZodBigInt.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json2, params) => bigintProcessor(inst, ctx, json2, params);
  },
  /* @__PURE__ */ derived({
    minValue: (inst) => aggregateChecks(inst).minimum ?? null,
    maxValue: (inst) => aggregateChecks(inst).maximum ?? null,
    format: (inst) => aggregateChecks(inst).format ?? null
  }, {
    gte(value, params) {
      return this.check(/* @__PURE__ */ _gte(value, params));
    },
    min(value, params) {
      return this.check(/* @__PURE__ */ _gte(value, params));
    },
    gt(value, params) {
      return this.check(/* @__PURE__ */ _gt(value, params));
    },
    lt(value, params) {
      return this.check(/* @__PURE__ */ _lt(value, params));
    },
    lte(value, params) {
      return this.check(/* @__PURE__ */ _lte(value, params));
    },
    max(value, params) {
      return this.check(/* @__PURE__ */ _lte(value, params));
    },
    positive(params) {
      return this.check(/* @__PURE__ */ _gt(BigInt(0), params));
    },
    negative(params) {
      return this.check(/* @__PURE__ */ _lt(BigInt(0), params));
    },
    nonpositive(params) {
      return this.check(/* @__PURE__ */ _lte(BigInt(0), params));
    },
    nonnegative(params) {
      return this.check(/* @__PURE__ */ _gte(BigInt(0), params));
    },
    multipleOf(value, params) {
      return this.check(/* @__PURE__ */ _multipleOf(value, params));
    }
  })
);
function bigint(params) {
  return /* @__PURE__ */ _bigint(ZodBigInt, params);
}
const ZodBigIntFormat = /* @__PURE__ */ $constructor("ZodBigIntFormat", (inst, def) => {
  $ZodBigIntFormat.init(inst, def);
  ZodBigInt.init(inst, def);
});
function int64(params) {
  return /* @__PURE__ */ _int64(ZodBigIntFormat, params);
}
function uint64(params) {
  return /* @__PURE__ */ _uint64(ZodBigIntFormat, params);
}
const ZodSymbol = /* @__PURE__ */ $constructor("ZodSymbol", (inst, def) => {
  $ZodSymbol.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => symbolProcessor(inst, ctx, json2, params);
});
function symbol(params) {
  return /* @__PURE__ */ _symbol(ZodSymbol, params);
}
const ZodUndefined = /* @__PURE__ */ $constructor("ZodUndefined", (inst, def) => {
  $ZodUndefined.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => undefinedProcessor(inst, ctx, json2, params);
});
function _undefined(params) {
  return /* @__PURE__ */ _undefined$1(ZodUndefined, params);
}
const ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nullProcessor(inst, ctx, json2);
});
function _null(params) {
  return /* @__PURE__ */ _null$1(ZodNull, params);
}
const ZodAny = /* @__PURE__ */ $constructor("ZodAny", (inst, def) => {
  $ZodAny.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => anyProcessor();
});
function any() {
  return /* @__PURE__ */ _any(ZodAny);
}
const ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => unknownProcessor();
});
function unknown() {
  return /* @__PURE__ */ _unknown(ZodUnknown);
}
const ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => neverProcessor(inst, ctx, json2);
});
function never(params) {
  return /* @__PURE__ */ _never(ZodNever, params);
}
const ZodVoid = /* @__PURE__ */ $constructor("ZodVoid", (inst, def) => {
  $ZodVoid.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => voidProcessor(inst, ctx, json2, params);
});
function _void(params) {
  return /* @__PURE__ */ _void$1(ZodVoid, params);
}
const ZodDate = /* @__PURE__ */ $constructor(
  "ZodDate",
  (inst, def) => {
    $ZodDate.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json2, params) => dateProcessor(inst, ctx, json2, params);
    inst.min = (value, params) => inst.check(/* @__PURE__ */ _gte(value, params));
    inst.max = (value, params) => inst.check(/* @__PURE__ */ _lte(value, params));
  },
  /* @__PURE__ */ derived({
    minDate: (inst) => {
      const { minimum } = aggregateChecks(inst);
      return minimum ? new Date(minimum) : null;
    },
    maxDate: (inst) => {
      const { maximum } = aggregateChecks(inst);
      return maximum ? new Date(maximum) : null;
    }
  }, {})
);
function date$1(params) {
  return /* @__PURE__ */ _date(ZodDate, params);
}
const ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => arrayProcessor(inst, ctx, json2, params);
  inst.element = def.element;
}, {
  min(n, params) {
    return this.check(/* @__PURE__ */ _minLength(n, params));
  },
  nonempty(params) {
    return this.check(/* @__PURE__ */ _minLength(1, params));
  },
  max(n, params) {
    return this.check(/* @__PURE__ */ _maxLength(n, params));
  },
  length(n, params) {
    return this.check(/* @__PURE__ */ _length(n, params));
  },
  unwrap() {
    return this.element;
  }
});
function array(element, params) {
  return /* @__PURE__ */ _array(ZodArray, element, params);
}
function keyof(schema) {
  const shape = schema._zod.def.shape;
  return _enum(Object.keys(shape));
}
const ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => objectProcessor(inst, ctx, json2, params);
  installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
  keyof() {
    return _enum(Object.keys(this._zod.def.shape));
  },
  catchall(catchall) {
    return this.clone(mergeDefs(this._zod.def, { catchall }));
  },
  passthrough() {
    return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  loose() {
    return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  strict() {
    return this.clone(mergeDefs(this._zod.def, { catchall: never() }));
  },
  strip() {
    return this.clone(mergeDefs(this._zod.def, { catchall: void 0 }));
  },
  extend(incoming) {
    return extend(this, incoming);
  },
  safeExtend(incoming) {
    return safeExtend(this, incoming);
  },
  merge(other) {
    return merge(this, other);
  },
  pick(mask) {
    return pick(this, mask);
  },
  omit(mask) {
    return omit(this, mask);
  },
  partial(...args) {
    return partial(ZodOptional, this, args[0]);
  },
  exactPartial(...args) {
    return partial(ZodExactOptional, this, args[0], "exactPartial");
  },
  required(...args) {
    return required(ZodNonOptional, this, args[0]);
  }
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
function strictObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: never(),
    ...normalizeParams(params)
  });
}
function looseObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: unknown(),
    ...normalizeParams(params)
  });
}
const ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => unionProcessor(inst, ctx, json2, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
const ZodXor = /* @__PURE__ */ $constructor("ZodXor", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodXor.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => unionProcessor(inst, ctx, json2, params);
  inst.options = def.options;
});
function xor(options, params) {
  return new ZodXor({
    type: "union",
    options,
    inclusive: false,
    ...normalizeParams(params)
  });
}
const ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("ZodDiscriminatedUnion", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  return new ZodDiscriminatedUnion({
    type: "union",
    options,
    discriminator,
    ...normalizeParams(params)
  });
}
const ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => intersectionProcessor(inst, ctx, json2, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
const ZodTuple = /* @__PURE__ */ $constructor("ZodTuple", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTuple.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => tupleProcessor(inst, ctx, json2, params);
}, {
  rest(rest) {
    return this.clone({
      ...this._zod.def,
      rest
    });
  },
  partial() {
    const def = this._zod.def;
    if (def.checks?.length)
      throw new Error(".partial() cannot be used on tuple schemas containing refinements");
    return this.clone({
      ...def,
      items: def.items.map((item) => new ZodOptional({ type: "optional", innerType: item }))
    });
  }
});
function tuple(items, _paramsOrRest, _params) {
  const hasRest = _paramsOrRest instanceof $ZodType;
  const params = hasRest ? _params : _paramsOrRest;
  const rest = hasRest ? _paramsOrRest : null;
  return new ZodTuple({
    type: "tuple",
    items,
    rest,
    ...normalizeParams(params)
  });
}
const ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => recordProcessor(inst, ctx, json2, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string(),
      valueType: keyType,
      ...normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
function partialRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params),
    partial: true
  });
}
function looseRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    mode: "loose",
    ...normalizeParams(params)
  });
}
const ZodMap = /* @__PURE__ */ $constructor("ZodMap", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodMap.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => mapProcessor(inst, ctx, json2, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
  inst.min = (...args) => inst.check(/* @__PURE__ */ _minSize(...args));
  inst.nonempty = (params) => inst.check(/* @__PURE__ */ _minSize(1, params));
  inst.max = (...args) => inst.check(/* @__PURE__ */ _maxSize(...args));
  inst.size = (...args) => inst.check(/* @__PURE__ */ _size(...args));
});
function map(keyType, valueType, params) {
  return new ZodMap({
    type: "map",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
const ZodSet = /* @__PURE__ */ $constructor("ZodSet", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodSet.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => setProcessor(inst, ctx, json2, params);
  inst.min = (...args) => inst.check(/* @__PURE__ */ _minSize(...args));
  inst.nonempty = (params) => inst.check(/* @__PURE__ */ _minSize(1, params));
  inst.max = (...args) => inst.check(/* @__PURE__ */ _maxSize(...args));
  inst.size = (...args) => inst.check(/* @__PURE__ */ _size(...args));
});
function set(valueType, params) {
  return new ZodSet({
    type: "set",
    valueType,
    ...normalizeParams(params)
  });
}
const ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => enumProcessor(inst, ctx, json2);
  inst.enum = def.entries;
  inst.options = [...inst._zod.values];
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
function nativeEnum(entries, params) {
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
const ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => literalProcessor(inst, ctx, json2, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...normalizeParams(params)
  });
}
const ZodFile = /* @__PURE__ */ $constructor("ZodFile", (inst, def) => {
  $ZodFile.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => fileProcessor(inst, ctx, json2);
  inst.min = (size, params) => inst.check(/* @__PURE__ */ _minSize(size, params));
  inst.max = (size, params) => inst.check(/* @__PURE__ */ _maxSize(size, params));
  inst.mime = (types, params) => inst.check(/* @__PURE__ */ _mime(Array.isArray(types) ? types : [types], params));
});
function file(params) {
  return /* @__PURE__ */ _file(ZodFile, params);
}
const ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => transformProcessor(inst, ctx, json2, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue$1) => {
      if (typeof issue$1 === "string") {
        payload.issues.push(issue(issue$1, payload.value, def));
      } else {
        const _issue = issue$1;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output2) => {
        payload.value = output2;
        return payload;
      });
    }
    payload.value = output;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
const ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => optionalProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
const ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => optionalProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
const ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nullableProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
function nullish(innerType) {
  return optional(nullable(innerType));
}
const ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => defaultProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
const ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => prefaultProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
const ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nonoptionalProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
const ZodSuccess = /* @__PURE__ */ $constructor("ZodSuccess", (inst, def) => {
  $ZodSuccess.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => successProcessor(inst, ctx, json2);
  inst.unwrap = () => inst._zod.def.innerType;
});
function success(innerType) {
  return new ZodSuccess({
    type: "success",
    innerType
  });
}
const ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => catchProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : constantCatch(catchValue)
  });
}
const ZodNaN = /* @__PURE__ */ $constructor("ZodNaN", (inst, def) => {
  $ZodNaN.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nanProcessor(inst, ctx, json2, params);
});
function nan(params) {
  return /* @__PURE__ */ _nan(ZodNaN, params);
}
const ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => pipeProcessor(inst, ctx, json2, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
    // ...util.normalizeParams(params),
  });
}
const ZodCodec = /* @__PURE__ */ $constructor("ZodCodec", (inst, def) => {
  ZodPipe.init(inst, def);
  $ZodCodec.init(inst, def);
});
function codec(in_, out, params) {
  return new ZodCodec({
    type: "pipe",
    in: in_,
    out,
    transform: params.decode,
    reverseTransform: params.encode
  });
}
function invertCodec(codec2) {
  const def = codec2._zod.def;
  return new ZodCodec({
    type: "pipe",
    in: def.out,
    out: def.in,
    transform: def.reverseTransform,
    reverseTransform: def.transform
  });
}
const ZodPreprocess = /* @__PURE__ */ $constructor("ZodPreprocess", (inst, def) => {
  ZodPipe.init(inst, def);
  $ZodPreprocess.init(inst, def);
});
const ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => readonlyProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
const ZodTemplateLiteral = /* @__PURE__ */ $constructor("ZodTemplateLiteral", (inst, def) => {
  $ZodTemplateLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => templateLiteralProcessor(inst, ctx, json2);
});
function templateLiteral(parts, params) {
  return new ZodTemplateLiteral({
    type: "template_literal",
    parts,
    ...normalizeParams(params)
  });
}
const ZodLazy = /* @__PURE__ */ $constructor("ZodLazy", (inst, def) => {
  $ZodLazy.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => lazyProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
  return new ZodLazy({
    type: "lazy",
    getter
  });
}
const ZodPromise = /* @__PURE__ */ $constructor("ZodPromise", (inst, def) => {
  $ZodPromise.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => promiseProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function promise(innerType) {
  return new ZodPromise({
    type: "promise",
    innerType
  });
}
const ZodFunction = /* @__PURE__ */ $constructor("ZodFunction", (inst, def) => {
  $ZodFunction.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => functionProcessor(inst, ctx, json2, params);
});
function _function(params) {
  return new ZodFunction({
    type: "function",
    input: Array.isArray(params?.input) ? tuple(params?.input) : params?.input ?? array(unknown()),
    output: params?.output ?? unknown()
  });
}
const ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => customProcessor(inst, ctx, json2, params);
});
function check(fn) {
  const ch = new $ZodCheck({
    check: "custom"
    // ...util.normalizeParams(params),
  });
  ch._zod.check = fn;
  return ch;
}
function custom(fn, _params) {
  return /* @__PURE__ */ _custom(ZodCustom, fn ?? (() => true), _params);
}
function refine(fn, _params = {}) {
  return /* @__PURE__ */ _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return /* @__PURE__ */ _superRefine(fn, params);
}
const describe = describe$1;
const meta = meta$1;
const ZodInstanceOf = /* @__PURE__ */ $constructor("ZodInstanceOf", (inst, def) => {
  ZodCustom.init(inst, def);
}, {
  properties(shape, params) {
    return this.check(/* @__PURE__ */ _properties(shape, params));
  }
});
function _instanceof(cls, params = {}) {
  const inst = new ZodInstanceOf({
    type: "custom",
    check: "custom",
    fn: (data) => data instanceof cls,
    abort: true,
    ...normalizeParams(params)
  });
  inst._zod.bag.Class = cls;
  inst._zod.check = (payload) => {
    if (!(payload.value instanceof cls)) {
      payload.issues.push({
        code: "invalid_type",
        expected: cls.name,
        input: payload.value,
        inst,
        path: [...inst._zod.def.path ?? []]
      });
    }
  };
  return inst;
}
const stringbool = (...args) => /* @__PURE__ */ _stringbool({
  Codec: ZodCodec,
  Boolean: ZodBoolean,
  String: ZodString
}, ...args);
function json(params) {
  const jsonSchema = lazy(() => {
    return union([string(params), number(), boolean(), _null(), array(jsonSchema), record(string(), jsonSchema)]);
  });
  return jsonSchema;
}
function preprocess(fn, schema) {
  return new ZodPreprocess({
    type: "pipe",
    in: transform(fn),
    out: schema
  });
}
const _schemas = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ZodAny,
  ZodArray,
  ZodBase64,
  ZodBase64URL,
  ZodBigInt,
  ZodBigIntFormat,
  ZodBoolean,
  ZodCIDRv4,
  ZodCIDRv6,
  ZodCUID,
  ZodCUID2,
  ZodCatch,
  ZodCodec,
  ZodCreditCard,
  ZodCustom,
  ZodCustomStringFormat,
  ZodDate,
  ZodDefault,
  ZodDiscriminatedUnion,
  ZodE164,
  ZodEmail,
  ZodEmoji,
  ZodEnum,
  ZodExactOptional,
  ZodFile,
  ZodFunction,
  ZodGUID,
  ZodIBAN,
  ZodIPv4,
  ZodIPv6,
  ZodISODate,
  ZodISODateTime,
  ZodISODuration,
  ZodISOTime,
  ZodInstanceOf,
  ZodIntersection,
  ZodJWT,
  ZodKSUID,
  ZodLazy,
  ZodLiteral,
  ZodMAC,
  ZodMap,
  ZodNaN,
  ZodNanoID,
  ZodNever,
  ZodNonOptional,
  ZodNull,
  ZodNullable,
  ZodNumber,
  ZodNumberFormat,
  ZodObject,
  ZodOptional,
  ZodPipe,
  ZodPrefault,
  ZodPreprocess,
  ZodPromise,
  ZodReadonly,
  ZodRecord,
  ZodSet,
  ZodString,
  ZodStringFormat,
  ZodSuccess,
  ZodSymbol,
  ZodTemplateLiteral,
  ZodTransform,
  ZodTuple,
  ZodType,
  ZodULID,
  ZodURL,
  ZodUUID,
  ZodUndefined,
  ZodUnion,
  ZodUnknown,
  ZodVoid,
  ZodXID,
  ZodXor,
  _ZodString,
  _default,
  _function,
  any,
  array,
  base64,
  base64url,
  bigint,
  boolean,
  catch: _catch,
  check,
  cidrv4,
  cidrv6,
  codec,
  creditCard,
  cuid,
  cuid2,
  currencyCode,
  custom,
  date: date$1,
  describe,
  discriminatedUnion,
  e164,
  email,
  emoji,
  enum: _enum,
  exactOptional,
  file,
  float32,
  float64,
  function: _function,
  guid,
  hash,
  hex,
  hostname,
  httpUrl,
  iban,
  instanceof: _instanceof,
  int,
  int32,
  int64,
  intersection,
  invertCodec,
  ipv4,
  ipv6,
  json,
  jwt,
  keyof,
  ksuid,
  lazy,
  literal,
  looseObject,
  looseRecord,
  mac,
  map,
  meta,
  nan,
  nanoid,
  nativeEnum,
  never,
  nonoptional,
  null: _null,
  nullable,
  nullish,
  number,
  object,
  optional,
  partialRecord,
  pipe,
  prefault,
  preprocess,
  promise,
  readonly,
  record,
  refine,
  set,
  strictObject,
  string,
  stringFormat,
  stringbool,
  success,
  superRefine,
  symbol,
  templateLiteral,
  transform,
  tuple,
  uint32,
  uint64,
  ulid,
  undefined: _undefined,
  union,
  unknown,
  url,
  uuid,
  uuidv4,
  uuidv6,
  uuidv7,
  void: _void,
  xid,
  xor
}, Symbol.toStringTag, { value: "Module" }));
function datetime(params) {
  return /* @__PURE__ */ _isoDateTime(ZodISODateTime, params);
}
function date(params) {
  return /* @__PURE__ */ _isoDate(ZodISODate, params);
}
function time(params) {
  return /* @__PURE__ */ _isoTime(ZodISOTime, params);
}
function duration(params) {
  return /* @__PURE__ */ _isoDuration(ZodISODuration, params);
}
const _iso = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ZodISODate,
  ZodISODateTime,
  ZodISODuration,
  ZodISOTime,
  date,
  datetime,
  duration,
  time
}, Symbol.toStringTag, { value: "Module" }));
const HARNESS_IDS = [
  "claude-code",
  "codex",
  "copilot",
  "cursor",
  "antigravity",
  "opencode"
];
const HARNESS_CHOICE = new Intl.ListFormat("en", { type: "disjunction" }).format(HARNESS_IDS);
const HarnessIdSchema$1 = _enum(HARNESS_IDS);
const CatalogItemIdSchema = string().min(3).max(128).regex(/^[a-z0-9][a-z0-9._-]*(\/[a-z0-9][a-z0-9._-]*)*$/, "item ids are lowercase, slash-delimited, and start with an alphanumeric");
const ExactSemVerSchema = string().regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/, "version must be an exact SemVer, not a range");
const Sha256ContentHashSchema = string().regex(/^sha256:[a-f0-9]{64}$/, "expected sha256:<64 lowercase hex>");
const CatalogContributionPinSchema = object({
  itemId: CatalogItemIdSchema,
  version: ExactSemVerSchema,
  contentHash: Sha256ContentHashSchema,
  selectedOriginKind: _enum(["builtin", "user", "source"]),
  selectedOriginKey: string().min(1).max(256).regex(/^[A-Za-z0-9][A-Za-z0-9._:-]*$/, "origin keys are safe stable identifiers, not paths or URLs")
}).strict();
const StableResourceIdSchema = string().min(1).max(256);
const OpaqueIdSchema = string().min(1).max(128).regex(/^[A-Za-z0-9][A-Za-z0-9._:-]*$/u, "ids use bounded URL/log-safe ASCII");
const CatalogItemStatusSchema = _enum(["draft", "published", "deprecated", "disabled"]);
const SourceScanSchema = discriminatedUnion("state", [
  object({ state: literal("never") }).strict(),
  object({
    state: _enum(["ok", "failed"]),
    scannedAt: number().int().nonnegative(),
    /** Why it failed, or what a read that did not fail left out. */
    problem: string().min(1).max(8192).optional()
  }).strict()
]);
function isPlainRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function requirePathOrContent(value) {
  return value.path !== void 0 || value.content !== void 0;
}
const REQUIRE_PATH_OR_CONTENT_MESSAGE = "an entry must declare either a path or inline content";
function validateProfileCollection(collection, context, options = {}) {
  const byId = new Map(collection.profiles.map((profile) => [profile.profileId, profile]));
  if (byId.size !== collection.profiles.length) {
    context.addIssue({
      code: "custom",
      message: "Profile ids must be unique within a collection.",
      path: ["profiles"]
    });
  }
  if (!byId.has(collection.activeProfileId)) {
    context.addIssue({
      code: "custom",
      message: "The active Profile must be present in the collection.",
      path: ["activeProfileId"]
    });
  }
  const defaultProfile = byId.get(collection.defaultProfileId);
  if (defaultProfile?.isDefault !== true) {
    context.addIssue({
      code: "custom",
      message: "The Default Profile must be present and marked default.",
      path: ["defaultProfileId"]
    });
  }
  if (options.requireSingleDefault) {
    const defaults = collection.profiles.filter((profile) => profile.isDefault);
    if (defaults.length !== 1) {
      context.addIssue({
        code: "custom",
        message: "A Profile collection must contain exactly one Default Profile.",
        path: ["profiles"]
      });
    }
  }
}
function withPinForOwnItem(schema, message) {
  return schema.refine((root) => root.itemId === root.contributionPin.itemId, {
    message,
    path: ["contributionPin", "itemId"]
  });
}
const CatalogProfileRootSelectionSchema = withPinForOwnItem(object({
  itemId: CatalogItemIdSchema,
  contributionPin: CatalogContributionPinSchema
}).strict(), "the itemId inside contributionPin must be the item's own itemId");
function createProfileRootReadSchema(extraShape, contributionPinSchema, mismatchMessage) {
  const unresolved = object({
    itemId: CatalogItemIdSchema,
    ...extraShape,
    pinState: literal("unresolved")
  }).strict();
  const resolved = object({
    itemId: CatalogItemIdSchema,
    ...extraShape,
    pinState: literal("resolved"),
    contributionPin: contributionPinSchema
  }).strict().refine((root) => {
    const candidate = root;
    return candidate.itemId === candidate.contributionPin.itemId;
  }, { message: mismatchMessage, path: ["contributionPin", "itemId"] });
  return discriminatedUnion("pinState", [unresolved, resolved]);
}
const ERROR_CODE_PATTERN = /^[a-z][a-z0-9]*(_[a-z0-9]+)*$/;
const ErrorCodeSchema = string().min(1).max(64).regex(ERROR_CODE_PATTERN, "error codes are lowercase snake_case");
const ErrorEnvelopeSchema = object({
  code: ErrorCodeSchema,
  message: string().min(1).max(2048),
  status: number().int().min(400).max(599),
  details: record(string(), unknown()).optional()
}).strict();
object({ error: ErrorEnvelopeSchema }).strict();
class TektuError extends Error {
  code;
  status;
  details;
  constructor(code, message, status = 400, options = {}) {
    super(message, options.cause === void 0 ? void 0 : { cause: options.cause });
    this.name = "TektuError";
    this.code = code;
    this.status = status;
    this.details = options.details;
  }
}
const SOURCE_URL_MAX_LENGTH = 512;
class SourceUrlError extends TektuError {
  refusal;
  constructor(refusal, message) {
    super(refusal, message, 400);
    this.name = "SourceUrlError";
    this.refusal = refusal;
  }
}
const SCHEME = /^([a-z][a-z0-9+.-]*)(?::\/\/|::)/i;
const SCP_LIKE = /^(?:([^@/]+)@)?([^@/:]+):(.+)$/;
const NOT_PUBLIC_SUFFIXES = [".localhost", ".local", ".internal", ".home.arpa"];
function parseSourceUrl(raw) {
  if (raw.length > SOURCE_URL_MAX_LENGTH) {
    refuse("url_too_long", `A repository address may be at most ${SOURCE_URL_MAX_LENGTH} characters.`);
  }
  const scheme = SCHEME.exec(raw)?.[1]?.toLowerCase();
  if (scheme === "https")
    return readHttps(raw);
  if (scheme === "ssh")
    return readSsh(raw);
  if (scheme !== void 0) {
    refuse("url_scheme_unsupported", `Tektu reads a repository by its HTTPS or SSH address, not by a "${scheme}:" address.`);
  }
  return readScpLike(raw);
}
function isSourceRefName(name) {
  return /^[^\x00-\x20~^:?*[\\\x7f]+$/u.test(name) && !name.startsWith("-") && !name.startsWith("/") && !name.endsWith("/") && !name.endsWith(".") && !name.endsWith(".lock") && !name.includes("..") && !name.includes("//") && !name.includes("@{") && name !== "@" && !name.split("/").some((part) => part.startsWith("."));
}
function readSsh(raw) {
  const parsed = parseOrRefuse(raw);
  if (parsed.password !== "")
    refuseCredentials();
  return readHttps(`https://${parsed.hostname}${parsed.pathname}${parsed.search}${parsed.hash}`);
}
function readScpLike(raw) {
  const match = SCP_LIKE.exec(raw);
  if (match === null) {
    refuse("url_malformed", "That is not a repository address. Paste its HTTPS address (https://host/owner/repo) or its SSH address (git@host:owner/repo.git).");
  }
  const [, user, host, path] = match;
  if (user?.includes(":") === true)
    refuseCredentials();
  return readHttps(`https://${host}/${path.replace(/^\/+/, "")}`);
}
function readHttps(candidate) {
  const parsed = parseOrRefuse(candidate);
  if (parsed.username !== "" || parsed.password !== "")
    refuseCredentials();
  if (parsed.search !== "")
    refuse("url_carries_query", "A repository address must carry no query string.");
  if (parsed.hash !== "")
    refuse("url_carries_fragment", "A repository address must carry no fragment.");
  if (parsed.port !== "" || hasExplicitPort(candidate)) {
    refuse("url_carries_port", "A repository's HTTPS address must use the default port.");
  }
  const host = parsed.hostname;
  if (isIpLiteralHost(host)) {
    refuse("url_host_is_ip_literal", "A repository address must name a host, not an IP address.");
  }
  if (!host.includes(".") || NOT_PUBLIC_SUFFIXES.some((suffix) => host.endsWith(suffix))) {
    refuse("url_host_not_public", `${host} is not a public host. Tektu imports only from public hosts.`);
  }
  const path = parsed.pathname.replace(/\/+$/, "");
  if (path === "") {
    refuse("url_path_missing", "A repository address must name the repository, not only its host.");
  }
  return { url: `https://${host}${path}`, host };
}
function parseOrRefuse(candidate) {
  try {
    return new URL(candidate);
  } catch {
    return refuse("url_malformed", "That is not a repository address Tektu can read.");
  }
}
function isIpLiteralHost(hostname2) {
  if (hostname2.startsWith("["))
    return true;
  if (/^[0-9]+$/.test(hostname2))
    return true;
  if (/^0x[0-9a-f]+$/i.test(hostname2))
    return true;
  return /^[0-9]{1,3}(\.[0-9]{1,3}){3}$/.test(hostname2);
}
function hasExplicitPort(address) {
  const authority = address.slice(address.indexOf("://") + 3).split(/[/?#]/, 1)[0].split("@").at(-1);
  if (authority.startsWith("[")) {
    const close = authority.indexOf("]");
    return close >= 0 && authority.slice(close + 1).startsWith(":");
  }
  return authority.includes(":");
}
function refuseCredentials() {
  return refuse("url_carries_credentials", "Tektu imports public repositories without signing in: remove the password or token from the address.");
}
function refuse(refusal, message) {
  throw new SourceUrlError(refusal, message);
}
function isReadableHttpsSource(value) {
  if (!value.startsWith("https://"))
    return false;
  try {
    parseSourceUrl(value);
    return true;
  } catch (error2) {
    if (error2 instanceof SourceUrlError)
      return false;
    throw error2;
  }
}
const CredentialFreeSourceUrlSchema = string().max(SOURCE_URL_MAX_LENGTH).refine(isReadableHttpsSource, "A source URL is a public repository's credential-free HTTPS address.");
const SourceAddressSchema = string().trim().transform((value, context) => {
  try {
    return parseSourceUrl(value).url;
  } catch (error2) {
    if (!(error2 instanceof SourceUrlError))
      throw error2;
    context.addIssue({ code: "custom", message: error2.message });
    return NEVER;
  }
});
const SourceRefSchema = string().trim().min(1).max(255).refine(isSourceRefName, "A branch or tag is a name Git accepts, such as main or v1.2.");
const SKILL_TEXT = "SKILL.md";
const NOT_A_SKILLS = /* @__PURE__ */ new Set([
  ".git",
  ".DS_Store",
  "Thumbs.db",
  "desktop.ini",
  "node_modules",
  "__pycache__"
]);
const isLeftBehind = (name) => NOT_A_SKILLS.has(name);
const SECRET_FOLDERS = /* @__PURE__ */ new Set([".aws", ".docker", ".gnupg", ".kube", ".ssh"]);
const SECRET_FILE = new RegExp([
  String.raw`\.env(?!\.(?:example|sample|template)$)(?:\..+)?`,
  String.raw`[._]netrc|\.npmrc|\.pypirc|\.pgpass|\.htpasswd|\.git-credentials`,
  String.raw`(?:client[-_])?(?:credentials?|secrets?)(?:\.(?:json|ya?ml|toml|ini|csv|txt))?`,
  String.raw`.*service[-_]?account.*\.json`,
  String.raw`id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?`,
  String.raw`.+\.(?:pem|key|ppk|p12|pfx|jks|keystore|kdbx)`
].map((name) => `^(?:${name})$`).join("|"), "iu");
const mayBeSecret = (path) => {
  const names = path.split("/");
  const file2 = names.pop() ?? "";
  return SECRET_FILE.test(file2) || names.some((name) => SECRET_FOLDERS.has(name.toLowerCase()));
};
const folderOf = (path) => path.slice(0, Math.max(0, path.lastIndexOf("/")));
const pathIn = (folder, file2) => folder === "" ? file2 : `${folder}/${file2}`;
const authorsFiles = (paths) => [...paths].filter((path) => !path.split("/").some(isLeftBehind)).filter((path) => !mayBeSecret(path)).sort();
function skillFolders(paths) {
  const files = authorsFiles(paths);
  const folders = /* @__PURE__ */ new Map();
  for (const path of files) {
    const folder = folderOf(path);
    if (path === pathIn(folder, SKILL_TEXT))
      folders.set(folder, []);
  }
  for (const path of files) {
    let folder = folderOf(path);
    while (folder !== "" && !folders.has(folder))
      folder = folderOf(folder);
    if (path !== pathIn(folder, SKILL_TEXT)) {
      folders.get(folder)?.push(folder === "" ? path : path.slice(folder.length + 1));
    }
  }
  return folders;
}
const isProgram = (bytes) => bytes[0] === 35 && bytes[1] === 33;
const SourceReaderSchema = _enum(["server", "machine"]);
const SOURCE_READ_LIMITS = {
  /** The bytes of files one part carries, before base64. */
  partBytes: 512 * 1024,
  /** The bytes of files one read carries. */
  totalBytes: 8 * 1024 * 1024,
  /** totalBytes / partBytes. */
  maxParts: 16,
  /** The importer's own bounds (`GIT_IMPORT_QUOTAS`). */
  maxFiles: 2e3,
  maxFileBytes: 2 * 1024 * 1024
};
const SourceReadRequestIdSchema = string().regex(/^rr_[A-Za-z0-9_-]{32}$/u);
const MachineReadFailureSchema = _enum([
  "git_not_signed_in",
  "ref_not_found",
  "not_a_repository",
  "read_too_large",
  "git_not_installed",
  "read_sandboxed",
  "read_timed_out",
  "read_failed"
]);
function machineReadFailureSentence(failure2, target) {
  const { host, ref } = target;
  switch (failure2) {
    case "git_not_signed_in":
      return host === "github.com" ? "Git on this machine is not signed in to github.com. Run gh auth login, then gh auth setup-git, or add an SSH key, and try again." : `Git on this machine is not signed in to ${host}. Sign Git in to ${host}, or add an SSH key, and try again.`;
    case "ref_not_found":
      return `This repository on ${host} has no branch or tag named "${ref ?? ""}".`;
    case "not_a_repository":
      return `There is no Git repository at that address on ${host}, or this machine may not see it.`;
    case "read_too_large":
      return "This repository's skills and catalog files are more than one read may carry (8 MiB).";
    case "git_not_installed":
      return "Git is not installed on this machine. Install it, then try again.";
    case "read_sandboxed":
      return `A sandbox on this machine stopped the read. Allow network access to ${host} and writes to ~/.tektu, then try again.`;
    case "read_timed_out":
      return `Reading the repository on ${host} took more than two minutes, so Tektu stopped.`;
    case "read_failed":
      return `This machine could not read the repository on ${host}.`;
  }
}
const MANIFEST_SUFFIX = ".tektu.json";
function isManifestPath(relPath) {
  return relPath.endsWith(MANIFEST_SUFFIX);
}
function sourceEntryKey(entryPath) {
  if (entryPath.length === 0)
    return { ok: false, reason: "empty" };
  if (entryPath.startsWith("/") || /^[A-Za-z]:[/\\]/u.test(entryPath)) {
    return { ok: false, reason: "absolute" };
  }
  const segments = [];
  for (const segment of entryPath.split("/")) {
    if (segment === "" || segment === ".")
      continue;
    if (segment !== "..") {
      segments.push(segment);
      continue;
    }
    if (segments.pop() === void 0)
      return { ok: false, reason: "escapes" };
  }
  if (segments.length === 0)
    return { ok: false, reason: "escapes" };
  return { ok: true, key: segments.join("/") };
}
function importerManifests(paths) {
  return [...paths].filter(isManifestPath);
}
function importerEntries(manifests, present) {
  const named = /* @__PURE__ */ new Set();
  for (const text of manifests.values()) {
    const entryPath = namedEntryPath(text);
    if (entryPath === void 0)
      continue;
    const resolved = sourceEntryKey(entryPath);
    if (resolved.ok && present.has(resolved.key) && !isManifestPath(resolved.key)) {
      named.add(resolved.key);
    }
  }
  return [...named];
}
function namedEntryPath(text) {
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    return void 0;
  }
  if (typeof raw !== "object" || raw === null)
    return void 0;
  const entry = raw.entry;
  if (typeof entry !== "object" || entry === null)
    return void 0;
  const path = entry.path;
  return typeof path === "string" ? path : void 0;
}
function importerSkillFiles(paths) {
  const others = [...paths].filter((path) => !isManifestPath(path));
  return [...skillFolders(others)].flatMap(([folder, files]) => [SKILL_TEXT, ...files].map((file2) => pathIn(folder, file2)));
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
const HarnessPluginSchema = object({
  repository: string().max(201).regex(/^[\w.-]+\/[\w.-]+$/u),
  branch: string().max(200).regex(/^\w[\w.-]*$/u)
}).strict();
const CATALOG_ITEM_KINDS = [
  "skill",
  "workflow",
  "tool",
  "resource",
  "plugin",
  "integration-bridge",
  "prerequisite"
];
const CatalogItemKindSchema = _enum(CATALOG_ITEM_KINDS);
const HarnessIdSchema = string().min(1).max(64).regex(/^[a-z0-9][a-z0-9-]*$/, "harness ids are lowercase kebab-case");
const OperatingSystemSchema = _enum(["darwin", "linux", "win32"]);
const PrerequisiteScopeSchema = _enum(["user", "machine", "harness"]);
const PrerequisiteRequirementKindSchema = _enum([
  "environment_variable",
  "file",
  "directory",
  "local_binary",
  "local_service",
  "remote_service",
  "os_permission",
  "harness_permission",
  "other"
]);
const PrerequisiteIdsSchema = array(CatalogItemIdSchema).max(64);
const CompatibilitySchema = object({
  harnesses: array(HarnessIdSchema).max(32).optional(),
  os: array(OperatingSystemSchema).max(8).optional()
}).strict();
const RepositorySchema = object({
  type: literal("git"),
  url: url(),
  directory: string().max(512).optional()
}).strict();
const CatalogItemMetadataSchema = object({
  id: CatalogItemIdSchema,
  name: string().min(1).max(128),
  description: string().min(1).max(4096),
  version: ExactSemVerSchema,
  author: string().max(256).optional(),
  maintainers: array(string().max(256)).max(32).optional(),
  license: string().max(128).optional(),
  repository: RepositorySchema.optional(),
  /**
   * Prerequisite items this one depends on; forbidden on a prerequisite itself.
   *
   * There is deliberately no `requirements` field beside it. Requirements live
   * inside a prerequisite's payload and nowhere else: a field that
   * gated one kind and decorated the rest was a trap, and V9 strips it from
   * every stored item with an audit line rather than inventing gating it never
   * had.
   */
  prerequisiteIds: PrerequisiteIdsSchema.optional(),
  compatibility: CompatibilitySchema.optional(),
  capabilities: array(string().max(128)).max(64).optional(),
  status: CatalogItemStatusSchema.default("draft"),
  metadata: record(string(), unknown()).optional()
});
const ProvenanceSchema = object({
  manifestHash: Sha256ContentHashSchema,
  sourceRevision: string().min(1).max(256).optional(),
  origin: _enum(["builtin", "user", "git", "contributed"]),
  ownerPrincipalId: string().min(1).max(128).optional()
}).strict();
const PublicationSchema = object({
  authoredStatus: CatalogItemStatusSchema,
  effectiveStatus: CatalogItemStatusSchema,
  reviewState: _enum(["unreviewed", "approved", "rejected", "quarantined"]),
  overrideStatus: CatalogItemStatusSchema.optional(),
  reason: string().max(1024).optional(),
  updatedAt: datetime()
}).strict();
const ImporterOwnedShape = {
  sourceId: string().min(1).max(128),
  manifestPath: string().min(1).max(1024),
  provenance: ProvenanceSchema,
  publication: PublicationSchema.optional(),
  createdAt: datetime(),
  updatedAt: datetime()
};
function addDuplicateIssues(context, items, rule) {
  const seen = /* @__PURE__ */ new Set();
  items.forEach((item, index) => {
    const key = rule.key(item);
    if (seen.has(key)) {
      context.addIssue({
        code: "custom",
        message: typeof rule.message === "string" ? rule.message : rule.message(key),
        path: rule.path(index, item)
      });
    }
    seen.add(key);
  });
}
const PrerequisiteProbeSchema = discriminatedUnion("kind", [
  /** An environment variable is set (and non-empty) on the executing machine. */
  object({ kind: literal("env"), variable: string().min(1).max(128) }).strict(),
  /** A file or directory exists. `~` expands; `..` traversal is refused. */
  object({ kind: literal("path"), path: string().min(1).max(512) }).strict(),
  /**
   * A GET answers 2xx/3xx within the timeout. Status only — the body is never
   * read — with no credentials and no author-supplied headers.
   */
  object({
    kind: literal("http"),
    url: url().refine((value) => /^https?:\/\//i.test(value), {
      message: "an http probe must use http or https"
    }),
    timeoutMs: number().int().min(100).max(3e4).default(3e3)
  }).strict()
]);
const PROBE_KINDS_BY_REQUIREMENT_KIND = {
  environment_variable: ["env"],
  file: ["path"],
  directory: ["path"],
  local_binary: ["path"],
  local_service: ["http"],
  remote_service: ["http"],
  os_permission: [],
  harness_permission: [],
  other: []
};
const PrerequisiteCheckSchema = object({
  id: string().min(1).max(128),
  /** How the check is verified. */
  probe: PrerequisiteProbeSchema,
  /** Ignored: nothing trusts a result or lets it expire. */
  freshnessSeconds: number().int().min(60).max(2592e3).default(86400)
}).strict();
const PrerequisiteRequirementSchema = object({
  id: string().min(1).max(128),
  kind: PrerequisiteRequirementKindSchema,
  /** Ignored, and no longer asked for. */
  scope: PrerequisiteScopeSchema.optional(),
  description: string().min(1).max(1024),
  /** Ignored: a failed check is a hint, whichever requirement it is on. */
  mandatory: boolean().default(true),
  /** May be empty: an unverifiable requirement is still worth stating. */
  checks: array(PrerequisiteCheckSchema).max(16).default([])
}).strict().superRefine((requirement, ctx) => {
  const permitted = PROBE_KINDS_BY_REQUIREMENT_KIND[requirement.kind];
  for (const [index, check2] of requirement.checks.entries()) {
    if (permitted.includes(check2.probe.kind))
      continue;
    ctx.addIssue({
      code: "custom",
      message: permitted.length === 0 ? `a "${requirement.kind}" requirement admits no probe; state it without checks and it reads unavailable` : `a "${check2.probe.kind}" probe cannot verify a "${requirement.kind}" requirement (expected ${permitted.join(" or ")})`,
      path: ["checks", index, "probe", "kind"]
    });
  }
});
const PrerequisitePayloadSchema = object({
  /** At least one: a prerequisite with nothing to require states nothing. */
  requirements: array(PrerequisiteRequirementSchema).min(1).max(64)
}).strict().superRefine((payload, ctx) => {
  addDuplicateIssues(ctx, payload.requirements, {
    key: (requirement) => requirement.id,
    message: (id) => `duplicate requirement id "${id}"`,
    path: (index) => ["requirements", index, "id"]
  });
  const checks = payload.requirements.flatMap((requirement, index) => requirement.checks.map((check2, checkIndex) => ({
    id: check2.id,
    path: ["requirements", index, "checks", checkIndex, "id"]
  })));
  addDuplicateIssues(ctx, checks, {
    key: (check2) => check2.id,
    message: (id) => `duplicate check id "${id}"; evidence is keyed by item and check id`,
    path: (_index, check2) => check2.path
  });
});
const PREREQUISITE_REASON_CODES = [
  "satisfied",
  "env_not_set",
  "path_not_found",
  "path_refused",
  "endpoint_status",
  "endpoint_unreachable",
  "probe_unsupported"
];
const PrerequisiteReasonCodeSchema = _enum(PREREQUISITE_REASON_CODES);
const SKILL_FILE_LIMITS = {
  /** Beside the SKILL.md of one skill. */
  files: 256,
  fileBytes: 1024 * 1024,
  /** Of all of them together. */
  folderBytes: 8 * 1024 * 1024
};
const MAX_DEPTH = 8;
const FILE_NAME = /^[^\p{Cc}<>:"/\\|?*]{1,120}$/u;
const DEVICE = /^(?:con|prn|aux|nul|com\d|lpt\d)(?:\.|$)/iu;
const isFileName = (name) => FILE_NAME.test(name) && !/^\.{1,2}$|[ .]$/u.test(name) && !DEVICE.test(name);
const asOnDisk = (path) => path.normalize("NFC").toLowerCase();
const SkillFilePathSchema = string().min(1).max(255).refine((path) => path.split("/").length <= MAX_DEPTH && path.split("/").every(isFileName), "a file's path is relative to the skill's folder, with names that every system can write");
const SkillFileSchema = object({
  path: SkillFilePathSchema,
  contentHash: Sha256ContentHashSchema,
  bytes: number().int().min(0).max(SKILL_FILE_LIMITS.fileBytes, "a file is larger than 1 MiB"),
  /** Whether it is a program that is started by its name. */
  executable: literal(true).optional()
}).strict();
function folderProblem(files) {
  const paths = /* @__PURE__ */ new Set();
  for (const { path } of files) {
    const key = asOnDisk(path);
    if (key.split("/")[0] === "skill.md")
      return "SKILL.md is the item's own text, not one of its files";
    if (paths.has(key))
      return `"${path}" is there twice`;
    paths.add(key);
  }
  const inFile = files.find(({ path }) => asOnDisk(path).split("/").some((_name, depth, names) => depth > 0 && paths.has(names.slice(0, depth).join("/"))));
  if (inFile !== void 0)
    return `"${inFile.path}" is in a folder that is also a file`;
  const total = files.reduce((sum, { bytes }) => sum + bytes, 0);
  return total > SKILL_FILE_LIMITS.folderBytes ? "a skill's files may hold at most 8 MiB together" : void 0;
}
const SkillFilesSchema = array(SkillFileSchema).min(1).max(SKILL_FILE_LIMITS.files, "a skill holds at most 256 files").superRefine((files, context) => {
  const message = folderProblem(files);
  if (message !== void 0)
    context.addIssue({ code: "custom", message });
});
const KeptFileSchema = object({ contentHash: Sha256ContentHashSchema, base64: base64() }).strict();
const FILES_ASKED_LIMIT = 256;
object({ hashes: array(Sha256ContentHashSchema).min(1).max(FILES_ASKED_LIMIT) }).strict();
const FilesReplySchema = object({ files: array(KeptFileSchema).min(1) });
const KEY = /^([A-Za-z][\w-]*):(?:\s|$)/u;
const CONTINUED = /^(?:[ \t].*|- .*|-|#.*|)$/u;
const FROM_THE_ITEM = /* @__PURE__ */ new Set([
  "name",
  "description",
  "disable-model-invocation"
]);
function headerProblem(header) {
  const lines = header.split(/\r?\n/u);
  if (!KEY.test(lines[0]))
    return 'a header starts with a key, such as "allowed-tools:"';
  const keys = /* @__PURE__ */ new Set();
  for (const line of lines) {
    const key = KEY.exec(line)?.[1];
    if (key === void 0 && !CONTINUED.test(line))
      return `"${line}" is no line of a header`;
    if (key === void 0)
      continue;
    if (FROM_THE_ITEM.has(key))
      return `"${key}" is the item's own, not part of its header`;
    if (keys.has(key))
      return `"${key}" is there twice`;
    keys.add(key);
  }
  return void 0;
}
const SkillHeaderSchema = string().max(8192).superRefine((header, context) => {
  const message = headerProblem(header);
  if (message !== void 0)
    context.addIssue({ code: "custom", message });
});
const PathBackedContentShape = {
  path: string().min(1).max(1024).optional(),
  content: string().max(1048576).optional(),
  contentHash: Sha256ContentHashSchema.optional()
};
const McpNameSchema = string().min(1).max(128).regex(/^[A-Za-z0-9._-]+$/, "MCP names allow letters, digits, dot, underscore, and hyphen");
const SkillEntrySchema = object({
  kind: literal("skill"),
  ...PathBackedContentShape,
  /** What the skill's folder holds beside its SKILL.md. */
  files: SkillFilesSchema.optional(),
  /** Only a person starts it. Without this a model may, when it fits. */
  starts: literal("when-asked").optional(),
  /** What else the header of its SKILL.md says. */
  header: SkillHeaderSchema.optional()
}).strict().refine(requirePathOrContent, REQUIRE_PATH_OR_CONTENT_MESSAGE);
const ResourceAddressSchema = object({
  uri: string().min(1).max(2048),
  mimeType: string().min(1).max(255),
  title: string().max(256).optional(),
  description: string().max(4096).optional()
}).strict();
const ResourceEntrySchema = object({
  kind: literal("resource"),
  mcp: ResourceAddressSchema,
  ...PathBackedContentShape
}).strict().refine(requirePathOrContent, REQUIRE_PATH_OR_CONTENT_MESSAGE);
const ToolAnnotationsSchema = object({
  readOnlyHint: boolean().optional(),
  destructiveHint: boolean().optional(),
  idempotentHint: boolean().optional(),
  openWorldHint: boolean().optional()
}).strict();
const ToolEntrySchema = object({
  kind: literal("tool"),
  /** Left from when a tool was offered over MCP: nothing reads it. */
  mcp: object({
    name: McpNameSchema,
    title: string().max(256).optional(),
    description: string().max(4096).optional(),
    annotations: ToolAnnotationsSchema.optional()
  }).strict().optional()
}).strict();
const ToolContractSchema = object({
  inputSchema: record(string(), unknown()),
  outputSchema: record(string(), unknown()).optional()
}).strict();
const COMMAND_PLACEHOLDER = /^\{([A-Za-z_][A-Za-z0-9_]{0,63})\}$/u;
const CommandShape = {
  /** The program, then its arguments: each a literal or one `{name}` placeholder. */
  argv: array(string().min(1).max(4096)).min(1).max(64).refine((argv) => !COMMAND_PLACEHOLDER.test(argv[0] ?? ""), {
    message: "a command's program is fixed by its author: the first argument cannot be a placeholder",
    path: [0]
  }),
  /** How long it may run before the CLI stops it. */
  timeoutSeconds: number().int().min(1).max(600)
};
const ToolExecutionSchema = union([
  object({ mode: literal("declared") }).strict(),
  object({ mode: literal("command"), ...CommandShape }).strict()
]);
const EditChoiceSchema = _enum(["mine", "tektu"]);
const EDITED_ITEM_LIMIT = 64;
const EditedItemSchema = object({
  itemId: string().min(1).max(256),
  /** How many of its files the person changed. */
  files: number().int().positive(),
  /** Absent until the person chose. */
  choice: EditChoiceSchema.optional()
});
const ChosenEditSchema = object({ itemId: EditedItemSchema.shape.itemId, choice: EditChoiceSchema }).strict();
const MACHINE_SKILL_LIMIT = 256;
const WhySchema = string().min(1).max(512);
const FolderNameSchema = string().min(1).max(255);
const FolderPathSchema = string().min(1).max(1024);
const FoldersSchema = array(FolderPathSchema).min(1).max(32);
const LeftBySchema = object({
  server: string().min(1).max(255),
  itemId: string().min(1).max(256),
  /** The person changed it since. */
  changed: literal(true).optional()
});
const FoundSkillSchema = object({
  /** What the machine knows it by: another one as soon as something in its folder changes. */
  key: Sha256ContentHashSchema,
  /** What a person types to start it: what its folder is called, or its file. */
  name: FolderNameSchema,
  folders: FoldersSchema,
  /** How much there is beside its SKILL.md. */
  files: number().int().nonnegative(),
  /** Why Tektu cannot hold it. */
  problem: WhySchema.optional(),
  /** What it says it is for, or how that begins. */
  description: string().min(1).max(200).optional(),
  /** Only its person starts it: it is a command, or its text says so. */
  starts: literal("when-asked").optional(),
  leftBy: LeftBySchema.optional()
});
const FoundOnMachineSchema = FoundSkillSchema.extend({
  harnesses: array(HarnessIdSchema$1).min(1)
});
const SkillPutAsideSchema = object({
  /** What the machine knows it by. */
  key: string().min(1).max(128),
  name: FolderNameSchema,
  /** Where it was. */
  folders: FoldersSchema,
  at: number().int().nonnegative(),
  /** What Tektu has in its place. */
  itemId: CatalogItemIdSchema.optional(),
  /** Those that found it, and those that got Tektu's for it. An earlier CLI does not say them. */
  harnesses: array(HarnessIdSchema$1).optional()
});
const isDeletedThere = ({ itemId }) => itemId === void 0;
const MACHINE_FOLDER_LIMIT = 32;
const FolderUseSchema = _enum(["items", "skills", "none"]);
const MachineFolderSchema = object({
  path: FolderPathSchema,
  /**
   * Why it is one: it is its harness's usual one, a chat ran there, the harness's settings have it look
   * there, it is named like the usual one and has skills, or its person said so.
   */
  origin: _enum(["usual", "chat", "settings", "alike", "person"]).optional().catch(void 0),
  /** An earlier CLI does not say it, and uses each for all. */
  use: FolderUseSchema.optional().catch(void 0),
  /** Its person chose it, and it is not there now. */
  missing: literal(true).optional(),
  /** The folders with skills that its harness finds from here, in it or not. */
  looksIn: array(FolderPathSchema).max(16),
  /** How many of Tektu's files are in it. */
  files: number().int().nonnegative().optional(),
  /** What stopped Tektu there. */
  problem: WhySchema.optional()
});
const FolderShownSchema = MachineFolderSchema.extend({
  ownSkills: number().int().nonnegative().optional(),
  /** What its person wants of it, until the machine says that it is so. */
  asked: FolderUseSchema.optional()
});
const ChosenPathSchema = FolderPathSchema.transform((path) => path.trim().replace(/[\s/]+$/u, "")).refine((path) => /^~?(?:\/[^/\p{Cc}]+)+$/u.test(path) && !/\/\.{1,2}(?:\/|$)/u.test(path), {
  message: "Write a folder as ~/.claude-work, from ~ or /."
});
const ChosenFolderSchema = object({ harness: HarnessIdSchema$1, path: ChosenPathSchema, use: FolderUseSchema }).strict();
const FolderChoiceSchema = ChosenFolderSchema.omit({ harness: true });
const MACHINE_SERVER_LIMIT = 128;
const FoundServerSchema = object({
  /** What its person called it in the settings. */
  name: string().regex(new RegExp("^\\P{Cc}{1,128}$", "u")),
  /** The folders of its harness whose settings hold it: `~/.claude`. */
  folders: array(FolderPathSchema).min(1).max(MACHINE_FOLDER_LIMIT),
  /** They hold it for single projects alone. */
  inProjects: literal(true).optional()
});
const ServerOnMachineSchema = FoundServerSchema.extend({
  harnesses: array(HarnessIdSchema$1).min(1)
});
const PLUGIN_BUILD_HEADER = "tektu-plugin-build";
const PLUGIN_BUILD_FILE = "plugin-build";
const PluginBuildSchema = string().regex(/^[0-9a-f]{64}$/u);
const OutdatedPluginSchema = object({
  build: PluginBuildSchema.optional(),
  /** The first sync with this build that found a newer one out. */
  since: number().int().nonnegative(),
  /** The last sync with it. Another harness's plugin may have synced for this one after that. */
  lastAt: number().int().nonnegative().optional()
});
function readPluginBuild(text) {
  return PluginBuildSchema.safeParse(typeof text === "string" ? text.trim() : text).data;
}
const CREDENTIAL_NAME_PATTERN = /(^|[-_])(authorization|token|key|secret|password|credential|cookie)([-_]|$)/i;
function looksLikeCredentialName(name) {
  return CREDENTIAL_NAME_PATTERN.test(name);
}
const CREDENTIAL_VALUE_PREFIXES = [
  "ghp_",
  "gho_",
  "ghu_",
  "ghs_",
  "ghr_",
  "github_pat_",
  "glpat-",
  "sk-",
  "sk_live_",
  "rk_live_",
  "xoxa-",
  "xoxb-",
  "xoxp-",
  "xoxr-",
  "xoxs-",
  "npm_",
  "pypi-",
  "hf_",
  "shpat_",
  "shpss_",
  "AIza",
  "ya29."
];
const CREDENTIAL_VALUE_PATTERNS = [
  /^(AKIA|ASIA)[A-Z0-9]{16}$/u,
  /^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/u,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/u
];
function looksLikeCredentialValue(value) {
  const trimmed = value.trim();
  return CREDENTIAL_VALUE_PREFIXES.some((prefix) => trimmed.startsWith(prefix)) || CREDENTIAL_VALUE_PATTERNS.some((pattern) => pattern.test(trimmed));
}
const MachineIdSchema = string().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/u);
const VARIABLE_NAME_PATTERN = /^[A-Za-z_][A-Za-z0-9_]{0,127}$/u;
const REFUSED_VARIABLE_NAMES = /* @__PURE__ */ new Set([
  "PATH",
  "HOME",
  "SHELL",
  "IFS",
  "ENV",
  "BASH_ENV",
  "ZDOTDIR",
  "PROMPT_COMMAND",
  "NODE_OPTIONS",
  "NODE_PATH",
  "NODE_EXTRA_CA_CERTS",
  "PYTHONPATH",
  "PYTHONSTARTUP",
  "PYTHONHOME",
  "RUBYOPT",
  "RUBYLIB",
  "PERL5OPT",
  "PERL5LIB",
  "JAVA_TOOL_OPTIONS",
  "_JAVA_OPTIONS",
  "GIT_SSH",
  "GIT_SSH_COMMAND",
  "GIT_ASKPASS",
  "GIT_EXEC_PATH",
  "SSH_ASKPASS",
  "SSL_CERT_FILE",
  "SSL_CERT_DIR",
  "REQUESTS_CA_BUNDLE",
  "CURL_CA_BUNDLE",
  "HTTP_PROXY",
  "HTTPS_PROXY",
  "ALL_PROXY",
  "NO_PROXY",
  "EDITOR",
  "VISUAL",
  "PAGER",
  "GIT_PAGER",
  "BROWSER"
]);
const REFUSED_VARIABLE_PREFIXES = ["LD_", "DYLD_", "GIT_CONFIG", "CLAUDE_", "CODEX_", "TEKTU_"];
function refusedVariableName(name) {
  const upper = name.toUpperCase();
  if (REFUSED_VARIABLE_NAMES.has(upper) || REFUSED_VARIABLE_PREFIXES.some((prefix) => upper.startsWith(prefix))) {
    return `Tektu does not set ${name}: it changes how commands run, or belongs to a harness or to Tektu.`;
  }
  return void 0;
}
const VariableNameSchema = string().regex(VARIABLE_NAME_PATTERN, "A name is a letter or _ and then letters, digits or _, up to 128 characters.").superRefine((name, ctx) => {
  const refused = refusedVariableName(name);
  if (refused !== void 0)
    ctx.addIssue({ code: "custom", message: refused });
});
const VariableValueSchema = string().min(1).max(4096).regex(/^[^\x00-\x1F\x7F-\x9F]*$/u, "A value is one line with no control characters.").superRefine((value, ctx) => {
  if (!looksLikeCredentialValue(value))
    return;
  ctx.addIssue({
    code: "custom",
    message: "This value looks like a key or token. Keep it as a secret on each machine instead."
  });
});
const UserScopeSchema = object({ kind: literal("user") }).strict();
const MachineScopeSchema = object({ kind: literal("machine"), machineId: MachineIdSchema }).strict();
const HarnessScopeSchema = object({ kind: literal("harness"), machineId: MachineIdSchema, harness: HarnessIdSchema$1 }).strict();
const VariableScopeSchema = discriminatedUnion("kind", [
  UserScopeSchema,
  MachineScopeSchema,
  HarnessScopeSchema
]);
const SecretScopeSchema = discriminatedUnion("kind", [
  MachineScopeSchema,
  HarnessScopeSchema
]);
const ScopeKindSchema = _enum(["user", "machine", "harness"]);
const SCOPE_RANK = { user: 0, machine: 1, harness: 2 };
const VARIABLE_LIMIT = 256;
const SyncPlanVariableSchema = object({ name: VariableNameSchema, value: VariableValueSchema, scope: ScopeKindSchema }).strict();
const ReportedSecretSchema = object({ name: VariableNameSchema, scope: _enum(["machine", "harness"]) }).strict();
const CheckProvidedBySchema = discriminatedUnion("from", [
  object({ from: literal("variable"), scope: ScopeKindSchema }).strict(),
  object({ from: literal("secret"), scope: _enum(["machine", "harness"]) }).strict(),
  object({ from: literal("environment") }).strict()
]);
const AccountVariableSchema = object({
  name: VariableNameSchema,
  scope: VariableScopeSchema,
  value: VariableValueSchema,
  revision: number().int().nonnegative(),
  updatedAt: number().int().nonnegative()
}).strict();
const VariablesMachineHarnessSchema = object({
  harness: HarnessIdSchema$1,
  installationId: OpaqueIdSchema,
  lastReportAt: number().int().nonnegative().nullable(),
  /** What starts Tektu there in any terminal, where `tektu` alone is not found. */
  launcher: string().min(1).max(512)
}).strict();
const VariablesMachineSchema = object({
  machineId: MachineIdSchema,
  label: string().min(1).max(120),
  harnesses: array(VariablesMachineHarnessSchema).min(1).max(HARNESS_IDS.length)
}).strict();
const VariableNeedSchema = object({
  name: VariableNameSchema,
  neededBy: array(object({
    itemId: CatalogItemIdSchema,
    itemName: string().min(1).max(256),
    kind: _enum(["prerequisite", "integration-bridge"])
  }).strict()).min(1).max(64),
  /** The scope a requirement names, where the Set form starts. */
  suggestedScope: ScopeKindSchema.optional()
}).strict();
const VariableApplicationSchema = object({
  name: VariableNameSchema,
  installationId: OpaqueIdSchema,
  applies: discriminatedUnion("from", [
    object({ from: literal("variable"), scope: ScopeKindSchema }).strict(),
    object({ from: literal("secret"), scope: _enum(["machine", "harness"]) }).strict(),
    object({ from: literal("environment") }).strict(),
    object({ from: literal("none") }).strict()
  ])
}).strict();
const MissingVariableSchema = object({
  name: VariableNameSchema,
  machineId: MachineIdSchema,
  harnesses: array(HarnessIdSchema$1).min(1).max(HARNESS_IDS.length)
}).strict();
const ReportedSecretOnMachineSchema = object({
  name: VariableNameSchema,
  scope: SecretScopeSchema,
  reportedAt: number().int().nonnegative()
}).strict();
const VariablesViewSchema = object({
  variables: array(AccountVariableSchema).max(VARIABLE_LIMIT),
  secrets: array(ReportedSecretOnMachineSchema).max(1024),
  machines: array(VariablesMachineSchema).max(100),
  needs: array(VariableNeedSchema).max(VARIABLE_LIMIT),
  applications: array(VariableApplicationSchema).max(4096),
  missing: array(MissingVariableSchema).max(4096)
}).strict();
const SyncPathShape = {
  root: string().regex(/^[a-z][a-z0-9-]{0,31}$/u),
  path: string().min(1).max(512)
};
object({
  /** The S256 challenge `tektu sync` printed: 43 base64url characters. */
  challenge: string().regex(/^[A-Za-z0-9_-]{43}$/u),
  harness: HarnessIdSchema$1,
  machineLabel: string().min(1).max(120),
  /** The machine's id, shared by its harnesses' CLIs. */
  machineId: MachineIdSchema.optional()
}).strict();
object({
  /** Single use, sixty seconds, useless without the CLI's verifier. */
  code: string().min(1).max(128),
  expiresAt: number().int().nonnegative()
}).strict();
const SYNC_FILE_CONTENT_LIMIT = 1048576;
const SyncPlanFileSchema = object({
  ...SyncPathShape,
  content: string().max(SYNC_FILE_CONTENT_LIMIT),
  contentHash: Sha256ContentHashSchema,
  /** The catalog item the file delivers. */
  itemId: string().min(1).max(256)
}).strict();
const PLAN_FILE_LIMIT = 2048;
const PLAN_FOLDER_FILE_LIMIT = 4096;
const SyncPlanFolderFileSchema = SkillFileSchema.extend({
  ...SyncPathShape,
  /** The skill that the file is part of. */
  itemId: string().min(1).max(256)
}).strict();
const CheckRefShape = {
  prerequisiteItemId: CatalogItemIdSchema,
  checkId: string().min(1).max(128),
  /** The definition the check came from; a result binds to it alone. */
  contentFingerprint: string().min(1).max(128)
};
const SYNC_CHECK_LIMIT = 64;
const SyncPlanCheckSchema = object({
  ...CheckRefShape,
  probe: PrerequisiteProbeSchema,
  prerequisiteName: string().min(1).max(256).optional()
}).strict();
const PLAN_TOOL_LIMIT = 1024;
const SyncPlanToolSchema = object({
  itemId: CatalogItemIdSchema,
  ...CommandShape,
  inputSchema: ToolContractSchema.shape.inputSchema
}).strict();
const PLAN_RESOURCE_LIMIT = 1024;
const SyncPlanResourceSchema = ResourceAddressSchema.extend({
  /** The item's id. */
  name: CatalogItemIdSchema,
  content: string().max(SYNC_FILE_CONTENT_LIMIT)
}).strict();
const SyncPlanChatItemSchema = object({
  itemId: CatalogItemIdSchema,
  /** What its file would be called in the harness, which is how other items name it too. */
  name: string().min(1).max(64),
  description: string().min(1).max(4096),
  /** Only the person starts it. */
  personStarts: literal(true).optional()
}).strict();
const SyncPlanSchema = object({
  harnessId: HarnessIdSchema$1,
  /**
   * A fingerprint of the files and checks the plan delivers. A machine whose
   * last report names another one is behind, whatever changed.
   */
  revision: string().min(1).max(256),
  files: array(SyncPlanFileSchema).max(PLAN_FILE_LIMIT),
  /** What the skills' folders hold beside those. Only for a CLI that accepts `folder-files`. */
  folderFiles: array(SyncPlanFolderFileSchema).min(1).max(PLAN_FOLDER_FILE_LIMIT).optional(),
  checks: array(SyncPlanCheckSchema).min(1).max(SYNC_CHECK_LIMIT).optional(),
  /**
   * The variables that apply to this installation, each the winner of its
   * name. Only for a CLI that accepts `variables`; left out
   * when there are none.
   */
  variables: array(SyncPlanVariableSchema).min(1).max(VARIABLE_LIMIT).optional(),
  /**
   * The tools with a command the active Profile delivers, at their current
   * version, but those the person stopped on this machine.
   * Only for a CLI that accepts `tools`; left out when there are none.
   * They are not in the revision: nothing is written to the machine for
   * them, and `tektu call` asks for them afresh at each call.
   */
  tools: array(SyncPlanToolSchema).min(1).max(PLAN_TOOL_LIMIT).optional(),
  /**
   * The ids of the Profile's tools the person stopped on this machine,
   * so a call can say how to undo the stop. Only for a CLI that
   * accepts `tool-stops`; left out when there are none.
   */
  stoppedTools: array(CatalogItemIdSchema).min(1).max(PLAN_TOOL_LIMIT).optional(),
  /**
   * The resources the active Profile delivers. Only for a CLI that accepts `resources`; left
   * out when there are none. As with tools, nothing is written to the machine for them, so
   * they are not in the revision, and a chat that lists or reads them gets them afresh.
   */
  resources: array(SyncPlanResourceSchema).min(1).max(PLAN_RESOURCE_LIMIT).optional(),
  /**
   * What the person chose for items whose files they changed on this machine. Only for a CLI that
   * accepts `edits`; left out when there are none. Not in the revision: it says which file stays,
   * and not what the machine is to hold.
   */
  edits: array(ChosenEditSchema).min(1).max(EDITED_ITEM_LIMIT).optional(),
  /**
   * Only in the plan of a chat, whose files are of these alone: what is on in it and its project
   * beside what its harness has in folders. Its tools, checks and resources are all that are on there.
   */
  chatItems: array(SyncPlanChatItemSchema).max(PLAN_FILE_LIMIT).optional(),
  /** Only in the plan of a chat: some project or chat has items on, be it this one or another. */
  hasProjects: literal(true).optional()
}).strict();
const SyncPlanAcceptsSchema = _enum([
  "variables",
  "check-names",
  "tools",
  "tool-stops",
  "resources",
  "folder-files",
  "edits",
  // Its files are only its harness's to read, so what is on in that harness alone may be among them.
  "places"
]);
const PlainLineSchema = string().regex(new RegExp("^\\P{Cc}{1,512}$", "u"));
const ChatPlaceSchema = object({
  repository: PlainLineSchema.optional(),
  folder: PlainLineSchema.optional(),
  /** What its harness calls the chat. */
  chatId: string().regex(new RegExp("^\\P{Cc}{1,128}$", "u")).optional()
}).strict();
object({
  accepts: array(SyncPlanAcceptsSchema).max(8).optional(),
  machineId: MachineIdSchema.optional(),
  /** Whose plan, for a machine that signed in once for every harness on it. */
  harness: HarnessIdSchema$1.optional(),
  /** The chat that the plan is for, in place of the folders of its harness. */
  chat: ChatPlaceSchema.optional()
}).strict();
const SyncCheckResultSchema = object({
  ...CheckRefShape,
  reasonCode: PrerequisiteReasonCodeSchema,
  /** Meaningful with `endpoint_status`. */
  httpStatus: number().int().min(100).max(599).optional(),
  /** For an environment check that passed: which value it found. */
  providedBy: CheckProvidedBySchema.optional()
}).strict();
object({
  revision: string().min(1).max(256),
  files: array(object({ ...SyncPathShape, contentHash: Sha256ContentHashSchema }).strict()).max(PLAN_FILE_LIMIT + PLAN_FOLDER_FILE_LIMIT),
  conflicts: array(object({
    ...SyncPathShape,
    /** The person's edit was kept, or the path was never Tektu's. */
    reason: _enum(["edited", "foreign"]),
    /** The item it is of, from a CLI that does as the person chooses for it. */
    itemId: string().min(1).max(256).optional()
  }).strict()).max(PLAN_FILE_LIMIT + PLAN_FOLDER_FILE_LIMIT),
  checks: array(SyncCheckResultSchema).max(SYNC_CHECK_LIMIT).optional(),
  /** The machine's id. */
  machineId: MachineIdSchema.optional(),
  /** Whose report, for a machine that signed in once for every harness on it. */
  harness: HarnessIdSchema$1.optional(),
  /** The harness whose plugin synced, where that is another one. */
  syncedBy: HarnessIdSchema$1.optional(),
  /** The secrets this machine keeps for this harness, by name and scope, never their values. */
  secrets: array(ReportedSecretSchema).max(VARIABLE_LIMIT).optional(),
  /** The skills this harness finds that are not of this Tektu. An earlier CLI does not say. */
  found: array(FoundSkillSchema).max(MACHINE_SKILL_LIMIT).optional(),
  /** The MCP servers in its settings, by name alone. An earlier CLI does not say. */
  servers: array(FoundServerSchema).max(MACHINE_SERVER_LIMIT).optional(),
  /** The skills that were put aside on the machine, the last one first. */
  putAside: array(SkillPutAsideSchema).max(MACHINE_SKILL_LIMIT).optional(),
  /** The folders that this harness uses there, the usual one first. An earlier CLI does not say. */
  folders: array(MachineFolderSchema).max(MACHINE_FOLDER_LIMIT).optional(),
  /** What its person chose for folders in their browser, and is done from this sync on. */
  chosen: array(FolderChoiceSchema).max(MACHINE_FOLDER_LIMIT).optional()
});
object({
  revision: string().min(1).max(256),
  keptFiles: number().int().min(0).max(PLAN_FILE_LIMIT + PLAN_FOLDER_FILE_LIMIT),
  checks: array(SyncCheckResultSchema).max(SYNC_CHECK_LIMIT),
  edited: array(EditedItemSchema).max(EDITED_ITEM_LIMIT).optional(),
  secrets: array(ReportedSecretSchema).max(VARIABLE_LIMIT).optional(),
  found: array(FoundSkillSchema).max(MACHINE_SKILL_LIMIT).optional(),
  /** How many it found beside those, for which there was no room. */
  foundMore: number().int().positive().optional(),
  servers: array(FoundServerSchema).max(MACHINE_SERVER_LIMIT).optional(),
  putAside: array(SkillPutAsideSchema).max(MACHINE_SKILL_LIMIT).optional(),
  folders: array(FolderShownSchema).max(MACHINE_FOLDER_LIMIT).optional(),
  outdatedPlugin: OutdatedPluginSchema.optional()
});
const SyncReportReplySchema = object({
  recorded: literal(true),
  recordedAt: number().int().nonnegative(),
  /** Since when this machine syncs with an old plugin, which only the server can tell. */
  outdatedPluginSince: number().int().nonnegative().optional()
});
const DAY_MS = 24 * 60 * 6e4;
const NOT_SYNCING_AFTER_MS = DAY_MS;
const NOT_SEEN_AFTER_MS = 14 * DAY_MS;
const PLUGIN_BEHIND_AFTER_MS = 3 * DAY_MS;
const MACHINE_STATES = [
  "not-syncing",
  "plugin-behind",
  "folder-stopped",
  "not-synced-yet",
  "sync-pending",
  "up-to-date",
  "not-seen-lately"
];
const MachineHealthSchema = object({
  state: _enum(MACHINE_STATES),
  /** The last sync, or the set-up of a machine that never synced. */
  since: number().int().nonnegative(),
  /** Files the last sync could not write: a person edited them, or they are not Tektu's. */
  keptFiles: number().int().nonnegative()
}).strict();
function machineHealth(facts, now) {
  const since = facts.lastSyncAt ?? facts.setUpAt;
  return { state: stateOf(facts, since, now), since, keptFiles: facts.keptFiles };
}
function stateOf(facts, since, now) {
  const synced = facts.lastSyncAt !== void 0;
  const usedWithoutSync = facts.lastSeenAt - since > NOT_SYNCING_AFTER_MS;
  const pluginBehind = since - (facts.outdatedPluginSince ?? since) > PLUGIN_BEHIND_AFTER_MS;
  if (now - Math.max(facts.lastSeenAt, since) > NOT_SEEN_AFTER_MS)
    return "not-seen-lately";
  if (usedWithoutSync)
    return "not-syncing";
  if (pluginBehind)
    return "plugin-behind";
  if (facts.folderStopped === true)
    return "folder-stopped";
  if (!synced)
    return "not-synced-yet";
  return facts.holdsLatest ? "up-to-date" : "sync-pending";
}
const ITEMS_PER_LIST_LIMIT = 256;
const LISTS_PER_CHANGE_LIMIT = 64;
const HARNESS = `(?:${HARNESS_IDS.join("|")})`;
const OWN_PLACE = new RegExp(`^(?:harness:${HARNESS}|project:\\P{Cc}{1,512}|chat:${HARNESS}/\\P{Cc}{1,128})$`, "u");
const OwnPlaceIdSchema = custom((value) => typeof value === "string" && OWN_PLACE.test(value), "that is no place");
const PlaceIdSchema = union([literal("everywhere"), OwnPlaceIdSchema]);
const PlaceNameSchema = string().trim().min(1).max(64);
const ChangedListShape = {
  /** What the list was at when it was read; a place that nothing was on in is at 0. */
  expectedRevision: number().int().nonnegative(),
  /** All that is on there from now on, in this order. */
  items: array(CatalogProfileRootSelectionSchema).max(ITEMS_PER_LIST_LIMIT).superRefine((items, context) => addDuplicateIssues(context, items, {
    key: ({ itemId }) => itemId,
    message: "an item may be listed only once",
    path: (index) => [index, "itemId"]
  })).readonly()
};
const ItemListChangeSchema = union([
  object({ profileId: StableResourceIdSchema, ...ChangedListShape }).strict(),
  object({ place: OwnPlaceIdSchema, ...ChangedListShape }).strict()
]);
object({
  lists: array(ItemListChangeSchema).min(1).max(LISTS_PER_CHANGE_LIMIT).superRefine((lists, context) => addDuplicateIssues(context, lists, {
    key: (list) => "place" in list ? list.place : list.profileId,
    message: "a list may be named only once",
    path: (index) => [index]
  })).readonly()
}).strict();
const KeySchema = SkillPutAsideSchema.shape.key;
const KeysSchema = array(KeySchema).min(1).max(MACHINE_SKILL_LIMIT);
const MakingWaySchema = object({
  key: KeySchema,
  /** Where Tektu's is to be on. */
  on: array(PlaceIdSchema).max(64),
  /** The item that is Tektu's. A skill that is brought in is a new one without it, else its text. */
  itemId: CatalogItemIdSchema.optional()
}).strict();
const MakingWaysSchema = array(MakingWaySchema).min(1).max(MACHINE_SKILL_LIMIT);
const RequestIdSchema = uuid();
discriminatedUnion("op", [
  object({ op: literal("bring"), skills: MakingWaysSchema }).strict(),
  object({ op: literal("put-aside"), skills: MakingWaysSchema }).strict(),
  object({ op: literal("put-back"), keys: KeysSchema }).strict(),
  object({ op: literal("purge"), keys: KeysSchema }).strict(),
  /** Put back what made way in that request, and have its items as they were before it. */
  object({ op: literal("undo"), request: RequestIdSchema }).strict()
]);
const RequestShape = {
  op: _enum(["bring", "put-aside", "put-back", "purge"]),
  request: RequestIdSchema
};
const OutcomeShape = {
  /** Those that stay as they were. */
  leftOut: array(object({ key: KeySchema, why: WhySchema }).strict()).max(MACHINE_SKILL_LIMIT),
  /** What each skill that made way can be put back by. */
  putAside: array(KeySchema).max(MACHINE_SKILL_LIMIT)
};
const AskedOfMachineSchema = object({
  ...RequestShape,
  /** What it was asked for. */
  skills: array(object({ key: KeySchema, name: FolderNameSchema }).strict()).min(1).max(MACHINE_SKILL_LIMIT),
  /** What came of it, once the machine is done. */
  outcome: object({
    /** What came in, or was turned off for what went back. */
    itemIds: array(CatalogItemIdSchema).max(MACHINE_SKILL_LIMIT),
    ...OutcomeShape
  }).strict().optional()
}).strict();
const InTektuSchema = object({
  itemId: CatalogItemIdSchema,
  harnesses: array(HarnessIdSchema$1).max(HARNESS_IDS.length)
});
const MachineWantsSchema = object({
  ...RequestShape,
  keys: KeysSchema,
  /** What some of them make way for, where that is in Tektu already. Only for a CLI that accepts `copies`. */
  instead: array(InTektuSchema.extend({ key: KeySchema })).max(MACHINE_SKILL_LIMIT).optional()
});
const MachineVersionSchema = object({
  /** One version of all that the machine is to hold: another one says that it is to sync. */
  version: Sha256ContentHashSchema,
  wants: MachineWantsSchema.optional(),
  /** What its person wants of folders there, and is not so yet. Only for a CLI that accepts `folders`. */
  folders: array(ChosenFolderSchema).optional()
});
const MachineSkillsCallSchema = discriminatedUnion("op", [
  /** A file of a skill that is about to be sent. Answered with its hash. */
  object({ op: literal("file"), base64: KeptFileSchema.shape.base64 }).strict(),
  /** One skill whose files are there: what its key was made of. Answered with the item it became. */
  object({
    op: literal("skill"),
    key: Sha256ContentHashSchema,
    text: string().max(SYNC_FILE_CONTENT_LIMIT),
    files: SkillFilesSchema.optional()
  }).strict(),
  /** All are sent: each is turned on where its person wants it. */
  object({ op: literal("sent") }).strict(),
  /** These are where they were: Tektu's go off, so that no harness has one twice. */
  object({ op: literal("back"), keys: KeysSchema }).strict(),
  /** All is as the person asked, but for those that are left out. */
  object({ op: literal("done"), ...OutcomeShape }).strict(),
  object({ op: literal("failed"), why: WhySchema }).strict()
]);
object({ request: RequestIdSchema, call: MachineSkillsCallSchema }).strict();
const MachineSkillsReplySchema = InTektuSchema.partial();
const MACHINE_LIST_LIMIT = 100;
const MachineCheckSchema = object({
  prerequisiteItemId: CatalogItemIdSchema,
  prerequisiteName: string().min(1).max(256),
  checkId: string().min(1).max(128),
  probe: PrerequisiteProbeSchema,
  result: discriminatedUnion("state", [
    object({ state: literal("passed") }).strict(),
    object({
      state: literal("failed"),
      reasonCode: PrerequisiteReasonCodeSchema.exclude(["satisfied"]),
      httpStatus: number().int().min(100).max(599).optional()
    }).strict(),
    object({ state: literal("not-checked") }).strict()
  ])
}).strict();
const TimeSchema$1 = number().int().nonnegative();
const MachineHarnessSchema = object({
  /** The token family it syncs with: not a credential. */
  installationId: OpaqueIdSchema,
  harness: HarnessIdSchema$1,
  health: MachineHealthSchema,
  /** Absent when it never synced. */
  lastSyncAt: TimeSchema$1.optional(),
  lastSeenAt: TimeSchema$1,
  /** Whether its last sync brought all that it is to hold now. */
  holdsLatest: boolean(),
  /** Whether a newer plugin was out at its last sync. */
  olderPlugin: boolean(),
  checks: array(MachineCheckSchema).max(SYNC_CHECK_LIMIT),
  /** The items whose files the person changed there. */
  edited: array(EditedItemSchema).max(EDITED_ITEM_LIMIT),
  /** How many skills it finds that are not of this Tektu. Absent until its plugin has said so. */
  ownSkills: number().int().nonnegative().optional(),
  /** The folders that it uses there, the usual one first. Absent until its plugin has said so. */
  folders: array(FolderShownSchema).max(MACHINE_FOLDER_LIMIT).optional()
}).strict();
const MachineRefSchema = OpaqueIdSchema;
const MachineSchema = object({
  ref: MachineRefSchema,
  /** Present once its CLI has sent one: only then can a tool be stopped or a value be set there. */
  machineId: MachineIdSchema.optional(),
  label: string().min(1).max(120),
  harnesses: array(MachineHarnessSchema).min(1),
  /** The tools the person stopped there. */
  stoppedTools: array(CatalogItemIdSchema).max(PLAN_TOOL_LIMIT),
  /** The skills there that are not of this Tektu, as many as the server had room for. */
  found: array(FoundOnMachineSchema),
  /** The MCP servers in the settings there, each name once. */
  servers: array(ServerOnMachineSchema),
  /** Those that were put aside there. Absent until its plugin has said so. */
  putAside: array(SkillPutAsideSchema).optional(),
  /** What its person asked of it for those, the first one first. */
  asked: array(AskedOfMachineSchema)
}).strict();
const SignedOutMachineSchema = MachineSchema.pick({
  ref: true,
  label: true,
  found: true,
  servers: true
}).extend({
  machineId: MachineIdSchema,
  signedOutAt: TimeSchema$1,
  /** Absent when it never synced. */
  lastSyncAt: TimeSchema$1.optional(),
  harnesses: array(MachineHarnessSchema.pick({ harness: true, folders: true }).strict()).min(1)
}).strict();
const HarnessFileListSchema = object({
  harness: HarnessIdSchema$1,
  files: array(object({
    itemId: string().min(1).max(256),
    /** Where it goes by default, as a person types it: `~/.claude/skills/…/SKILL.md`. */
    path: string().min(1).max(1024)
  }).strict()).max(2048)
}).strict();
const MachineListSchema = object({
  /** The one that needs a person most comes first. */
  machines: array(MachineSchema).max(MACHINE_LIST_LIMIT),
  omitted: number().int().nonnegative(),
  /** Those whose sign-in ended, the last one first, until their person removes them. */
  signedOut: object({
    machines: array(SignedOutMachineSchema).max(MACHINE_LIST_LIMIT),
    omitted: number().int().nonnegative()
  }).strict(),
  /** What the active Profile puts on every machine, for each harness set up on one. */
  files: array(HarnessFileListSchema).max(HARNESS_IDS.length)
}).strict();
const SignInIdSchema = OpaqueIdSchema;
const AppNameSchema = string().min(1).max(200);
const TimeSchema = number().int().nonnegative();
const SIGN_IN_LIST_LIMIT = 100;
const SignInSchema = object({
  signInId: SignInIdSchema,
  app: AppNameSchema,
  lastUsedAt: TimeSchema,
  /** It has no machine and was not used for `UNUSED_SIGN_IN_DAYS`. */
  unused: boolean(),
  /** The machines this sign-in set up, newest first; one, as a rule. */
  machines: array(object({ ref: MachineRefSchema, label: string().min(1).max(120) }).strict()).max(8)
}).strict();
const SignInListSchema = object({
  signIns: array(SignInSchema).max(SIGN_IN_LIST_LIMIT).refine((rows) => new Set(rows.map((row) => row.signInId)).size === rows.length, "each sign-in appears once"),
  omitted: number().int().nonnegative()
}).strict();
discriminatedUnion("scope", [
  object({ scope: literal("this-app") }).strict(),
  object({
    scope: literal("these"),
    signInIds: array(SignInIdSchema).min(1).max(SIGN_IN_LIST_LIMIT)
  }).strict(),
  object({ scope: literal("everywhere") }).strict()
]);
object({ signedOut: boolean() }).strict();
const ThisSignInSchema = object({
  /** The Tektu it is signed in to, by host. */
  host: string().min(1).max(253),
  app: AppNameSchema,
  harness: HarnessIdSchema$1.optional(),
  /** The machine, when this app's sign-in set one up. */
  machineLabel: string().min(1).max(120).optional()
}).strict();
const { partBytes, maxParts, maxFiles, maxFileBytes } = SOURCE_READ_LIMITS;
const SourceReadActionSchema = _enum(["source.register", "source.rescan", "source.update"]);
const NonNegativeIntSchema = number().int().nonnegative();
discriminatedUnion("action", [
  object({
    action: literal("source.register"),
    operationId: OpaqueIdSchema.optional(),
    expectedRecordRevision: _null().optional(),
    url: SourceAddressSchema,
    ref: SourceRefSchema.optional(),
    displayName: string().trim().min(1).max(128).optional(),
    readOn: literal("machine").optional()
  }).strict(),
  object({
    action: literal("source.rescan"),
    operationId: OpaqueIdSchema.optional(),
    sourceId: StableResourceIdSchema,
    expectedRecordRevision: NonNegativeIntSchema
  }).strict(),
  object({
    action: literal("source.update"),
    operationId: OpaqueIdSchema.optional(),
    sourceId: StableResourceIdSchema,
    expectedRecordRevision: NonNegativeIntSchema,
    displayName: string().trim().min(1).max(128).optional(),
    ref: SourceRefSchema.nullable().optional()
  }).strict()
]);
const GitCommitSchema = string().regex(/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/u);
const HostSchema = string().min(1).max(253);
const DisplayNameSchema = string().min(1).max(256);
const SourceReadRefSchema = uuid();
const SourceReadRequestSchema = object({
  requestId: SourceReadRequestIdSchema,
  readRef: SourceReadRefSchema,
  url: CredentialFreeSourceUrlSchema,
  host: HostSchema,
  ref: SourceRefSchema.optional(),
  displayName: DisplayNameSchema,
  expiresAt: number().int().nonnegative()
}).strict();
object({
  operationId: OpaqueIdSchema,
  action: SourceReadActionSchema,
  persisted: literal(false),
  readRequest: SourceReadRequestSchema
}).strict();
const SourceReadStateSchema = object({
  readRef: SourceReadRefSchema,
  action: SourceReadActionSchema,
  url: CredentialFreeSourceUrlSchema,
  ref: SourceRefSchema.optional(),
  displayName: DisplayNameSchema,
  state: _enum(["waiting", "reading", "failed", "done"]),
  failure: string().min(1).max(2048).optional(),
  machineLabel: string().min(1).max(120).optional(),
  sourceId: string().min(1).max(256).optional(),
  expiresAt: number().int().nonnegative()
}).strict();
const SourceReadStateListSchema = array(SourceReadStateSchema).max(64);
const SourceReadSliceSchema = object({
  path: string().min(1).max(512),
  size: number().int().nonnegative().max(maxFileBytes),
  offset: number().int().nonnegative().max(maxFileBytes),
  /** base64 of the slice's bytes. */
  data: string().max(Math.ceil(partBytes / 3) * 4).regex(/^[A-Za-z0-9+/]*={0,2}$/u)
}).strict();
const PartIndexSchema = number().int().min(0).max(maxParts - 1);
discriminatedUnion("op", [
  /** Ask what to read, and mark the request "reading". */
  object({ op: literal("start"), requestId: SourceReadRequestIdSchema }).strict(),
  /** Send one part's slices. */
  object({
    op: literal("put"),
    requestId: SourceReadRequestIdSchema,
    part: PartIndexSchema,
    slices: array(SourceReadSliceSchema).min(1).max(maxFiles)
  }).strict(),
  /** Every part is sent: run the request's command with them. */
  object({
    op: literal("done"),
    requestId: SourceReadRequestIdSchema,
    parts: number().int().min(0).max(maxParts),
    revision: GitCommitSchema
  }).strict(),
  /** The machine could not read it: end the request with why. */
  object({
    op: literal("failed"),
    requestId: SourceReadRequestIdSchema,
    failure: MachineReadFailureSchema
  }).strict()
]);
const SourceReadToolResponseSchema = discriminatedUnion("op", [
  object({
    op: literal("start"),
    action: SourceReadActionSchema,
    url: CredentialFreeSourceUrlSchema,
    /** The SSH spelling the CLI tries after HTTPS (`sourceSshAddress`). */
    sshUrl: string().min(1).max(600),
    host: HostSchema,
    ref: SourceRefSchema.optional(),
    displayName: DisplayNameSchema,
    /** When the server stops waiting for this read's parts. */
    deadlineAt: number().int().nonnegative()
  }).strict(),
  object({ op: literal("put"), part: PartIndexSchema }).strict(),
  object({
    op: literal("done"),
    mutation: _enum(["applied", "no-change"]),
    sourceId: string().min(1).max(256),
    itemCount: number().int().nonnegative(),
    revision: GitCommitSchema,
    /** `machineReadSentence`, for the CLI to print. */
    sentence: string().min(1).max(1024)
  }).strict(),
  object({ op: literal("failed"), sentence: string().min(1).max(1024) }).strict()
]);
const BECAME = { prompt: "skill", package: "plugin" };
const isHeld = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
function asToday(written) {
  if (!isHeld(written))
    return written;
  if (written.type === "prompt") {
    const { entry } = written;
    if (!isHeld(entry))
      return { ...written, type: BECAME.prompt };
    const { mcp: _unread, ...text } = entry;
    const kind = text.kind === "prompt" ? { kind: BECAME.prompt } : {};
    return { ...written, type: BECAME.prompt, entry: { ...text, ...kind, starts: "when-asked" } };
  }
  if (written.type === "package") {
    const { package: held, ...about } = written;
    if (!isHeld(held))
      return { ...about, type: BECAME.package, plugin: held };
    const { bundleConfig: _unread, entries = [], plugins = [], ...rest } = held;
    const inside = inOneList(plugins, entries);
    return { ...about, type: BECAME.package, plugin: { ...rest, entries: inside } };
  }
  return written;
}
function inOneList(plugins, entries) {
  if (!Array.isArray(plugins))
    return plugins;
  if (!Array.isArray(entries))
    return entries;
  return [...plugins, ...entries.filter((id) => !plugins.includes(id))];
}
const MemberIdsSchema = array(CatalogItemIdSchema).max(256);
function addRepeatedMemberIssues(ctx, members2, where, among) {
  addDuplicateIssues(ctx, members2, {
    key: (itemId) => itemId,
    message: (itemId) => `"${itemId}" is listed twice among the items ${among}`,
    path: (index) => [...where, index]
  });
}
const PluginPayloadSchema = object({
  entries: MemberIdsSchema.default([]),
  integrationBridges: MemberIdsSchema.default([]),
  configSchema: record(string(), unknown()).optional()
}).strict().superRefine((plugin, ctx) => {
  for (const list of ["entries", "integrationBridges"]) {
    addRepeatedMemberIssues(ctx, plugin[list], [list], "the bundle contains");
  }
});
const WorkflowAssignedItemSchema = object({
  itemId: CatalogItemIdSchema,
  purpose: string().min(1).max(1024).optional(),
  disclosure: string().max(2048).optional()
}).strict();
const WorkflowStageSchema = object({
  id: string().min(1).max(128),
  name: string().min(1).max(256),
  description: string().max(4096).optional(),
  /** Assigned item ids used in this stage; each must appear in `assignedItems`. */
  uses: MemberIdsSchema.default([])
}).strict();
const WorkflowPayloadSchema = object({
  assignedItems: array(WorkflowAssignedItemSchema).max(128).default([]),
  stages: array(WorkflowStageSchema).max(64).default([])
}).strict().superRefine((workflow, ctx) => {
  const assigned = new Set(workflow.assignedItems.map((item) => item.itemId));
  for (const [stageIndex, stage] of workflow.stages.entries()) {
    addRepeatedMemberIssues(ctx, stage.uses, ["stages", stageIndex, "uses"], `stage "${stage.id}" uses`);
    for (const [useIndex, itemId] of stage.uses.entries()) {
      if (!assigned.has(itemId)) {
        ctx.addIssue({
          code: "custom",
          message: `stage "${stage.id}" uses "${itemId}", which is not one of the items the workflow uses`,
          path: ["stages", stageIndex, "uses", useIndex]
        });
      }
    }
  }
  addDuplicateIssues(ctx, workflow.stages, {
    key: (stage) => stage.id,
    message: (id) => `duplicate stage id "${id}"`,
    path: (index) => ["stages", index, "id"]
  });
  addDuplicateIssues(ctx, workflow.assignedItems, {
    key: (item) => item.itemId,
    message: (itemId) => `"${itemId}" is listed twice among the items the workflow uses`,
    path: (index) => ["assignedItems", index, "itemId"]
  });
});
const WorkflowEntrySchema = object({ kind: literal("workflow"), ...PathBackedContentShape }).strict().refine(requirePathOrContent, REQUIRE_PATH_OR_CONTENT_MESSAGE);
const BridgeBindingSchema = discriminatedUnion("source", [
  object({ source: literal("literal"), value: string().max(4096) }).strict(),
  object({ source: literal("env"), variable: string().min(1).max(128) }).strict()
]);
const BridgeBindingsSchema = record(string().min(1).max(128), BridgeBindingSchema).superRefine((bindings, ctx) => {
  for (const [name, binding] of Object.entries(bindings)) {
    if (binding.source === "literal" && looksLikeCredentialName(name)) {
      ctx.addIssue({
        code: "custom",
        message: `"${name}" looks like a secret and must not be a literal; reference an environment variable instead`,
        path: [name]
      });
    }
  }
});
const BridgeUrlSchema = url().max(2048).superRefine((value, ctx) => {
  let url2;
  try {
    url2 = new URL(value);
  } catch {
    ctx.addIssue({ code: "custom", message: "a bridge url must be absolute" });
    return;
  }
  if (url2.username !== "" || url2.password !== "") {
    ctx.addIssue({
      code: "custom",
      message: "a bridge url must not carry user-info credentials; reference an environment variable instead"
    });
  }
  for (const name of url2.searchParams.keys()) {
    if (!looksLikeCredentialName(name))
      continue;
    ctx.addIssue({
      code: "custom",
      message: `the query parameter "${name}" looks like a secret and must not be a literal; reference an environment variable instead`
    });
  }
});
const BridgeMcpServerSchema = discriminatedUnion("transport", [
  object({
    transport: literal("stdio"),
    id: string().min(1).max(128),
    /** Inert configuration: a harness could run this; Tektu never does. */
    command: string().min(1).max(512),
    args: array(string().max(512)).max(64).default([]),
    env: BridgeBindingsSchema.optional()
  }).strict(),
  object({
    transport: _enum(["streamable-http", "sse", "websocket"]),
    id: string().min(1).max(128),
    url: BridgeUrlSchema,
    headers: BridgeBindingsSchema.optional()
  }).strict()
]);
const McpServerBridgeSchema = object({
  kind: literal("mcp-server"),
  servers: array(BridgeMcpServerSchema).min(1).max(16)
}).strict().superRefine((bridge, ctx) => addDuplicateIssues(ctx, bridge.servers, {
  key: (server) => server.id,
  message: (id) => `duplicate server id "${id}"`,
  path: (index) => ["servers", index, "id"]
}));
const HttpApiBridgeSchema = object({
  kind: literal("http-api"),
  baseUrl: BridgeUrlSchema,
  headers: BridgeBindingsSchema.optional(),
  query: BridgeBindingsSchema.optional()
}).strict();
const IntegrationBridgePayloadSchema = discriminatedUnion("kind", [
  McpServerBridgeSchema,
  HttpApiBridgeSchema
]);
const PARTS = [
  "entry",
  "contract",
  "execution",
  "plugin",
  "prerequisite",
  "integrationBridge",
  "workflow"
];
function only(held) {
  const others = PARTS.filter((part) => !Object.hasOwn(held, part));
  const refused = Object.fromEntries(others.map((part) => [part, never().optional()]));
  return { ...refused, ...held };
}
const KINDS = {
  skill: {
    label: "Skill",
    isEntry: true,
    parts: only({ entry: SkillEntrySchema }),
    relations: []
  },
  resource: {
    label: "Resource",
    isEntry: true,
    parts: only({ entry: ResourceEntrySchema }),
    relations: []
  },
  tool: {
    label: "Tool",
    isEntry: true,
    parts: only({
      entry: ToolEntrySchema,
      contract: ToolContractSchema,
      execution: ToolExecutionSchema
    }),
    relations: []
  },
  plugin: {
    label: "Bundle",
    isEntry: true,
    parts: only({ plugin: PluginPayloadSchema }),
    relations: [
      {
        name: "plugin-entry",
        to: "entries",
        activates: true,
        read: (item) => item.plugin?.entries ?? []
      },
      {
        name: "plugin-integration-bridge",
        to: ["integration-bridge"],
        activates: true,
        read: (item) => item.plugin?.integrationBridges ?? []
      }
    ]
  },
  prerequisite: {
    label: "Check",
    isEntry: false,
    // Items need it, and it needs none: nobody has decided the rules for a chain of them.
    parts: {
      ...only({ prerequisite: PrerequisitePayloadSchema }),
      prerequisiteIds: never().optional()
    },
    relations: []
  },
  "integration-bridge": {
    label: "MCP server",
    isEntry: false,
    parts: only({ integrationBridge: IntegrationBridgePayloadSchema }),
    relations: []
  },
  workflow: {
    label: "Workflow",
    isEntry: true,
    parts: only({ entry: WorkflowEntrySchema, workflow: WorkflowPayloadSchema }),
    relations: [
      {
        name: "workflow-assigned-item",
        to: "any",
        activates: false,
        read: (item) => (item.workflow?.assignedItems ?? []).map(({ itemId }) => itemId)
      }
    ]
  }
};
const CONNECTOR_KIND_REMOVED = 'the "connector" kind was split in two and removed: its requirements and checks become a "prerequisite", its mcp.servers become an "integration-bridge", and items that depended on it reference the prerequisite through "prerequisiteIds"';
const RefuseRemovedKind = unknown().superRefine((value, ctx) => {
  if (typeof value !== "object" || value === null)
    return;
  if (value.type !== "connector")
    return;
  ctx.addIssue({ code: "custom", message: CONNECTOR_KIND_REMOVED, path: ["type"] });
});
const AsToday = RefuseRemovedKind.transform(asToday);
function refuseUnauthorableExecution(item, ctx) {
  const candidate = item;
  if (candidate.type !== "tool")
    return;
  const input = candidate.contract?.inputSchema ?? {};
  (candidate.execution?.mode === "command" ? candidate.execution.argv ?? [] : []).forEach((argument, index) => {
    const name = COMMAND_PLACEHOLDER.exec(argument)?.[1];
    const problem = name === void 0 ? void 0 : placeholderProblem(input, name);
    if (problem === void 0)
      return;
    ctx.addIssue({
      code: "custom",
      message: `the placeholder {${String(name)}} ${problem}`,
      path: ["execution", "argv", index]
    });
  });
}
const ONE_ARGUMENT = /* @__PURE__ */ new Set(["string", "number", "integer", "boolean"]);
function placeholderProblem(input, name) {
  const property = Object.hasOwn(input.properties ?? {}, name) ? input.properties?.[name] : void 0;
  if (property === void 0)
    return "names no property of the tool's input";
  if (!(input.required ?? []).includes(name)) {
    return "names an optional property: a placeholder's property is required";
  }
  return ONE_ARGUMENT.has(property.type) ? void 0 : "fills one argument, so its property's type is string, number, integer or boolean";
}
const authoredVariant = (kind) => {
  const parts = KINDS[kind].parts;
  return CatalogItemMetadataSchema.extend({ type: literal(kind) }).extend(parts).strict();
};
const storedVariant = (kind) => authoredVariant(kind).extend(ImporterOwnedShape);
const AuthoredCatalogItemSchema = AsToday.pipe(discriminatedUnion("type", CATALOG_ITEM_KINDS.map(authoredVariant)).superRefine(refuseUnauthorableExecution));
const CatalogItemSchema = AsToday.pipe(discriminatedUnion("type", CATALOG_ITEM_KINDS.map(storedVariant)));
const CatalogSnapshotSchema = array(CatalogItemSchema).superRefine((items, ctx) => {
  const seen = /* @__PURE__ */ new Map();
  for (const [index, item] of items.entries()) {
    const previous = seen.get(item.id);
    if (previous !== void 0) {
      ctx.addIssue({
        code: "custom",
        message: `duplicate item id "${item.id}" (also at index ${previous})`,
        path: [index, "id"]
      });
    }
    seen.set(item.id, index);
  }
});
const CatalogBlockerSchema = object({
  code: ErrorCodeSchema,
  message: string().min(1).max(2048),
  itemId: CatalogItemIdSchema.optional(),
  targetId: StableResourceIdSchema.optional(),
  details: record(string(), union([string(), number(), boolean(), _null()])).optional()
}).strict();
const ProfileRootEffectivenessSchema = discriminatedUnion("state", [
  object({ state: literal("effective") }).strict(),
  object({ state: literal("not-evaluated") }).strict(),
  object({
    state: literal("withheld"),
    blockers: array(CatalogBlockerSchema).min(1).max(256)
  }).strict()
]);
const CATALOG_BROWSE_LIMITS = {
  maxContributions: 1e4,
  maxAmbiguities: 1e4,
  maxDiagnostics: 256,
  maxDiagnosticSourceIds: 64
};
const CatalogContributionOriginSchema = object({
  kind: CatalogContributionPinSchema.shape.selectedOriginKind,
  key: CatalogContributionPinSchema.shape.selectedOriginKey
}).strict();
const CatalogVisibleContributionSchema = object({
  itemId: CatalogContributionPinSchema.shape.itemId,
  version: CatalogContributionPinSchema.shape.version,
  contentHash: CatalogContributionPinSchema.shape.contentHash,
  origin: CatalogContributionOriginSchema,
  ownedByViewer: boolean(),
  effectiveStatus: CatalogItemStatusSchema,
  item: CatalogItemSchema
}).strict().superRefine((contribution, context) => {
  const comparisons = [
    ["itemId", contribution.itemId, contribution.item.id],
    ["version", contribution.version, contribution.item.version],
    ["contentHash", contribution.contentHash, contribution.item.provenance.manifestHash]
  ];
  for (const [path, advertised, embedded] of comparisons) {
    if (advertised !== embedded) {
      context.addIssue({
        code: "custom",
        message: `Contribution ${path} must agree with its catalog item.`,
        path: [path]
      });
    }
  }
});
const CatalogVisibleCandidateSchema = object({
  version: CatalogContributionPinSchema.shape.version,
  contentHash: CatalogContributionPinSchema.shape.contentHash,
  origin: CatalogContributionOriginSchema
}).strict();
const CatalogVisibleAmbiguitySchema = object({
  itemId: CatalogContributionPinSchema.shape.itemId,
  candidates: array(CatalogVisibleCandidateSchema).min(2).max(256)
}).strict();
const CatalogDiagnosticSchema = object({
  code: literal("item_identity_ambiguous"),
  itemId: CatalogContributionPinSchema.shape.itemId,
  sourceIds: array(string().min(1).max(256)).max(CATALOG_BROWSE_LIMITS.maxDiagnosticSourceIds),
  message: string().min(1).max(1024)
}).strict();
const CatalogBrowseResponseSchema = object({
  items: CatalogSnapshotSchema,
  contributions: array(CatalogVisibleContributionSchema).max(CATALOG_BROWSE_LIMITS.maxContributions),
  ambiguities: array(CatalogVisibleAmbiguitySchema).max(CATALOG_BROWSE_LIMITS.maxAmbiguities),
  diagnostics: array(CatalogDiagnosticSchema).max(CATALOG_BROWSE_LIMITS.maxDiagnostics),
  diagnosticsOmitted: number().int().nonnegative()
}).strict().superRefine((browse, context) => {
  const contributionsByItem = /* @__PURE__ */ new Map();
  for (const contribution of browse.contributions) {
    const existing = contributionsByItem.get(contribution.itemId) ?? [];
    contributionsByItem.set(contribution.itemId, [...existing, contribution]);
  }
  for (const [index, item] of browse.items.entries()) {
    const represented = (contributionsByItem.get(item.id) ?? []).some((contribution) => contribution.version === item.version && contribution.contentHash === item.provenance.manifestHash);
    if (!represented) {
      context.addIssue({
        code: "custom",
        message: "Every catalog item must have a matching visible contribution.",
        path: ["items", index]
      });
    }
  }
});
const BASE64URL = /^[A-Za-z0-9_-]+$/;
function opaqueCursorSchema(maxLength) {
  return string().min(1).max(maxLength).regex(BASE64URL, "cursors are opaque base64url text");
}
const OpaqueCursorSchema = opaqueCursorSchema(1024);
object({
  cursor: OpaqueCursorSchema.optional(),
  limit: number().int().min(1).max(100).default(50)
}).strict();
const RetainedBaseShape = {
  deletedAt: number().int().nonnegative(),
  recordRevision: number().int().nonnegative()
};
const RecentlyDeletedProfileSchema = object({
  kind: literal("profile"),
  id: StableResourceIdSchema,
  name: string().min(1).max(64),
  description: string().max(1024).nullable(),
  ...RetainedBaseShape
}).strict();
const RecentlyDeletedLibraryItemSchema = object({
  kind: literal("library-item"),
  id: CatalogItemIdSchema,
  name: string().min(1).max(128),
  itemType: CatalogItemKindSchema,
  version: ExactSemVerSchema,
  ...RetainedBaseShape
}).strict();
const RecentlyDeletedSourceSchema = object({
  kind: literal("source"),
  id: StableResourceIdSchema,
  displayName: string().min(1).max(256),
  snapshotRevision: string().min(1).max(256).nullable(),
  itemCount: number().int().nonnegative(),
  lastScan: SourceScanSchema,
  ...RetainedBaseShape
}).strict();
const RecentlyDeletedItemSchema = discriminatedUnion("kind", [
  RecentlyDeletedProfileSchema,
  RecentlyDeletedLibraryItemSchema,
  RecentlyDeletedSourceSchema
]);
object({
  items: array(RecentlyDeletedItemSchema).max(100),
  nextCursor: OpaqueCursorSchema.optional()
}).strict();
const CatalogSourceSchema = object({
  sourceId: StableResourceIdSchema,
  /** `personal`: the viewer's own. `shared`: everyone's on this server. */
  scope: _enum(["personal", "shared"]),
  /** Whether this viewer may rescan, change and remove it. */
  manage: boolean(),
  /** Local optimistic-concurrency token, never an upstream VCS revision. */
  recordRevision: number().int().nonnegative(),
  displayName: string().min(1).max(256),
  credentialFreeUrl: CredentialFreeSourceUrlSchema,
  /** The branch or tag the source follows; absent, it follows the default branch. */
  ref: SourceRefSchema.optional(),
  /** Who reads it: Tektu's server, or a machine, for a private repository. */
  reader: SourceReaderSchema,
  /** The label of the machine that read it last, when a machine reads it. */
  readBy: string().min(1).max(120).optional(),
  /** Upstream provenance, deliberately named separately from recordRevision. */
  snapshotRevision: string().min(1).max(256).nullable(),
  itemCount: number().int().nonnegative(),
  lastScan: SourceScanSchema
}).strict();
const CatalogSourceListSchema = object({ sources: array(CatalogSourceSchema).max(32 + 256) }).strict();
const BaseShape = {
  itemId: CatalogItemIdSchema,
  type: CatalogItemKindSchema,
  name: string().min(1).max(128),
  version: ExactSemVerSchema,
  visibility: literal("private"),
  contentHash: Sha256ContentHashSchema,
  authored: AuthoredCatalogItemSchema,
  updatedAt: number().int().nonnegative()
};
const UserLibraryReadItemSchema = object({
  ...BaseShape,
  ownedByViewer: literal(true),
  recordRevision: number().int().nonnegative()
}).strict().superRefine((row, context) => {
  const comparisons = [
    ["itemId", row.itemId, row.authored.id],
    ["type", row.type, row.authored.type],
    ["name", row.name, row.authored.name],
    ["version", row.version, row.authored.version]
  ];
  for (const [path, projected, source] of comparisons) {
    if (projected !== source) {
      context.addIssue({
        code: "custom",
        message: `Library ${path} must agree with the authored item.`,
        path: [path]
      });
    }
  }
});
const UserLibraryReadResponseSchema = object({ items: array(UserLibraryReadItemSchema).max(1e4) }).strict();
const InvocationSchema = string().regex(/^[$/@][a-z0-9][a-z0-9-]{0,127}$/u);
const ITEM_STATES = [
  /** Its files are on every machine seen lately. */
  "synced",
  /** A machine has not synced since the latest change. */
  "waiting-for-sync",
  /** It is delivered as files, and no machine is set up. */
  "needs-a-machine",
  /** Served over MCP, so it is there without a sync. */
  "in-new-chats",
  /** No machine can hold what the Profile delivers: `refusal` says why. */
  "sync-refused",
  /** What the machines last found for a prerequisite. A hint; it holds nothing back. */
  "checks-pass",
  "needs-attention",
  "not-checked-yet"
];
const CatalogItemDeliverySchema = object({
  itemId: CatalogItemIdSchema,
  state: _enum(ITEM_STATES),
  /** The typed command in each harness whose plan writes the item's entry. */
  invocations: partialRecord(HarnessIdSchema$1, InvocationSchema).optional(),
  /**
   * Present where the harness is told that only the person starts the
   * item's entry: a skill that says so, and a tool, a resource or a bundle.
   * Absent when the agent may pick the item up.
   */
  startedBy: _enum(["person"]).optional()
}).strict();
const CatalogDeliverySchema = object({
  /** The harness this app runs in, when Tektu recognises its client. */
  harness: HarnessIdSchema$1.nullable(),
  /** Every item the active Profile makes effective, with how it is delivered. */
  items: array(CatalogItemDeliverySchema).max(2048),
  /** Why nothing syncs, and what to do about it. */
  refusal: string().optional()
}).strict();
const CatalogViewerSchema = object({
  kind: literal("member"),
  accountLabel: string().min(1).max(256).optional(),
  /** The sign-in this app is open in; a server from before it sends none. */
  signIn: ThisSignInSchema.optional()
}).strict();
const CatalogProfileRootReadSchema = createProfileRootReadSchema({ effectiveness: ProfileRootEffectivenessSchema }, CatalogContributionPinSchema, "Profile root pin must identify the same catalog item.");
const CatalogProfileReadSchema = object({
  profileId: StableResourceIdSchema,
  name: string().min(1).max(64),
  description: string().max(1024).nullable(),
  profileRevision: number().int().nonnegative(),
  isDefault: boolean(),
  roots: array(CatalogProfileRootReadSchema).max(ITEMS_PER_LIST_LIMIT)
}).strict().superRefine((profile, context) => addDuplicateIssues(context, profile.roots, {
  key: (root) => root.itemId,
  message: "Profile roots must be unique.",
  path: (index) => ["roots", index, "itemId"]
}));
const CatalogProfileCollectionReadSchema = object({
  activeProfileId: StableResourceIdSchema,
  defaultProfileId: StableResourceIdSchema,
  collectionRevision: number().int().nonnegative(),
  profiles: array(CatalogProfileReadSchema).min(1).max(32)
}).strict().superRefine((collection, context) => validateProfileCollection(collection, context, { requireSingleDefault: true }));
const PlaceReadSchema = object({
  place: OwnPlaceIdSchema,
  /** What the person calls it, where they gave it a name of its own. */
  name: PlaceNameSchema.optional(),
  /** At 0 nothing was ever on there. */
  revision: number().int().nonnegative(),
  /** When a chat was last there, for a project that one was in, or went on. */
  seenAt: number().int().nonnegative().optional(),
  /** What a chat is known by. What else is on there follows from where it is. */
  chat: object({
    startedAt: number().int().nonnegative(),
    machineId: MachineIdSchema.optional(),
    folder: string().min(1).optional(),
    repository: string().min(1).optional()
  }).strict().optional(),
  /** Each says how it stands whatever the harness, as in a Profile. */
  items: array(CatalogProfileRootReadSchema).max(ITEMS_PER_LIST_LIMIT)
}).strict();
const CatalogAppStateVersionValueSchema = Sha256ContentHashSchema;
object({
  serverBuildId: string().min(1).max(256),
  /** Compared with `tektu_app_state_version` to learn of a change made elsewhere. */
  stateVersion: CatalogAppStateVersionValueSchema,
  viewer: CatalogViewerSchema,
  profiles: CatalogProfileCollectionReadSchema,
  /** The places that something is kept of; what is on in any other is nothing, at 0. */
  places: array(PlaceReadSchema),
  catalog: CatalogBrowseResponseSchema,
  library: UserLibraryReadResponseSchema,
  /** Every source the viewer can see: their own and the shared ones. */
  sources: CatalogSourceListSchema,
  /** The account's reads of private repositories that have not expired. */
  sourceReads: SourceReadStateListSchema,
  /** How many items, Profiles and sources wait to be restored or deleted for good. */
  deletedCount: number().int().nonnegative(),
  /** How what is on, everywhere or in one harness, reaches the harnesses. */
  delivery: CatalogDeliverySchema,
  machines: MachineListSchema,
  /** Where a harness installs this server's plugin from; absent when the server does not know. */
  harnessPlugin: HarnessPluginSchema.optional(),
  variables: VariablesViewSchema,
  signIns: SignInListSchema
}).strict();
object({ stateVersion: CatalogAppStateVersionValueSchema }).strict();
const VERSION_WAIT_LIMIT_MS = 2e4;
const VersionQuerySchema = object({
  after: Sha256ContentHashSchema.optional(),
  waitMs: number().int().min(0).max(VERSION_WAIT_LIMIT_MS).optional()
}).strict();
VersionQuerySchema.extend({
  /**
   * What its person may want of it (`MachineWants`): `skills` to bring in, `originals` to put aside
   * and back, `copies` to make way for an item that Tektu has, and `purge`. What a newer CLI says
   * beside that tells this release nothing.
   */
  accepts: array(string().min(1).max(32)).max(8).optional()
}).strict();
object({ itemId: CatalogItemIdSchema }).strict();
const ItemFileSchema = object({
  /** The harness's default folder for the file, as a person types it: `~/.claude/skills`. */
  folder: string().min(1).max(256),
  /** The file's path in that folder. */
  path: string().min(1).max(512),
  /** The file's text, exactly as the CLI writes it. */
  content: string().max(1048576)
}).strict();
const HarnessFilesSchema = object({
  harnessId: HarnessIdSchema$1,
  /**
   * Whether a sync plan writes these files now. False is a preview: what the
   * plan would hold if the active Profile delivered the item.
   */
  written: boolean(),
  files: array(ItemFileSchema).min(1).max(8)
}).strict();
const ConnectServerSchema = object({
  serverId: string().min(1).max(128),
  /** The name the server is added under: `tektu-<bridge>-<server>`. */
  name: string().min(1).max(512),
  text: string().min(1).max(1048576).optional(),
  variables: array(string().min(1).max(128)).max(256).optional(),
  declined: string().min(1).max(1024).optional()
}).strict();
const HarnessConnectSchema = object({
  harnessId: HarnessIdSchema$1,
  servers: array(ConnectServerSchema).min(1).max(16)
}).strict();
object({
  itemId: CatalogItemIdSchema,
  /** Each harness that gets a file for the item; none for a kind no file delivers. */
  harnesses: array(HarnessFilesSchema).max(HARNESS_IDS.length),
  /**
   * For an MCP bridge: what each harness takes to add its servers. Tektu
   * writes none of it anywhere. Absent for every other item.
   */
  connect: array(HarnessConnectSchema).max(HARNESS_IDS.length).optional()
}).strict();
const BUILD_MANIFEST_SCHEMA_VERSION = 1;
const Sha256Schema = string().regex(/^[a-f0-9]{64}$/, "expected a lowercase hex sha256 digest");
const SafeRelativePathSchema = string().min(1).max(1024).refine((value) => !value.startsWith("/"), "path must be relative").refine((value) => !/^[A-Za-z]:/.test(value), "path must not carry a drive letter").refine((value) => !value.includes("\\"), "path must use POSIX separators").refine((value) => !value.split("/").some((segment) => segment === ".." || segment === "."), "path must not contain traversal segments");
const BuildComponentFileSchema = object({
  path: SafeRelativePathSchema,
  size: number().int().min(0),
  sha256: Sha256Schema
}).strict();
const BuildComponentSchema = object({
  name: string().min(1).max(64),
  files: array(BuildComponentFileSchema)
}).strict().superRefine((component, ctx) => {
  const paths = component.files.map((file2) => file2.path);
  for (let i = 1; i < paths.length; i += 1) {
    const previous = paths[i - 1] ?? "";
    const current = paths[i] ?? "";
    if (current < previous) {
      ctx.addIssue({
        code: "custom",
        message: `component "${component.name}" files must be sorted by path`,
        path: ["files", i, "path"]
      });
      break;
    }
  }
  addDuplicateIssues(ctx, paths, {
    key: (path) => path,
    message: (path) => `component "${component.name}" lists "${path}" more than once`,
    path: (index) => ["files", index, "path"]
  });
});
object({
  schemaVersion: literal(BUILD_MANIFEST_SCHEMA_VERSION),
  buildId: Sha256Schema,
  builtAt: datetime(),
  sourceRevision: string().min(1).max(256),
  components: array(BuildComponentSchema).min(1),
  /** The build of the plugin that goes with this server, by which it knows an older one. */
  pluginBuild: PluginBuildSchema.optional()
}).strict();
const BuildReadinessErrorSchema = _enum([
  "artifact_missing",
  "artifact_mismatch",
  "artifact_unreadable"
]);
object({
  ok: boolean(),
  checkedFiles: number().int().min(0),
  failures: array(object({
    component: string(),
    path: SafeRelativePathSchema,
    error: BuildReadinessErrorSchema
  }).strict())
}).strict();
object({
  ok: boolean(),
  buildId: Sha256Schema,
  sourceRevision: string(),
  builtAt: datetime(),
  releaseId: Sha256ContentHashSchema.optional()
}).strict();
const CHAT_TOOLS = {
  open: "tektu_open",
  share: "tektu_share",
  use: "tektu_use",
  status: "tektu_status"
};
const PROJECT = "project:";
const CHAT = "chat:";
function projectIn({ folder, repository }) {
  const address = repository ?? folder;
  return address === void 0 ? void 0 : `${PROJECT}${address}`;
}
function chatIn({ chatId, harnessId }) {
  if (harnessId === void 0 || chatId === void 0)
    return void 0;
  return `${CHAT}${harnessId}/${chatId}`;
}
const isProject = (place) => place.startsWith(PROJECT);
const isChat = (place) => place.startsWith(CHAT);
const harnessOf = (place) => place.slice(place.indexOf(":") + 1).split("/")[0];
const PlaceInTerminalSchema = OwnPlaceIdSchema.refine((place) => !isChat(place), "that is a chat").optional();
discriminatedUnion("op", [
  object({ op: literal("list"), place: PlaceInTerminalSchema }).strict(),
  object({
    op: literal("turn"),
    place: PlaceInTerminalSchema,
    /** The Profile that the person was shown. */
    profileId: StableResourceIdSchema,
    itemId: CatalogItemIdSchema,
    on: boolean()
  }).strict()
]);
const MachineItemsReplySchema = object({
  profile: object({ id: StableResourceIdSchema, name: string() }),
  items: array(object({
    id: CatalogItemIdSchema,
    name: string(),
    description: string(),
    /** On in the very place that was asked for. */
    on: boolean(),
    /** Names of what is on there and brings it, or does not work without it. */
    broughtBy: array(string()),
    /** The wider places that have it on, so that it is on there too. */
    from: array(PlaceIdSchema).optional()
  }))
});
const MACHINE_CLIENT_ID = "tektu-machine";
const DEVICE_CODE_GRANT = "urn:ietf:params:oauth:grant-type:device_code";
const TOKEN_EXCHANGE_GRANT = "urn:ietf:params:oauth:grant-type:token-exchange";
const MachineLabelSchema = string().transform((value) => value.replace(/[\s\p{Cc}]+/gu, " ").trim()).pipe(string().min(1).max(120));
const MachineHarnessesSchema = array(string().max(64)).max(64).transform((ids) => HARNESS_IDS.filter((id) => ids.includes(id))).refine((ids) => ids.length > 0, "a machine has a harness Tektu knows");
object({
  label: MachineLabelSchema,
  machineId: MachineIdSchema,
  harnesses: MachineHarnessesSchema
});
object({ harnesses: MachineHarnessesSchema }).strict();
const NOT_FOR_CURSOR = 'surfaces: "claude-code, codex"';
const CATALOG_SCOPES = [
  "app:use",
  "catalog:read:public",
  "profile:read:self",
  "profile:write:self",
  "library:read:self",
  "library:write:self",
  "source:read:self",
  "source:write:self",
  "account:manage:self"
];
new Set(CATALOG_SCOPES);
new RegExp([
  /(?<between>\s+)/,
  /(?<nothing>\\\r?\n)/,
  /\\(?<escaped>[^])/,
  /\$'(?<written>(?:\\[^]|[^'\\])*)(?<writtenEnd>'?)/,
  /'(?<single>[^']*)(?<singleEnd>'?)/,
  /"(?<double>(?:\\[^]|[^"\\])*)(?<doubleEnd>"?)/,
  /(?<plain>[^])/
].map(({ source }) => source).join("|"), "gu");
const ENTRY_KINDS = CATALOG_ITEM_KINDS.filter((kind) => KINDS[kind].isEntry);
const NEEDS_PREREQUISITE = "requires-prerequisite";
CATALOG_ITEM_KINDS.flatMap((from) => [
  ...KINDS[from].relations.map(({ to, ...relation }) => ({
    ...relation,
    from,
    allowedTargetKinds: to === "any" ? CATALOG_ITEM_KINDS : to === "entries" ? ENTRY_KINDS : to
  })),
  ...from === "prerequisite" ? [] : [
    {
      name: NEEDS_PREREQUISITE,
      from,
      allowedTargetKinds: ["prerequisite"],
      activates: true,
      read: (item) => item.prerequisiteIds ?? []
    }
  ]
]);
const LONGEST = 512;
const WITH_PROTOCOL = /^(?:https?|ssh|git):\/\//iu;
const LIKE_SCP = /^(?:[^@/\s]+@)?([^:/\s]{2,}):(?!\/\/)(.+)$/u;
const NOT_IN_A_NAME = /[:@?#\s]/u;
function repositoryOf(address) {
  const [host, path] = WITH_PROTOCOL.test(address) ? fromUrl(address) : fromScp(address);
  const name = path?.replace(/^\/+|\/+$/gu, "").replace(/\.git$/iu, "");
  if (!host || !name || NOT_IN_A_NAME.test(host + name))
    return void 0;
  return sayable(`${host}/${name}`.toLowerCase());
}
function fromUrl(address) {
  if (!URL.canParse(address))
    return [];
  const { hostname: hostname2, pathname } = new URL(address);
  return [hostname2, pathname];
}
const fromScp = (address) => LIKE_SCP.exec(address)?.slice(1) ?? [];
const addressOf = (project) => project.slice("project:".length);
const lastPartOf = (project) => addressOf(project).split("/").at(-1) || addressOf(project);
const sayable = (name) => name.length > LONGEST || new RegExp("\\p{Cc}", "u").test(name) ? void 0 : name;
const run$2 = promisify(execFile);
const STAND_IN = "/usr/bin/git";
const GIT = process.platform === "win32" ? "git.exe" : "git";
async function gitProgram(env) {
  for (const folder of (env.PATH ?? env.Path ?? "").split(delimiter)) {
    const candidate = join(folder, GIT);
    try {
      accessSync(candidate, constants.X_OK);
    } catch {
      continue;
    }
    if (process.platform !== "darwin" || candidate !== STAND_IN)
      return candidate;
    return run$2("/usr/bin/xcode-select", ["-p"], { env, timeout: 5e3 }).then(() => candidate, () => void 0);
  }
  return void 0;
}
const run$1 = promisify(execFile);
const GIT_MS = 2e3;
async function projectOf(folder, env) {
  const [here, home] = await Promise.all([folder, env.HOME ?? homedir()].map(whereItIs));
  const repository = await repositoryAt(here, env);
  const spoken2 = sayable(inHome(here, home));
  return { ...repository && { repository }, ...spoken2 && { folder: spoken2 } };
}
const whereItIs = (folder) => realpath(folder).catch(() => folder);
async function repositoryAt(folder, env) {
  if (!isInRepository(folder))
    return void 0;
  const git = await gitProgram(env);
  if (git === void 0)
    return void 0;
  const own2 = Object.entries(env).filter(([name]) => !name.startsWith("GIT_"));
  return run$1(git, ["-C", folder, "remote", "get-url", "origin"], {
    env: Object.fromEntries(own2),
    timeout: GIT_MS,
    killSignal: "SIGKILL"
  }).then(
    ({ stdout }) => repositoryOf(stdout.trim()),
    // One that was never pushed has no address: it is known by its folder.
    () => void 0
  );
}
function isInRepository(folder) {
  if (existsSync(join(folder, ".git")))
    return true;
  const above = dirname(folder);
  return above !== folder && isInRepository(above);
}
function inHome(folder, home) {
  const inside = relative(home, folder);
  const isOutside = inside === ".." || inside.startsWith(`..${sep}`) || isAbsolute(inside);
  const path = isOutside ? folder : join("~", inside);
  return path.split(sep).join("/");
}
const run = promisify(execFile);
async function commandAvailable(command) {
  try {
    await run("which", [command]);
    return true;
  } catch {
    return false;
  }
}
function openerFor(platform) {
  if (platform === "darwin")
    return "open";
  return platform === "linux" ? "xdg-open" : void 0;
}
function spawnDetached(file2, args, env, errors) {
  const child = spawn(file2, [...args], {
    detached: true,
    windowsHide: true,
    stdio: ["ignore", "ignore", "ignore"],
    env
  });
  child.on("error", () => void 0);
  child.unref();
  return child;
}
async function showInBrowser(url2, env) {
  const opener = openerFor(process.platform);
  if (opener === void 0 || !await commandAvailable(opener))
    return false;
  spawnDetached(opener, [url2.href], env);
  return true;
}
function thisCli() {
  const script = process.argv[1];
  if (script === void 0)
    throw new Error("this CLI cannot tell how it was started");
  return { file: process.execPath, args: [script] };
}
const QUIET_PROXY = "--disable-warning=UNDICI-EHPA";
const RUN_AGAIN_OUTSIDE = "Run this command again outside the sandbox: Claude Code asks you first.";
function errnoOf(error2) {
  return error2 instanceof Error && typeof error2.code === "string" ? error2 : void 0;
}
function refusedCall(error2) {
  return error2.code === "EPERM" || error2.code === "EACCES";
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
function absolute(path, env) {
  const home = env.HOME ?? homedir();
  return path === "~" || path.startsWith("~/") ? resolve(home, path.slice(2)) : resolve(path);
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
      return 128 + (constants$1.signals[ran.signal] ?? 0);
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
  } catch (error2) {
    await rm(temporary, { force: true });
    throw error2;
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
  } catch (error2) {
    if (error2.code === "EEXIST")
      return false;
    throw error2;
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
    return files.map((file2) => {
      if (!file2.content.includes(named))
        return file2;
      const content = file2.content.replaceAll(named, () => here);
      return { ...file2, content, contentHash: contentHash(content) };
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
const runningChatsFolder = (tektuFolder) => join(tektuFolder, "chats");
async function noteRunningChat(tektuFolder, harnessProcess, chatId) {
  const folder = runningChatsFolder(tektuFolder);
  await writeAtomically(join(folder, String(Number(harnessProcess))), chatId, 384);
  const ended = (await readdir(folder)).filter((each) => /^\d+$/u.test(each) && !isRunning(each));
  await Promise.all(ended.map((each) => rm(join(folder, each), { force: true })));
}
async function chatSinceStart(tektuFolder) {
  const path = join(runningChatsFolder(tektuFolder), String(process.ppid));
  try {
    const { mtimeMs } = await stat(path);
    return mtimeMs < performance.timeOrigin ? void 0 : await readFile(path, "utf8");
  } catch {
    return void 0;
  }
}
function isRunning(harnessProcess) {
  try {
    process.kill(Number(harnessProcess), 0);
    return true;
  } catch (error2) {
    return error2.code === "EPERM";
  }
}
const CODEX_CALL_STATE = "codex/sandbox-state-meta";
const SAYS = {
  "claude-code": {
    // A chat's `cwd` goes with its commands; this one stays.
    folder: ({ cwd }, env) => env.CLAUDE_PROJECT_DIR ?? cwd,
    chatId: async ({ session_id }, { env, tektuFolder }) => session_id ?? await chatSinceStart(tektuFolder) ?? env.CLAUDE_CODE_SESSION_ID
  },
  codex: {
    folder: ({ [CODEX_CALL_STATE]: state }) => {
      const folder = state?.sandboxCwd;
      return typeof folder === "string" && folder.startsWith("file:") ? fileURLToPath(folder) : folder;
    },
    chatId: ({ threadId }, { env }) => threadId ?? env.CODEX_THREAD_ID
  },
  copilot: {
    folder: ({ cwd }, env) => cwd ?? env.COPILOT_SESSION_CWD,
    // It starts another server for the chat that comes after `/clear`.
    chatId: ({ sessionId }, { env }) => sessionId ?? env.COPILOT_AGENT_SESSION_ID
  },
  opencode: {
    folder: ({ cwd }) => cwd ?? process.cwd(),
    // One server serves every chat in a folder.
    chatId: ({ session_id, "ai.opencode/sessionID": caller }, { env }) => session_id ?? caller ?? env.OPENCODE_SESSION_ID
  }
};
const CHAT_ID = /^[A-Za-z0-9_-]{8,128}$/u;
async function chatIdOf(run2, told) {
  const says = SAYS[run2.harnessId];
  const chatId = says === void 0 ? told.session_id : await says.chatId(told, run2);
  return typeof chatId === "string" && CHAT_ID.test(chatId) ? chatId : void 0;
}
async function placeOfChat(run2, told) {
  const folder = SAYS[run2.harnessId]?.folder(told, run2.env);
  return typeof folder === "string" && folder !== "" ? placeIn(folder, run2, told) : void 0;
}
const placeOfCommand = (run2) => placeIn(process.cwd(), run2, {});
async function placeIn(folder, run2, told) {
  const [project, chatId] = await Promise.all([projectOf(folder, run2.env), chatIdOf(run2, told)]);
  return { ...project, ...chatId === void 0 ? {} : { chatId } };
}
const VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const LAST_ANSWERS_MS = 5e3;
const PARSE_ERROR = -32700;
const INVALID_REQUEST = -32600;
const METHOD_NOT_FOUND = -32601;
const INVALID_PARAMS = -32602;
const INTERNAL_ERROR = -32603;
const RESOURCE_NOT_FOUND = -32002;
class Refusal extends Error {
  code;
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}
const isMessage = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
const messageOf = (error2) => error2 instanceof Error ? error2.message : String(error2);
class LocalServer {
  offerTo;
  lastAnswersMs;
  #offer;
  #watches = false;
  constructor(offerTo, lastAnswersMs = LAST_ANSWERS_MS) {
    this.offerTo = offerTo;
    this.lastAnswersMs = lastAnswersMs;
  }
  /** Answer each message as it is ready, until the program closes `input`. */
  async serve(input, output) {
    output.on("error", () => void 0);
    const send = (message) => new Promise((sent) => output.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}
`, () => sent()));
    const open2 = new AbortController();
    const watch = () => this.#watch(() => void send({ method: "notifications/resources/list_changed" }), open2.signal);
    const answering = /* @__PURE__ */ new Set();
    for await (const line of createInterface({ input })) {
      const answer = this.#answer(line, watch).then((reply) => reply && send(reply)).finally(() => answering.delete(answer));
      answering.add(answer);
    }
    open2.abort();
    const inTime = new AbortController();
    const over = setTimeout(this.lastAnswersMs, void 0, { signal: inTime.signal });
    await Promise.race([Promise.all(answering), over]);
    inTime.abort();
  }
  /** Once, however often a program says that it is ready. Why there is no offer it was told before. */
  async #watch(...chat) {
    const offer = await this.#offer?.catch(() => void 0);
    if (this.#watches || offer === void 0)
      return;
    this.#watches = true;
    offer.watch?.(...chat);
  }
  async #answer(line, watch) {
    let message;
    try {
      message = JSON.parse(line);
    } catch {
      return { id: null, error: { code: PARSE_ERROR, message: "Not JSON." } };
    }
    if (!isMessage(message)) {
      return { id: null, error: { code: INVALID_REQUEST, message: "Not one message." } };
    }
    const { id, method, params } = message;
    if (method === "notifications/initialized")
      await watch();
    if (id === void 0 || method === void 0)
      return void 0;
    try {
      return { id, result: await this.#resultOf(method, params ?? {}) };
    } catch (error2) {
      const code = error2 instanceof Refusal ? error2.code : INTERNAL_ERROR;
      return { id, error: { code, message: messageOf(error2) } };
    }
  }
  async #resultOf(method, params) {
    switch (method) {
      case "ping":
        return {};
      case "initialize":
        return this.#initialize(params);
      case "tools/list": {
        const { tools } = await this.#offered();
        return { tools: tools.map(({ run: _run, ...tool }) => this.#listed(tool)) };
      }
      case "tools/call":
        return this.#call((await this.#offered()).tools, params);
      case "resources/list": {
        const resources = await this.#resources();
        return { resources: resources.map(({ content: _content, ...resource }) => resource) };
      }
      case "resources/templates/list":
        return { resourceTemplates: [] };
      case "resources/read":
        return this.#read(await this.#resources(), params.uri);
      default:
        throw new Refusal(METHOD_NOT_FOUND, `This server has no ${method}.`);
    }
  }
  #offered() {
    return this.#offer ??= this.offerTo(void 0);
  }
  async #resources() {
    return (await this.#offered()).resources();
  }
  async #initialize({ clientInfo, protocolVersion }) {
    const name = clientInfo?.name;
    this.#offer = this.offerTo(typeof name === "string" ? name : void 0);
    const { version: version2, instructions } = await this.#offer;
    return {
      protocolVersion: VERSIONS.find((known) => known === protocolVersion) ?? VERSIONS[0],
      capabilities: {
        tools: {},
        resources: { listChanged: true },
        // Codex then says with each call where its chat is.
        experimental: { [CODEX_CALL_STATE]: {} }
      },
      serverInfo: { name: "tektu", version: version2 },
      instructions
    };
  }
  #listed({ changesNothing, ...tool }) {
    return {
      ...tool,
      annotations: { readOnlyHint: changesNothing === true, openWorldHint: false }
    };
  }
  async #call(tools, params) {
    const tool = tools.find((each) => each.name === params.name);
    if (tool === void 0) {
      throw new Refusal(INVALID_PARAMS, `This server has no tool ${String(params.name)}.`);
    }
    try {
      return {
        content: [{ type: "text", text: await tool.run(params.arguments, params._meta ?? {}) }]
      };
    } catch (error2) {
      return { content: [{ type: "text", text: messageOf(error2) }], isError: true };
    }
  }
  #read(resources, uri) {
    const found = resources.find((resource) => resource.uri === uri);
    if (found === void 0) {
      throw new Refusal(RESOURCE_NOT_FOUND, `The active Profile has no resource ${String(uri)}.`);
    }
    return { contents: [{ uri: found.uri, mimeType: found.mimeType, text: found.content }] };
  }
}
const CLI_VERSION = "0.1.0";
const INSTRUCTIONS = "Tektu keeps one set of skills, workflows and tools in every coding agent on this machine. What it brought is named tektu-…, and the person changes it in the web catalog.";
const OPENS = "Open the Tektu catalog in the person's browser, where they switch, write and edit their items. On a machine that is not signed in, it opens the page to sign in instead: tell them the address and the code it answers with. It also brings this machine up to date.";
const SHARES = "Have the skills that the person made or installed in one coding agent in every coding agent on this machine: each other one gets a link to the original folder. It needs no account, and nothing leaves the machine. Skills that come later are shared as well, until `stop` takes the links away. Call it only when the person asks for it.";
const USES = "Read one of the person's items that are on in this project or chat, such as a skill or a workflow, and follow what it says. Call it before you do what the item is about. Without a name it lists them.";
const SAYS_STATUS = "Say whether this machine is signed in to Tektu, how each coding agent on it stands, and what the person has to do, if anything.";
const AT_START = "\n\nAs this chat started:";
const SAYS_THE_REST = "\nThis tool says the rest.";
const LONGEST_DESCRIPTION = 1024;
const NO_INPUT = { type: "object", properties: {}, additionalProperties: false };
const OPEN_INPUT = {
  type: "object",
  properties: {
    itemId: {
      type: "string",
      description: "An item to open the catalog at, such as me/write-standup."
    }
  },
  additionalProperties: false
};
const SHARE_INPUT = {
  type: "object",
  properties: {
    stop: { type: "boolean", description: "Share no more, and take the links away." }
  },
  additionalProperties: false
};
const USE_INPUT = {
  type: "object",
  properties: {
    name: { type: "string", description: "The item's name, such as tektu-write-standup." }
  },
  additionalProperties: false
};
function offerOf(answers, { first, told = [] } = {}) {
  return {
    version: CLI_VERSION,
    instructions: first === void 0 ? INSTRUCTIONS : `${first}

${INSTRUCTIONS}`,
    tools: [
      {
        name: CHAT_TOOLS.open,
        title: "Open Tektu",
        description: OPENS,
        inputSchema: OPEN_INPUT,
        changesNothing: true,
        run: async (input, told2) => (await answers.open(input, told2)).join("\n")
      },
      {
        name: CHAT_TOOLS.share,
        title: "Share my skills on this machine",
        description: SHARES,
        inputSchema: SHARE_INPUT,
        run: async (input) => (await answers.share(input)).join("\n")
      },
      {
        name: CHAT_TOOLS.use,
        title: "Use a Tektu item",
        description: USES,
        inputSchema: USE_INPUT,
        changesNothing: true,
        // Claude Code would have its model search for the tool first.
        _meta: { "anthropic/alwaysLoad": true },
        run: async (input, told2) => (await answers.use(input, told2)).join("\n")
      },
      {
        name: CHAT_TOOLS.status,
        title: "Tektu status",
        description: SAYS_STATUS + atStart(told, LONGEST_DESCRIPTION - SAYS_STATUS.length),
        inputSchema: NO_INPUT,
        changesNothing: true,
        run: async () => (await answers.status()).join("\n")
      }
    ],
    resources: answers.resources,
    ...answers.watch === void 0 ? {} : { watch: answers.watch }
  };
}
function refusedOffer(why) {
  const refuse2 = () => Promise.reject(new Error(why));
  const answers = { open: refuse2, share: refuse2, use: refuse2, status: refuse2 };
  return offerOf({ ...answers, resources: () => Promise.resolve([]) }, { told: [why] });
}
function atStart(told, room) {
  if (told.length === 0)
    return "";
  const all = [AT_START, ...told].join("\n");
  if (all.length <= room)
    return all;
  let text = AT_START;
  for (const line of told) {
    if (text.length + line.length + 1 + SAYS_THE_REST.length > room)
      break;
    text += `
${line}`;
  }
  return text + SAYS_THE_REST;
}
function getLineColFromPtr(string2, ptr) {
  let lines = string2.slice(0, ptr).split(/\r?\n/);
  return [lines.length, lines.pop().length + 1];
}
function makeCodeBlock(string2, line, column) {
  let lines = string2.split(/\r?\n/);
  let codeblock = "";
  let numberLen = (Math.log10(line + 1) | 0) + 1;
  for (let i = line - 1; i <= line + 1; i++) {
    let l = lines[i - 1];
    if (!l)
      continue;
    codeblock += i.toString().padEnd(numberLen, " ");
    codeblock += ":  ";
    codeblock += l;
    codeblock += "\n";
    if (i === line) {
      codeblock += " ".repeat(numberLen + column + 2);
      codeblock += "^\n";
    }
  }
  return codeblock;
}
class TomlError extends Error {
  line;
  column;
  codeblock;
  constructor(message, options) {
    const [line, column] = getLineColFromPtr(options.toml, options.ptr);
    const codeblock = makeCodeBlock(options.toml, line, column);
    super(`Invalid TOML document: ${message}

${codeblock}`, options);
    this.line = line;
    this.column = column;
    this.codeblock = codeblock;
  }
  /** @internal */
  static x(message, ctx, ptr) {
    throw new TomlError(message, { toml: ctx.s, ptr: ptr ?? ctx.p });
  }
}
function parseString(ctx) {
  let startPtr = ctx.p;
  let c = ctx.s.charCodeAt(ctx.p++);
  let first = c;
  let isLiteral = c === 39;
  let isMultiline = c === ctx.s.charCodeAt(ctx.p) && c === ctx.s.charCodeAt(ctx.p + 1);
  if (isMultiline) {
    if ((c = ctx.s.charCodeAt(ctx.p += 2)) === 10)
      ctx.p++;
    else if (c === 13 && ctx.s.charCodeAt(ctx.p + 1) === 10)
      ctx.p += 2;
  }
  let parsed = "";
  let sliceStart = ctx.p;
  let state = 0;
  for (; ctx.p < ctx.s.length; ctx.p++) {
    c = ctx.s.charCodeAt(ctx.p);
    if (isMultiline && (c === 10 || c === 13 && ctx.s.charCodeAt(ctx.p + 1) === 10)) {
      state = state && 3;
    } else if (c < 32 && c !== 9 || c === 127) {
      TomlError.x("control characters are not allowed in strings", ctx);
    } else if ((!state || state === 3) && c === first && (!isMultiline || ctx.s.charCodeAt(ctx.p + 1) === first && ctx.s.charCodeAt(ctx.p + 2) === first)) {
      if (isMultiline) {
        if (ctx.s.charCodeAt(ctx.p + 3) === first)
          ctx.p++;
        if (ctx.s.charCodeAt(ctx.p + 3) === first)
          ctx.p++;
      }
      if (!state) {
        let s = ctx.s.slice(sliceStart, ctx.p);
        parsed = parsed ? parsed + s : s;
      }
      ctx.p += isMultiline ? 3 : 1;
      return parsed;
    } else if (!state) {
      if (!isLiteral && c === 92) {
        parsed += ctx.s.slice(sliceStart, sliceStart = ctx.p);
        state = 1;
      }
    } else if (state === 1) {
      if (c === 120 || c === 117 || c === 85) {
        let errPtr = ctx.p++ - 1;
        let value = 0;
        let len = c === 120 ? 2 : c === 117 ? 4 : 8;
        for (let j = 0; j < len; j++, ctx.p++) {
          let hex2 = ctx.s.charCodeAt(ctx.p);
          let digit = (
            /* 0-9 */
            hex2 >= 48 && hex2 <= 57 ? hex2 - 48 : (
              /* A-F */
              hex2 >= 65 && hex2 <= 70 ? hex2 - 65 + 10 : (
                /* a-f */
                hex2 >= 97 && hex2 <= 102 ? hex2 - 97 + 10 : -1
              )
            )
          );
          if (digit < 0)
            TomlError.x("invalid non-hex character in unicode escape", ctx);
          value = value << 4 | digit;
        }
        if (value < 0 || value > 1114111 || value >= 55296 && value <= 57343) {
          TomlError.x("invalid unicode escape", ctx, errPtr);
        }
        parsed += String.fromCodePoint(value);
        sliceStart = ctx.p--;
        state = 0;
      } else if (isMultiline && (c === 32 || c === 9)) {
        state = 2;
      } else {
        if (c === 98)
          parsed += "\b";
        else if (c === 116)
          parsed += "	";
        else if (c === 110)
          parsed += "\n";
        else if (c === 102)
          parsed += "\f";
        else if (c === 114)
          parsed += "\r";
        else if (c === 101)
          parsed += "\x1B";
        else if (c === 34)
          parsed += '"';
        else if (c === 92)
          parsed += "\\";
        else
          TomlError.x("unrecognised escape sequence", ctx);
        sliceStart = ctx.p + 1;
        state = 0;
      }
    } else if (c !== 32 && c !== 9) {
      if (state === 2)
        TomlError.x("invalid escape: only line-ending whitespace may be escaped", ctx, sliceStart);
      state = !isLiteral && c === 92 ? 1 : 0;
      sliceStart = ctx.p;
    }
  }
  TomlError.x("unfinished string", ctx, startPtr);
}
let DATE_TIME_RE = /^(\d{4}-\d{2}-\d{2})?[Tt ]?(?:(\d{2}):\d{2}(?::\d{2}(?:\.\d+)?)?)?(Z|z|[-+]\d{2}:\d{2})?$/i;
class TomlDate extends Date {
  #hasDate = false;
  #hasTime = false;
  #offset = null;
  constructor(date2, fasttype, unsafeDelim) {
    let hasDate = true;
    let hasTime = true;
    let offset = "Z";
    let c;
    if (typeof date2 === "string") {
      if (fasttype)
        prep: {
          if (fasttype < 3) {
            if (+date2.slice(11, 13) > 23) {
              date2 = "";
              break prep;
            }
            if (fasttype === 2) {
              offset = null;
              date2 += "Z";
            } else if ((c = date2.charCodeAt(date2.length - 1)) !== 90 && c !== 122) {
              offset = date2.slice(date2.length - 6);
            }
            if (unsafeDelim)
              date2 = date2.slice(0, 10) + "T" + date2.slice(11);
          } else if (fasttype === 4) {
            date2 = +date2.slice(0, 2) > 23 ? "" : `0000-01-01T${date2}Z`;
          }
          hasDate = fasttype !== 4;
          hasTime = fasttype !== 3;
        }
      else {
        let match = date2.match(DATE_TIME_RE);
        if (match) {
          if (!match[1]) {
            hasDate = false;
            date2 = `0000-01-01T${date2}`;
          }
          hasTime = !!match[2];
          hasTime && date2[10] === " " && (date2 = date2.replace(" ", "T"));
          if (match[2] && +match[2] > 23) {
            date2 = "";
          } else {
            offset = match[3] || null;
            if (!offset && hasTime)
              date2 += "Z";
          }
        } else {
          date2 = "";
        }
      }
    }
    super(date2);
    if (!isNaN(this.getTime())) {
      this.#hasDate = hasDate;
      this.#hasTime = hasTime;
      this.#offset = offset;
    }
  }
  isDateTime() {
    return this.#hasDate && this.#hasTime;
  }
  isLocal() {
    return !this.#hasDate || !this.#hasTime || !this.#offset;
  }
  isDate() {
    return this.#hasDate && !this.#hasTime;
  }
  isTime() {
    return this.#hasTime && !this.#hasDate;
  }
  isValid() {
    return this.#hasDate || this.#hasTime;
  }
  toISOString() {
    let iso = super.toISOString();
    if (this.isDate())
      return iso.slice(0, 10);
    if (this.isTime())
      return iso.slice(11, 23);
    if (this.#offset === null)
      return iso.slice(0, -1);
    if (this.#offset === "Z" || this.#offset === "z")
      return iso;
    let offset = +this.#offset.slice(1, 3) * 60 + +this.#offset.slice(4, 6);
    offset = this.#offset[0] === "-" ? offset : -offset;
    let offsetDate = new Date(this.getTime() - offset * 6e4);
    return offsetDate.toISOString().slice(0, -1) + this.#offset;
  }
  static wrapAsOffsetDateTime(jsDate, offset = "Z") {
    let date2 = new TomlDate(jsDate);
    date2.#offset = offset;
    return date2;
  }
  static wrapAsLocalDateTime(jsDate) {
    let date2 = new TomlDate(jsDate);
    date2.#offset = null;
    return date2;
  }
  static wrapAsLocalDate(jsDate) {
    let date2 = new TomlDate(jsDate);
    date2.#hasTime = false;
    date2.#offset = null;
    return date2;
  }
  static wrapAsLocalTime(jsDate) {
    let date2 = new TomlDate(jsDate);
    date2.#hasDate = false;
    date2.#offset = null;
    return date2;
  }
}
function isDigit(char, base = 10) {
  return base === 16 ? char > 47 && char < 58 || char > 64 && char < 71 || char > 96 && char < 103 : char > 47 && char < 48 + base;
}
function isEndOfValue(char, delim) {
  return char === 32 || char === 9 || char === 10 || char === 13 || // Structure end or next value delimiter
  delim && (char === delim || char === 44) || // Comment
  char === 35;
}
function extractValue(ctx, end) {
  let errPtr = ctx.p;
  let c = ctx.s.charCodeAt(ctx.p);
  if (c === 91 || c === 123) {
    ctx.d-- || TomlError.x("document contains excessively nested structures. aborting.", ctx);
    let value = c === 91 ? parseArray(ctx) : parseInlineTable(ctx);
    ctx.d++;
    return value;
  }
  if (c === 34 || c === 39) {
    return parseString(ctx);
  }
  if (c === 116) {
    if (ctx.s.charCodeAt(++ctx.p) !== 114 || ctx.s.charCodeAt(++ctx.p) !== 117 || ctx.s.charCodeAt(++ctx.p) !== 101)
      TomlError.x("invalid value", ctx, errPtr);
    return ctx.p++, true;
  }
  if (c === 102) {
    if (ctx.s.charCodeAt(++ctx.p) !== 97 || ctx.s.charCodeAt(++ctx.p) !== 108 || ctx.s.charCodeAt(++ctx.p) !== 115 || ctx.s.charCodeAt(++ctx.p) !== 101)
      TomlError.x("invalid value", ctx, errPtr);
    return ctx.p++, false;
  }
  if (c === 43 || c === 45) {
    return parseNumber(ctx, ctx.p, ctx.s.charCodeAt(++ctx.p), 44 - c, end);
  }
  if (ctx.s.charCodeAt(ctx.p + 4) === 45 && ctx.s.charCodeAt(ctx.p + 7) === 45) {
    return parseDate(ctx, c, end);
  }
  if (ctx.s.charCodeAt(ctx.p + 2) === 58) {
    return parseTime(ctx, c, end);
  }
  return parseNumber(ctx, ctx.p, c, 0, end);
}
function parseNumber(ctx, startPtr, startChr, sign, endChr) {
  let c = startChr;
  let state = 0;
  let hasUnderscores = false;
  if (c === 105) {
    if (ctx.s.charCodeAt(++ctx.p) !== 110 || ctx.s.charCodeAt(++ctx.p) !== 102)
      TomlError.x("invalid value", ctx, startPtr);
    return ctx.p++, (sign || 1) / 0;
  }
  if (c === 110) {
    if (ctx.s.charCodeAt(++ctx.p) !== 97 || ctx.s.charCodeAt(++ctx.p) !== 110)
      TomlError.x("invalid value", ctx, startPtr);
    return ctx.p++, NaN;
  }
  if (c === 48) {
    if (++ctx.p >= ctx.s.length || isEndOfValue(c = ctx.s.charCodeAt(ctx.p), endChr))
      return ctx.bi === true ? 0n : 0;
    if (!sign) {
      if (c === 120)
        return parseIntegerBaseN(ctx, startPtr, 16, endChr);
      else if (c === 98)
        return parseIntegerBaseN(ctx, startPtr, 2, endChr);
      else if (c === 111)
        return parseIntegerBaseN(ctx, startPtr, 8, endChr);
    }
    if (c === 46)
      state = 2;
    else if (c === 101 || c === 69)
      state = 4;
    else
      TomlError.x("illegal leading zero", ctx, startPtr);
  } else if (!isDigit(c))
    TomlError.x("invalid value", ctx, startPtr);
  while (++ctx.p < ctx.s.length && (c = ctx.s.charCodeAt(ctx.p), !isEndOfValue(c, endChr))) {
    if (!state)
      state = 1;
    if (c === 95) {
      if (!(state & 1))
        TomlError.x("illegal underscore", ctx);
      state += 11;
      hasUnderscores = true;
    } else if (state === 1 && c === 46)
      state = 2;
    else if ((state === 1 || state === 3) && (c === 101 || c === 69))
      state = 4;
    else if (state === 4 && (c === 43 || c === 45)) {
      state = 6;
    } else if (!isDigit(c))
      TomlError.x(`illegal character in numeric literal`, ctx);
    else if (state > 9)
      state -= 11;
    else if (!(state & 1))
      state++;
  }
  if (!state) {
    let val = (startChr - 48) * (sign || 1);
    return ctx.bi === true ? BigInt(val) : val;
  }
  if (!(state & 1))
    TomlError.x("unfinished numeric value", ctx, startPtr);
  let str = ctx.s.slice(startPtr, ctx.p);
  if (hasUnderscores)
    str = str.replaceAll("_", "");
  return state > 1 ? parseFloat(str) : parseInteger(ctx, str, 10, startPtr);
}
function parseIntegerBaseN(ctx, startPtr, base, endChr) {
  let c, underscore = 1;
  while (++ctx.p < ctx.s.length && (c = ctx.s.charCodeAt(ctx.p), !isEndOfValue(c, endChr))) {
    if (c === 95) {
      if (underscore & 1)
        TomlError.x("illegal underscore", ctx);
      underscore = 3;
    } else if (!isDigit(c, base))
      TomlError.x(`illegal character in numeric literal`, ctx);
    else if (underscore & 1)
      underscore--;
  }
  if (underscore & 1)
    TomlError.x("unfinished numeric value", ctx);
  let str = ctx.s.slice(startPtr + 2, ctx.p);
  if (underscore)
    str = str.replaceAll("_", "");
  return parseInteger(ctx, str, base, startPtr);
}
function parseInteger(ctx, str, base, startPtr) {
  if (ctx.bi !== true)
    int: {
      let val = parseInt(str, base);
      if (!Number.isSafeInteger(val)) {
        if (ctx.bi)
          break int;
        TomlError.x("integer value cannot be represented losslessly", ctx, startPtr);
      }
      return val;
    }
  return base === 10 ? BigInt(str) : BigInt((base === 2 ? "0b" : base === 8 ? "0o" : "0x") + str);
}
function parseDate(ctx, c, endChr) {
  let startPtr = ctx.p++, unsafeSeparator;
  if (!isDigit(c) || !isDigit(ctx.s.charCodeAt(ctx.p++)) || !isDigit(ctx.s.charCodeAt(ctx.p++)) || !isDigit(ctx.s.charCodeAt(ctx.p++))) {
    return parseNumber(ctx, ctx.p = startPtr, c, 0, endChr);
  }
  ctx.p += 5;
  if (!isDigit(ctx.s.charCodeAt(ctx.p++)))
    TomlError.x("invalid date-time: date part is malformed", ctx, startPtr);
  if (ctx.p >= ctx.s.length || ((c = ctx.s.charCodeAt(ctx.p)) !== 32 || (unsafeSeparator = true, !isDigit(ctx.s.charCodeAt(ctx.p + 1)))) && c !== 84 && c !== 116) {
    let t2 = ctx.s.slice(startPtr, ctx.p);
    return readDate(ctx, t2, 3, false, startPtr);
  }
  if (ctx.s.charCodeAt(ctx.p += 3) !== 58)
    TomlError.x("invalid date-time: time part is malformed", ctx, startPtr);
  if (ctx.s.charCodeAt(ctx.p += 3) === 58)
    ctx.p += 3;
  if (ctx.s.charCodeAt(ctx.p) === 46)
    while (isDigit(ctx.s.charCodeAt(++ctx.p)))
      ;
  if (c = ctx.s.charCodeAt(ctx.p)) {
    if (c === 90 || c === 122) {
      let t2 = ctx.s.slice(startPtr, ++ctx.p);
      return readDate(ctx, t2, 1, unsafeSeparator, startPtr, "[+00:00]");
    }
    if (c === 43 || c === 45) {
      let t2 = ctx.s.slice(startPtr, ctx.p += 6);
      return readDate(ctx, t2, 1, unsafeSeparator, startPtr, !ctx.ld && "[" + ctx.s.slice(ctx.p - 6, ctx.p) + "]");
    }
  }
  let t = ctx.s.slice(startPtr, ctx.p);
  return readDate(ctx, t, 2, unsafeSeparator, startPtr);
}
function parseTime(ctx, c, endChr) {
  let start = ctx.p;
  if (!isDigit(c) || !isDigit(ctx.s.charCodeAt(++ctx.p))) {
    return parseNumber(ctx, --ctx.p, c, 0, endChr);
  }
  if (ctx.s.charCodeAt(ctx.p += 4) === 58)
    ctx.p += 3;
  if (ctx.s.charCodeAt(ctx.p) === 46)
    while (isDigit(ctx.s.charCodeAt(++ctx.p)))
      ;
  let t = ctx.s.slice(start, ctx.p);
  return readDate(ctx, t, 4, false, start);
}
function readDate(ctx, str, type, unsafeDelim, errPtr, temporalSuffix) {
  if (ctx.ld) {
    let date2 = new TomlDate(str, type, unsafeDelim);
    if (!date2.isValid())
      TomlError.x("invalid date", ctx, errPtr);
    return date2;
  }
  try {
    if (temporalSuffix)
      str += temporalSuffix;
    switch (type) {
      case 1:
        return Temporal.ZonedDateTime.from(str);
      case 2:
        return Temporal.PlainDateTime.from(str);
      case 3:
        return Temporal.PlainDate.from(str);
      case 4:
        return Temporal.PlainTime.from(str);
    }
  } catch (e) {
    TomlError.x(e instanceof Error ? e.message : "" + e, ctx, errPtr);
  }
}
function skipComment(ctx) {
  for (; ctx.p < ctx.s.length; ctx.p++) {
    let c = ctx.s.charCodeAt(ctx.p);
    if (c === 10)
      break;
    if (c === 13 && ctx.s.charCodeAt(ctx.p + 1) === 10) {
      ctx.p++;
      break;
    }
    if (c < 32 && c !== 9 || c === 127) {
      TomlError.x("control characters are not allowed in comments", ctx);
    }
  }
}
function skipVoid(ctx, banNewLines, banComments) {
  let c;
  while (ctx.p < ctx.s.length) {
    while (ctx.p < ctx.s.length && ((c = ctx.s.charCodeAt(ctx.p)) === 32 || c === 9 || !banNewLines && (c === 10 || c === 13 && ctx.s.charCodeAt(ctx.p + 1) === 10)))
      ctx.p++;
    if (banComments || c !== 35)
      break;
    skipComment(ctx);
  }
}
function parseKey(ctx, end = 61) {
  let startPtr;
  let state = 0;
  let parsed = [];
  let sliceStart;
  let c = ctx.s.charCodeAt(startPtr = ctx.p);
  do {
    if (c === end) {
      if (!state)
        TomlError.x("unexpected end of key", ctx);
      if (state === 1)
        parsed.push(ctx.s.slice(sliceStart, ctx.p));
      return ctx.p++, parsed;
    } else if (c === 46) {
      if (!state)
        TomlError.x("illegal empty bare key", ctx);
      if (state === 1)
        parsed.push(ctx.s.slice(sliceStart, ctx.p));
      state = 0;
    } else if (!state && (c === 34 || c === 39)) {
      if (c === ctx.s.charCodeAt(ctx.p + 1) && c === ctx.s.charCodeAt(ctx.p + 2))
        TomlError.x("illegal quoted key: multiline strings are not allowed", ctx);
      parsed.push(parseString(ctx));
      state = 2;
      ctx.p--;
    } else if (c === 32 || c === 9) {
      if (state === 1) {
        parsed.push(ctx.s.slice(sliceStart, ctx.p));
        state = 2;
      }
    } else if (state === 2 || c < 48 && c !== 45 || c > 57 && c < 65 || c > 90 && c < 97 && c !== 95 || c > 122) {
      TomlError.x("illegal character in key", ctx);
    } else if (!state) {
      state = 1;
      sliceStart = ctx.p;
    }
  } while (c = ctx.s.charCodeAt(++ctx.p));
  TomlError.x("incomplete key-value: cannot find end of key", ctx, startPtr);
}
function parseInlineTable(ctx) {
  let startPtr = ctx.p++;
  let res = /* @__PURE__ */ Object.create(null);
  let seen = /* @__PURE__ */ new Set();
  let c;
  while (ctx.p < ctx.s.length) {
    skipVoid(ctx);
    if ((c = ctx.s.charCodeAt(ctx.p)) === 125) {
      ctx.p++;
      return res;
    }
    let k;
    let t = res;
    let hasOwn = false;
    let errPtr = ctx.p;
    let key = parseKey(ctx);
    for (let i = 0; i < key.length; i++) {
      if (i)
        t = hasOwn ? t[k] : t[k] = /* @__PURE__ */ Object.create(null);
      k = key[i];
      if ((hasOwn = Object.hasOwn(t, k)) && (typeof t[k] !== "object" || seen.has(t[k]))) {
        TomlError.x("trying to redefine an already defined value", ctx, errPtr);
      }
      let unsafe = k === "__proto__";
      if (ctx.uk && (unsafe || k === "constructor")) {
        t = ctx.uk !== 1 && TomlError.x("document contains an unsafe property", ctx, errPtr);
        break;
      }
      if (!hasOwn && unsafe) {
        Object.defineProperty(t, k, { enumerable: true, configurable: true, writable: true });
      }
    }
    if (hasOwn) {
      TomlError.x("trying to redefine an already defined value", ctx, errPtr);
    }
    skipVoid(ctx, true, true);
    let value = extractValue(
      ctx,
      125
      /* } */
    );
    if (t && typeof (t[k] = value) === "object")
      seen.add(value);
    skipVoid(ctx);
    if ((c = ctx.s.charCodeAt(ctx.p++)) === 125) {
      return res;
    }
    if (c !== 44)
      TomlError.x("expected comma or end of structure", ctx, ctx.p - 1);
  }
  TomlError.x("unfinished table", ctx, startPtr);
}
function parseArray(ctx) {
  let startPtr = ctx.p++;
  let res = [];
  let c;
  while (ctx.p < ctx.s.length) {
    skipVoid(ctx);
    if ((c = ctx.s.charCodeAt(ctx.p)) === 93) {
      ctx.p++;
      return res;
    }
    res.push(extractValue(
      ctx,
      93
      /* ] */
    ));
    skipVoid(ctx);
    if ((c = ctx.s.charCodeAt(ctx.p++)) === 93) {
      return res;
    }
    if (c !== 44)
      TomlError.x("expected comma or end of structure", ctx, ctx.p - 1);
  }
  TomlError.x("unfinished array", ctx, startPtr);
}
function peekTable(ctx, key, table, meta2, type) {
  let t = table;
  let m = meta2;
  let k;
  let hasOwn = false;
  let state;
  for (let i = 0; i < key.length; i++) {
    if (i) {
      t = hasOwn ? t[k] : t[k] = /* @__PURE__ */ Object.create(null);
      m = (state = m[k]).c;
      if (type === 0 && (state.t === 1 || state.t === 2)) {
        return null;
      }
      if (state.t === 2) {
        let l = t.length - 1;
        t = t[l];
        m = m[l].c;
      }
    }
    k = key[i];
    if ((hasOwn = Object.hasOwn(t, k)) && m[k]?.t === 0 && m[k]?.d) {
      return null;
    }
    if (!hasOwn) {
      let unsafe = k === "__proto__";
      if (ctx.uk && (unsafe || k === "constructor"))
        return false;
      if (unsafe) {
        Object.defineProperty(t, k, { enumerable: true, configurable: true, writable: true });
        Object.defineProperty(m, k, { enumerable: true, configurable: true, writable: true });
      }
      m[k] = {
        t: i < key.length - 1 && type === 2 ? 3 : type,
        d: false,
        i: 0,
        c: /* @__PURE__ */ Object.create(null)
      };
    }
  }
  state = m[k];
  if (state.t !== type && !(type === 1 && state.t === 3)) {
    return null;
  }
  if (type === 2) {
    if (!state.d) {
      state.d = true;
      t[k] = [];
    }
    t[k].push(t = /* @__PURE__ */ Object.create(null));
    state.c[state.i++] = state = { t: 1, d: false, i: 0, c: /* @__PURE__ */ Object.create(null) };
  }
  if (state.d) {
    return null;
  }
  state.d = true;
  if (type === 1) {
    t = hasOwn ? t[k] : t[k] = /* @__PURE__ */ Object.create(null);
  } else if (type === 0 && hasOwn) {
    return null;
  }
  return [k, t, state.c];
}
function validateTablePeek(ctx, peek, ptr) {
  if (peek === null || ctx.uk === 2)
    TomlError.x(peek === null ? "trying to redefine an already defined table or value" : "document contains an unsafe property", ctx, ptr);
}
function parse(toml, options = {}) {
  let ctx = {
    s: toml,
    p: 0,
    d: options.maxDepth ?? 1e3,
    bi: options.integersAsBigInt ?? false,
    ld: options.useLegacyDate ?? true,
    uk: options.unsafeKeyBehaviour === "throw" ? 2 : options.unsafeKeyBehaviour === "drop" ? 1 : 0
  };
  let res = /* @__PURE__ */ Object.create(null);
  let meta2 = /* @__PURE__ */ Object.create(null);
  let tmp;
  let skipping = false;
  let tbl = res;
  let m = meta2;
  if (toml.charCodeAt(0) === 65279)
    ctx.p++;
  skipVoid(ctx);
  while (ctx.p < toml.length) {
    if (toml.charCodeAt(ctx.p) === 91) {
      let isTableArray = toml.charCodeAt(++ctx.p) === 91;
      tmp = ctx.p += +isTableArray;
      skipping = false;
      let k = parseKey(
        ctx,
        93
        /* ] */
      );
      if (isTableArray) {
        if (toml.charCodeAt(ctx.p) !== 93) {
          TomlError.x("expected end of table array declaration", ctx);
        }
        ctx.p++;
      }
      let p = peekTable(
        ctx,
        k,
        res,
        meta2,
        isTableArray ? 2 : 1
        /* Type.EXPLICIT */
      );
      if (!p) {
        validateTablePeek(ctx, p, tmp);
        skipping = true;
      } else {
        m = p[2];
        tbl = p[1];
      }
    } else {
      tmp = ctx.p;
      let k = parseKey(ctx);
      let p = peekTable(
        ctx,
        k,
        tbl,
        m,
        0
        /* Type.DOTTED */
      );
      if (!p && !skipping)
        validateTablePeek(ctx, p, tmp);
      skipVoid(ctx, true, true);
      let v = extractValue(ctx, void 0);
      if (p && !skipping)
        p[1][p[0]] = v;
    }
    skipVoid(ctx, true);
    if (ctx.p < toml.length && (tmp = toml.charCodeAt(ctx.p)) !== 10 && (tmp !== 13 || toml.charCodeAt(ctx.p + 1) !== 10)) {
      TomlError.x("each key-value declaration must be followed by an end-of-line", ctx);
    }
    skipVoid(ctx);
  }
  return res;
}
async function settingsAt(path) {
  try {
    const text = await readFile(path, "utf8");
    return tableOf(path.endsWith(".toml") ? parse(text) : JSON.parse(plainJson(text)));
  } catch {
    return {};
  }
}
const tableOf = (value) => isTable(value) ? value : {};
const isTable = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
const COMMENT = /("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//gu;
const LAST_COMMA = /("(?:\\.|[^"\\])*")|,(?=\s*[\]}])/gu;
const plainJson = (text) => [COMMENT, LAST_COMMA].reduce((json2, left) => json2.replace(left, (_all, kept) => kept ?? ""), text);
const WARNING = 2;
const SKILLS = { skills: { under: "harness-home", path: "skills" } };
const AGENT_SKILLS = { under: "user-home", path: join(".agents", "skills") };
const CLAUDE_SKILLS = { under: "user-home", path: join(".claude", "skills") };
const CODEX_SKILLS = { under: "user-home", path: join(".codex", "skills") };
const COMMANDS = { under: "harness-home", path: "commands" };
const MCP_SERVERS = ({ mcpServers }) => mcpServers;
const PROGRAMS = {
  "claude-code": {
    home: ".claude",
    movedBy: [{ variable: "CLAUDE_CONFIG_DIR" }],
    marks: [".claude.json", "settings.json"],
    roots: { ...SKILLS, commands: COMMANDS },
    commands: COMMANDS,
    servers: {
      files: [".claude.json"],
      besideUsual: true,
      inSettings: MCP_SERVERS,
      inProjects: ({ projects }) => Object.values(tableOf(projects)).map((project) => MCP_SERVERS(tableOf(project)))
    }
  },
  codex: {
    home: ".codex",
    movedBy: [{ variable: "CODEX_HOME" }],
    marks: ["installation_id", "config.toml"],
    pluginsIn: join("plugins", "cache"),
    // The name is from when it was the folder that several harnesses read.
    roots: { "agent-skills": SKILLS.skills },
    alsoFinds: [AGENT_SKILLS],
    formerSkills: AGENT_SKILLS,
    servers: { files: ["config.toml"], inSettings: ({ mcp_servers }) => mcp_servers }
  },
  copilot: {
    home: ".copilot",
    movedBy: [{ variable: "COPILOT_HOME" }],
    marks: ["config.json", "settings.json"],
    roots: SKILLS,
    alsoFinds: [AGENT_SKILLS],
    names: {
      files: ["settings.json"],
      inSettings: ({ skillDirectories }) => skillDirectories,
      variable: "COPILOT_SKILLS_DIRS"
    },
    servers: { files: ["mcp-config.json"], inSettings: MCP_SERVERS }
  },
  cursor: {
    home: ".cursor",
    roots: SKILLS,
    // The last two for as long as it has other programs' settings on, as it comes.
    alsoFinds: [AGENT_SKILLS, CLAUDE_SKILLS, CODEX_SKILLS],
    commands: { under: "user-home", path: join(".claude", "commands") },
    needsItsOwn: true,
    passesBy: ({ text }) => text.includes(NOT_FOR_CURSOR),
    servers: { files: ["mcp.json"], inSettings: MCP_SERVERS }
  },
  antigravity: {
    home: join(".gemini", "config"),
    roots: SKILLS,
    alsoFinds: [AGENT_SKILLS],
    names: {
      files: ["skills.json"],
      inSettings: ({ entries }) => Array.isArray(entries) && entries.map((entry) => entry?.path),
      fromItsFolder: true
    },
    servers: { files: ["mcp_config.json"], inSettings: MCP_SERVERS }
  },
  opencode: {
    home: join(".config", "opencode"),
    movedBy: [
      { variable: "OPENCODE_CONFIG_DIR" },
      { variable: "XDG_CONFIG_HOME", folder: "opencode" }
    ],
    marks: ["service.json", "opencode.json", "opencode.jsonc"],
    roots: SKILLS,
    alsoFinds: [CLAUDE_SKILLS, AGENT_SKILLS],
    names: {
      files: ["opencode.json", "opencode.jsonc"],
      inSettings: ({ skills }) => skills?.paths
    },
    servers: {
      files: ["opencode.json", "opencode.jsonc"],
      // Under `servers`, or beside it as OpenCode 1 had them, where each says what type it is.
      inSettings: ({ mcp }) => {
        const { servers, ...others } = tableOf(mcp);
        const older = Object.entries(others).filter(([, its]) => isTable(its) && "type" in its);
        return { ...tableOf(servers), ...Object.fromEntries(older) };
      }
    },
    // What its plugin hides (`OpenCodeAdapter.ts`).
    passesBy: ({ folder }) => /[\\/]\.(?:claude|agents)[\\/]skills[\\/]tektu-/u.test(folder)
  }
};
const HOOKS = {
  "claude-code": {
    answer: (additionalContext, notices) => ({
      hookSpecificOutput: { hookEventName: "SessionStart", additionalContext },
      ...notices.length === 0 ? {} : { systemMessage: notices.join("\n") }
    })
  },
  copilot: { answer: (additionalContext) => ({ additionalContext }), showsWarnings: true },
  cursor: { answer: (context) => ({ additional_context: context }) },
  antigravity: { answer: (userMessage) => ({ injectSteps: [{ userMessage }] }) },
  opencode: { answer: (additionalContext) => ({ additionalContext }) }
};
function isHarnessId(value) {
  return HARNESS_IDS.includes(value);
}
function hasStartHook(value) {
  return isHarnessId(value) && value in HOOKS;
}
const HOME_VARIABLES = Object.values(PROGRAMS).flatMap(({ movedBy = [] }) => movedBy.map(({ variable }) => variable));
const placesOf = (harnessId) => PROGRAMS[harnessId];
const marksOf = (harnessId) => PROGRAMS[harnessId].marks ?? [];
const namesFoldersIn = (harnessId) => PROGRAMS[harnessId].names;
const keepsServersIn = (harnessId) => PROGRAMS[harnessId].servers;
function answerHook(harnessId, context, notices, out = process) {
  const { answer, showsWarnings } = HOOKS[harnessId];
  out.stdout.write(`${JSON.stringify(answer(context, notices))}
`);
  if (showsWarnings !== true || notices.length === 0)
    return 0;
  out.stderr.write(`${notices.join("\n")}
`);
  return WARNING;
}
function userHome(env) {
  return (process.platform === "win32" ? env.USERPROFILE : env.HOME) ?? homedir();
}
const usualHome = (harnessId, env) => resolve(userHome(env), PROGRAMS[harnessId].home);
function movedHome(harnessId, env) {
  const { movedBy = [] } = PROGRAMS[harnessId];
  const by = movedBy.find(({ variable }) => env[variable]);
  return by && resolve(env[by.variable], by.folder ?? "");
}
function homeOfPlugin(harnessId, env) {
  const { pluginsIn } = PROGRAMS[harnessId];
  if (pluginsIn === void 0)
    return void 0;
  const [home, plugin] = (env.TEKTU_COMMAND ?? "").split(`${sep}${pluginsIn}${sep}`);
  return plugin === void 0 ? void 0 : home;
}
function startedAs(harnessId, env) {
  const its = { ...env, TEKTU_HARNESS: harnessId };
  const file2 = join(dirname(env.TEKTU_COMMAND ?? ""), harnessId);
  return env.TEKTU_COMMAND && existsSync(file2) ? { ...its, TEKTU_COMMAND: file2 } : its;
}
function goesBefore(harnessId, other) {
  const turn = (id) => PROGRAMS[id].needsItsOwn ? -1 : HARNESS_IDS.indexOf(id);
  return turn(harnessId) < turn(other);
}
const passesBy = (harnessId, skill) => PROGRAMS[harnessId].passesBy?.(skill) ?? false;
function tektuFolderOf(env) {
  return env.TEKTU_HOME ?? join(env.HOME ?? homedir(), ".tektu");
}
export {
  MachineIdSchema as $,
  _overwrite as A,
  _positive as B,
  CLI_NODE_FLOOR as C,
  _properties as D,
  _property as E,
  _regex as F,
  _size as G,
  _slugify as H,
  _startsWith as I,
  _toLowerCase as J,
  _toUpperCase as K,
  LocalServer as L,
  _trim as M,
  _uppercase as N,
  _schemas as O,
  _iso as P,
  assignProp as Q,
  isPlainObject as R,
  globalRegistry as S,
  isPlainRecord as T,
  pluginUpdate as U,
  openCommand as V,
  CatalogItemIdSchema as W,
  writeIfAbsent as X,
  writeAtomically as Y,
  commandAvailable as Z,
  _endsWith as _,
  spokenNode as a,
  CHAT_TOOLS as a$,
  DEVICE_CODE_GRANT as a0,
  TOKEN_EXCHANGE_GRANT as a1,
  MACHINE_CLIENT_ID as a2,
  SyncPlanSchema as a3,
  FILES_ASKED_LIMIT as a4,
  FilesReplySchema as a5,
  VERSION_WAIT_LIMIT_MS as a6,
  MachineVersionSchema as a7,
  MachineSkillsReplySchema as a8,
  MachineItemsReplySchema as a9,
  mayBeSecret as aA,
  pathIn as aB,
  namesFoldersIn as aC,
  settingsAt as aD,
  absolute as aE,
  marksOf as aF,
  goesBefore as aG,
  within as aH,
  spoken as aI,
  harnessName as aJ,
  homeOfPlugin as aK,
  readPluginBuild as aL,
  PLUGIN_BUILD_FILE as aM,
  machineHealth as aN,
  HarnessLayout as aO,
  SandboxGuard as aP,
  CLI_VERSION as aQ,
  RUN_AGAIN_OUTSIDE as aR,
  CLI_PROXY_NODE_FLOOR as aS,
  sandboxSettings as aT,
  shareCommand as aU,
  HARNESS_CHOICE as aV,
  HOME_VARIABLES as aW,
  MACHINE_FOLDER_LIMIT as aX,
  placeOfChat as aY,
  chatIn as aZ,
  listed as a_,
  SyncReportReplySchema as aa,
  SourceReadToolResponseSchema as ab,
  PLUGIN_BUILD_HEADER as ac,
  VariableNameSchema as ad,
  isHarnessId as ae,
  refusedVariableName as af,
  SyncPlanVariableSchema as ag,
  PrerequisiteProbeSchema as ah,
  SCOPE_RANK as ai,
  gitProgram as aj,
  SOURCE_READ_LIMITS as ak,
  importerManifests as al,
  importerEntries as am,
  importerSkillFiles as an,
  errnoOf as ao,
  refusedCall as ap,
  placesOf as aq,
  userHome as ar,
  HARNESS_IDS as as,
  FolderUseSchema as at,
  SKILL_TEXT as au,
  isProgram as av,
  contentHash as aw,
  SkillFilesSchema as ax,
  isLeftBehind as ay,
  SKILL_FILE_LIMITS as az,
  answerHook as b,
  TektuError as b0,
  FROM_THE_ITEM as b1,
  SkillHeaderSchema as b2,
  MACHINE_SKILL_LIMIT as b3,
  MACHINE_SERVER_LIMIT as b4,
  keepsServersIn as b5,
  tableOf as b6,
  isTable as b7,
  FoundServerSchema as b8,
  looksLikeCredentialValue as b9,
  passesBy as ba,
  runningChatsFolder as bb,
  addressOf as bc,
  projectIn as bd,
  projectOf as be,
  ensureWritable as bf,
  showInBrowser as bg,
  machineReadFailureSentence as bh,
  placeOfCommand as bi,
  COMMAND_PLACEHOLDER as bj,
  isProject as bk,
  lastPartOf as bl,
  harnessOf as bm,
  isDeletedThere as bn,
  offerOf as bo,
  commandWord as bp,
  harnessOfClient as bq,
  startedAs as br,
  chatIdOf as bs,
  noteRunningChat as bt,
  _gt as c,
  _gte as d,
  _includes as e,
  _length as f,
  _lowercase as g,
  hasStartHook as h,
  _lt as i,
  _lte as j,
  _maxLength as k,
  _maxSize as l,
  movedHome as m,
  nodeReaches as n,
  _mime as o,
  _minLength as p,
  _minSize as q,
  refusedOffer as r,
  spawnDetached as s,
  tektuFolderOf as t,
  usualHome as u,
  _multipleOf as v,
  _negative as w,
  _nonnegative as x,
  _nonpositive as y,
  _normalize as z
};
