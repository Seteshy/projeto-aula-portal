document.addEventListener('DOMContentLoaded', () => {
    const attachButton = document.getElementById('attach-button');
    const attachMenu = document.getElementById('attach-menu');
    const fileInput = document.getElementById('file-input');
    const emojiButton = document.getElementById('emoji-button');
    const emojiPicker = document.getElementById('emoji-picker');
    const messageInput = document.getElementById('message-input');
    const micButton = document.getElementById('mic-button');
    const sendButton = document.getElementById('send-button');
    const chatMessages = document.getElementById('chat-messages');

    // --- CORREÇÃO DE INICIALIZAÇÃO DOS BOTÕES ---
    // Garante o estado inicial perfeito assim que a página carrega
    function initButtons() {
        sendButton.classList.add('hidden');
        micButton.classList.remove('hidden');
    }
    initButtons();

    // Função utilitária para rolar o chat para a última mensagem
    function scrollToBottom() {
        // Um leve timeout garante que o navegador renderizou o HTML antes de rolar
        setTimeout(() => {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 50);
    }

    // Toggle menu de anexar arquivos
    attachButton.addEventListener('click', (event) => {
        event.stopPropagation();
        attachMenu.classList.toggle('hidden');
        emojiPicker.classList.add('hidden');
    });

    // Delegar cliques nos tipos de arquivo
    attachMenu.addEventListener('click', (event) => {
        const target = event.target.closest('a');
        if (target) {
            event.preventDefault();
            fileInput.click();
            attachMenu.classList.add('hidden');
        }
    });

    // Evento de seleção de arquivo
    fileInput.addEventListener('change', () => {
        if (fileInput.files.length > 0) {
            Array.from(fileInput.files).forEach(file => {
                const messageDiv = document.createElement('div');
                messageDiv.classList.add('flex', 'justify-end', 'w-full'); // Alinhado à direita
                messageDiv.innerHTML = `
                    <div class="bg-purple-600 text-white p-3 rounded-xl rounded-br-none max-w-xs break-words shadow-sm text-sm">
                        Anexo: ${file.name} (${(file.size / 1024).toFixed(2)} KB)
                        ${file.type.startsWith('image/') ? `<br><img src="${URL.createObjectURL(file)}" class="mt-2 rounded-md max-h-48 object-cover w-full">` : ''}
                    </div>
                `;
                // CORRIGIDO: de prepend para append (vai para o fim da fila)
                chatMessages.append(messageDiv);
            });
            fileInput.value = '';
            scrollToBottom();
        }
    });

    // Toggle picker de emojis
    emojiButton.addEventListener('click', (event) => {
        event.stopPropagation();
        emojiPicker.classList.toggle('hidden');
        attachMenu.classList.add('hidden');
    });

    // Inserir emoji no input
    emojiPicker.addEventListener('click', (event) => {
        const target = event.target;
        if (target.tagName === 'SPAN' && target.textContent.length === 1) {
            messageInput.value += target.textContent;
            emojiPicker.classList.add('hidden');
            updateSendMicButtons();
            messageInput.focus(); // Devolve o foco para o campo de texto
        }
    });

    // Fechar menus ao clicar fora
    document.addEventListener('click', (event) => {
        if (!attachButton.contains(event.target) && !attachMenu.contains(event.target)) {
            attachMenu.classList.add('hidden');
        }
        if (!emojiButton.contains(event.target) && !emojiPicker.contains(event.target)) {
            emojiPicker.classList.add('hidden');
        }
    });

    // Lógica para alternar entre microfone e enviar
    messageInput.addEventListener('input', updateSendMicButtons);

    function updateSendMicButtons() {
        if (messageInput.value.trim().length > 0) {
            micButton.classList.add('hidden');
            sendButton.classList.remove('hidden');
        } else {
            micButton.classList.remove('hidden');
            sendButton.classList.add('hidden');
        }
    }

    // Enviar mensagem de texto
    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && messageInput.value.trim().length > 0) {
            sendMessage();
        }
    });

    function sendMessage() {
        const messageText = messageInput.value.trim();
        if (messageText) {
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('flex', 'justify-end', 'w-full'); // Alinhado à direita
            messageDiv.innerHTML = `
                <div class="bg-purple-600 text-white p-3 rounded-xl rounded-br-none max-w-xs break-words shadow-sm text-sm">
                    ${messageText}
                </div>
            `;
            // CORRIGIDO: de prepend para append
            chatMessages.append(messageDiv);
            messageInput.value = '';
            updateSendMicButtons();
            scrollToBottom();
        }
    }

    // Funcionalidade do botão de microfone (gravação de voz)
    micButton.addEventListener('click', () => {
        micButton.classList.add('animate-pulse', 'text-red-500');

        alert('Simulando gravação de voz... (Em um ambiente real, APIs de mídia seriam usadas)');
        setTimeout(() => {
            micButton.classList.remove('animate-pulse', 'text-red-500');
            
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('flex', 'justify-end', 'w-full'); // Alinhado à direita
            messageDiv.innerHTML = `
                <div class="bg-purple-600 text-white p-3 rounded-xl rounded-br-none max-w-xs break-words shadow-sm text-sm flex items-center gap-2">
                    <i class="fas fa-microphone text-purple-200"></i> Mensagem de Voz (0:15)
                </div>
            `;
            // CORRIGIDO: de prepend para append
            chatMessages.append(messageDiv);
            scrollToBottom();
        }, 1500); // Simula gravação rápida para teste
    });

    // Rola para o final na carga inicial do arquivo
    scrollToBottom();
});