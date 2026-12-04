# Sistema ANA — mobile · Titânio

Proposta de interface **para celular, tablet e computador** do assistente de IA do TJMA. Uma das versões
mobile, cada uma com esqueleto, tipografia, cores e cena 3D próprios, em repositórios separados.

- Site: https://quindell777.github.io/tjma-ana-mobile-titanio/
- Esqueleto: mostrador de relógio em 3D com o número do dia, índice de quatro linhas, cápsula de titânio e índice das ferramentas em tela cheia
- Visual: Inter Tight fina + Cormorant Garamond itálico · titânio escovado, grafite e um ponteiro cobre · filetes de 0,5px
- Código da versão: `src/mobile/m6-titanio` · cena 3D: `src/mobile/scenes/TitaniumScene.tsx`

Todas as ferramentas têm tela própria e funcionam localmente: Assistente, Minutadora, Multi-Agent,
Synapses, Analisador em Lotes, Anonimizações, Meus prompts, Prompts do TJMA, Painel de indicadores,
Alertas, Credenciais e Meu status.

```bash
npm install
npm run dev
```

O login é fictício (qualquer usuário e senha) e o Assistente responde sempre "Teste concluído.".
No computador, o app aparece numa coluna de celular centralizada.

A partir de 768px de largura (tablet e computador) a versão troca o esqueleto de celular por abas no topo,
menu de ferramentas em colunas e layouts largos (conversa com painéis laterais, índice fixo nas ferramentas).
