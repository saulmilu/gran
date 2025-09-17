"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

// O tipo e os dados mocados são usados para simular a busca no "banco de dados"
type Fornecedor = {
  id: number;
  nome_empresa: string;
  cnpj: string;
  endereco: string;
  telefone: string;
  email: string;
  contato: string;
};

const initialFornecedores: Fornecedor[] = [
  {
    id: 1,
    nome_empresa: 'Fornecedor Alpha Ltda.',
    cnpj: '12.345.678/0001-99',
    endereco: 'Rua das Indústrias, 123, São Paulo - SP',
    telefone: '(11) 2222-3333',
    email: 'contato@alpha.com.br',
    contato: 'Carlos Pereira',
  },
  {
    id: 2,
    nome_empresa: 'Distribuidora Beta S/A',
    cnpj: '98.765.432/0001-11',
    endereco: 'Avenida dos Comerciantes, 456, Rio de Janeiro - RJ',
    telefone: '(21) 98888-7777',
    email: 'vendas@beta.com',
    contato: 'Ana Souza',
  },
  {
    id: 3,
    nome_empresa: 'Gama Suprimentos',
    cnpj: '55.444.333/0001-22',
    endereco: 'Praça Central, 789, Belo Horizonte - MG',
    telefone: '(31) 3456-7890',
    email: 'suprimentos@gama.com.br',
    contato: 'Mariana Costa',
  },
];

export default function FornecedorDetalhePage() {
  const params = useParams();
  const id = params.id;

  const [fornecedor, setFornecedor] = useState<Fornecedor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      // Simula a busca de dados do fornecedor pela API
      const fornecedorEncontrado = initialFornecedores.find(
        (f) => f.id === parseInt(id as string)
      );
      if (fornecedorEncontrado) {
        setFornecedor(fornecedorEncontrado);
      }
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return <div className="text-center mt-10">Carregando...</div>;
  }

  if (!fornecedor) {
    return <div className="text-center mt-10">Fornecedor não encontrado.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Detalhes do Fornecedor
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Informações completas sobre o fornecedor.
          </p>
        </div>
        <div className="border-t border-gray-200">
          <dl>
            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Nome da Empresa</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{fornecedor.nome_empresa}</dd></div>
            <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">CNPJ</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{fornecedor.cnpj}</dd></div>
            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Contato Principal</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{fornecedor.contato}</dd></div>
            <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Email</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{fornecedor.email}</dd></div>
            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Telefone</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{fornecedor.telefone}</dd></div>
            <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Endereço</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm-col-span-2">{fornecedor.endereco}</dd></div>
          </dl>
        </div>
        <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
            <Link href={"/fornecedor/"+id+"/editar"} className="pr-2">
                <button type="button" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-yellow-600 hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Editar
                </button>
            </Link>
            <Link href="/fornecedor">
                <button type="button" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Voltar para a lista
                </button>
            </Link>
        </div>
      </div>
    </div>
  );
}
