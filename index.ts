import type { Plugin } from "@opencode-ai/plugin"

const PROMPT_DIR = `${process.env.HOME}/.config/opencode/plugin/better-tools/prompt`

export const BetterTools: Plugin = async () => {
  return {
    "tool.definition": async (
      input: { toolID: string },
      output: { description: string; parameters: any },
    ) => {
      const filePath = `${PROMPT_DIR}/${input.toolID}.txt`
      const file = (globalThis as any).Bun.file(filePath)

      if (await file.exists()) {
        const content = await file.text()
        output.description = content.trim()
      }
    },
  } as any
}
