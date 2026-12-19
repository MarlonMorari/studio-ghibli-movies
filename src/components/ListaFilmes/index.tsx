import { useState, useEffect } from "react";
import type { Filme } from "../../types/filme"
import { Link } from "react-router-dom"

async function fetchFilmes() {
    const response = await fetch("https://ghibliapi.vercel.app/films")
    if (!response.ok) {
        throw new Error("Erro na requisição")
    }
    return await response.json()
}

export const Filmes = () => {

    const [filmes, setFilmes] = useState<Filme[]>([])
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)
    const [ordenacao, setOrdenacao] = useState("title")

    useEffect(() => {
        async function carregarFilmes() {
            try {
                const listaFilmes = await fetchFilmes()
                setFilmes(listaFilmes)
            }

            catch (error) {
                setError("Erro ao carregar os filmes")
            }
            finally {
                setLoading(false)
            }
        }

        carregarFilmes()

    }, [])

    const filmesOrdenados = [...filmes].sort((a, b) => {
        if (ordenacao === "rt_score") {
            return Number(b.rt_score) - Number(a.rt_score)
        }

        if (ordenacao === "release_date") {
            return Number(b.release_date) - Number(a.release_date)
        }

        if (ordenacao === "title") {
            return a.title.localeCompare(b.title)
        }

        return 0
    }).slice(0, 10)

    return (
        <main className="min-h-screen bg-slate-950 text-white px-6 py-12">
            <header className="max-w-7xl mx-auto mb-12 text-center">
                <p className="text-emerald-400 text-[36px] font-semibold uppercase-tracking-[0.3em] mb-3">Studio Ghibli Collection</p>
                <p>oi</p>
            </header>

            {loading && (
                <p className="text-slate-400 text-sm font-medium">
                    Carregando filmes...
                </p>
            )}

            {error && (
                <p className="text-red-400 text-center mb-6">{error}</p>
            )}

            <div className="max-w-7xl mx-auto mb-6 flex justify-end">
                <select className="bg-slate-900 text-white border border-slate-700 rounded-lg px-4 py-1 outline-none focus:border emerald-400 cursor-pointer" value={ordenacao} onChange={(e) => setOrdenacao(e.target.value)}>
                    <option value="rt_score">Rotten Tomatoes</option>
                    <option value="release_date">Ano de Lançamento</option>
                    <option value="title">Título</option>
                </select>
            </div>

            <section className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                {filmesOrdenados.map((filme, index) => (
                    <Link to={`/filmes/${filme.id}`} key={filme.id}>
                        <article className="group cursor-pointer">
                            <div className="relative">
                                <div className="aspect-3/4 overflow-hidden rounded-xl bg-slate-900">
                                    <img src={filme.image} alt={filme.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                </div>

                                <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-white text-sm font-bold px-3 py-1 rounded-lg">#{index + 1}</span>
                            </div>
                            <div className={`flex items-center mt-3 ${ordenacao === "title" ? "justify-center" : "justify-between gap-2"}`}>
                                <h2 className={`text-base md:text-lg font-semibold text-slate-200 group-hover:text-emerald-400 transition-colors duration-300 ${ordenacao === "title" ? "text-center" : ""
                                    }`}>
                                    {filme.title}
                                </h2>

                                {ordenacao !== "title" && (
                                    <div className="flex items-center gap-1.5 bg-emerald-950/60 border border-emerald-500/20 rounde-lg px-2 py-1 shrink-0">
                                        {ordenacao === "rt_score" && (
                                            <>
                                                <img className="w-4 h-4 object-contain" src={`${import.meta.env.BASE_URL}rotten-tomatoes.png`} alt="rotten tomatoes" />
                                                <span className="text-emerald-400 font-bold text-sm">
                                                    {filme.rt_score}%
                                                </span>
                                            </>
                                        )}

                                        {ordenacao === "release_date" && (
                                            <span className="text-emerald-400 font-bold text-sm">{filme.release_date}</span>
                                        )}
                                    </div>
                                )}

                            </div>

                        </article>
                    </Link>
                ))}
            </section>
        </main>
    )
}