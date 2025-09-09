// Código didático e totalmente comentado
// Objetivo: validar o formulário, pré-visualizar imagem e exibir modais de sucesso/erro.
// Não há backend: vamos simular um 'cadastro' usando localStorage para fins de demonstração.

const form = document.getElementById('login-form')
const errorMsg = document.getElementById('error-msg')

const modal = document.getElementById('modal')
const modalTitle = document.getElementById('modal-title')
const modalBody = document.getElementById('modal-body')
const closeModalBtn = document.getElementById('close-modal')



// ------- Submissão do formulário -------
form.addEventListener('submit', (e) => {
  e.preventDefault() // evita recarregar a página
  clearError()

  // Coletar valores
  const name = document.getElementById('name').value.trim()
  const species = document.getElementById('species').value
  const age = Number(document.getElementById('age').value)
  const notes = document.getElementById('notes').value.trim()
  const file = photoInput.files?.[0]

  // Validações de aula (mínimas)
  if (!name) return showProblemModal('Informe o nome do pet.')
  if (!species) return showProblemModal('Selecione a espécie.')
  if (!(age >= 0 && age <= 40)) return showProblemModal('Idade deve estar entre 0 e 40.')
  if (!file) return showProblemModal('Envie uma foto do pet.')

  // Simular operação assíncrona (como se chamasse uma API)
  // para demonstrar UX de carregamento e teste cypress com 'espera'.
  setTimeout(() => {
    try {
      // Converter a imagem em Base64 (já carregada no preview) para salvar no localStorage
      const pet = {
        id: crypto.getRandomValues(new Uint32Array(1))[0],
        name, species, age, notes,
        photoDataUrl: previewImg.src
      }

      // Salvar no localStorage (lista de pets)
      const current = JSON.parse(localStorage.getItem('pets') || '[]')
      current.push(pet)
      localStorage.setItem('pets', JSON.stringify(current))

      // Reset do formulário
      form.reset()
      previewImg.style.display = 'none'

      // Mostrar modal de sucesso
      showSuccessModal(`Pet "${name}" cadastrado com sucesso!`)
    } catch (err) {
      // Qualquer erro inesperado mostra modal de problema
      showProblemModal('Não foi possível salvar o pet. Tente novamente.')
    }
  }, 400) // 400ms apenas para fins didáticos
})

// ------- Utilidades -------
function showError(msg) {
  errorMsg.textContent = msg
}

function clearError() {
  errorMsg.textContent = ''
}

// Exibe modal genérico
function openModal(title, body) {
  modalTitle.textContent = title
  modalBody.textContent = body
  modal.classList.add('open')
  modal.setAttribute('aria-hidden', 'false')
}

// Modal de sucesso
function showSuccessModal(msg) {
  openModal('Sucesso!', msg)
}

// Modal de problema (erros do usuário)
function showProblemModal(msg) {
  openModal('Problema no cadastro', msg)
}

// Fechar modal
closeModalBtn.addEventListener('click', () => {
  modal.classList.remove('open')
  modal.setAttribute('aria-hidden', 'true')
})
