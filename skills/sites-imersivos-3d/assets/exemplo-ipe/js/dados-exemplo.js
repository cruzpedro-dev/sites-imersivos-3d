// =====================================================================
// TODOS os números do site ficam aqui.
// São FICTÍCIOS (o "Viveiro Exemplo" não existe), só para o teste visual.
// Para trocar um número, mude aqui e rode: python gerar_versao_unica.py
//
// grafico.tipo: 'barras' | 'rosca' | 'linha'
// =====================================================================
export const DADOS = [
  {
    nome: 'Mudas', numero: 12480, unidade: 'mudas plantadas',
    texto: 'Mudas plantadas no ano, por espécie nativa.',
    grafico: { tipo: 'barras', itens: [['Ipê', 3120], ['Jatobá', 1680], ['Aroeira', 1940], ['Pau-brasil', 1380], ['Jacarandá', 1250], ['Quaresmeira', 900], ['Outras', 2210]] }
  },
  {
    nome: 'Áreas', numero: 146, unidade: 'áreas reflorestadas',
    texto: 'Onde as mudas foram plantadas: cidade ou campo.',
    grafico: { tipo: 'rosca', itens: [['Urbanas', 92], ['Rurais', 54]] }
  },
  {
    nome: 'Saúde', numero: 87, sufixo: '%', unidade: 'das mudas vingaram',
    texto: 'Mudas vivas e saudáveis, mês a mês.',
    grafico: { tipo: 'linha', itens: [['fev', 91], ['mar', 89], ['abr', 86], ['mai', 84], ['jun', 88], ['jul', 85], ['ago', 87], ['set', 86], ['out', 88], ['nov', 89]] }
  },
  {
    nome: 'Avaliações', numero: 4.6, casas: 1, unidade: 'nota média dos voluntários',
    texto: 'O que os voluntários acharam dos mutirões (nota de 1 a 5).',
    grafico: { tipo: 'barras', itens: [['nota 1', 12], ['nota 2', 28], ['nota 3', 96], ['nota 4', 402], ['nota 5', 688]] }
  },
  {
    nome: 'Voluntários', numero: 118, unidade: 'voluntários ativos',
    texto: 'Em quantos mutirões cada voluntário participou no ano.',
    grafico: { tipo: 'barras', itens: [['1 mutirão', 46], ['2', 38], ['3', 21], ['4 ou mais', 13]] }
  }
];
