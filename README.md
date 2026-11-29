# 📍 Busca de CEP

App em React que busca o endereço a partir do CEP, usando a API pública do [ViaCEP](https://viacep.com.br). Feito para praticar o `useEffect`: a busca dispara sozinha quando o CEP chega a 8 dígitos.

**[Acessar o app](https://buscador-cep-sable.vercel.app)**

<img src="docs/print.png" alt="Busca do CEP 01310-100 mostrando a Avenida Paulista" width="420">

## Como funciona

- O campo aceita só números (dá para colar `01310-100` com hífen)
- Com 8 dígitos, o `useEffect` chama `https://viacep.com.br/ws/{cep}/json/` com o Axios
- Mostra rua, bairro, cidade e estado, ou avisa quando o CEP não existe ou a conexão falha
- Se o CEP mudar antes da resposta chegar, a resposta antiga é ignorada

## Tecnologias

React 19, Vite, Tailwind CSS 4 e Axios.

## Como rodar

```bash
git clone https://github.com/Rochagx/BuscadorCep.git
cd BuscadorCep
npm install
npm run dev
```

## Autor

Guilherme Rocha — [GitHub](https://github.com/Rochagx) · [LinkedIn](https://www.linkedin.com/in/guilherme-rocha-tech)
