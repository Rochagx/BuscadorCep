import { useState, useEffect } from "react";
import axios from "axios";

const VAZIO = { logradouro: "", bairro: "", localidade: "", uf: "" };

export default function BuscarCep() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState(VAZIO);
  // "inicio" | "carregando" | "ok" | "naoEncontrado" | "erro"
  const [status, setStatus] = useState("inicio");

  useEffect(() => {
    if (cep.length !== 8) {
      setEndereco(VAZIO);
      setStatus("inicio");
      return;
    }

    // Ignora a resposta se o CEP mudar antes dela chegar
    let ignorar = false;
    setStatus("carregando");

    axios
      .get(`https://viacep.com.br/ws/${cep}/json/`)
      .then((response) => {
        if (ignorar) return;
        // O ViaCEP responde { erro: true } quando o CEP não existe
        if (response.data.erro) {
          setEndereco(VAZIO);
          setStatus("naoEncontrado");
          return;
        }
        setEndereco(response.data);
        setStatus("ok");
      })
      .catch(() => {
        if (ignorar) return;
        setEndereco(VAZIO);
        setStatus("erro");
      });

    return () => {
      ignorar = true;
    };
  }, [cep]);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 px-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Buscar Endereço por CEP
        </h2>

        <label htmlFor="cep" className="sr-only">CEP</label>
        <input
          id="cep"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          placeholder="Digite seu CEP (8 dígitos)"
          value={cep}
          maxLength={8}
          // Aceita só números (também ao colar algo como "01310-100")
          onChange={(e) => setCep(e.target.value.replace(/\D/g, "").slice(0, 8))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-center mb-4"
        />

        <div aria-live="polite">
          {status === "carregando" && <p className="text-center text-gray-500">Buscando…</p>}

          {status === "naoEncontrado" && (
            <p className="text-center text-red-600">CEP não encontrado. Confira os números.</p>
          )}

          {status === "erro" && (
            <p className="text-center text-red-600">Não foi possível buscar agora. Verifique sua conexão.</p>
          )}

          {status === "ok" && (
            <>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Informações do Endereço
              </h3>
              <ul className="space-y-1 text-gray-600">
                <li><strong>Rua:</strong> {endereco.logradouro || "Não informado"}</li>
                <li><strong>Bairro:</strong> {endereco.bairro || "Não informado"}</li>
                <li><strong>Cidade:</strong> {endereco.localidade}</li>
                <li><strong>Estado:</strong> {endereco.uf}</li>
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
