"use client";

import { useState, FormEvent, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import { createProduto } from '../../services/api';
import Link from 'next/link';

export default function ProdutoCadastroPage() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [preco, setPreco] = useState('');
  const [estoque, setEstoque] = useState('');
  const [unidade, setUnidade] = useState('');
  const [codigoBarras, setCodigoBarras] = useState('');
  const [categoria, setCategoria] = useState('');
  const [dataValidade, setDataValidade] = useState('');
  const [imagem, setImagem] = useState<File | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const novoProduto = { 
      nome, 
      descricao, 
      estoque: parseInt(estoque) || 0, 
      cod_barras:codigoBarras, 
      categoria, 
      validade: categoria === 'Alimentos' ? dataValidade : '', 
      imagem : imagem == undefined ? '': imagem
    };
    
    try {
      await createProduto(novoProduto);
      alert("Produto cadastrado com sucesso!");
      router.push('/produto');
    } catch (error) {
      alert("Erro ao cadastrar produto. Tente novamente." + error);
    }
  };

  const handleImagemChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImagem(e.target.files[0]);
    } else {
      setImagem(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-2xl">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Cadastro de Produto
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="nome" className="block text-sm font-medium text-gray-700">Nome do Produto</label>
              <div className="mt-1">
                <input id="nome" name="nome" placeholder='Insira o nome do produto' type="text" required value={nome} onChange={(e) => setNome(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
            </div>

            <div>
              <label htmlFor="codigobarras" className="block text-sm font-medium text-gray-700">Código de Barras</label>
              <div className="mt-1">
                <input id="codigobarras" name="codigobarras" placeholder='Insira o código de barras' type="number" required value={codigoBarras} onChange={(e) => setCodigoBarras(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
            </div>

            <div>
              <label htmlFor="descricao" className="block text-sm font-medium text-gray-700">Descrição</label>
              <div className="mt-1">
                <textarea id="descricao" name="descricao" placeholder='Descreva brevemente o produto' required value={descricao} onChange={(e) => setDescricao(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
            </div>

            <div>
              <label htmlFor="categoria" className="block text-sm font-medium text-gray-700">Categoria</label>
              <div className="mt-1">
                <select
                  id="categoria"
                  name="categoria"
                  required
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                >
                  <option value="" disabled>Selecione uma categoria</option>
                  <option value="Eletrônicos">Eletrônicos</option>
                  <option value="Alimentos">Alimentos</option>
                  <option value="Vestuário">Vestuário</option>
                  <option value="Outros">Outros</option>
                </select>
              </div>
            </div>

            {categoria === 'Alimentos' && (
              <div>
                <label htmlFor="dataValidade" className="block text-sm font-medium text-gray-700">Data de Validade</label>
                <div className="mt-1">
                  <input id="dataValidade" name="dataValidade" type="date" required value={dataValidade} onChange={(e) => setDataValidade(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="imagem" className="block text-sm font-medium text-gray-700">Imagem do Produto (Opcional)</label>
              <div className="mt-1">
                <input id="imagem" name="imagem" type="file" accept="image/*" onChange={handleImagemChange} className="appearance-none block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              <div>
                <label htmlFor="estoque" className="block text-sm font-medium text-gray-700">Estoque</label>
                <div className="mt-1">
                  <input id="estoque" name="estoque" placeholder='Quantidade disponível' type="number" required value={estoque} onChange={(e) => setEstoque(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              </div>
            </div>


            <div className="flex items-center justify-end space-x-4">
              <Link href="/produto" className="inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Voltar para a lista
              </Link>
              <button
                type="submit"
                className="inline-flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Cadastrar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
