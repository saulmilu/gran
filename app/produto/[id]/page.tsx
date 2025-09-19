"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getProdutoById } from '../../services/api';
import Link from 'next/link';

type Produto = {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  estoque: number;
  unidade: string;
};

export default function ProdutoDetalhePage() {
  const params = useParams();
  const id = params.id;

  const [produto, setProduto] = useState<Produto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      getProdutoById(parseInt(id as string))
        .then(a => setProduto(a.produto))
        .catch(() => setError("Produto não encontrado."))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) {
    return <div className="text-center mt-10">Carregando...</div>;
  }

  if (error || !produto) {
    return <div className="text-center mt-10">Produto não encontrado.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="flex justify-between items-center mb-6 px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Detalhes do Produto
          </h3>
          {/* <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Informações completas sobre o produto.
          </p> */}
          <Link href="/produto" className="text-indigo-600 hover:text-indigo-800 font-medium">
            &larr; Voltar
          </Link>
          {/* <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Associação de Fornecedor a Produto</h1>
          
        </div> */}
        </div>
        <div className="border-t border-gray-200">
          <dl>
            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Nome do Produto</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{produto.nome}</dd></div>
            <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Descrição</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{produto.descricao}</dd></div>
            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Preço</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</dd></div>
            <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Estoque</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{produto.estoque}</dd></div>
            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Unidade</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{produto.unidade}</dd></div>
          </dl>
        </div>
        <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
            <Link href={`/produto/${id}/editar`} className="mr-4">
                <button type="button" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Editar
                </button>
            </Link>
            {/* <Link href="/produto">
                <button type="button" className="inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Voltar para a lista
                </button>
            </Link> */}
        </div>
      </div>
    </div>
  );
}
