# Battle Map procedural

## Implementação inicial

O menu **Procedural** já gera mapas novos com prévia, seed e parâmetros reaproveitáveis. Os perfis da primeira versão incluem todos os grupos abaixo, com opções próprias para satélite, estação, complexo orbital e nave. A paleta manual coloca peças e áreas retangulares na grade, com seleção, movimento, redimensionamento, rotação e remoção. Rios, margens e outras formas irregulares já aparecem nos mapas procedurais. O traçado livre manual fica para uma próxima etapa.

## Gerador v2

- Em cenários terrestres, o mestre controla a quantidade de tocas, poços, trechos de paredão e ruínas, além da densidade de casas. A colocação respeita terrenos disponíveis, caminhos e clareiras.
- Terreno aberto, variado ou acidentado muda o relevo visual e as curvas de rotas e margens, conforme o cenário.
- **Auto-place elements** escolhe quais objetos entram na geração. Um oásis pode incluir cactos, pedras, palmeiras, juncos e arbustos. Costa, rios, Dezolis e instalações têm opções próprias. A paleta também permite colocar cada peça manualmente.
- A paleta agrupa natureza e geologia, água e costa, construções e acampamentos, tecnologia e relíquias, e superfícies. O catálogo inclui peças como troncos caídos, vitórias-régias, naufrágios, barracas de feira, cápsulas criogênicas e portais.
- **Add a terrain piece** insere peças após a geração. **Erase terrain** apaga a peça no topo da célula. **Select terrain** permite clicar na grade ou localizar pelo nome e coordenadas, inclusive quando duas peças estão sobrepostas. **Undo** restaura a última edição.
- As instalações SEED têm laboratórios ligados por um corredor central. A Era das Maravilhas tem câmaras em losango, anexos e relíquias. Satélites têm núcleo técnico e painéis laterais, estações têm um núcleo com módulos em cruz, complexos orbitais têm hangares gêmeos, e naves têm proa afunilada e áreas de motores na popa.
- O estado de conservação varia entre intacto, desgastado e parcialmente desabado. A prévia de mapas antigos continua usando a v1. Alterar seus parâmetros cria uma prévia com a v2.

## Fluxo do mestre

- Abrir **Procedural** em um menu separado na área do mestre. O editor mantém seus controles de desenho, tokens e combate, e ganha uma paleta de terreno própria.
- Escolher cenário, tamanho da grade, densidade de obstáculos, largura das rotas e quantidade de espaço aberto. Água e estruturas ganham controles específicos quando o cenário usa esses elementos.
- Gerar uma prévia e ajustar os parâmetros antes de salvar. Guardar a seed numérica, os parâmetros e a versão do gerador para reproduzir a geração. Reaproveitar o gerador de números aleatórios em `src/generators/engine.ts` no frontend.
- Editar a prévia ou começar com uma grade vazia. É possível colocar terreno e tokens, desenhar, adicionar paredes, portas e rótulos, calibrar um fundo e preparar a neblina. **Create & open map** salva a prévia com todas as edições em uma única operação.
- Abrir a prévia aprovada como mapa editável. Em uma etapa seguinte, permitir acrescentar terreno a um mapa existente preservando tokens, desenhos manuais, neblina e vínculo com o combate.
- Exibir o terreno na visão do mestre, na visão dos jogadores e na imagem do Discord com a mesma geometria. A neblina continua valendo nas duas saídas para jogadores. O Discord é atualizado quando o mestre clica em **Enviar**.

## Famílias de cenário

| Família                           | Cenários e elementos                                                                                                                                                                |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cidades                           | Ruas, becos, praças, prédios, canais, muros, caixas e barricadas.                                                                                                                   |
| Rotas de Motávia                  | Dunas, cascalheiras, trilhas, pedras, arbustos, árvores, paredões e trincheiras.                                                                                                    |
| Oásis de Motávia                  | Lagoa irregular, águas rasas e profundas, margens úmidas, palmeiras, arbustos e bancos de areia.                                                                                    |
| Dezolis e montanhas               | Neve, gelo, rochas, cavernas, desfiladeiros e passagens estreitas.                                                                                                                  |
| Rios e áreas alagadas             | Rios e riachos com largura ajustável, poças, margens, pontes, vaus e pedras de travessia.                                                                                           |
| Costa, cais e mar aberto          | Praias, falésias, costões rochosos, docas, recifes, bancos de areia e embarcações. A geração pode variar a proporção de água e terra e a largura da faixa rasa junto à margem.      |
| Instalações SEED                  | Laboratórios, salas técnicas, corredores, portas, divisórias, terminais e tanques.                                                                                                  |
| Instalações da Era das Maravilhas | Complexos antigos, ruínas tecnológicas, galerias, câmaras e áreas soterradas. Podem variar entre preservadas, parcialmente desabadas e reativadas.                                  |
| Naves e estruturas orbitais       | Naves, satélites artificiais, estações espaciais e complexos orbitais maiores. Compartimentos, escotilhas, docas, passarelas, módulos técnicos e destroços são peças reutilizáveis. |

SEED e Era das Maravilhas podem compartilhar a geração da planta, com perfis próprios para aparência, tipos de sala e estado de conservação. Em órbita, a escala muda quantos módulos aparecem, como se conectam e quais funções predominam. Um satélite pode ter uma área técnica compacta, uma estação pode ligar vários módulos e um complexo maior pode agrupar setores inteiros. A origem e o cenário físico podem ser combinados, como numa estação orbital da Era das Maravilhas.

## Paleta manual de terreno

| Ferramenta            | Elementos                                                                                                         |
| --------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Colocar em uma célula | Arbustos, pedras, árvores, palmeiras, caixas, destroços e barcos. Peças maiores têm tamanho e rotação ajustáveis. |
| Pintar uma área       | Cascalho, areia, neve, gelo, lama, poças, água rasa e água profunda.                                              |
| Traçar segmentos      | Rios, riachos, costas, paredões, cercas, trincheiras, pontes e cais.                                              |

O mestre pode mover, editar e remover as peças geradas ou colocadas à mão. Barcos e embarcações maiores têm espaço no convés para posicionar tokens na grade. Na primeira versão, a profundidade e outros detalhes táticos são indicações visuais que o mestre interpreta durante o combate.

## Ordem de entrega proposta

1. **Paleta, prévia e geração.** Criar mapas editáveis com perfis próprios. SEED e Era das Maravilhas compartilham a geração de plantas. Naves e estruturas orbitais compartilham o mesmo gerador modular.
2. **Combinar cenários e ampliar ferramentas.** Permitir composições como cidade cortada por rio, base SEED no penhasco e estação orbital da Era das Maravilhas. Acrescentar terreno a mapas existentes e liberar traçado livre de rios, costas e paredões.
3. **Fixar pontos e regenerar trechos.** Reservar entradas, saídas, objetivos e estruturas escolhidas. Gerar rotas entre os pontos definidos pelo mestre e permitir refazer uma região, preservando tokens, pontos fixados e o terreno fora da seleção.

## Ideias para etapas posteriores

- Usar cobertura, terreno difícil, bloqueios e profundidade no cálculo de movimento do medidor.
- Representar correnteza e maré. A primeira aplicação pode ser visual, com regras de movimento numa etapa posterior.
- Conectar níveis, telhados, passarelas, penhascos e conveses por rampas, escadas e pranchas.
