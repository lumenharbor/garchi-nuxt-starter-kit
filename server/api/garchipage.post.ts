
import {garchi} from "../utils/garchi"

export default defineEventHandler(async (event) => {

    const {slug, previewToken, lang} = await readBody(event)
    const config = useRuntimeConfig()

    // Production shows published content, unless the request has the preview token.
    // "nuxt dev" shows drafts. A blank token never matches, so previews stay off
    // until one is set.
    const expected = String(config.GARCHI_PREVIEW_TOKEN ?? "")
    const canPreview = expected !== "" && previewToken === expected
    const mode = import.meta.dev || canPreview ? "draft" : "live"

    try {
        return await garchi.headless.getPage({
            slug: slug as string,
            space_uid: config.GARCHI_SPACE_UID as string,
            mode,
            // The content language chosen in the Garchi editor. Previews only, so an
            // address cannot change what visitors see.
            lang: mode === "draft" && typeof lang === "string" && lang ? lang : undefined
        })
    } catch (error) {
        // The SDK throws the API's reply, which has a message but no HTTP status.
        const message = (error as { message?: string })?.message

        if (message === "Page not found") {
            throw createError({ statusCode: 404, statusMessage: message })
        }

        throw new Error(`Garchi API error: ${message ?? "unknown error"}`)
    }
})
