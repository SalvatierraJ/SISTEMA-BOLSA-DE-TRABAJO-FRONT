<template>
  <div>
    <!-- Botón flotante -->
    <button
      @click="isOpen = !isOpen"
      class="fixed bottom-6 right-6 z-50 bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition-colors"
      aria-label="Abrir chatbot"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.77 9.77 0 01-4-.84L3 20l1.36-3.64A7.963 7.963 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    </button>

    <!-- Chat window -->
    <div
      v-if="isOpen"
      class="fixed bottom-20 right-6 w-[350px] h-[480px] bg-white border border-gray-300 rounded-xl shadow-lg z-50 flex flex-col"
    >
      <div class="p-3 bg-red-600 text-white font-semibold rounded-t-xl">Chat Bolsa UTEPSA</div>
      
      <div ref="chatContainer" class="flex-1 p-3 overflow-y-auto space-y-2">
        <div v-for="(msg, i) in messages" :key="i" :class="msg.from === 'user' ? 'text-right' : 'text-left'">
          <div :class="msg.from === 'user' ? 'bg-red-100 text-black ml-auto' : 'bg-gray-200 text-gray-800 mr-auto'" class="px-3 py-2 rounded-lg inline-block max-w-[80%]">
            {{ msg.text }}
          </div>
        </div>
        <!-- Indicador de "pensando" -->
        <div v-if="isThinking" class="text-left">
          <div class="bg-gray-200 text-gray-800 px-3 py-2 rounded-lg inline-block">
            <div class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style="animation-delay: 0ms"></div>
              <div class="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style="animation-delay: 150ms"></div>
              <div class="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style="animation-delay: 300ms"></div>
            </div>
          </div>
        </div>
      </div>

      <form @submit.prevent="sendMessage" class="p-3 border-t flex gap-2">
        <input v-model="input" type="text" placeholder="Escribe tu pregunta..."
          class="flex-1 border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-600" />
        <button type="submit" class="bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700">Enviar</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
const apiUrl = import.meta.env.VITE_API_URL;
const isOpen = ref(false)
const input = ref('')
const messages = ref([])
const isThinking = ref(false)
const chatContainer = ref(null)

const scrollToBottom = () => {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    }
  })
}

const sendMessage = async () => {
  if (!input.value.trim()) return

  // Mostrar mensaje del usuario
  messages.value.push({ text: input.value, from: 'user' })
  scrollToBottom()

  const userMessage = input.value
  input.value = ''
  isThinking.value = true

  try {
    const res = await fetch(`${apiUrl}chatbot`, 
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: userMessage,
        session_id: 'usuario123'
      })
    })

    const data = await res.json()
    const botReply = data.queryResult?.fulfillmentText || 'Lo siento, no entendí eso.'
    messages.value.push({ text: botReply, from: 'bot' })
  } catch (e) {
    messages.value.push({ text: 'Error al conectar con el bot.', from: 'bot' })
  } finally {
    isThinking.value = false
    scrollToBottom()
  }
}
</script>

<style scoped>
button {
  transition: color 0.2s ease;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

.animate-bounce {
  animation: bounce 1s infinite;
}
</style>
