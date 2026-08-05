document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. ACOLHIMENTO E SIMULADOR DO PORTAL DE ESCUTA ---
    const listeningForm = document.getElementById("listening-form");
    const responseBox = document.getElementById("response-box");

    if(listeningForm) {
        listeningForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Impede o envio real do formulário
            
            // Opcional: limpa a área de texto
            document.getElementById("feelings").value = "";

            // Mensagem automática acolhedora
            responseBox.innerHTML = `
                <h3><i class="fa-solid fa-heart"></i> Ouvimos você!</h3>
                <p>Obrigado por compartilhar seu desabafo. Guardar os sentimentos só para você pode ser pesado demais. Lembre-se de que nada do que escreveu foi armazenado.</p>
                <p><strong>Próximo passo:</strong> Escolha uma pessoa de confiança (um professor, familiar ou amigo) e converse abertamente sobre isso. Você não está sozinho(a)!</p>
            `;
            
            responseBox.classList.remove("hidden");
        });
    }

    // --- 2. BOTÃO VOLTAR AO TOPO ---
    const btnTop = document.getElementById("btn-back-to-top");

    window.onscroll = () => {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            btnTop.style.display = "block";
        } else {
            btnTop.style.display = "none";
        }
    };

    btnTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // --- 3. ACESSIBILIDADE: FONTE ---
    let currentFontSize = 16;
    const fontIncreaseBtn = document.getElementById("btn-font-increase");
    const fontDecreaseBtn = document.getElementById("btn-font-decrease");

    fontIncreaseBtn.addEventListener("click", () => {
        if(currentFontSize < 22) {
            currentFontSize += 2;
            document.documentElement.style.setProperty('--font-base', `${currentFontSize}px`);
        }
    });

    fontDecreaseBtn.addEventListener("click", () => {
        if(currentFontSize > 12) {
            currentFontSize -= 2;
            document.documentElement.style.setProperty('--font-base', `${currentFontSize}px`);
        }
    });

    // --- 4. ALTERNAR MODO ESCURO E CONTRASTE ---
    const btnTheme = document.getElementById("btn-theme");
    const btnContrast = document.getElementById("btn-contrast");

    btnTheme.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        document.body.classList.remove("high-contrast");
    });

    btnContrast.addEventListener("click", () => {
        document.body.classList.toggle("high-contrast");
        document.body.classList.remove("dark-mode");
    });
});

// --- 5. SIMULADOR DE DECISÕES (REMPLAÇO DO QUIZ) ---
function showScenario(id) {
    const display = document.getElementById("scenario-display");
    let content = "";

    switch(id) {
        case 1:
            content = `
                <h4>Cenário: Ofensas em Jogos Online</h4>
                <p><strong>O que fazer:</strong> Não responda no mesmo tom. Utilize as ferramentas do próprio jogo para mutar e denunciar o usuário. Caso as ofensas persistam, tire um print screen como evidência.</p>
            `;
            break;
        case 2:
            content = `
                <h4>Cenário: Fotos ou Mensagens Vazadas de Colegas</h4>
                <p><strong>O que fazer:</strong> Não repasse ou compartilhe o conteúdo. Ao compartilhar, você se torna cúmplice do Cyberbullying. Apague a mídia e alerte um adulto ou pedagogo na escola para ajudar a vítima.</p>
            `;
            break;
        case 3:
            content = `
                <h4>Cenário: Perfil Falso ou Perseguição nas Redes</h4>
                <p><strong>O que fazer:</strong> Bloqueie a conta imediatamente. Configure as opções de privacidade das suas redes sociais para permitir apenas amigos. Avise seus pais ou responsáveis sobre a situação.</p>
            `;
            break;
        default:
            content = "<p>Selecione um cenário para aprender.</p>";
    }

    display.innerHTML = content;
}