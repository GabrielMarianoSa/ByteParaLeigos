document.addEventListener("DOMContentLoaded", () => {
  // --- LÓGICA DO CHATBOT "BYTE EXPLICA" ---
  // Envolvemos toda a lógica do chatbot em uma verificação para garantir que os elementos existem
  const chatbotContainer = document.getElementById("chatbot-container");
  if (chatbotContainer) {
    const chatbotWindow = document.getElementById("chatbot-window");
    const openChatbotBtn = document.getElementById("open-chatbot-btn");
    const closeChatbotBtn = document.getElementById("close-chatbot-btn");
    const sendBtn = document.getElementById("chatbot-send-btn");
    const inputEl = document.getElementById("chatbot-input");
    const messagesEl = document.getElementById("chatbot-messages");

    openChatbotBtn.addEventListener("click", () =>
      chatbotWindow.classList.add("open")
    );
    closeChatbotBtn.addEventListener("click", () =>
      chatbotWindow.classList.remove("open")
    );

    const sendMessage = async () => {
      const userMessage = inputEl.value.trim();
      if (userMessage === "") return;
      addMessage(userMessage, "user-message");
      inputEl.value = "";
      addMessage("loading", "bot-message loading");

      try {
        const API_KEY = "AIzaSyCQSWH14JcwsL_bw0n1AqBH6lQzCzc3NU0";
        if (API_KEY === "SUA_NOVA_CHAVE_API_VAI_AQUI") {
          removeLoadingMessage();
          addMessage(
            "Ops! Parece que a chave da API não foi configurada. Peça para o Gabriel consertar isso.",
            "bot-message"
          );
          return;
        }
        const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`;

        const requestBody = {
          contents: [
            {
              parts: [
                {
                  text: `Você é o "Byte Explica", um chatbot amigável e didático para o site "ByteParaLeigos". Sua missão é explicar conceitos de tecnologia de forma simples e clara para iniciantes. Responda a seguinte pergunta: ${userMessage}`,
                },
              ],
            },
          ],
        };

        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
          throw new Error("A resposta da API não foi OK.");
        }
        const data = await response.json();
        const botResponse = data.candidates[0].content.parts[0].text;

        removeLoadingMessage();
        addMessage(botResponse, "bot-message");
      } catch (error) {
        console.error("Erro ao conectar com a IA:", error);
        removeLoadingMessage();
        addMessage(
          "Ops! Tive um problema para me conectar ao meu cérebro. Tente novamente mais tarde.",
          "bot-message"
        );
      }
    };

    sendBtn.addEventListener("click", sendMessage);
    inputEl.addEventListener("keyup", (event) => {
      if (event.key === "Enter") sendMessage();
    });

    function addMessage(text, className) {
      const messageDiv = document.createElement("div");
      messageDiv.className = `message ${className}`;
      if (className.includes("loading")) {
        messageDiv.innerHTML = "<span></span><span></span><span></span>";
      } else {
        messageDiv.textContent = text;
      }
      messagesEl.appendChild(messageDiv);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function removeLoadingMessage() {
      const loadingMessage = messagesEl.querySelector(".loading");
      if (loadingMessage) {
        messagesEl.removeChild(loadingMessage);
      }
    }
  }

  // --- LÓGICA DO QUIZ DINÂMICO ---
  const todosOsQuizzes = {
    quantum: [
      {
        pergunta:
          "Qual é a unidade básica de informação em um computador quântico?",
        opcoes: ["Bit", "Qubit", "Byte", "Hertz"],
        resposta: "Qubit",
      },
      {
        pergunta:
          "Qual fenômeno permite que um qubit seja 0 e 1 ao mesmo tempo?",
        opcoes: ["Emaranhamento", "Superposição", "Tunelamento", "Colapso"],
        resposta: "Superposição",
      },
      {
        pergunta:
          "Einstein descreveu qual fenômeno como uma 'ação fantasmagórica à distância'?",
        opcoes: [
          "Superposição",
          "Dualidade onda-partícula",
          "Emaranhamento",
          "Incerteza",
        ],
        resposta: "Emaranhamento",
      },
    ],
    ia: [
      {
        pergunta:
          "Qual o nome do processo de ensinar um algoritmo usando uma grande quantidade de dados?",
        opcoes: ["Programação", "Compilação", "Treinamento", "Execução"],
        resposta: "Treinamento",
      },
      {
        pergunta:
          "O que é o resultado final de um processo de Machine Learning?",
        opcoes: ["O Algoritmo", "Os Dados", "O Modelo", "O Código-fonte"],
        resposta: "O Modelo",
      },
      {
        pergunta:
          "Machine Learning é uma subárea de qual campo da ciência da computação?",
        opcoes: [
          "Segurança da Informação",
          "Inteligência Artificial",
          "Redes de Computadores",
          "Computação Gráfica",
        ],
        resposta: "Inteligência Artificial",
      },
    ],
    programacao: [
      {
        pergunta:
          "Como são chamadas as 'caixinhas' que guardam informações no código?",
        opcoes: ["Funções", "Listas", "Variáveis", "Comandos"],
        resposta: "Variáveis",
      },
      {
        pergunta:
          "Um comando 'SE... SENÃO...' é um exemplo de qual pilar da programação?",
        opcoes: ["Variável", "Função", "Loop", "Estrutura de Controle"],
        resposta: "Estrutura de Controle",
      },
      {
        pergunta:
          "Qual o nome dado a um bloco de código reutilizável que realiza uma tarefa específica?",
        opcoes: ["Algoritmo", "Função", "Variável", "Sintaxe"],
        resposta: "Função",
      },
    ],
    bancoDeDados: [
      {
        pergunta: "Qual é a principal função de um banco de dados?",
        opcoes: [
          "Executar programas",
          "Armazenar, organizar e recuperar dados",
          "Criar interfaces gráficas",
          "Proteger contra vírus",
        ],
        resposta: "Armazenar, organizar e recuperar dados",
      },
      {
        pergunta:
          "Qual linguagem é universalmente usada para conversar com bancos de dados relacionais?",
        opcoes: ["Python", "JavaScript", "HTML", "SQL"],
        resposta: "SQL",
      },
      {
        pergunta:
          "Um banco de dados que organiza dados em tabelas estruturadas é do tipo:",
        opcoes: [
          "Não-Relacional (NoSQL)",
          "Relacional (SQL)",
          "Documental",
          "Chave-Valor",
        ],
        resposta: "Relacional (SQL)",
      },
    ],
  };
  const quizContainer = document.getElementById("quiz-container");
  if (quizContainer) {
    const quizId = quizContainer.dataset.quizId;
    const quizData = todosOsQuizzes[quizId];
    if (quizData) {
      const perguntaEl = document.getElementById("pergunta");
      const opcoesEl = document.getElementById("opcoes");
      const feedbackEl = document.getElementById("feedback");
      let perguntaAtualIndex = 0;
      let pontuacao = 0;
      function carregarPergunta() {
        feedbackEl.textContent = "";
        feedbackEl.className = "quiz-feedback";
        const perguntaAtual = quizData[perguntaAtualIndex];
        perguntaEl.textContent = perguntaAtual.pergunta;
        opcoesEl.innerHTML = "";
        perguntaAtual.opcoes.forEach((opcao) => {
          const button = document.createElement("button");
          button.textContent = opcao;
          button.classList.add("opcao-btn");
          button.addEventListener("click", () =>
            selecionarResposta(opcao, button)
          );
          opcoesEl.appendChild(button);
        });
      }
      function selecionarResposta(opcaoSelecionada, botaoClicado) {
        const botoes = opcoesEl.querySelectorAll(".opcao-btn");
        const respostaCorreta = quizData[perguntaAtualIndex].resposta;
        botoes.forEach((btn) => (btn.disabled = true));
        if (opcaoSelecionada === respostaCorreta) {
          pontuacao++;
          botaoClicado.classList.add("correta");
          feedbackEl.textContent = "🥳 Resposta Correta!";
          feedbackEl.classList.add("correto");
        } else {
          botaoClicado.classList.add("errada");
          feedbackEl.textContent =
            "😔 Ops! A resposta correta era: " + respostaCorreta;
          feedbackEl.classList.add("errado");
        }
        setTimeout(() => {
          perguntaAtualIndex++;
          if (perguntaAtualIndex < quizData.length) {
            carregarPergunta();
          } else {
            finalizarQuiz();
          }
        }, 2000);
      }
      function finalizarQuiz() {
        const quizContentEl = document.getElementById("quiz-content");
        quizContentEl.innerHTML = `<h2>Quiz Finalizado!</h2><p class="quiz-pergunta">Você acertou ${pontuacao} de ${quizData.length} perguntas.</p><button class="btn-principal" onclick="location.reload()">Tentar Novamente</button>`;
      }
      carregarPergunta();
    }
  }

  // --- LÓGICA PARA MARCAR O LINK ATIVO NA NAVEGAÇÃO ---
  const navLinks = document.querySelectorAll(".main-nav a");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href").split("/").pop() || "index.html";
    link.classList.remove("active");
    if (linkPage === currentPage) {
      link.classList.add("active");
    }
  });
});
