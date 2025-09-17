"use client";

import { useState } from 'react';
import Link from 'next/link';

type Produto = {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  estoque: number;
  unidade: string;
};

const initialProdutos: Produto[] = [
  { id: 1, nome: 'Parafuso Sextavado 1/4"', descricao: 'Parafuso de aço carbono', preco: 0.50, estoque: 10000, unidade: 'un' },
  { id: 2, nome: 'Tinta Acrílica Branca', descricao: 'Lata de 18L, acabamento fosco', preco: 350.00, estoque: 50, unidade: 'L' },
  { id: 3, nome: 'Cimento CP II', descricao: 'Saco de 50kg', preco: 28.00, estoque: 200, unidade: 'kg' },
];

export default function ProdutoPage() {
  const [produtos, setProdutos] = useState(initialProdutos);

  const handleExcluir = (id: number) => {
    if (window.confirm("Tem certeza que deseja excluir este produto?")) {
      setProdutos(produtos.filter((p) => p.id !== id));
      // Em uma aplicação real, a chamada para a API de exclusão viria aqui
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold text-gray-900">Produtos</h1>
          <p className="mt-2 text-sm text-gray-700">
            Uma lista de todos os produtos cadastrados no sistema.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <Link href="/produto/novo">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
            >
              Novo Produto
            </button>
          </Link>
        </div>
      </div>
      <div className="mt-8 flex flex-col">
        <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Nome</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Preço</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Estoque</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Unidade</th>
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6"><span className="sr-only">Ações</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {produtos.map((produto) => (
                    <tr key={produto.id}>
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        <Link href={`/produto/${produto.id}`} className="text-indigo-600 hover:text-indigo-900">
                          {produto.nome}
                        </Link>
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{produto.estoque}</td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{produto.unidade}</td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <Link href={`/produto/${produto.id}/editar`} className="text-indigo-600 hover:text-indigo-900">
                          Editar<span className="sr-only">, {produto.nome}</span>
                        </Link>
                        <button onClick={() => handleExcluir(produto.id)} className="ml-4 text-red-600 hover:text-red-900">
                          Excluir<span className="sr-only">, {produto.nome}</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

