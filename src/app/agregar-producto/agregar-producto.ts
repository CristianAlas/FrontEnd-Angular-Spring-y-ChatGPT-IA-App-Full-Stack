import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Producto } from '../model/producto.model';
import { ProductoService } from '../service/producto.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-agregar-producto',
  imports: [FormsModule],
  templateUrl: './agregar-producto.html',
})
export class AgregarProducto {
  producto: Producto = new Producto();

  private productoService = inject(ProductoService);
  private enrutador = inject(Router);
  
  onSubmit() {
    this.guardarProducto();
  }

  guardarProducto() {
    this.productoService.agregarProducto(this.producto).subscribe({
      next: (datos) => this.irListaProductos(),
      error: (error) => console.error('Hubo un error al agregar el producto: ', error)
    });
  }

  irListaProductos() {
    this.enrutador.navigate(['/productos']);
  }
}
