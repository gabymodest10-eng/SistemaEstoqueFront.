import {Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService { 
  private apiUrl = 'https://localhost:7096/Produto';

  constructor(private http: HttpClient) { }

  listaProdutos(): Observable<any[]> {
  return this.http.get<any[]>(this.apiUrl);
}

  

  cadastrarProduto(produto:any):Observable<any> {
    return this.http.post<any>(this.apiUrl, produto);
  }

  alterarProduto(id: number, produto:any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, produto);
  }

  excluirProduto(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
} 
