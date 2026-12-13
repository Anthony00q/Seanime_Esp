import { getCurrentLocale, isValidLocale, type Locale } from "./config"
import { renderMessageText } from "./message-format"
import type { MessageParams } from "./message-params.generated"

// --- Importaciones de secciones en inglés (modular) ---
import enCommon from "./en/common.json"
import enHome from "./en/home.json"
import enNavigation from "./en/navigation.json"
import enVideoPlayer from "./en/videoPlayer.json"
import enFeatures from "./en/features.json"
import enEntry from "./en/entry.json"
import enToasts from "./en/modules/toasts.json"
import enDownloader from "./en/modules/downloader.json"
import enLibrary from "./en/modules/library.json"
import enStreaming from "./en/modules/streaming.json"
import enPlayback from "./en/modules/playback.json"
import enUiStatus from "./en/modules/ui-status.json"
import enServices from "./en/modules/services.json"
import enManga from "./en/manga.json"
import enExtensions from "./en/extensions.json"
import enAnilist from "./en/anilist.json"
import enGettingStarted from "./en/gettingStarted.json"
import enChangelogTour from "./en/changelogTour.json"
import enSettingsGeneral from "./en/settings/general.json"
import enSettingsLibrary from "./en/settings/library.json"
import enSettingsPlayers from "./en/settings/players.json"
import enSettingsStreaming from "./en/settings/streaming.json"
import enSettingsAdvanced from "./en/settings/advanced.json"
import enSettingsUi from "./en/settings/ui.json"
import enSettingsLocale from "./en/settings/locale.json"

// --- Importaciones de secciones en español ---
import esCommon from "./es/common.json"
import esHome from "./es/home.json"
import esNavigation from "./es/navigation.json"
import esVideoPlayer from "./es/videoPlayer.json"
import esFeatures from "./es/features.json"
import esEntry from "./es/entry.json"
import esToasts from "./es/modules/toasts.json"
import esDownloader from "./es/modules/downloader.json"
import esLibrary from "./es/modules/library.json"
import esStreaming from "./es/modules/streaming.json"
import esPlayback from "./es/modules/playback.json"
import esUiStatus from "./es/modules/ui-status.json"
import esServices from "./es/modules/services.json"
import esManga from "./es/manga.json"
import esExtensions from "./es/extensions.json"
import esAnilist from "./es/anilist.json"
import esGettingStarted from "./es/gettingStarted.json"
import esChangelogTour from "./es/changelogTour.json"
import esSettingsGeneral from "./es/settings/general.json"
import esSettingsLibrary from "./es/settings/library.json"
import esSettingsPlayers from "./es/settings/players.json"
import esSettingsStreaming from "./es/settings/streaming.json"
import esSettingsAdvanced from "./es/settings/advanced.json"
import esSettingsUi from "./es/settings/ui.json"
import esSettingsLocale from "./es/settings/locale.json"

// --- Importaciones de secciones en portugués ---
import ptCommon from "./pt/common.json"
import ptHome from "./pt/home.json"
import ptNavigation from "./pt/navigation.json"
import ptVideoPlayer from "./pt/videoPlayer.json"
import ptFeatures from "./pt/features.json"
import ptEntry from "./pt/entry.json"
import ptToasts from "./pt/modules/toasts.json"
import ptDownloader from "./pt/modules/downloader.json"
import ptLibrary from "./pt/modules/library.json"
import ptStreaming from "./pt/modules/streaming.json"
import ptPlayback from "./pt/modules/playback.json"
import ptUiStatus from "./pt/modules/ui-status.json"
import ptServices from "./pt/modules/services.json"
import ptManga from "./pt/manga.json"
import ptExtensions from "./pt/extensions.json"
import ptAnilist from "./pt/anilist.json"
import ptGettingStarted from "./pt/gettingStarted.json"
import ptChangelogTour from "./pt/changelogTour.json"
import ptSettingsGeneral from "./pt/settings/general.json"
import ptSettingsLibrary from "./pt/settings/library.json"
import ptSettingsPlayers from "./pt/settings/players.json"
import ptSettingsStreaming from "./pt/settings/streaming.json"
import ptSettingsAdvanced from "./pt/settings/advanced.json"
import ptSettingsUi from "./pt/settings/ui.json"
import ptSettingsLocale from "./pt/settings/locale.json"

// --- Importaciones de secciones en francés ---
import frCommon from "./fr/common.json"
import frHome from "./fr/home.json"
import frNavigation from "./fr/navigation.json"
import frVideoPlayer from "./fr/videoPlayer.json"
import frFeatures from "./fr/features.json"
import frEntry from "./fr/entry.json"
import frToasts from "./fr/modules/toasts.json"
import frDownloader from "./fr/modules/downloader.json"
import frLibrary from "./fr/modules/library.json"
import frStreaming from "./fr/modules/streaming.json"
import frPlayback from "./fr/modules/playback.json"
import frUiStatus from "./fr/modules/ui-status.json"
import frServices from "./fr/modules/services.json"
import frManga from "./fr/manga.json"
import frExtensions from "./fr/extensions.json"
import frAnilist from "./fr/anilist.json"
import frGettingStarted from "./fr/gettingStarted.json"
import frChangelogTour from "./fr/changelogTour.json"
import frSettingsGeneral from "./fr/settings/general.json"
import frSettingsLibrary from "./fr/settings/library.json"
import frSettingsPlayers from "./fr/settings/players.json"
import frSettingsStreaming from "./fr/settings/streaming.json"
import frSettingsAdvanced from "./fr/settings/advanced.json"
import frSettingsUi from "./fr/settings/ui.json"
import frSettingsLocale from "./fr/settings/locale.json"

// --- Importaciones de secciones en italiano ---
import itCommon from "./it/common.json"
import itHome from "./it/home.json"
import itNavigation from "./it/navigation.json"
import itVideoPlayer from "./it/videoPlayer.json"
import itFeatures from "./it/features.json"
import itEntry from "./it/entry.json"
import itToasts from "./it/modules/toasts.json"
import itDownloader from "./it/modules/downloader.json"
import itLibrary from "./it/modules/library.json"
import itStreaming from "./it/modules/streaming.json"
import itPlayback from "./it/modules/playback.json"
import itUiStatus from "./it/modules/ui-status.json"
import itServices from "./it/modules/services.json"
import itManga from "./it/manga.json"
import itExtensions from "./it/extensions.json"
import itAnilist from "./it/anilist.json"
import itGettingStarted from "./it/gettingStarted.json"
import itChangelogTour from "./it/changelogTour.json"
import itSettingsGeneral from "./it/settings/general.json"
import itSettingsLibrary from "./it/settings/library.json"
import itSettingsPlayers from "./it/settings/players.json"
import itSettingsStreaming from "./it/settings/streaming.json"
import itSettingsAdvanced from "./it/settings/advanced.json"
import itSettingsUi from "./it/settings/ui.json"
import itSettingsLocale from "./it/settings/locale.json"

// ---------------------------------------------------------------------------

function flattenMessages(nestedMessages: Record<string, any>, prefix = "", acc: Record<string, string> = {}): Record<string, string> {
    for (const key in nestedMessages) {
        if (Object.prototype.hasOwnProperty.call(nestedMessages, key)) {
            const value = nestedMessages[key];
            const prefixedKey = prefix ? `${prefix}.${key}` : key;
            if (typeof value === "string") {
                acc[prefixedKey] = value;
            } else if (value !== null && typeof value === "object" && !Array.isArray(value)) {
                flattenMessages(value, prefixedKey, acc);
            }
        }
    }
    return acc;
}

const enModules = [
    enCommon, enHome, enNavigation, enVideoPlayer, enFeatures, enEntry,
    enToasts, enDownloader, enLibrary, enStreaming, enPlayback, enUiStatus, enServices,
    enManga, enExtensions, enAnilist, enGettingStarted, enChangelogTour, 
    enSettingsGeneral, enSettingsLibrary, enSettingsPlayers, enSettingsStreaming, 
    enSettingsAdvanced, enSettingsUi, enSettingsLocale
] as const;

const esModules = [
    esCommon, esHome, esNavigation, esVideoPlayer, esFeatures, esEntry,
    esToasts, esDownloader, esLibrary, esStreaming, esPlayback, esUiStatus, esServices,
    esManga, esExtensions, esAnilist, esGettingStarted, esChangelogTour, 
    esSettingsGeneral, esSettingsLibrary, esSettingsPlayers, esSettingsStreaming, 
    esSettingsAdvanced, esSettingsUi, esSettingsLocale
] as const;

const ptModules = [
    ptCommon, ptHome, ptNavigation, ptVideoPlayer, ptFeatures, ptEntry,
    ptToasts, ptDownloader, ptLibrary, ptStreaming, ptPlayback, ptUiStatus, ptServices,
    ptManga, ptExtensions, ptAnilist, ptGettingStarted, ptChangelogTour, 
    ptSettingsGeneral, ptSettingsLibrary, ptSettingsPlayers, ptSettingsStreaming, 
    ptSettingsAdvanced, ptSettingsUi, ptSettingsLocale
] as const;

const frModules = [
    frCommon, frHome, frNavigation, frVideoPlayer, frFeatures, frEntry,
    frToasts, frDownloader, frLibrary, frStreaming, frPlayback, frUiStatus, frServices,
    frManga, frExtensions, frAnilist, frGettingStarted, frChangelogTour,
    frSettingsGeneral, frSettingsLibrary, frSettingsPlayers, frSettingsStreaming,
    frSettingsAdvanced, frSettingsUi, frSettingsLocale
] as const;

const itModules = [
    itCommon, itHome, itNavigation, itVideoPlayer, itFeatures, itEntry,
    itToasts, itDownloader, itLibrary, itStreaming, itPlayback, itUiStatus, itServices,
    itManga, itExtensions, itAnilist, itGettingStarted, itChangelogTour,
    itSettingsGeneral, itSettingsLibrary, itSettingsPlayers, itSettingsStreaming,
    itSettingsAdvanced, itSettingsUi, itSettingsLocale
] as const;

// Explicit imports stay local to the fork; adding a locale must register its modules here.
const languageModules = {
    en: enModules,
    es: esModules,
    pt: ptModules,
    fr: frModules,
    it: itModules,
} satisfies Record<Locale, readonly Record<string, unknown>[]>;

// Inferencia estricta de la intersección de todos los JSON base
type UnionToIntersection<U> = (U extends any ? (k: U) => void : never) extends ((k: infer I) => void) ? I : never;
type BaseMessages = UnionToIntersection<typeof enModules[number]>;

// Tipos auxiliares para extraer rutas en formato "padre.hijo"
type Join<K, P> = K extends string | number ? P extends string | number ? `${K}${"" extends P ? "" : "."}${P}` : never : never;
type Paths<T> = T extends object ? {
    [K in keyof T]-?: K extends string | number ? T[K] extends string ? `${K}` : Join<K, Paths<T[K]>> : never
}[keyof T] : never;

// El tipo estricto de todas las keys permitidas
export type TranslationKeys = Paths<BaseMessages>;
export type TranslationKeyWithoutParams = Exclude<TranslationKeys, keyof MessageParams>
type TranslationArgs<K> = K extends keyof MessageParams ? [params: MessageParams[K]] : [params?: never]
export type Translator = <K extends TranslationKeys>(key: K, ...args: TranslationArgs<NoInfer<K>>) => string

// Validación de paridad bidireccional
type CheckParity<TargetPaths, BasePaths = TranslationKeys> = 
    Exclude<BasePaths, TargetPaths> extends never 
    ? (Exclude<TargetPaths, BasePaths> extends never ? true : "Error: Keys extra en el idioma")
    : "Error: Faltan keys en el idioma";

type AssertParity<T extends true> = T;

// Every registered locale participates automatically, including future additions.
type _VerifyLanguages = AssertParity<{
    [L in keyof typeof languageModules]: CheckParity<Paths<UnionToIntersection<(typeof languageModules)[L][number]>>>
}[keyof typeof languageModules]>;

function flattenAndMerge(...modules: readonly Record<string, any>[]) {
    const result: Record<string, string> = Object.create(null);
    for (const mod of modules) {
        const flat = flattenMessages(mod);
        for (const key in flat) {
            if (key in result) {
                throw new Error(`[i18n] 💥 COLISIÓN DETECTADA: La key "${key}" está duplicada en múltiples archivos JSON. El sistema i18n abortará para proteger la integridad estructural.`);
            }
            result[key] = flat[key];
        }
    }
    return result;
}

// ---------------------------------------------------------------------------
// Diccionarios e inicialización diferida (Lazy Evaluation)

const translationsCache: Record<string, Record<string, string>> = Object.create(null);

function getTranslations(locale: Locale): Record<string, string> {
    if (!translationsCache[locale]) {
        const modules = languageModules[locale] || languageModules.en;
        translationsCache[locale] = flattenAndMerge(...modules);
    }
    return translationsCache[locale];
}

let defaultTranslator: Translator | null = null

function translate(key: string, locale: Locale, params?: Record<string, unknown>): string {
    const messages = getTranslations(locale)
    const english = getTranslations("en")
    const translation = messages[key]
    const fallback = english[key]
    if (translation !== undefined || fallback !== undefined) {
        return renderMessageText(key, translation !== undefined ? locale : "en", translation ?? fallback!, fallback,
            messages["common.messages.translationUnavailable"] || english["common.messages.translationUnavailable"], params)
    }
    console.warn(`[i18n] Missing translation for key: ${key}`)
    if (process.env.NODE_ENV === "development" && typeof window !== "undefined") {
        const missing: Map<string, number> = (window as any).__seanime_i18n_missingKeys ||= new Map()
        missing.set(key, (missing.get(key) || 0) + 1)
    }
    return key
}

// External dictionaries may legitimately contain new values. Unknown values are not broken UI keys.
export function translateOptional(key: string, original: string): string {
    const locale = getCurrentLocale()
    if (!Object.hasOwn(getTranslations(locale), key) && !Object.hasOwn(getTranslations("en"), key)) return original
    return translate(key, locale)
}

export function createTranslator(locale?: Locale): Translator {
    // Locale explícito → translator estático (para tests/SSR)
    if (locale) {
        locale = isValidLocale(locale) ? locale : "es"
        const resolved = locale
        return ((key: TranslationKeys, params?: Record<string, unknown>) => translate(key, resolved, params)) as Translator
    }

    // Sin locale → translator dinámico singleton (resuelve getCurrentLocale() en cada llamada)
    if (defaultTranslator) {
        return defaultTranslator;
    }

    defaultTranslator = ((key: TranslationKeys, params?: Record<string, unknown>) => translate(key, getCurrentLocale(), params)) as Translator
    return defaultTranslator
}

/**
 * @deprecated NO usar en código nuevo. Usa `createTranslator()` directamente
 * (devuelve el mismo singleton dinámico). Se mantiene solo por compatibilidad.
 */
export function useTranslation() {
    const t = createTranslator()
    return { t }
}
