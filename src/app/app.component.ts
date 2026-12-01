import {Component,OnInit} from '@angular/core';
import { ProdutoService } from './services/produto.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'SistemaEstoqueFront';
  produtos: any[]= [];

  constructor(private produtoService: ProdutoService) {}

  ngOnInit() {
    this.produtoService.listaProdutos().subscribe({
      next: (dados) => {
        this.produtos = dados;
        console.log('Produtos recebidos:', dados);
      },
      error: (erro) => {
        console.error('Erro ao buscar produtos:', erro);
      }
    });
  }
}
  