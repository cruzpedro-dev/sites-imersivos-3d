# Como adicionar uma skill nova

O jeito mais fácil é pedir ao Claude, dentro desta pasta:

> *"Cria uma skill de login nesta coleção, seguindo o COMO-ADICIONAR-SKILL.md."*

Ele faz os passos abaixo. Se quiser fazer à mão, é isto:

## Os passos
1. **Copie a pasta `modelo-de-skill/`** para `skills/<nome-da-skill>/`. O nome vai em minúsculas, sem
   acento e com hífen entre as palavras (ex.: `login-seguro`). O nome da pasta é igual ao `name:` do
   `SKILL.md`.
2. **Preencha o `SKILL.md`.**
   - A `description` é o que faz o Claude chamar a skill na hora certa. Diga o que ela faz **e quando
     usar**, com as palavras que você usaria no pedido. É melhor sobrar gatilho do que faltar.
   - O texto principal é curto: para que serve, o fluxo, as regras e um mapa dos arquivos.
3. **Guias longos vão em `references/`**, um assunto por arquivo; o `SKILL.md` diz quando ler cada um.
   Arquivos para copiar (kits, modelos) vão em `assets/`, só se houver.
4. **Uma skill é um tema.** Se o assunto já cabe numa skill que existe, acrescente lá em vez de criar
   outra. Para ligar skills, cite pelo nome (ex.: "antes de publicar, use a skill `seguranca-web`").
5. **Acrescente uma linha na tabela do `README.md`.**
6. **Instale e teste** num pedido real (veja abaixo).
7. **Antes do commit**, confira que não há nada de trabalho nem dado pessoal. O repositório é público.

## Agente novo
É um arquivo `.md` em `agentes/` (veja `agentes/criador-de-sites-imersivos.md`). As skills que ele usa
ficam listadas em `skills:` no topo do arquivo.

## Instalar ou atualizar num PC
Primeira vez:
```
git clone https://github.com/cruzpedro-dev/skills-para-ia.git
cd skills-para-ia
```
Depois, e sempre que houver novidade (`git pull` antes):
- **Windows (PowerShell):** `powershell -ExecutionPolicy Bypass -File .\instalar.ps1`
- **macOS, Linux ou Git Bash:** `bash instalar.sh`

O instalador copia todas as skills para `~/.claude/skills` e todos os agentes para `~/.claude/agents`.
Uma skill instalada que tenha o arquivo `.copia-local` dentro não é substituída: é uma versão adaptada só
daquele computador. Depois de instalar, abra uma conversa nova no Claude Code.
