"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getFornecedores } from '../services/api';

type Fornecedor = {
  id: number;
  nome_empresa: string;
  cnpj: string;
  telefone: string;
  email: string;
};

export default function FornecedorPage() {
  const [fornecedores, setFornecedores] = useState<Fornecedor[]>([]);

  useEffect(() => {
    getFornecedores().then(a => setFornecedores(a.fornecedores)).catch(console.error);
  }, []);

  const handleExcluir = (id: number) => {
    if (window.confirm("Tem certeza que deseja excluir este fornecedor?")) {
      // A chamada para a API de exclusão viria aqui.
      setFornecedores(fornecedores.filter((f) => f.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold text-gray-900">Fornecedores</h1>
          <p className="mt-2 text-sm text-gray-700">
            Uma lista de todos os fornecedores cadastrados no sistema.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <Link href="/fornecedor/novo">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
            >
              Novo Fornecedor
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
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                      Nome da Empresa
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      CNPJ
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Email
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Telefone
                    </th>
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                      <span className="sr-only">Editar</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {fornecedores.map((fornecedor) => (
                    <tr key={fornecedor.id}>
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        {fornecedor.nome_empresa}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{fornecedor.cnpj}</td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{fornecedor.email}</td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{fornecedor.telefone}</td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <Link href={`/fornecedor/${fornecedor.id}/editar`} className="text-indigo-600 hover:text-indigo-900">
                          Editar<span className="sr-only">, {fornecedor.nome_empresa}</span>
                        </Link>
                        <button onClick={() => handleExcluir(fornecedor.id)} className="ml-4 text-red-600 hover:text-red-900">
                          Excluir<span className="sr-only">, {fornecedor.nome_empresa}</span>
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
