
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { ProdutoCadastroComponent } from './pages/produto-cadastro/produto-cadastro.component';
import { ProdutoListaComponent } from './pages/produto-lista/produto-lista.component';
import { EstoqueComponent } from './pages/estoque/estoque.component';


const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'produto-cadastro',
    component: ProdutoCadastroComponent
  },
  {
    path: 'produtos',
    component: ProdutoListaComponent
  },
  {
    path: 'estoque',
    component: EstoqueComponent
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [
    RouterModule
  ]
})
export class AppRoutingModule { }
