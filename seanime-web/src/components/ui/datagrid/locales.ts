import { enUS, fr, es, ptBR, it, type Locale as DateFnsLocale } from "date-fns/locale"
import { getCurrentLocale, type Locale } from "@/locales/config"

export const dateFnsLocales: Record<string, DateFnsLocale | undefined> = {
    "es": es,
    "fr": fr,
    "en": enUS,
    "pt": ptBR,
    "it": it,
} satisfies Record<Locale, DateFnsLocale>

// Idiomas soportados por esta tabla
const supportsLocale = (value: string) => Object.prototype.hasOwnProperty.call(dateFnsLocales, value)

/**
 * Resuelve el idioma del datagrid: respeta `lng` explícito si es soportado,
 * si no usa el locale global de la app, con fallback a inglés.
 * Así el datagrid sigue al idioma configurado sin que cada consumidor pase `lng`.
 */
export function resolveDatagridLocale(explicit?: string): string {
    if (explicit && supportsLocale(explicit)) return explicit
    try {
        const current = getCurrentLocale()
        if (supportsLocale(current)) return current
    } catch {
        /* SSR o localStorage no disponible */
    }
    return "en"
}

export default {
    "filters": {
        "fr": "Filtres",
        "en": "Filters",
        "es": "Filtros",
        "pt": "Filtros",
        "it": "Filtri",
    },
    "no-matching-result": {
        "fr": "Aucun résultat pour ces filtres",
        "en": "No results matching filters",
        "es": "Sin resultados coincidentes",
        "pt": "Sem resultados para os filtros",
        "it": "Nessun risultato per questi filtri",
    },
    "remove-filters": {
        "fr": "Effacer les filtres",
        "en": "Remove all filters",
        "es": "Eliminar todos los filtros",
        "pt": "Remover filtros",
        "it": "Rimuovi tutti i filtri",
    },
    "page": {
        "fr": "Page",
        "en": "Page",
        "es": "Página",
        "pt": "Página",
        "it": "Pagina",
    },
    "rows-selected": {
        "fr": "lignes sélectionnées",
        "en": "rows selected",
        "es": "filas seleccionadas",
        "pt": "linhas selecionadas",
        "it": "righe selezionate",
    },
    "row-selected": {
        "fr": "ligne sélectionnée",
        "en": "row selected",
        "es": "fila seleccionada",
        "pt": "linha selecionada",
        "it": "riga selezionata",
    },
    "save": {
        "fr": "Enregistrer",
        "en": "Save",
        "es": "Guardar",
        "pt": "Salvar",
        "it": "Salva",
    },
    "cancel": {
        "fr": "Annuler",
        "en": "Cancel",
        "es": "Cancelar",
        "pt": "Cancelar",
        "it": "Annulla",
    },
    "updating": {
        "fr": "Mise à jour",
        "en": "Updating",
        "es": "Actualizando",
        "pt": "Atualizando",
        "it": "Aggiornamento",
    },
    "true": {
        "fr": "Vrai",
        "en": "True",
        "es": "Verdadero",
        "pt": "Verdadeiro",
        "it": "Vero",
    },
    "false": {
        "fr": "Faux",
        "en": "False",
        "es": "Falso",
        "pt": "Falso",
        "it": "Falso",
    },
    "date-range-placeholder": {
        "fr": "Sélectionnez une période",
        "en": "Select a range",
        "es": "Selecciona un rango",
        "pt": "Selecione um intervalo",
        "it": "Seleziona un intervallo",
    },
} as {
    [key: string]: { [key: string]: string },
}
