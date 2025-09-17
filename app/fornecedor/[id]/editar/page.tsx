"use client";

import { useState, useEffect, FormEvent } from 'react';
import { useParams, useRouter } from 'next/navigation';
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

export default function FornecedorEditarPage() {
  const params = useParams();
  const router = useRouter();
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (fornecedor) {
      setFornecedor({ ...fornecedor, [name]: value });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fornecedor) {
      // Em uma aplicação real, aqui você faria uma chamada de API para o backend
      // Ex: await fetch(`/api/fornecedor/${id}`, { method: 'PUT', body: JSON.stringify(fornecedor) });
      console.log("Dados atualizados:", fornecedor);
      alert("Fornecedor atualizado com sucesso!");
      router.push('/fornecedor');
    }
  };

  if (loading) {
    return <div className="text-center mt-10">Carregando...</div>;
  }

  if (!fornecedor) {
    return <div className="text-center mt-10">Fornecedor não encontrado.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-2xl">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Editar Fornecedor
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              <div>
                <label htmlFor="nome_empresa" className="block text-sm font-medium text-gray-700">Nome da Empresa</label>
                <div className="mt-1">
                  <input id="nome_empresa" name="nome_empresa" type="text" required value={fornecedor.nome_empresa} onChange={handleChange} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              </div>
              <div>
                <label htmlFor="cnpj" className="block text-sm font-medium text-gray-700">CNPJ</label>
                <div className="mt-1">
                  <input id="cnpj" name="cnpj" type="text" required value={fornecedor.cnpj} onChange={handleChange} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="endereco" className="block text-sm font-medium text-gray-700">Endereço</label>
              <div className="mt-1">
                <input id="endereco" name="endereco" type="text" required value={fornecedor.endereco} onChange={handleChange} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              <div>
                <label htmlFor="telefone" className="block text-sm font-medium text-gray-700">Telefone</label>
                <div className="mt-1">
                  <input id="telefone" name="telefone" type="tel" required value={fornecedor.telefone} onChange={handleChange} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <div className="mt-1">
                  <input id="email" name="email" type="email" required value={fornecedor.email} onChange={handleChange} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="contato" className="block text-sm font-medium text-gray-700">Contato Principal</label>
              <div className="mt-1">
                <input id="contato" name="contato" type="text" required value={fornecedor.contato} onChange={handleChange} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
            </div>

            <div className="flex items-center justify-end space-x-4">

                <Link href="/fornecedor" className="inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                  Cancelar
                </Link>
                <button
                  type="submit"
                  className="inline-flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Salvar Alterações
                </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

