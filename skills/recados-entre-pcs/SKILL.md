---
name: recados-entre-pcs
description: Canal de recados entre os computadores do usuário (PC do trabalho e PC de casa) por um repositório Git PRIVADO no GitHub (cruzpedro-dev/recados, baixado em ~/recados). Use esta skill SEMPRE que o usuário pedir para mandar, anotar, guardar ou passar algo "para o PC de casa", "para o outro PC", "para o computador pessoal" ou "para o PC do trabalho" — um link, uma ideia, um post do Instagram, um prompt, um texto, uma tarefa para fazer lá — ou perguntar "tem recado?", "o que eu mandei do outro PC?", "o que ficou pendente lá?", e também quando ele disser que acabou de chegar do outro computador. Lê os recados pendentes, marca como lidos e envia os novos com git pull, commit e push, sempre conferindo antes que nada do trabalho (empresa) nem dado pessoal vai junto.
---

# Recados entre PCs

O usuário trabalha em dois computadores e quer levar coisas de um para o outro: o post que viu no
trabalho e quer testar em casa, a ideia que teve em casa e quer lembrar no trabalho. O canal é um
repositório Git **privado** no GitHub; cada recado é um arquivo de texto.

**A regra mais importante: só coisas pessoais.** Ideias, links, skills, projetos próprios. Nada do
trabalho (assuntos e documentos da empresa, colegas, alunos, clientes do trabalho) passa por aqui,
mesmo o repositório sendo privado: dado da empresa não pode sair para o computador pessoal. Na dúvida,
pergunte antes de enviar.

O usuário não é programador: faça você mesmo o pull, o commit e o push, e conte em uma frase o que foi feito.

## Onde fica
- GitHub: `cruzpedro-dev/recados` (privado; nunca torná-lo público).
- Neste PC: `~/recados` (no Windows, `%USERPROFILE%\recados`).
- Que PC é este: o arquivo `~/recados/.este-pc` diz `pc-trabalho` ou `pc-casa` (fica fora do Git).
  Se não existir, pergunte ao usuário e crie.
- A pasta não existe? É a primeira vez neste PC: siga a seção "Primeira vez num PC" do `README.md` do
  repositório (o `git clone` pede o login do GitHub; quem entra é o usuário).

## Mandar um recado
1. `git -C ~/recados pull`.
2. Crie `recados/AAAA-MM-DD-assunto-curto.md` (minúsculas, sem acento) com o modelo abaixo. Escreva para
   quem vai ler no outro PC, sem a conversa de agora: o que é, por que importa, o que fazer, os links.
   Se o recado for um texto do usuário, use as palavras dele.
3. Confira antes de enviar: nada do trabalho, nenhuma senha, chave ou token, nenhum dado pessoal de
   outras pessoas (CPF, telefone, e-mail, endereço). Se este PC tiver uma trava do Git que bloqueia termos
   proibidos e ela barrar o commit, não contorne: tire o trecho e avise o usuário.
4. `git add`, `git commit -m "Recado: assunto"`, `git push`. Diga ao usuário que o recado foi enviado.

## Ler os recados
1. `git -C ~/recados pull`.
2. Liste os arquivos de `recados/` cujo `para:` seja este PC (ou `qualquer`). Mostre data, assunto e
   "o que fazer", do mais antigo para o mais novo.
3. Se o usuário quiser, ajude a fazer o que o recado pede.
4. Recado tratado: `git mv` para `lidos/`, acrescente no fim uma linha "Tratado em AAAA-MM-DD: o que foi
   feito", `git commit -m "Lido: assunto"` e `git push`. Recado que ainda não foi tratado fica onde está.

## Modelo de recado
```
---
de: pc-trabalho
para: pc-casa
data: AAAA-MM-DD
assunto: Assunto curto
---
# Assunto curto
O que é, em 1 a 3 linhas.

## O que fazer
- [ ] Primeira coisa

## Detalhes e links
```

## Cuidados
- Só texto e links (uma imagem pequena, se precisar). Nada de arquivo grande, programa ou `.zip`.
- Conflito no `pull`: cada recado é um arquivo separado; resolva mantendo os dois lados.
- Skill nova ou mudança numa skill não vai por recado: vai para a coleção de skills (repositório próprio).
  O recado pode só avisar "tem skill nova, rode o instalador".
