"""Gera a VERSÃO ÚNICA da apresentação: apresentacao.html (abre com dois cliques, sem servidor).

Junta index.html + css/estilo.css + js/*.js num arquivo só. Rodar depois de cada mudança:

    python gerar_versao_unica.py

Regras para os arquivos .js (para a junção funcionar):
- cada import ocupa UMA linha;
- nomes de topo (const, let, function) são ÚNICOS entre os arquivos;
- ao criar um arquivo .js novo, acrescente o nome em ORDEM (quem é usado vem antes de quem usa).
"""
import pathlib
import re

PASTA = pathlib.Path(__file__).resolve().parent
ORDEM = ['estado.js', 'objeto.js', 'camera.js', 'efeitos.js', 'painel.js', 'slides.js', 'main.js']
SAIDA = 'apresentacao.html'

TAG_CSS = '<link rel="stylesheet" href="css/estilo.css">'
TAG_JS = '<script type="module" src="js/main.js"></script>'
IMPORT = re.compile(r"""^\s*import\s.+\sfrom\s+['"]([^'"]+)['"];?\s*$""")


def juntar_js():
    externos, blocos = [], []
    for nome in ORDEM:
        linhas = []
        for linha in (PASTA / 'js' / nome).read_text(encoding='utf-8').splitlines():
            m = IMPORT.match(linha)
            if m:
                if not m.group(1).startswith('.') and linha.strip() not in externos:
                    externos.append(linha.strip())   # import de biblioteca: fica uma vez só, no topo
                continue                              # import local: some (o código já está junto)
            linhas.append(re.sub(r'^export\s+(?=(function|const|let|class|async)\b)', '', linha))
        blocos.append(f'// ===================== {nome} =====================\n' + '\n'.join(linhas))
    return '\n'.join(externos) + '\n\n' + '\n\n'.join(blocos)


def main():
    html = (PASTA / 'index.html').read_text(encoding='utf-8')
    css = (PASTA / 'css' / 'estilo.css').read_text(encoding='utf-8')
    for tag in (TAG_CSS, TAG_JS):
        if tag not in html:
            raise SystemExit(f'Não achei no index.html: {tag}')
    html = html.replace(TAG_CSS, '<style>\n' + css + '\n</style>')
    html = html.replace(TAG_JS, '<script type="module">\n' + juntar_js() + '\n</script>')
    destino = PASTA / SAIDA
    destino.write_text(html, encoding='utf-8')
    print(f'Pronto: {destino.name} ({destino.stat().st_size // 1024} KB)')


if __name__ == '__main__':
    main()
