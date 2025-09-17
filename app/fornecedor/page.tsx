import Link from 'next/link';

// Dados mocados para a listagem de fornecedores
const fornecedores = [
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

export default function FornecedorPage() {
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
                        <a href="#" className="text-indigo-600 hover:text-indigo-900">
                          Editar<span className="sr-only">, {fornecedor.nome_empresa}</span>
                        </a>
                        <a href="#" className="ml-4 text-red-600 hover:text-red-900">
                          Excluir<span className="sr-only">, {fornecedor.nome_empresa}</span>
                        </a>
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

