// @vitest-environment happy-dom
import "./setup"
import type { TorrentClient_Torrent } from "@/api/generated/types"
import { NakamaWatchPartyChat, watchPartyChat_chatMessagesAtom } from "@/app/(main)/_features/nakama/nakama-watch-party-chat"
import TorrentClientPage from "@/app/(main)/torrent-client/page"
import { Modal } from "@/components/ui/modal"
import { createStore, Provider } from "jotai"
import { MotionConfig } from "motion/react"
import React, { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { localeRegistry, setCurrentLocale } from "../config"

const server = vi.hoisted(() => ({
    status: { settings: { torrent: { defaultTorrentClient: "seanime" } } },
    mutateTorrent: vi.fn(),
}))

const seedingTorrent: TorrentClient_Torrent = {
    name: "Test torrent", hash: "seed", contentPath: "/media/Test torrent",
    status: "seeding", progress: 0.5, forceStart: true, sequential: false,
    seeds: 0, peers: 0, ratio: 1, upSpeed: "0 B/s", downSpeed: "0 B/s",
    size: "1 MB", eta: "-", queueIndex: 0, error: "",
}
const torrents: TorrentClient_Torrent[] = [
    seedingTorrent,
    { ...seedingTorrent, name: "Queued torrent", hash: "queue", status: "queued", forceStart: false, queueIndex: 1 },
]

vi.mock("@/app/(main)/_hooks/use-server-status", () => ({ useServerStatus: () => server.status }))
vi.mock("@/app/(main)/_hooks/use-library-path-selection", () => ({ useLibraryPathSelection: () => ({}) }))
vi.mock("@/api/hooks/explorer.hooks", () => ({ useOpenInExplorer: () => ({ mutate: vi.fn() }) }))
vi.mock("@/api/hooks/torrent_client.hooks", () => ({
    useGetActiveTorrentList: () => ({ data: torrents }),
    useGetBuiltInTorrentDetails: () => ({
        data: { files: [{ index: 7, path: "episode.mkv", longPath: "episode.mkv", length: 100, progress: 0.5, priority: 1 }] },
    }),
    useTorrentClientAction: () => ({ mutate: server.mutateTorrent }),
}))
vi.mock("@/app/(main)/_hooks/handle-websockets", () => ({ useWebsocketMessageListener: vi.fn() }))
vi.mock("@/app/(main)/_features/nakama/nakama-manager", () => ({
    useNakamaWatchParty: () => ({ watchPartySession: {}, isParticipant: true, currentUserPeerId: "host" }),
}))
vi.mock("@/api/hooks/nakama.hooks", () => ({
    useNakamaSendChatMessage: () => ({ mutate: vi.fn(), isPending: false }),
}))

let root: Root
let container: HTMLDivElement

beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
    setCurrentLocale("es")
    server.mutateTorrent.mockClear()
    container = document.createElement("div")
    document.body.append(container)
    root = createRoot(container)
})

afterEach(async () => {
    await act(async () => root.unmount())
    container.remove()
    localStorage.clear()
    setCurrentLocale("es")
})

it("localizes torrent statuses and filters, and sends the original priority and file index", async () => {
    await act(async () => root.render(<MotionConfig skipAnimations><TorrentClientPage /></MotionConfig>))
    const rows = () => [...container.querySelectorAll<HTMLTableRowElement>("tbody tr")]
    expect(rows().map(row => row.cells[2].textContent)).toEqual(["Forzado", "En cola"])

    const seedingFilter = [...container.querySelectorAll<HTMLElement>("nav [data-current]")]
        .find(tab => tab.textContent?.startsWith("Compartiendo"))!
    await act(async () => seedingFilter.click())
    expect(rows()).toHaveLength(1)
    await act(async () => rows()[0].click())
    const status = [...container.querySelectorAll("dt")].find(label => label.textContent === "Estado")
    expect(status?.nextElementSibling?.textContent).toBe("Compartiendo")

    const files = [...container.querySelectorAll<HTMLElement>('[role="tab"]')].find(tab => tab.textContent === "Archivos")!
    await act(async () => {
        files.focus()
        files.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 }))
    })
    const high = [...container.querySelectorAll("button")].find(button => button.textContent === "Alta")!
    await act(async () => high.click())
    expect(server.mutateTorrent).toHaveBeenCalledExactlyOnceWith({
        hash: "seed", action: "set-file-priority", index: 7, priority: 2,
    })
})

it.each([
    { locale: "en", self: "Me", title: "Dialog" },
    { locale: "es", self: "Yo", title: "Cuadro de diálogo" },
    { locale: "pt", self: "Eu", title: "Caixa de diálogo" },
] as const)("uses $locale for the chat and the fallback dialog name", async ({ locale, self, title }) => {
    setCurrentLocale(locale)
    const timestamp = "2026-12-08T18:05:00Z"
    const store = createStore()
    store.set(watchPartyChat_chatMessagesAtom, [
        { peerId: "host", username: "Host Name", message: "Mensaje del host", timestamp, messageId: "one" },
        { peerId: "peer", username: "Guest (test)", message: "Mensaje del invitado", timestamp, messageId: "two" },
    ])
    const time = new Date(timestamp).toLocaleTimeString(localeRegistry[locale].intlLocale, { hour: "2-digit", minute: "2-digit" })
    await act(async () => root.render(<Provider store={store}><NakamaWatchPartyChat layout="videocore" /></Provider>))
    expect(container.textContent).toContain(`${self} (Host):${time}Mensaje del host`)
    expect(container.textContent).toContain(`Guest (test):${time}Mensaje del invitado`)

    await act(async () => root.render(<Modal open description="Fixture description"><p>Content</p></Modal>))
    const dialog = document.querySelector('[role="dialog"]')!
    expect(document.getElementById(dialog.getAttribute("aria-labelledby")!)?.textContent).toBe(title)
    expect(document.getElementById(dialog.getAttribute("aria-describedby")!)?.textContent).toBe("Fixture description")
})
