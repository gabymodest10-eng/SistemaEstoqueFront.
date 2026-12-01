import { Component, OnInit } from '@angular/core';
import { ProdutoService } from '../../services/produto.service';

@Component({
  selector: 'app-produto-lista',
  templateUrl: './produto-lista.component.html',
  styleUrls: ['./produto-lista.component.scss']
})
export class ProdutoListaComponent implements OnInit {
  produtos: any[] = [];
  produtoSelecionado: any = null;

  constructor(private produtoService: ProdutoService) { }

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.produtoService.listaProdutos().subscribe({
      next: (dados) => {
        this.produtos = dados;
      },
      error: (erro) => {
        console.error('Erro ao carregar produtos:', erro);
      }
    });
  }

  editarProduto(produto: any): void {
    this.produtoSelecionado = {...produto};
  }

  cancelarEdicao(): void {
    this.produtoSelecionado = null;
  }

  salvarAlteracoes(): void {
   console.log('Botão salvar foi clicado!');
   console.log('Produto selecionado:', this.produtoSelecionado);

    this.produtoService.alterarProduto(
      this.produtoSelecionado.id,
      this.produtoSelecionado
    ).subscribe({

      next: () => {
        alert('Produto atualizado com sucesso! ');
        this.produtoSelecionado = null;
        this.carregarProdutos();
      },
      error: (erro: any) => {
        console.error('Erro ao atualizar produto:', erro);
        alert(' Não foi possível atualizar o produto. Por favor entrar em contanto com o suporte.');
      }
    });
  }
}