
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ProdutoDTO } from '../models/produto.dto';
import { ProdutoCadastroDTO } from '../models/produto-cadastro.dto';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private apiUrl = 'https://localhost:7096/Produto';

  constructor(private http: HttpClient) { }

  // Lista os produtos
  listaProdutos(): Observable<ProdutoDTO[]> {
    return this.http.get<ProdutoDTO[]>(this.apiUrl);
  }

  // Cadastra um produto
  cadastrarProduto(produto: ProdutoCadastroDTO): Observable<ProdutoDTO> {
    return this.http.post<ProdutoDTO>(this.apiUrl, produto);
  }

  // Altera um produto
  alterarProduto(id: number, produto: ProdutoCadastroDTO): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, produto);
  }

  // Exclui um produto
  excluirProduto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
