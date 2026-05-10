import { useMemo, useState } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

function aplicarMascaraMoeda(valor) {
  if (!valor) return 'R$ 0'

  const numeros = valor.toString().replace(/\D/g, '')

  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
  }).format(Number(numeros) / 100)
}

function InfoCard({ titulo, valor }) {
  return (
    <div className="bg-[#0b1f30] rounded-[22px] border border-cyan-400/15 p-5">
      <p className="text-sm text-cyan-200 font-medium mb-2">
        {titulo}
      </p>

      <h3 className="text-xl font-bold text-white break-words">
        {valor}
      </h3>
    </div>
  )
}

export default function DashboardExecutivo() {
  const projetosBase = {
    geral: {
      nome: 'Visão Geral do Departamento',
      status: 'Operação Estável',
      eficienciaGlobal: '92%',
      projetosAtivos: 24,

      informacoesProjeto: {
        levantamento: '2026-01-05',
        entradaPedido: '2026-01-08',
        previsaoConclusao: '2026-11-30',
        desenvolvimentoOffline: '2026-01-15',
        comissionamento: '2026-09-10',
        startup: '2026-09-20',
        inicioAcompanhamento: '2026-09-25',
        fimAcompanhamento: '2026-11-30',
        valorOrcado: 'R$ 4.850.000',
        valorExecutado: 'R$ 4.520.000',
      },

      indicadores: [
        {
          titulo: 'Satisfação do Cliente',
          valor: '95%',
          status: 'Excelente',
        },
        {
          titulo: 'Análise de Custo',
          valor: '96%',
          status: 'Controlado',
        },
        {
          titulo: 'Gestão de Prazo',
          valor: '93%',
          status: 'Dentro da Meta',
        },
        {
          titulo: 'Controle de Desperdícios',
          valor: '91%',
          status: 'Estável',
        },
      ],

      custoData: [
        { mes: 'Jan', orcado: 400, realizado: 380 },
        { mes: 'Fev', orcado: 450, realizado: 420 },
        { mes: 'Mar', orcado: 500, realizado: 470 },
        { mes: 'Abr', orcado: 520, realizado: 500 },
        { mes: 'Mai', orcado: 580, realizado: 540 },
      ],

      prazoData: [
        { etapa: 'Planejamento', progresso: 100 },
        { etapa: 'Execução', progresso: 88 },
        { etapa: 'Testes', progresso: 76 },
        { etapa: 'Validação', progresso: 64 },
        { etapa: 'Entrega', progresso: 52 },
      ],

      riscoData: [
        { name: 'Baixo', value: 68 },
        { name: 'Moderado', value: 22 },
        { name: 'Crítico', value: 10 },
      ],
    },
  }

  const criarProjetoPadrao = () => ({
    nome: '',
    status: '',
    eficienciaGlobal: '0%',
    projetosAtivos: 1,

    informacoesProjeto: {
      levantamento: '',
      entradaPedido: '',
      previsaoConclusao: '',
      desenvolvimentoOffline: '',
      comissionamento: '',
      startup: '',
      inicioAcompanhamento: '',
      fimAcompanhamento: '',
      valorOrcado: 'R$ 0',
      valorExecutado: 'R$ 0',
    },

    indicadores: [
      {
        titulo: 'Satisfação do Cliente',
        valor: '0%',
        status: 'Novo',
      },
    ],

    custoData: [
      { mes: 'Jan', orcado: 0, realizado: 0 },
    ],

    prazoData: [
      { etapa: 'Planejamento', progresso: 0 },
    ],

    riscoData: [
      { name: 'Baixo', value: 0 },
    ],
  })

  const [projetos, setProjetos] = useState(projetosBase)
  const [projetoSelecionado, setProjetoSelecionado] = useState('geral')
  const [modalAberto, setModalAberto] = useState(false)
  const [modoEdicao, setModoEdicao] = useState(false)
  const [formProjeto, setFormProjeto] = useState(criarProjetoPadrao())
  

  const dadosProjeto = useMemo(() => {
    return projetos[projetoSelecionado]
  }, [projetos, projetoSelecionado])

  const abrirNovoProjeto = () => {
    setModoEdicao(false)
    setFormProjeto(criarProjetoPadrao())
    setModalAberto(true)
  }

  const editarProjeto = () => {
    try {
      if (!dadosProjeto) {
        alert('Nenhum projeto selecionado.')
        return
      }

      setModoEdicao(true)

      const projetoClonado = JSON.parse(
        JSON.stringify(dadosProjeto)
      )

      setFormProjeto(projetoClonado)
      setModalAberto(true)
    } catch (error) {
      console.error('Erro ao abrir edição:', error)
      alert('Não foi possível abrir o projeto para edição.')
    }
  }

  const salvarProjeto = () => {
    try {
      if (!formProjeto.nome?.trim()) {
        alert('Preencha o nome do projeto.')
        return
      }

      if (!formProjeto.status?.trim()) {
        alert('Preencha o status do projeto.')
        return
      }

      if (!formProjeto.informacoesProjeto.previsaoConclusao) {
        alert('Preencha a previsão de conclusão.')
        return
      }

      const chave = modoEdicao
        ? projetoSelecionado
        : `projeto_${Date.now()}`

      const projetoSeguro = structuredClone(formProjeto)

      setProjetos((prev) => ({
        ...prev,
        [chave]: projetoSeguro,
      }))

      setProjetoSelecionado(chave)
      setModalAberto(false)

      setFormProjeto(criarProjetoPadrao())
    } catch (error) {
      console.error('Erro ao salvar projeto:', error)
      alert('Ocorreu um erro ao salvar o projeto.')
    }
  }

  const excluirProjeto = () => {
    try {
      if (projetoSelecionado === 'geral') return

      const confirmar = window.confirm(
        'Deseja realmente excluir este projeto?'
      )

      if (!confirmar) return

      const novaLista = { ...projetos }
      delete novaLista[projetoSelecionado]

      setProjetos(novaLista)
      setProjetoSelecionado('geral')
    } catch (error) {
      console.error('Erro ao excluir projeto:', error)
      alert('Não foi possível excluir o projeto.')
    }
  }

  const COLORS = ['#16a34a', '#f59e0b', '#dc2626']

  

  return (
    <div className="min-h-screen bg-[#06121f] bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_35%),radial-gradient(circle_at_bottom,rgba(59,130,246,0.08),transparent_30%)] p-6">

      {modalAberto && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-[#10283d] backdrop-blur-xl border border-cyan-400/20 rounded-[28px] shadow-[0_0_60px_rgba(34,211,238,0.15)] w-full max-w-5xl p-8 relative">
            <button
              onClick={() => setModalAberto(false)}
              className="absolute top-6 right-6 bg-[#06121f] hover:bg-slate-700 text-cyan-100 p-2 rounded-xl transition-all duration-300"
            >
              ✕
            </button>

            <h2 className="text-3xl font-bold text-cyan-100 mb-8">
              {modoEdicao ? 'Editar Projeto' : 'Novo Projeto'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input
                className="border border-cyan-400/20 bg-[#081521] text-cyan-100 rounded-[22px] p-4 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                placeholder="Nome do Projeto"
                value={formProjeto.nome}
                onChange={(e) =>
                  setFormProjeto({
                    ...formProjeto,
                    nome: e.target.value,
                  })
                }
              />

              <input
                className="border border-cyan-400/20 bg-[#081521] text-cyan-100 rounded-[22px] p-4 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                placeholder="Status do Projeto"
                value={formProjeto.status}
                onChange={(e) =>
                  setFormProjeto({
                    ...formProjeto,
                    status: e.target.value,
                  })
                }
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
              <input
                className="border border-cyan-400/20 bg-[#081521] text-cyan-100 rounded-[22px] p-4 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                placeholder="Valor Orçado"
                value={formProjeto.informacoesProjeto.valorOrcado}
                onChange={(e) =>
                  setFormProjeto({
                    ...formProjeto,
                    informacoesProjeto: {
                      ...formProjeto.informacoesProjeto,
                      valorOrcado: aplicarMascaraMoeda(e.target.value),
                    },
                  })
                }
              />

              <input
                className="border border-cyan-400/20 bg-[#081521] text-cyan-100 rounded-[22px] p-4 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                placeholder="Valor Executado"
                value={formProjeto.informacoesProjeto.valorExecutado}
                onChange={(e) =>
                  setFormProjeto({
                    ...formProjeto,
                    informacoesProjeto: {
                      ...formProjeto.informacoesProjeto,
                      valorExecutado: aplicarMascaraMoeda(e.target.value),
                    },
                  })
                }
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-6">
              {[
                ['levantamento', 'Data Levantamento'],
                ['entradaPedido', 'Entrada do Pedido'],
                ['previsaoConclusao', 'Previsão de Conclusão'],
                ['desenvolvimentoOffline', 'Desenvolvimento Offline'],
                ['comissionamento', 'Comissionamento'],
                ['startup', 'Startup'],
                ['inicioAcompanhamento', 'Início do Acompanhamento'],
                ['fimAcompanhamento', 'Finalização do Acompanhamento'],
              ].map(([campo, label]) => (
                <div key={campo}>
                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    {label}
                  </label>

                  <input
                    type="date"
                    className="w-full border border-cyan-400/20 bg-[#081521] text-cyan-100 rounded-[22px] p-4 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                    value={formProjeto.informacoesProjeto[campo]}
                    onChange={(e) =>
                      setFormProjeto({
                        ...formProjeto,
                        informacoesProjeto: {
                          ...formProjeto.informacoesProjeto,
                          [campo]: e.target.value,
                        },
                      })
                    }
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-4 mt-10">
              <button
                onClick={() => setModalAberto(false)}
                className="px-6 py-3 rounded-[22px] bg-slate-700 hover:bg-slate-600 text-white transition-all duration-300"
              >
                Cancelar
              </button>

              <button
                onClick={salvarProjeto}
                className="px-6 py-3 rounded-[22px] bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition-all duration-300 hover:scale-105"
              >
                Salvar Projeto
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto space-y-6">
        <div className="bg-gradient-to-r from-[#07111d] via-[#0f2740] to-[#07111d] border border-cyan-400/20 rounded-[28px] p-8 text-white shadow-[0_0_60px_rgba(34,211,238,0.15)]">
          <div className="flex flex-col lg:flex-row lg:justify-between gap-6">
            <div>
              <h1 className="text-5xl font-black tracking-tight">
                Contric Robótica
              </h1>

              <p className="text-slate-300 mt-3 text-lg">
                Controle de Automação e Robótica
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={abrirNovoProjeto}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition-all duration-300 hover:scale-105 px-5 py-3 rounded-[22px] flex items-center gap-2"
              >
                <span>＋</span>
                Novo Projeto
              </button>

              <button
                onClick={editarProjeto}
                className="bg-indigo-500 hover:bg-indigo-400 text-white font-semibold transition-all duration-300 hover:scale-105 px-5 py-3 rounded-[22px] flex items-center gap-2"
              >
                <span>✎</span>
                Editar
              </button>

              {projetoSelecionado !== 'geral' && (
                <button
                  onClick={excluirProjeto}
                  className="bg-rose-500 hover:bg-rose-400 text-white font-semibold transition-all duration-300 hover:scale-105 px-5 py-3 rounded-[22px] flex items-center gap-2"
                >
                  <span>🗑</span>
                  Excluir
                </button>
              )}
            </div>
          </div>

          <div className="mt-6">
            <select
              value={projetoSelecionado}
              onChange={(e) => setProjetoSelecionado(e.target.value)}
              className="bg-[#081521] border border-cyan-400/20 text-cyan-100 rounded-[22px] px-5 py-4 w-full lg:w-96"
            >
              {Object.entries(projetos)
                .filter(([_, projeto]) => projeto)
                .map(([key, projeto]) => (
                <option key={key} value={key}>
                  {projeto.nome}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-[#10283d] backdrop-blur-xl border border-cyan-400/20 rounded-[28px] shadow-[0_0_30px_rgba(34,211,238,0.08)] p-6">
          <h2 className="text-2xl font-bold text-cyan-100 mb-6">
            Informações do Projeto
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            <InfoCard titulo="Valor Orçado" valor={dadosProjeto.informacoesProjeto.valorOrcado} />
            <InfoCard titulo="Valor Executado" valor={dadosProjeto.informacoesProjeto.valorExecutado} />
            <InfoCard titulo="Levantamento" valor={dadosProjeto.informacoesProjeto.levantamento} />
            <InfoCard titulo="Entrada Pedido" valor={dadosProjeto.informacoesProjeto.entradaPedido} />
            <InfoCard titulo="Previsão Conclusão" valor={dadosProjeto.informacoesProjeto.previsaoConclusao} />
            <InfoCard titulo="Desenvolvimento Offline" valor={dadosProjeto.informacoesProjeto.desenvolvimentoOffline} />
            <InfoCard titulo="Comissionamento" valor={dadosProjeto.informacoesProjeto.comissionamento} />
            <InfoCard titulo="Startup" valor={dadosProjeto.informacoesProjeto.startup} />
            <InfoCard titulo="Início Acompanhamento" valor={dadosProjeto.informacoesProjeto.inicioAcompanhamento} />
            <InfoCard titulo="Finalização Acompanhamento" valor={dadosProjeto.informacoesProjeto.fimAcompanhamento} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {dadosProjeto.indicadores.map((item, index) => (
            <div
              key={index}
              className="bg-[#10283d] backdrop-blur-xl border border-cyan-400/20 rounded-[28px] shadow-[0_0_30px_rgba(34,211,238,0.08)] p-6"
            >
              <h3 className="text-cyan-100 font-medium">
                {item.titulo}
              </h3>

              <h2 className="text-5xl font-black tracking-tight mt-4 text-cyan-100">
                {item.valor}
              </h2>

              <p className="text-cyan-200 mt-3">
                {item.status}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="bg-[#10283d] backdrop-blur-xl border border-cyan-400/20 rounded-[28px] shadow-[0_0_30px_rgba(34,211,238,0.08)] p-6 h-[420px]">
            <h2 className="text-2xl font-bold text-cyan-100 mb-5">
              Orçado x Realizado
            </h2>

            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dadosProjeto.custoData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" stroke="#cbd5e1" />
                <YAxis stroke="#cbd5e1" />
                <Tooltip />
                <Legend wrapperStyle={{ color: '#fff' }} />
                <Bar dataKey="orcado" fill="#2563eb" />
                <Bar dataKey="realizado" fill="#0f172a" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-[#10283d] backdrop-blur-xl border border-cyan-400/20 rounded-[28px] shadow-[0_0_30px_rgba(34,211,238,0.08)] p-6 h-[420px]">
            <h2 className="text-2xl font-bold text-cyan-100 mb-5">
              Gestão de Prazo
            </h2>

            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dadosProjeto.prazoData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="etapa" stroke="#cbd5e1" />
                <YAxis stroke="#cbd5e1" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="progresso"
                  stroke="#2563eb"
                  strokeWidth={4}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#10283d] backdrop-blur-xl border border-cyan-400/20 rounded-[28px] shadow-[0_0_30px_rgba(34,211,238,0.08)] p-6 h-[420px]">
          <h2 className="text-2xl font-bold text-cyan-100 mb-5">
            Gestão de Riscos
          </h2>

          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={dadosProjeto.riscoData}
                dataKey="value"
                innerRadius={90}
                outerRadius={130}
                paddingAngle={4}
              >
                {dadosProjeto.riscoData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
