
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ProdutoService } from '../../services/produto.service';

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
      console.log('Formulário válido:', this.produtoForm.valid);
console.log('Valores:', this.produtoForm.value);
console.log('Erros:', this.produtoForm.errors);

Object.keys(this.produtoForm.controls).forEach(campo => {
  console.log(campo, this.produtoForm.get(campo)?.errors);
});

      this.produtoService.cadastrarProduto(this.produtoForm.value).subscribe({

        next: (resposta) => {
          console.log('Produto cadastrado:', resposta);
          alert('Produto cadastrado com sucesso!');
          this.produtoForm.reset();
        },

        error: (erro) => {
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
