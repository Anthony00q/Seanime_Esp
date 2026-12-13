import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { parse, parseExpression } from "@babel/parser"
import traverseModule from "@babel/traverse"
import { IntlMessageFormat } from "intl-messageformat"
import { readLocaleRegistry, checkNativeLocaleRegistry } from "./locale-registry.mjs"

const defaultRoot = fileURLToPath(new URL("../..", import.meta.url))
const traverse = traverseModule.default ?? traverseModule

// Callable with an isolated fixture root: importing this module never audits or exits.
export function auditTranslations({ root = defaultRoot } = {}) {
const localeRoot = path.join(root, "seanime-web/src/locales")
const registry = readLocaleRegistry(root)
const languages = Object.keys(registry).sort()
const errors = []
let formatChecks = 0
const fail = message => { errors.push(message) }
try { checkNativeLocaleRegistry(root) } catch (error) { fail(error.message) }

function files(directory, extension) {
    return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
        const file = path.join(directory, entry.name)
        return entry.isDirectory() ? files(file, extension) : extension.test(file) ? [file] : []
    }).sort()
}

function walk(node, visit) {
    if (!node || typeof node !== "object") return
    if (typeof node.type === "string") visit(node)
    for (const [key, value] of Object.entries(node)) {
        if (["loc", "start", "end", "comments", "leadingComments", "trailingComments"].includes(key)) continue
        if (Array.isArray(value)) value.forEach(child => walk(child, visit))
        else if (value && typeof value === "object") walk(value, visit)
    }
}

function readJson(file) {
    const raw = fs.readFileSync(file, "utf8")
    walk(parseExpression(raw), node => {
        if (node.type !== "ObjectExpression") return
        const seen = new Set()
        for (const property of node.properties) {
            const key = property.key?.value ?? property.key?.name
            if (seen.has(key)) fail(`${file}:${property.loc.start.line}: duplicate JSON key ${key}`)
            seen.add(key)
        }
    })
    return JSON.parse(raw)
}

function compareLanguages(actual, expected, context) {
    if (JSON.stringify([...actual].sort()) !== JSON.stringify([...expected].sort())) {
        fail(`${context}: locale registrations differ from registry (${expected.join(", ")})`)
    }
}

// Validate declarations without executing application files, also in isolated fixtures.
function objectDeclaration(file, name) {
    let object
    walk(parse(fs.readFileSync(file, "utf8"), { sourceType: "module", plugins: ["typescript"] }), node => {
        const value = node.type === "VariableDeclarator" && node.id?.name === name ? unwrap(node.init)
            : name === "default" && node.type === "ExportDefaultDeclaration" ? unwrap(node.declaration) : undefined
        if (value?.type === "ObjectExpression") object = value
    })
    if (!object) throw new Error(`Missing object registration: ${name}`)
    return object.properties
}

function objectMembers(properties) {
    const result = new Map()
    for (const property of properties) {
        const key = property.key?.name ?? property.key?.value
        if (property.type !== "ObjectProperty" || property.computed || typeof key !== "string") {
            throw new Error("Locale registrations must use explicit object properties")
        }
        if (result.has(key)) throw new Error(`Repeated locale registration: ${key}`)
        result.set(key, unwrap(property.value))
    }
    return result
}

function flatten(value, context, prefix = "", output = Object.create(null)) {
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(`Invalid object at ${prefix}`)
    for (const [key, child] of Object.entries(value)) {
        const fullKey = prefix ? `${prefix}.${key}` : key
        if (typeof child === "string") {
            if (!child.trim()) fail(`Empty translation: ${fullKey}`)
            if (Object.hasOwn(output, fullKey)) fail(`${context}: catalog collision at ${fullKey}`)
            else output[fullKey] = child
        } else if (child && typeof child === "object" && !Array.isArray(child)) flatten(child, context, fullKey, output)
        else fail(`Non-string translation: ${fullKey}`)
    }
    return output
}

// These are documented literal templates/HTML, not messages to interpolate.
// Keep this list explicit so new malformed ICU cannot silently bypass validation.
const policy = readJson(path.join(localeRoot, "message-policy.json"))
const literals = new Set(policy.literalKeys)

function technicalTokenPattern(token) {
    const literal = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    // Allow prose punctuation, but distinguish a complete token from a prefix
    // of a flag value, filter, or filename (e.g. --mute=yes vs --mute=yes-no).
    return new RegExp(String.raw`(?<![\p{L}\p{N}_./|=<>!%+-])${literal}(?![\p{L}\p{N}_/|=<>!%+-]|\.[\p{L}\p{N}_])`, "gu")
}

function analyze(text, locale, key) {
    const variables = new Map()
    const selects = new Set()
    const explicitPlurals = new Set()
    const cases = [{}]
    const intlLocale = registry[locale].intlLocale
    const formatter = new IntlMessageFormat(text, intlLocale)
    function visit(elements, ancestors = {}) {
        for (const element of elements) {
            if ([1, 2, 3, 4, 5, 6].includes(element.type)) {
                const kind = element.type === 6 || element.type === 2 ? "number" : element.type === 3 || element.type === 4 ? "date" : "string"
                if (!variables.has(element.value) || kind !== "string") variables.set(element.value, kind)
            }
            if (element.type === 5 || element.type === 6) {
                // Select values are application identifiers, unlike locale-dependent plural categories.
                // Ignore order and repetitions so translations can rearrange or repeat a clause.
                if (element.type === 5) selects.add(JSON.stringify([element.value, Object.keys(element.options).sort()]))
                if (locale === "pt" && element.type === 6 && element.pluralType === "cardinal" && !element.options["=0"]) {
                    fail(`pt:${key}: plural ${element.value} requires an explicit =0 branch`)
                }
                for (const [selector, option] of Object.entries(element.options)) {
                    let witness
                    if (element.type === 5) witness = selector === "other" ? "__unmatched__" : selector
                    else if (selector.startsWith("=")) {
                        explicitPlurals.add(`${element.value} (${element.pluralType}) ${selector}`)
                        witness = Number(selector.slice(1))
                    }
                    else {
                        const rules = new Intl.PluralRules(intlLocale, { type: element.pluralType })
                        witness = [...Array(201).keys(), 0.5, 1.5, 1000000].find(number =>
                            !element.options[`=${number}`] && rules.select(number - (element.offset || 0)) === selector)
                    }
                    if (witness !== undefined) {
                        const scenario = { ...ancestors, [element.value]: witness }
                        cases.push(scenario)
                        visit(option.value, scenario)
                    } else visit(option.value, ancestors)
                }
            }
            if (element.children) visit(element.children)
        }
    }
    visit(formatter.getAst())
    // Exercise numeric zero/one/many plus reachable categorical/nested branches.
    for (const count of [0, 1, 2]) {
        for (const scenario of cases) {
            const params = { ...Object.fromEntries([...variables].map(([name, kind]) => [name, kind === "number" ? count : kind === "date" ? new Date(0) : "sample"])), ...scenario }
            formatter.format(params)
            formatChecks++
        }
    }
    return { variables, selects, explicitPlurals }
}

const catalogs = Object.create(null)
const signatures = Object.create(null)
const moduleFiles = Object.create(null)
const index = fs.readFileSync(path.join(localeRoot, "index.ts"), "utf8")
const imports = new Map()
const arrays = new Map()
const registered = new Map()
const unwrap = node => ["TSAsExpression", "TSSatisfiesExpression", "TSTypeAssertion", "TSNonNullExpression", "ParenthesizedExpression"].includes(node?.type)
    ? unwrap(node.expression) : node
walk(parse(index, { sourceType: "module", plugins: ["typescript"] }), node => {
    if (node.type === "ImportDeclaration") {
        for (const specifier of node.specifiers) imports.set(specifier.local.name, node.source.value)
    }
    if (node.type !== "VariableDeclarator") return
    const value = unwrap(node.init)
    if (value?.type === "ArrayExpression") arrays.set(node.id.name, value.elements.map(element => element?.name))
    if (node.id.name === "languageModules" && value?.type === "ObjectExpression") {
        for (const [locale, member] of objectMembers(value.properties)) registered.set(locale, member?.name)
    }
})
compareLanguages(registered.keys(), languages, "Web modules")
compareLanguages(fs.readdirSync(localeRoot, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && !entry.name.startsWith("__")).map(entry => entry.name), languages, "Web catalog directories")
try {
    const dates = objectMembers(objectDeclaration(path.join(localeRoot, "date-locale.ts"), "DATE_FNS_LOCALES"))
    compareLanguages(dates.keys(), languages, "Date locales")
    const gridFile = path.join(root, "seanime-web/src/components/ui/datagrid/locales.ts")
    const gridDates = objectMembers(objectDeclaration(gridFile, "dateFnsLocales"))
    const gridLabels = objectMembers(objectDeclaration(gridFile, "default"))
    if (!gridLabels.size) fail("DataGrid: missing labels")
    for (const locale of languages) {
        if (!gridDates.has(locale)) fail(`DataGrid ${locale}: missing date locale`)
        for (const [key, labels] of gridLabels) {
            const label = labels?.type === "ObjectExpression" ? objectMembers(labels.properties).get(locale) : undefined
            if (label?.type !== "StringLiteral" || !label.value.trim()) fail(`DataGrid ${locale}: missing or empty label ${key}`)
        }
    }
} catch (error) { fail(`Controls: ${error.message}`) }
for (const locale of languages) {
    catalogs[locale] = Object.create(null)
    signatures[locale] = Object.create(null)
    moduleFiles[locale] = Object.create(null)
    const directory = path.join(localeRoot, locale)
    if (!fs.existsSync(directory)) { fail(`Missing web catalog directory: ${locale}`); continue }
    const members = arrays.get(registered.get(locale)) || []
    const catalogFiles = files(directory, /\.json$/)
    const catalogSources = new Set(catalogFiles.map(file => `./${locale}/${path.relative(directory, file).replaceAll("\\", "/")}`))
    for (const member of members) {
        if (!catalogSources.has(imports.get(member))) fail(`Invalid catalog member: ${locale}:${member}`)
    }
    for (const file of catalogFiles) {
        const relative = path.relative(path.join(localeRoot, locale), file).replaceAll("\\", "/")
        try {
            const messages = flatten(readJson(file), `${locale}/${relative}`)
            const filename = path.basename(file, ".json")
            if (relative === "features.json" && Object.keys(messages).some(key => key.startsWith("features."))) fail(`${locale}/${relative}: unexpected features wrapper`)
            if (relative.startsWith("modules/") && filename !== "toasts"
                && Object.keys(messages).some(key => key === filename || key.startsWith(`${filename}.`))) fail(`${locale}/${relative}: unexpected filename wrapper`)
            moduleFiles[locale][relative] = Object.keys(messages).sort()
            const matches = members.filter(name => imports.get(name) === `./${locale}/${relative}`)
            if (matches.length !== 1) fail(`Unregistered or repeated catalog: ${locale}/${relative} (must be imported and used once in languageModules)`)
            for (const [key, text] of Object.entries(messages)) {
                if (Object.hasOwn(catalogs[locale], key)) fail(`${locale}:${key}: catalog collision`)
                catalogs[locale][key] = text
                signatures[locale][key] = literals.has(key)
                    ? { variables: new Map(), selects: new Set(), explicitPlurals: new Set() }
                    : analyze(text, locale, key)
            }
        } catch (error) { fail(`${locale}/${relative}: ${error.message}`) }
    }
}

for (const locale of languages.filter(locale => locale !== "en")) {
    if (JSON.stringify(moduleFiles.en) !== JSON.stringify(moduleFiles[locale])) fail(`${locale}: file/key structure differs from English`)
    for (const key of Object.keys(catalogs.en)) {
        const signature = vars => JSON.stringify([...vars].sort(([a], [b]) => a.localeCompare(b)))
        const english = signatures.en[key]
        const translated = signatures[locale][key]
        if (english && translated && signature(english.variables) !== signature(translated.variables)) {
            fail(`${locale}:${key}: ICU argument names/types differ from English`)
        }
        if (english && translated && JSON.stringify([...english.selects].sort()) !== JSON.stringify([...translated.selects].sort())) {
            fail(`${locale}:${key}: ICU select options differ from English`)
        }
        if (english && translated) {
            for (const branch of english.explicitPlurals) {
                if (!translated.explicitPlurals.has(branch)) fail(`${locale}:${key}: missing explicit ICU plural branch ${branch} from English`)
            }
        }
    }
}

// Only protect documented syntax. Translators can localize the prose around it.
for (const [key, tokens] of Object.entries(policy.protectedTokens ?? {})) {
    if (!Object.hasOwn(catalogs.en, key) || !Array.isArray(tokens) || !tokens.length
        || tokens.some(token => typeof token !== "string" || !token.trim()) || new Set(tokens).size !== tokens.length) {
        fail(`message-policy.json: invalid protected tokens for ${key}`)
        continue
    }
    for (const token of tokens) {
        const pattern = technicalTokenPattern(token)
        const expected = [...catalogs.en[key].matchAll(pattern)].length
        if (!expected) {
            fail(`message-policy.json:${key}: protected token ${JSON.stringify(token)} not found in English`)
            continue
        }
        for (const locale of languages.filter(locale => locale !== "en")) {
            const text = catalogs[locale][key]
            if (text !== undefined && [...text.matchAll(pattern)].length !== expected) {
                fail(`${locale}:${key}: protected token ${JSON.stringify(token)} must appear ${expected} time(s)`)
            }
        }
    }
}

for (const file of files(path.join(root, "seanime-web/src"), /\.(ts|tsx)$/)) {
    if (/\.(test|spec)\.tsx?$|\.d\.ts$/.test(file)) continue
    try {
        const ast = parse(fs.readFileSync(file, "utf8"), { sourceType: "module", plugins: file.endsWith(".tsx") ? ["typescript", "jsx"] : ["typescript"] })
        function isLocaleImport(binding) {
            const declaration = binding?.path.parentPath?.node
            if (declaration?.type !== "ImportDeclaration" || declaration.importKind === "type") return false
            const source = declaration.source.value
            const resolved = source.startsWith("@/") ? path.resolve(root, "seanime-web/src", source.slice(2))
                : source.startsWith(".") ? path.resolve(path.dirname(file), source) : undefined
            return resolved !== undefined && [localeRoot, path.join(localeRoot, "index")].includes(resolved.replace(/\.tsx?$/, ""))
        }
        function isFactoryCall(node, scope) {
            if (node?.type !== "CallExpression") return false
            const callee = unwrap(node.callee)
            if (callee?.type === "Identifier") {
                const binding = scope.getBinding(callee.name)
                return isLocaleImport(binding) && binding.path.isImportSpecifier() && binding.path.node.importKind !== "type"
                    && (binding.path.node.imported.name ?? binding.path.node.imported.value) === "createTranslator"
            }
            if (callee?.type === "MemberExpression" && callee.object.type === "Identifier"
                && (callee.computed ? callee.property.value : callee.property.name) === "createTranslator") {
                const binding = scope.getBinding(callee.object.name)
                return isLocaleImport(binding) && binding.path.isImportNamespaceSpecifier()
            }
            return false
        }
        function isTranslatorCall(node, scope) {
            const callee = unwrap(node.callee)
            if (isFactoryCall(callee, scope)) return true
            if (callee?.type !== "Identifier") return false
            const binding = scope.getBinding(callee.name)
            return binding?.path.isVariableDeclarator()
                && isFactoryCall(unwrap(binding.path.node.init), binding.path.scope)
        }
        traverse(ast, { CallExpression(callPath) {
            const node = callPath.node
            const argument = unwrap(node.arguments[0])
            if (!isTranslatorCall(node, callPath.scope) || argument?.type !== "StringLiteral") return
            const key = argument.value
            const at = `${path.relative(root, file)}:${node.loc.start.line}`
            if (!Object.hasOwn(catalogs.en, key)) { fail(`${at}: unknown translation key ${key}`); return }
            const params = node.arguments[1]
            const required = signatures.en[key]?.variables
            if (literals.has(key) && params) fail(`${at}: literal template ${key} must not be interpolated`)
            if (!required?.size) return
            if (!params) { fail(`${at}: ${key} requires ${[...required.keys()].join(", ")}`); return }
            const object = unwrap(params)
            if (object.type !== "ObjectExpression" || object.properties.some(property => property.type === "SpreadElement")) return
            const provided = new Map(object.properties.map(property => [property.key?.name ?? property.key?.value, property.value]))
            for (const [name, kind] of required) {
                if (!provided.has(name)) fail(`${at}: ${key} is missing argument ${name}`)
                const value = unwrap(provided.get(name))
                const stringConversion = value?.type === "CallExpression" && (value.callee?.name === "String" || value.callee?.name === "formatNumber"
                    || ["toString", "toLocaleString", "toFixed"].includes(value.callee?.property?.name))
                if (kind === "number" && (["StringLiteral", "BooleanLiteral", "NullLiteral", "TemplateLiteral", "ArrayExpression", "ObjectExpression"].includes(value?.type) || stringConversion)) fail(`${at}: ${key}.${name} must be numeric`)
            }
        } })
    } catch (error) { fail(`${file}: ${error.message}`) }
}

const denshiRoot = path.join(root, "seanime-denshi/locales")
compareLanguages(fs.readdirSync(denshiRoot).filter(file => file.endsWith(".json")).map(file => file.slice(0, -5)), languages, "Denshi catalogs")
const nativeBase = Object.keys(flatten(readJson(path.join(denshiRoot, "en.json")), "Denshi en")).sort()
for (const locale of languages) {
    try {
        const native = Object.keys(flatten(readJson(path.join(denshiRoot, `${locale}.json`)), `Denshi ${locale}`)).sort()
        if (JSON.stringify(native) !== JSON.stringify(nativeBase)) fail(`Denshi ${locale}: key parity failed`)
    } catch (error) { fail(`Denshi ${locale}: ${error.message}`) }
}

return { errors, languages, keyCount: Object.keys(catalogs.en).length, nativeKeyCount: nativeBase.length, formatChecks }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try {
        const rootFlag = process.argv.indexOf("--root")
        if (rootFlag >= 0 && !process.argv[rootFlag + 1]) throw new Error("--root requires a fixture directory")
        const result = auditTranslations(rootFlag >= 0 ? { root: path.resolve(process.argv[rootFlag + 1]) } : {})
        for (const error of result.errors) console.error(`ERROR: ${error}`)
        console.log(`i18n: ${result.keyCount} keys × ${result.languages.length} languages; ${result.nativeKeyCount} native keys per language; ${result.formatChecks} ICU format checks`)
        console.log(result.errors.length ? `FAILED: ${result.errors.length} error(s)` : "OK: registered catalogs, JSON parity/collisions, ICU branches/arguments, source calls and Denshi")
        process.exitCode = result.errors.length ? 1 : 0
    } catch (error) {
        console.error(`ERROR: ${error.message}`)
        process.exitCode = 1
    }
}
