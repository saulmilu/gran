"use client";

import { useState, useEffect, FormEvent } from 'react';
import { useParams, useRouter } from 'next/navigation';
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

export default function ProdutoEditarPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;

  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [preco, setPreco] = useState('');
  const [estoque, setEstoque] = useState('');
  const [unidade, setUnidade] = useState('');
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (id) {
      const produtoEncontrado = initialProdutos.find(
        (p) => p.id === parseInt(id as string)
      );
      if (produtoEncontrado) {
        setNome(produtoEncontrado.nome);
        setDescricao(produtoEncontrado.descricao);
        setPreco(produtoEncontrado.preco.toString());
        setEstoque(produtoEncontrado.estoque.toString());
        setUnidade(produtoEncontrado.unidade);
      } else {
        setNotFound(true);
      }
      setLoading(false);
    }
  }, [id]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const produtoAtualizado = { id: parseInt(id as string), nome, descricao, preco: parseFloat(preco), estoque: parseInt(estoque), unidade };
    
    // Em uma aplicação real, a chamada para a API de atualização viria aqui
    console.log("Dados atualizados:", produtoAtualizado);
    alert("Produto atualizado com sucesso!");
    router.push('/produto');
  };

  if (loading) {
    return <div className="text-center mt-10">Carregando...</div>;
  }

  if (notFound) {
    return <div className="text-center mt-10">Produto não encontrado.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-2xl">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Editar Produto
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="nome" className="block text-sm font-medium text-gray-700">Nome do Produto</label>
              <div className="mt-1"><input id="nome" name="nome" type="text" required value={nome} onChange={(e) => setNome(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" /></div>
            </div>

            <div>
              <label htmlFor="descricao" className="block text-sm font-medium text-gray-700">Descrição</label>
              <div className="mt-1"><input id="descricao" name="descricao" type="text" required value={descricao} onChange={(e) => setDescricao(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" /></div>
            </div>

            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              <div>
                <label htmlFor="preco" className="block text-sm font-medium text-gray-700">Preço</label>
                <div className="mt-1"><input id="preco" name="preco" type="number" step="0.01" required value={preco} onChange={(e) => setPreco(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" /></div>
              </div>
              <div>
                <label htmlFor="estoque" className="block text-sm font-medium text-gray-700">Estoque</label>
                <div className="mt-1"><input id="estoque" name="estoque" type="number" required value={estoque} onChange={(e) => setEstoque(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" /></div>
              </div>
            </div>

            <div>
              <label htmlFor="unidade" className="block text-sm font-medium text-gray-700">Unidade</label>
              <div className="mt-1"><input id="unidade" name="unidade" type="text" required value={unidade} onChange={(e) => setUnidade(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" /></div>
            </div>

            <div className="flex items-center justify-end space-x-4">
              <Link href="/produto" className="inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Cancelar
              </Link>
              <button type="submit" className="inline-flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Salvar Alterações
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

