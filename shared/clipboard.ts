export async function copyTextReliable(text: string): Promise<boolean> {
  if (!text) return false

  try {
    const clip = globalThis.navigator?.clipboard
    if (clip && typeof clip.writeText === "function") {
      await clip.writeText(text)
      return true
    }
  } catch {
    // Fallback below
  }

  try {
    const doc = globalThis.document
    if (!doc?.body) return false
    const textarea = doc.createElement("textarea")
    textarea.value = text
    textarea.setAttribute("readonly", "")
    textarea.style.position = "fixed"
    textarea.style.opacity = "0"
    textarea.style.insetInlineStart = "-9999px"
    doc.body.appendChild(textarea)
    textarea.select()
    const ok = doc.execCommand("copy")
    doc.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

export function downloadStudyNotesFile(filename: string, content: string): boolean {
  try {
    const doc = globalThis.document
    if (!doc?.body || typeof globalThis.Blob === "undefined") return false
    const blob = new globalThis.Blob([content], { type: "text/markdown;charset=utf-8" })
    const url = globalThis.URL.createObjectURL(blob)
    const link = doc.createElement("a")
    link.href = url
    link.download = filename
    doc.body.appendChild(link)
    link.click()
    doc.body.removeChild(link)
    setTimeout(() => globalThis.URL.revokeObjectURL(url), 1000)
    return true
  } catch {
    return false
  }
}
