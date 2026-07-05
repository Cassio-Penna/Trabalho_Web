const form = document.getElementById('formFuncionario');
const btnSalvar = document.getElementById('btnSalvar');
const btnLimpar = document.getElementById('btnLimpar');
const div_m = document.getElementById('mensagem');
const corpoTabela = document.getElementById('corpoTabela');

function m_mensagem(texto) {
  div_m.textContent = texto;
  div_m.classList.add('ativa');
}

function limpar_m() {
  div_m.textContent = '';
  div_m.classList.remove('ativa');
}

function limparForms() {
  form.reset();
  document.querySelectorAll('.campo.erro').forEach(campo => campo.classList.remove('erro'));
}

function atualizarCampo(campo) {
  const input = campo.querySelector('input, select');
  if (!input) return;

  const valor = input.type === 'date' ? input.value : input.value.trim();
  campo.classList.toggle('erro', !valor);
}

function validarCamp() {
  document.querySelectorAll('.campo').forEach(campo => atualizarCampo(campo));
  return document.querySelectorAll('.campo.erro').length == 0;
}

document.querySelectorAll('.campo input, .campo select').forEach(elemento => {
  elemento.addEventListener('input', () => atualizarCampo(elemento.closest('.campo')));
  elemento.addEventListener('change', () => atualizarCampo(elemento.closest('.campo')));
  elemento.addEventListener('blur', () => atualizarCampo(elemento.closest('.campo')));
});

btnSalvar.addEventListener('click', function () {
  const nomeFuncionario = document.getElementById('nomeFuncionario').value.trim();
  const funcao = document.getElementById('funcao').value.trim();
  const cargaHoraria = document.getElementById('cargaHoraria').value.trim();
  const emailFuncionario = document.getElementById('emailFuncionario').value.trim();
  const tel = document.getElementById('tel').value;
  const nascimento = document.getElementById('nascimento').value;
  const franquia = document.getElementById('Franquia').value;
  const chefe = document.getElementById('chefe').value.trim();

  if (!validarCamp()) {
    m_mensagem('Preencha todos os campos antes de salvar.');
    return;
  }

  const [ano, mes, dia] = nascimento.split('-');
  const dataFormatada = `${dia}/${mes}/${ano}`;
  const novaLinha = document.createElement('tr');

  novaLinha.innerHTML = `
    <td>${nomeFuncionario}</td>
    <td>${funcao}</td>
    <td>${cargaHoraria}h</td>
    <td>${emailFuncionario}</td>
    <td>${tel}</td>
    <td>${dataFormatada}</td>
    <td>${franquia}</td>
    <td>${chefe}</td>
  `;

  corpoTabela.appendChild(novaLinha);

  limparForms();
});

btnLimpar.addEventListener('click', function () {
  limparForms();
});
