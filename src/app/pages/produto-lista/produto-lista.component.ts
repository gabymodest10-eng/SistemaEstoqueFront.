
import { Component, OnInit } from '@angular/core';
import { ProdutoService } from '../../services/produto.service';

import { ProdutoDTO } from '../../models/produto.dto';
import { ProdutoCadastroDTO } from '../../models/produto-cadastro.dto';

@Component({
  selector: 'app-produto-lista',
  templateUrl: './produto-lista.component.html',
  styleUrls: ['./produto-lista.component.scss']
})
export class ProdutoListaComponent implements OnInit {

  produtos: ProdutoDTO[] = [];
  produtoSelecionado: ProdutoDTO | null = null;

  termoPesquisa: string = '';

  constructor(private produtoService: ProdutoService) { }

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.produtoService.listaProdutos().subscribe({

      next: (dados: ProdutoDTO[]) => {
        this.produtos = dados;
        console.log('Produtos recebidos:', dados);
      },

      error: (erro: unknown) => {
        console.error('Erro ao carregar produtos:', erro);
      },

      complete: () => {
        console.log('Consulta finalizada!');
      }

    });
  }

  get produtosFiltrados(): ProdutoDTO[] {
    const termo = this.termoPesquisa.trim().toLowerCase();

    return this.produtos.filter((produto: ProdutoDTO) => {
      const nome = produto.nome.toLowerCase();
      const codigo = String(produto.codigo);

      return nome.includes(termo) || codigo.includes(termo);
    });
  }

  editarProduto(produto: ProdutoDTO): void {
    this.produtoSelecionado = { ...produto };
  }

  cancelarEdicao(): void {
    this.produtoSelecionado = null;
  }

  salvarAlteracoes(): void {
    if (!this.produtoSelecionado) {
      return;
    }

    const produtoAtualizado: ProdutoCadastroDTO = {
      codigo: this.produtoSelecionado.codigo,
      nome: this.produtoSelecionado.nome,
      quantidade: this.produtoSelecionado.quantidade
    };

    this.produtoService.alterarProduto(
      this.produtoSelecionado.id,
      produtoAtualizado
    ).subscribe({
      next: () => {
        alert('Produto atualizado com sucesso!');
        this.produtoSelecionado = null;
        this.carregarProdutos();
      },
      error: (erro: unknown) => {
        console.error('Erro ao atualizar produto:', erro);
        alert('Não foi possível atualizar o produto. Por favor, entre em contato com o suporte.');
      }
    });
  }

  excluirProduto(produto: ProdutoDTO): void {
    const confirmar = confirm(
      `Deseja realmente excluir o produto ${produto.nome}?`
    );

    if (!confirmar) {
      return;
    }

    this.produtoService.excluirProduto(produto.id).subscribe({
      next: () => {
        alert('Produto excluído com sucesso!');
        this.carregarProdutos();
      },
      error: (erro: unknown) => {
        console.error('Erro ao excluir produto:', erro);
        alert('Não foi possível excluir o produto.');
      }
    });
  }
}
