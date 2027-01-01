import type { DebridClient_StreamState } from "@/api/generated/types"
import { createTranslator, type TranslationKeyWithoutParams } from "@/locales"

const t = createTranslator()

// Kept in the wire format: Debrid sends this before it can cancel an active download.
const DEBRID_STARTING_DOWNLOAD = "Downloading torrent..."

export function canCancelDebridDownload(state: DebridClient_StreamState | null, isCancelling: boolean): boolean {
    return !isCancelling && state?.status === "downloading" && state.message !== DEBRID_STARTING_DOWNLOAD
}

const STREAM_LABELS: Readonly<Partial<Record<string, TranslationKeyWithoutParams>>> = {
    "Selecting best torrent...": "streamMessages.selectingTorrent",
    "Analyzing selected torrent...": "streamMessages.analyzingTorrent",
    "Adding torrent...": "streamMessages.addingTorrent",
    [DEBRID_STARTING_DOWNLOAD]: "streamMessages.downloading",
    "Checking stream file...": "streamMessages.checkingFile",
    "Stream started": "streamMessages.started",
    "Starting auto-select search...": "streamMessages.searchingTorrents",
    "Filtering and sorting candidates...": "streamMessages.rankCandidates",
    "Selecting best file from top candidates...": "entry.torrentStream.selectingFile",
    "Best file selected!": "streamMessages.bestFileSelected",
    "Module not initialized": "streamMessages.moduleUnavailable",
    "Transcoder not initialized": "streamMessages.transcoderUnavailable",
    "no file has been loaded": "streamMessages.noFileLoaded",
}

const STREAM_FAILURES = [
    ["Failed to select best torrent, ", "streamMessages.selectFailed"],
    ["Failed to analyze torrent, ", "streamMessages.analyzeFailed"],
    ["Failed to add torrent, ", "streamMessages.addFailed"],
    ["Failed to get stream URL, ", "streamMessages.streamUrlFailed"],
    ["Cannot stream this file: ", "streamMessages.cannotStream"],
    ["Failed to send the stream to the media player, ", "streamMessages.sendFailed"],
    ["HLS error: ", "streamMessages.hlsError"],
] as const

export function translateStreamMessage(message: string | null | undefined): string {
    if (!message) return ""

    const key = STREAM_LABELS[message]
    if (typeof key === "string") return t(key)

    const progress = message.match(/^Downloading torrent: (\d+)%$/)
    if (progress) return t("streamMessages.downloadProgress", { progress: Number(progress[1]) / 100 })

    const query = message.match(/^Querying (.+) for Episode (\d+)( \[[^\]]+\])?\.\.\.$/)
    if (query) return t("streamMessages.queryProvider", { provider: query[1], episode: Number(query[2]), resolution: query[3] ?? "" })

    for (const [prefix, translationKey] of STREAM_FAILURES) {
        if (message.startsWith(prefix)) return t(translationKey, { error: message.slice(prefix.length) })
    }
    return message
}

const CANDIDATE_LABELS: Readonly<Partial<Record<string, TranslationKeyWithoutParams>>> = {
    waiting: "streamMessages.candidateWaiting",
    analyzing: "streamMessages.candidateAnalyzing",
    skipped: "streamMessages.candidateSkipped",
    selected: "streamMessages.candidateSelected",
}

export function translateStreamCandidateStatus(status: string): string {
    const key = CANDIDATE_LABELS[status]
    return typeof key === "string" ? t(key) : status
}
