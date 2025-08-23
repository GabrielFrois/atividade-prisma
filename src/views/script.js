const API = 'http://localhost:3000';

let editando = false;
let editIdPessoa = null;
let editIdCarro = null;

document.querySelectorAll('nav button.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('nav button.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const tab = btn.getAttribute('data-tab');
    document.querySelectorAll('.tab-content').forEach(sec => {
      sec.classList.toggle('active', sec.id === tab);
    });

    if (tab === 'associacoes') {
      carregarSelects();
      listarAssociacoes();
    }
  });
});

document.getElementById('formPessoa').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!nome || !email) {
    alert('Preencha nome e email');
    return;
  }

  await fetch(`${API}/pessoas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, email }),
  });

  alert('Pessoa cadastrada!');
  e.target.reset();
});

document.getElementById('formCarro').addEventListener('submit', async (e) => {
  e.preventDefault();
  const modelo = document.getElementById('modelo').value.trim();
  const marca = document.getElementById('marca').value.trim();
  const ano = Number(document.getElementById('ano').value);

  if (!modelo || !marca || !ano) {
    alert('Preencha todos os campos do carro');
    return;
  }

  await fetch(`${API}/carros`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ modelo, marca, ano }),
  });

  alert('Carro cadastrado!');
  e.target.reset();
});

async function carregarSelects() {
  const pessoasRes = await fetch(`${API}/pessoas`);
  const pessoas = await pessoasRes.json();

  const carrosRes = await fetch(`${API}/carros`);
  const carros = await carrosRes.json();

  const selectPessoa = document.getElementById('selectPessoa');
  const selectCarro = document.getElementById('selectCarro');

  selectPessoa.innerHTML = '<option value="" disabled selected>Selecione uma Pessoa</option>';
  selectCarro.innerHTML = '<option value="" disabled selected>Selecione um Carro</option>';

  pessoas.forEach(p => {
    const option = document.createElement('option');
    option.value = p.idpessoa;
    option.textContent = `${p.nome} (${p.email})`;
    selectPessoa.appendChild(option);
  });

  carros.forEach(c => {
    const option = document.createElement('option');
    option.value = c.idcarro;
    option.textContent = `${c.modelo} - ${c.marca} (${c.ano})`;
    selectCarro.appendChild(option);
  });
}

document.getElementById('formAssociar').addEventListener('submit', async (e) => {
  e.preventDefault();
  const idpessoa = Number(document.getElementById('selectPessoa').value);
  const idcarro = Number(document.getElementById('selectCarro').value);

  if (!idpessoa || !idcarro) {
    alert('Selecione pessoa e carro');
    return;
  }

  if (editando) {
    const res = await fetch(`${API}/associacoes/${editIdPessoa}/${editIdCarro}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idpessoa, idcarro }),
    });

    if (res.ok) {
      alert('Associação atualizada!');
      editando = false;
      editIdPessoa = null;
      editIdCarro = null;
      document.querySelector('#formAssociar button').textContent = 'Associar';
      e.target.reset();
      listarAssociacoes();
    } else {
      alert('Erro ao atualizar associação');
    }

  } else {
    const res = await fetch(`${API}/associacoes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idpessoa, idcarro }),
    });

    if (res.ok) {
      alert('Associação criada!');
      e.target.reset();
      listarAssociacoes();
    } else {
      const err = await res.json();
      alert('Erro: ' + (err.error || 'Não foi possível associar'));
    }
  }
});

function editarAssociacao(idpessoa, idcarro) {
  document.getElementById('selectPessoa').value = idpessoa;
  document.getElementById('selectCarro').value = idcarro;
  document.querySelector('#formAssociar button').textContent = 'Atualizar';
  editando = true;
  editIdPessoa = idpessoa;
  editIdCarro = idcarro;
}

async function excluirAssociacao(idpessoa, idcarro) {
  if (!confirm('Tem certeza que deseja excluir essa associação?')) return;

  await fetch(`${API}/associacoes/${idpessoa}/${idcarro}`, {
    method: 'DELETE',
  });

  listarAssociacoes();
}

async function listarAssociacoes() {
  const res = await fetch(`${API}/associacoes`);
  const associacoes = await res.json();

  const div = document.getElementById('associacoesContainer');
  div.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Pessoa</th>
          <th>Carro</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        ${associacoes.map(a => `
          <tr>
            <td>${a.pessoa.nome}</td>
            <td>${a.carro.modelo} (${a.carro.marca})</td>
            <td>
              <button onclick="editarAssociacao(${a.idpessoa}, ${a.idcarro})">Editar</button>
              <button onclick="excluirAssociacao(${a.idpessoa}, ${a.idcarro})">Excluir</button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}
