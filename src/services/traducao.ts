export async function traduzirTexto(texto: string): Promise<string> {
    const parametros = new URLSearchParams({
        q: texto,
        langpair: "en|pt-BR"
    })

    const response = await fetch(
        `https://api.mymemory.translated.net/get?${parametros}`
    )

    if (!response.ok) {
        throw new Error ("Erro ao traduzir a sinopse")
    }

    const dados = await response.json()

    if (dados.responseStatus !== 200) {
        throw new Error("Não foi possível traduzir o texto")
    }

    return dados.responseData.translatedText
}