import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Filme } from '../../types/filme'
import { traduzirTexto } from '../../services/traducao'

export const FilmeIndividual = () => {
    const { id } = useParams()

    const [filme, setFilme] = useState<Filme | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [sinopseTraduzida, setSinopseTraduzida] = useState("")
    const [traduzindo, setTraduzindo] = useState(false)

    useEffect(() => {
        setSinopseTraduzida("")
        setTraduzindo(false)

        async function carregarFilme() {
            try {
                const response = await fetch(
                    `https://ghibliapi.vercel.app/films/${id}`
                )

                if (!response.ok) {
                    throw new Error("Erro na requisição")
                }

                const dados = await response.json()
                setFilme(dados)
            } catch {
                setError("Não foi possível carregar o filme.")
            } finally {
                setLoading(false)
            }
        }

        carregarFilme()
    }, [id])

    async function handleTraduzir() {

        try {
            setTraduzindo(true)

            const traducao = await traduzirTexto(filme!.description)

            setSinopseTraduzida(traducao)
        } catch {
            alert('Não foi possível traduzir a sinopse')
        } finally {
            setTraduzindo(false)
        }
    }

    if (loading) {
        return (
            <main className="min-h-screen bg-slate-950 flex items-center justify-center">
                <p className="text-emerald-400 text-lg font-medium">Carregando filme...</p>
            </main>
        )
    }

    if (error || !filme) {
        return (
            <main className="min-h-screen bg-slate-950 flex items-center justify-center">
                <p className="text-red-400 text-lg font-medium">{error || "filme não encontrado"}</p>
            </main>
        )
    }

    return (
        <main className="min-h-screen bg-slate-950 text-white px-6 py-12">
            <div className="max-w-6xl mx-auto">

                <Link to="/" className="inline-block text-emerald-400 hover:text-emerald-300 transition-colors mb-8 font-medium">
                    ← Voltar para os filmes
                </Link>

                <article className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">

                    <div className="grid grid-cols-1 md:grid-cols-[320px_1fr]">

                        <div className="h-112.5 md:h-full min-h-112.5">
                            <img
                                className="w-full h-full object-cover"
                                src={filme.image}
                                alt={filme.title}
                            />
                        </div>

                        <div className="p-6 md:p-10 flex flex-col gap-6">

                            <header>
                                <p className="text-emerald-400 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
                                    Studio Ghibli Collection
                                </p>

                                <h1 className="text-3xl md:text-4xl font-bold text-white">
                                    {filme.title}
                                </h1>
                            </header>

                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-500/20 rounded-lg px-3 py-2">
                                    <img
                                        className="w-6 h-6 object-contain"
                                        src={`${import.meta.env.BASE_URL}rotten-tomatoes.png`}
                                        alt="Rotten Tomatoes"
                                    />

                                    <span className="text-emerald-400 font-bold">
                                        {filme.rt_score}%
                                    </span>
                                </div>

                                <span className="text-slate-400 text-sm">
                                    Rotten Tomatoes
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3 mb-3">
                                <h2 className="text-lg font-semibold text-emerald-400">
                                    Sinopse
                                </h2>

                                <button className="bg-emerald-950/60 border border-emerald-500/20 text-emerald-400 text-sm font-medium px-3 py-2 rounded-lg hover:bg-emerald-900/60 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" onClick={handleTraduzir} disabled={traduzindo || !!sinopseTraduzida}>
                                    {traduzindo ? "Traduzindo..." : sinopseTraduzida ? "Traduzida" : "Traduzir sinopse"}
                                </button>
                            </div>

                            <p className="text-slate-300 leading-relaxed">
                                {sinopseTraduzida || filme.description}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">

                                <div>
                                    <p className="text-slate-500 text-sm mb-1">Diretor:</p>
                                    <p className="text-slate-200 font-medium">{filme.director}</p>
                                </div>

                                <div>
                                    <p className="text-slate-500 text-sm mb-1">Produtor:</p>
                                    <p className="text-slate-200 font-medium">{filme.producer}</p>
                                </div>

                                <div>
                                    <p className="text-slate-500 text-sm mb-1">Ano de lançamento:</p>
                                    <p className="text-slate-200 font-medium">{filme.release_date}</p>
                                </div>

                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </main>
    )
}