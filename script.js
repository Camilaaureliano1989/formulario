const form = document.getElementById('vagaForm');
const limparBtn = document.getElementById('limparBtn');
const mensagem = document.getElementById('mensagem');
const resultados = document.getElementById('resultados');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const modalidade = document.getElementById('modalidade').value;
  const nucleo = document.getElementById('nucleo').value;
  const idade = document.getElementById('idade').value;
  const turno = document.getElementById('turno').value;

  if (!modalidade || !idade) {
    mensagem.textContent = "⚠️ Por favor, preencha ao menos a modalidade e a idade.";
    mensagem.style.color = "red";
    return;
  }

  mensagem.textContent = "✅ Vagas encontradas:";
  mensagem.style.color = "green";

  // Simulação de resultado (poderia vir de um banco de dados)
  resultados.innerHTML = `
    <div class="nucleo">
      <h4>${nucleo || "Arena Aldrovandi"}</h4>
      <p>Modalidade: <strong>${modalidade}</strong></p>
      <p>Turno: <strong>${turno || "Qualquer"}</strong></p>
      <p>Faixa etária: ${idade} anos</p>
      <p>📍 Localização: Indaiatuba - SP</p>
    </div>
  `;
});

limparBtn.addEventListener('click', () => {
  form.reset();
  mensagem.textContent = "";
  resultados.innerHTML = "";
});

