"use client";

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { createFornecedor } from '../../services/api';
import Link from 'next/link';

export default function FornecedorCadastroPage() {
  const router = useRouter();
  const [nome_empresa, setNomeEmpresa] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [endereco, setEndereco] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [contato, setContato] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const novoFornecedor = { nome_empresa, cnpj, endereco, telefone, email, contato };
    
    try {
      await createFornecedor(novoFornecedor);
      alert("Fornecedor cadastrado com sucesso!");
      router.push('/fornecedor');
    } catch (error: any) {
      alert("Erro ao cadastrar fornecedor. " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-2xl">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Cadastro de Fornecedor
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              <div>
                <label htmlFor="nome_empresa" className="block text-sm font-medium text-gray-700">Nome da Empresa</label>
                <div className="mt-1">
                  <input id="nome_empresa" name="nome_empresa" placeholder='Insira o nome da empresa' type="text" required value={nome_empresa} onChange={(e) => setNomeEmpresa(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              </div>
              <div>
                <label htmlFor="cnpj" className="block text-sm font-medium text-gray-700">CNPJ</label>
                <div className="mt-1">
                  <input id="cnpj" name="cnpj" placeholder='00.000.000/0000-00' type="text" required value={cnpj} onChange={(e) => setCnpj(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="endereco" className="block text-sm font-medium text-gray-700">Endereço</label>
              <div className="mt-1">
                <input id="endereco" name="endereco" placeholder='Insira o endereço completo da empresa' type="text" required value={endereco} onChange={(e) => setEndereco(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              <div>
                <label htmlFor="telefone" className="block text-sm font-medium text-gray-700">Telefone</label>
                <div className="mt-1">
                  <input id="telefone" name="telefone" placeholder='(00) 00000-0000' type="tel" required value={telefone} onChange={(e) => setTelefone(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <div className="mt-1">
                  <input id="email" name="email" placeholder='exemplo@fornecedor.com' type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="contato" className="block text-sm font-medium text-gray-700">Contato Principal</label>
              <div className="mt-1">
                <input id="contato" name="contato" placeholder='Nome do contato principal' type="text" required value={contato} onChange={(e) => setContato(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
            </div>

            <div className="flex items-center justify-end space-x-4">
              <Link href="/fornecedor" className="inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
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