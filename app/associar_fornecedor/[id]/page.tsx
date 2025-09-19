"use client";

import { useState, useEffect, FormEvent } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProdutoById } from '@/app/services/api';

// Tipos de dados (simulando o que viria de uma API)
type Fornecedor = {
  id: number;
  nome_empresa: string;
  cnpj: string;
};

type Produto = {
  id: number;
  nome: string;
  codigoBarras: string;
  descricao: string;
  imagemUrl?: string;
  fornecedoresAssociadosIds: number[];
};

// Dados Mocados
const todosFornecedores: Fornecedor[] = [
  { id: 1, nome_empresa: 'Fornecedor Alpha Ltda.', cnpj: '12.345.678/0001-99' },
  { id: 2, nome_empresa: 'Distribuidora Beta S/A', cnpj: '98.765.432/0001-11' },
  { id: 3, nome_empresa: 'Gama Suprimentos', cnpj: '55.444.333/0001-22' },
];

const todosProdutos: Produto[] = [
    { id: 1, nome: 'Notebook Pro', codigoBarras: '7890123456789', descricao: 'Notebook de alta performance para profissionais.', imagemUrl: '/notebook.jpg', fornecedoresAssociadosIds: [1] },
    { id: 2, nome: 'Mouse Sem Fio', codigoBarras: '7890123456790', descricao: 'Mouse ergonômico com conexão sem fio.', fornecedoresAssociadosIds: [1, 2] },
    { id: 3, nome: 'Teclado Mecânico RGB', codigoBarras: '7890123456791', descricao: 'Teclado para gamers com iluminação RGB.', imagemUrl: '/teclado.jpg', fornecedoresAssociadosIds: [] },
];

export default function AssociarFornecedorProdutoPage() {
  const params = useParams();
  const router = useRouter();
  const idProduto = params.id ? parseInt(params.id as string) : null;
  console.log('id produto : ' + idProduto)

  const [produto, setProduto] = useState<Produto | null>(null);
  const [fornecedoresAssociados, setFornecedoresAssociados] = useState<Fornecedor[]>([]);
  const [fornecedorSelecionadoId, setFornecedorSelecionadoId] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect( () => {
    const carregarInfo = async () => {
      console.log('id produto: ' + idProduto)
      if (idProduto) {
        // Simula a busca de dados do produto e fornecedores
        const produtoEncontrado = await getProdutoById(idProduto);
        //if (produtoEncontrado) todosProdutos.find(p => p.id === idProduto);
        if (produtoEncontrado) {
          setProduto(produtoEncontrado.produto);
          //const associados = produtoEncontrado.todosFornecedores.filter(f => produtoEncontrado.fornecedoresAssociadosIds.includes(f.id));
          setFornecedoresAssociados(produtoEncontrado.fornecedores);
        }
        setLoading(false);
      }
    }
    carregarInfo();
    
  }, [idProduto]);

  const handleAssociarFornecedor = (e: FormEvent) => {
    e.preventDefault();
    if (!fornecedorSelecionadoId) {
      alert('Por favor, selecione um fornecedor.');
      return;
    }

    const id = parseInt(fornecedorSelecionadoId);
    const jaAssociado = fornecedoresAssociados.some(f => f.id === id);

    if (jaAssociado) {
      alert('Este fornecedor já está associado ao produto.');
      return;
    }

    const fornecedorParaAdicionar = todosFornecedores.find(f => f.id === id);
    if (fornecedorParaAdicionar) {
      setFornecedoresAssociados([...fornecedoresAssociados, fornecedorParaAdicionar]);
      // Em um app real, aqui você faria a chamada à API para salvar a associação
      console.log(`Associando fornecedor ${fornecedorParaAdicionar.nome_empresa} ao produto ${produto?.nome}`);
    }
    setFornecedorSelecionadoId('');
  };

  const handleDesassociarFornecedor = (idFornecedor: number) => {
    if (confirm('Tem certeza que deseja desassociar este fornecedor?')) {
      setFornecedoresAssociados(fornecedoresAssociados.filter(f => f.id !== idFornecedor));
      // Em um app real, aqui você faria a chamada à API para remover a associação
      const fornecedorRemovido = todosFornecedores.find(f => f.id === idFornecedor);
      console.log(`Desassociando fornecedor ${fornecedorRemovido?.nome_empresa} do produto ${produto?.nome}`);
    }
  };

  if (loading) return <div className="text-center mt-10">Carregando...</div>;
  if (!produto) return <div className="text-center mt-10">Produto não encontrado.</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Cabeçalho */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Associação de Fornecedor a Produto</h1>
          <Link href={`/produto/${idProduto}`} className="text-indigo-600 hover:text-indigo-800 font-medium">
            &larr; Voltar
          </Link>
        </div>

        {/* Detalhes do Produto */}
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4">Detalhes do Produto</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <div><p className="text-sm font-medium text-gray-500">Nome do Produto</p><p className="text-gray-800">{produto.nome}</p></div>
              <div><p className="text-sm font-medium text-gray-500">Código de Barras</p><p className="text-gray-800">{produto.codigoBarras}</p></div>
              <div><p className="text-sm font-medium text-gray-500">Descrição</p><p className="text-gray-800">{produto.descricao}</p></div>
            </div>
            {produto.imagemUrl && (
              <div className="flex items-center justify-center">
                <Image src={produto.imagemUrl} alt={`Imagem de ${produto.nome}`} width={150} height={150} className="rounded-md object-cover" />
              </div>
            )}
          </div>
        </div>

        {/* Associação de Fornecedor */}
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4">Associar Novo Fornecedor</h2>
          <form onSubmit={handleAssociarFornecedor} className="flex items-end gap-4">
            <div className="flex-grow">
              <label htmlFor="fornecedor-select" className="block text-sm font-medium text-gray-700">Selecione um fornecedor</label>
              <select
                id="fornecedor-select"
                value={fornecedorSelecionadoId}
                onChange={(e) => setFornecedorSelecionadoId(e.target.value)}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
              >
                <option value="" disabled>Selecione um fornecedor</option>
                {todosFornecedores.map(f => (
                  <option key={f.id} value={f.id}>{f.nome_empresa}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              Associar
            </button>
          </form>
        </div>

        {/* Fornecedores Associados */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4">Fornecedores Associados</h2>
          <div className="flow-root">
            {fornecedoresAssociados.length > 0 ? (
              <ul role="list" className="-my-5 divide-y divide-gray-200">
                {fornecedoresAssociados.map((fornecedor) => (
                  <li key={fornecedor.id} className="py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900 truncate">{fornecedor.nome_empresa}</p>
                        <p className="text-sm text-gray-500 truncate">CNPJ: {fornecedor.cnpj}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDesassociarFornecedor(fornecedor.id)}
                      type="button"
                      className="inline-flex items-center shadow-sm px-2.5 py-1 border border-gray-300 text-sm leading-5 font-medium rounded-full text-gray-700 bg-white hover:bg-gray-50"
                    >
                      Desassociar
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center text-gray-500 py-4">Nenhum fornecedor associado a este produto.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
