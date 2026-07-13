# ♠️ Scrum Poker Coorporativo (Tempo Real)

Uma aplicação autohospedada e de alta performance para estimativas de tarefas em times ágeis. Este projeto foi desenvolvido para eliminar as restrições de ferramentas gratuitas de mercado, oferecendo salas ilimitadas, histórico persistente por sessão, destaques automáticos de divergências e controle total centralizado para o Scrum Master.

---

## 🏗️ Arquitetura do Sistema

O ecossistema é dividido em duas aplicações independentes:

- **Backend (NestJS):** Gerenciador de estado em memória estruturado através de WebSockets (`Socket.io`). Centraliza as regras de negócio, esconde payloads de votos parciais por segurança e controla o ciclo de vida das salas de forma reativa.
- **Frontend (Next.js + Tailwind CSS):** Interface de usuário client-side reativa rodando em cima do **Antigravity** para componentização e gerenciamento de estados locais previsíveis e isolados.

---

## 👑 Regras de Negócio & Papéis de Usuários

A aplicação possui três papéis fundamentais determinados no momento da entrada na sala:

1.  **Scrum Master (Criador da Sala):**
    - Entra automaticamente no modo espectador (não vota).
    - Detém privilégios exclusivos de controle.
    - É o único capaz de ditar a chave/título da tarefa atual.
    - Controla as fases do jogo através dos gatilhos: **Liberar Votação**, **Revelar Cartas** e **Limpar Votos**.
    - Possui autonomia total para ajustar o valor da pontuação final em formato de texto livre antes de arquivá-la no histórico.
2.  **Desenvolvedor (Participante):**
    - Participa ativamente enviando estimativas baseadas em um deck de Fibonacci.
    - Possui o deck de cartas bloqueado até que o Scrum Master dê início oficial à votação da tarefa ativa.
3.  **Espectador Padrão (Ex: PO / Stakeholder):**
    - Acompanha a sala em tempo real, visualiza os status de andamento e as estimativas finais, mas não envia votos e não afeta as médias matemáticas da rodada.

---

## 🔄 Fluxo e Ciclo de Vida da Votação (Eventos WS)

Toda a sincronização em tempo real trafega por pacotes WebSocket utilizando o protocolo abaixo:

1.  **`joinRoom`**: O usuário se conecta e informa `roomId`, `name` e `isSpectator`. Se a sala não existir, o servidor a cria e concede o status de criador (`creatorId`) ao primeiro a se conectar.
2.  **`updateTaskTitle`**: O Scrum Master atualiza o nome/chave da issue. O backend replica instantaneamente o texto digitado para o painel de todos os conectados.
3.  **`startVoting`**: O Scrum Master destrava o deck de cartas. O backend atualiza a flag `votingStarted: true` e limpa estados residuais.
4.  **`castVote`**: O desenvolvedor escolhe uma carta.
    - _Segurança:_ Enquanto as cartas não forem reveladas, o backend mascara o valor real do voto, enviando para a rede apenas um booleano `hasVoted: true` para impedir que outros visualizem o voto inspecionando a aba _Network_.
5.  **`revealVotes`**: O Scrum Master encerra as apostas. O backend altera `showVotes: true` e distribui os valores reais dos votos de todos os jogadores para a sala.
6.  **`archiveTask`**: O Scrum Master insere a pontuação final acordada. O backend cria uma entrada no histórico, limpa a tarefa atual, zera os votos e tranca novamente o deck dos desenvolvedores, reiniciando o ciclo de forma limpa.

---

## 📊 Inteligência de Dados & Facilitação Ágil (Fase de Revelação)

Assim que o evento de revelação é disparado, o sistema executa automaticamente computações no cliente para acelerar as reuniões:

- **Estatísticas:** Cálculo automático de Média aritmética e Mediana matemática dos votos (desconsiderando caracteres especiais como `?` ou `☕`).
- **Detecção de Consenso:** Compara todos os votos ativos. Caso todos coincidam, exibe uma notificação de sucesso e sugere o valor de consenso.
- **Highlight de Divergências (Extremos):** Caso haja disparidade nos votos, o sistema identifica instantaneamente quem foi o **menor pontuador** e o **maior pontuador**, aplicando bordas de destaque vibrantes em vermelho e ciano nos respectivos cards dos participantes. Isso serve como guia visual para que o Scrum Master dê a palavra aos extremos para defenderem seus pontos de vista.

---

## 🛠️ Contrato de Interface da Sala (`FormattedRoom`)

O payload compartilhado em tempo real entre o Gateway do NestJS e os componentes do Frontend segue a seguinte tipagem estrita do TypeScript:

```typescript
export interface HistoryTask {
  id: string
  title: string
  finalScore: string
  votedAt: string
}

export interface FormattedUser {
  id: string
  name: string
  isSpectator: boolean
  hasVoted: boolean
  vote: string | null // Nulo se showVotes for false (Máscara de Segurança)
}

export interface FormattedRoom {
  id: string
  name: string
  creatorId: string // socket.id do Scrum Master
  showVotes: boolean
  votingStarted: boolean
  currentTaskTitle: string
  users: FormattedUser[]
  history: HistoryTask[]
}
```
