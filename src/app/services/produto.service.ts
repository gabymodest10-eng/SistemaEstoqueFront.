
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, map } from 'rxjs';

import { ProdutoDTO } from '../models/produto.dto';
import { ProdutoCadastroDTO } from '../models/produto-cadastro.dto';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private apiUrl = 'https://localhost:7096/Produto';

  constructor(private http: HttpClient) { }

  // Consulta real na API com transformação dos dados
  listaProdutos(): Observable<ProdutoDTO[]> {
    return this.http.get<ProdutoDTO[]>(this.apiUrl).pipe(
      map((produtos: ProdutoDTO[]) =>
        produtos.map((produto: ProdutoDTO) => ({
          ...produto,
          nome: produto.nome.toUpperCase()
        }))
      )
    );
  }

  // Consulta simulada usando of()
  listaProdutosSimulados(): Observable<ProdutoDTO[]> {

    const produtos: ProdutoDTO[] = [
      {
        id: 1,
        codigo: 101,
        nome: 'Mouse',
        quantidade: 10
      },
      {
        id: 2,
        codigo: 102,
        nome: 'Teclado',
        quantidade: 5
      }
    ];

    return of(produtos);
  }

  // Cadastro de produto
  cadastrarProduto(produto: ProdutoCadastroDTO): Observable<ProdutoDTO> {
    return this.http.post<ProdutoDTO>(this.apiUrl, produto);
  }

  // Alteração de produto
  alterarProduto(id: number, produto: ProdutoCadastroDTO): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, produto);
  }

  // Exclusão de produto
  excluirProduto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
