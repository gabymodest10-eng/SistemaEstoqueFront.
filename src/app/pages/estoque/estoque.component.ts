
import { Component, OnInit } from '@angular/core';
import { ProdutoService } from '../../services/produto.service';

@Component({
  selector: 'app-estoque',
  templateUrl:'./estoque.component.html',
  styleUrls: ['./estoque.component.scss']
})

export class EstoqueComponent implements OnInit {

  produtos: any[] = [];

  constructor(private produtoService: ProdutoService) { }

  ngOnInit(): void {
    this.produtoService.listaProdutos().subscribe({
      next: (dados) => {
        this.produtos = dados;
      },
      error: (erro) => {
        console.error('Erro ao consultar estoque:', erro);
      }
    });
  }
}