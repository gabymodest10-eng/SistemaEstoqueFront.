
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ProdutoService } from '../../services/produto.service';

import { ProdutoCadastroDTO } from '../../models/produto-cadastro.dto';
import { ProdutoDTO } from '../../models/produto.dto';

@Component({
  selector: 'app-produto-cadastro',
  templateUrl: './produto-cadastro.component.html',
  styleUrls: ['./produto-cadastro.component.scss']
})
export class ProdutoCadastroComponent implements OnInit {

  produtoForm!: FormGroup;

  constructor(private produtoService: ProdutoService) { }

  ngOnInit(): void {
    this.produtoForm = new FormGroup({
      codigo: new FormControl('', [
        Validators.required,
        Validators.min(1),
        Validators.max(1000)
      ]),

      nome: new FormControl('', []),

      quantidade: new FormControl('', [
        Validators.required,
        Validators.minLength(2)
      ])
    });
  }

  cadastrarProduto(): void {

    if (this.produtoForm.valid) {

      const produto: ProdutoCadastroDTO = {
        codigo: Number(this.produtoForm.value.codigo),
        nome: this.produtoForm.value.nome,
        quantidade: Number(this.produtoForm.value.quantidade)
      };

      this.produtoService.cadastrarProduto(produto).subscribe({

        next: (resposta: ProdutoDTO) => {
          console.log('Produto cadastrado:', resposta);
          alert('Produto cadastrado com sucesso!');
          this.produtoForm.reset();
        },

        error: (erro: unknown) => {
          console.error('Erro ao cadastrar produto:', erro);
          alert('Não foi possível cadastrar o produto.');
        }

      });

    } else {
      this.produtoForm.markAllAsTouched();
      alert('Preencha os campos obrigatórios corretamente.');
    }
  }
}
