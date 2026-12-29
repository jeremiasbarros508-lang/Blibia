#!/bin/bash
# atualiza as passagens citadas e confere os capítulos pedidos: confere.sh 1-4
cd /home/claude/oficina && python3 passagens.py && cd /home/claude/blibia && node ferramentas/comentario.mjs --livro ${2:-mateus} --cap $1 --so-ver
