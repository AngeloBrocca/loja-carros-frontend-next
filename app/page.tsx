"use client";

import { useEffect, useState } from "react";
import { api } from "@/services/api";
import { Carro } from "@/types/Carro";

const carroInicial: Carro = {
  placa: "",
  marca: "",
  modelo: "",
  ano: 2024,
  preco: 0,
  cor: "",
  quilometragem: 0,
};

export default function Home() {
  const [carros, setCarros] = useState<Carro[]>([]);
  const [carro, setCarro] = useState<Carro>(carroInicial);
  const [editando, setEditando] = useState(false);

  async function carregarCarros() {
    const response = await api.get("/carros");

    setCarros(response.data);
  }

  useEffect(() => {
    // call asynchronously to avoid setting state synchronously inside effect
    (async () => {
      await carregarCarros();
    })();
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = e.target;

    setCarro({
      ...carro,
      [name]:
        name === "ano" ||
        name === "preco" ||
        name === "quilometragem"
          ? Number(value)
          : value,
    });
  }

  async function salvarCarro(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (editando) {
      await api.put(
        `/carros/${carro.placa}`,
        carro
      );
    } else {
      await api.post("/carros", carro);
    }

    setCarro(carroInicial);
    setEditando(false);

    carregarCarros();
  }

  async function deletarCarro(placa: string) {
    await api.delete(`/carros/${placa}`);

    carregarCarros();
  }

  function editarCarro(carroSelecionado: Carro) {
    setCarro(carroSelecionado);

    setEditando(true);
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10 text-black">
      <h1 className="text-4xl font-bold mb-8">
        Loja de Carros
      </h1>

      <form
        onSubmit={salvarCarro}
        className="bg-white p-6 rounded-xl shadow mb-10 grid gap-4"
      >
        <h2 className="text-2xl font-semibold">
          {editando
            ? "Editar Carro"
            : "Cadastrar Carro"}
        </h2>

        <input
          type="text"
          name="placa"
          placeholder="Placa"
          value={carro.placa}
          onChange={handleChange}
          disabled={editando}
          className="border p-3 rounded"
        />

        <input
          type="text"
          name="marca"
          placeholder="Marca"
          value={carro.marca}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
          type="text"
          name="modelo"
          placeholder="Modelo"
          value={carro.modelo}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
          type="number"
          name="ano"
          placeholder="Ano"
          value={carro.ano}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
          type="number"
          name="preco"
          placeholder="Preço"
          value={carro.preco}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
          type="text"
          name="cor"
          placeholder="Cor"
          value={carro.cor}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <input
          type="number"
          name="quilometragem"
          placeholder="Quilometragem"
          value={carro.quilometragem}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        <button
          type="submit"
          className="bg-blue-500 text-white p-3 rounded"
        >
          {editando
            ? "Atualizar"
            : "Cadastrar"}
        </button>
      </form>

      <div className="grid gap-4">
        {carros.map((carro) => (
          <div
            key={carro.placa}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h2 className="text-2xl font-semibold">
              {carro.marca} {carro.modelo}
            </h2>

            <p>Placa: {carro.placa}</p>
            <p>Ano: {carro.ano}</p>
            <p>Cor: {carro.cor}</p>
            <p>
              Quilometragem:{" "}
              {carro.quilometragem} km
            </p>

            <p>
              Preço: R$ {carro.preco}
            </p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() =>
                  editarCarro(carro)
                }
                className="bg-yellow-500 text-white px-4 py-2 rounded"
              >
                Editar
              </button>

              <button
                onClick={() =>
                  deletarCarro(carro.placa)
                }
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}