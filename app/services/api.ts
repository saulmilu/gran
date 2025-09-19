const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081';

type FornecedorData = {
    nome_empresa: string;
    cnpj: string;
    endereco: string;
    telefone: string;
    email: string;
    contato: string;
};

type ProdutoData = {
    nome: string;
    descricao: string;
    estoque: number;
    cod_barras: string;
    categoria: string;
    validade?: string;
    imagem?: File | null | string;
};

// --- Endpoints de Fornecedor ---

export const getFornecedores = async () => {
    const response = await fetch(`${API_URL}/fornecedor`);
    if (!response.ok) throw new Error('Erro ao buscar fornecedores');
    return response.json();
};

export const getFornecedorById = async (id: number) => {
    const response = await fetch(`${API_URL}/fornecedor/${id}`);
    if (!response.ok) throw new Error('Erro ao buscar fornecedor');
    return response.json();
};

export const createFornecedor = async (data: FornecedorData) => {
    const response = await fetch(`${API_URL}/fornecedor`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) {
        const info = await response.json()
        throw new Error(info.message );
    }    
    return response.json();
};

// --- Endpoints de Produto ---

export const getProdutos = async () => {
    const response = await fetch(`${API_URL}/produto`);
    if (!response.ok) {
        const info = await response.json()
        throw new Error(info.message );
    }
    return response.json();
};

export const getProdutoById = async (id: number) => {
    const response = await fetch(`${API_URL}/produto/${id}`);
    if (!response.ok) throw new Error('Erro ao buscar produto');
    return response.json();
};

export const createProduto = async (data: ProdutoData) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
        const value = data[key as keyof ProdutoData];
        if (value !== null && value !== undefined) {
            formData.append(key, value as string | Blob);
        }
    });

    const response = await fetch(`${API_URL}/produto`, {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' },
    });
    console.log(response)
    if (!response.ok) {
        console.log(response)
        throw new Error('Erro ao criar produto')
    };
    return response.json();
};

// --- Endpoints de Associação ---

export const createAssociacao = async (produtoId: number, fornecedorId: number) => {
    const response = await fetch(`${API_URL}/associacao/criar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ produtoId, fornecedorId }),
    });
    if (!response.ok) throw new Error('Erro ao criar associação');
    return response.json();
};

export const removeAssociacao = async (produtoId: number, fornecedorId: number) => {
    const response = await fetch(`${API_URL}/associacao/remover`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ produtoId, fornecedorId }),
    });
    if (!response.ok) throw new Error('Erro ao remover associação');
    return response.json();
};
