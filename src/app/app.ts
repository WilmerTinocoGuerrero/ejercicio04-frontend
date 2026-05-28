import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './app.html', // <-- Ajustado a tu nombre de archivo
  styleUrl: './app.css'      // <-- Ajustado a tu nombre de archivo
})
export class App implements OnInit {
  private apiUrl = 'http://localhost:8080/api/tareas'; // Tu Spring Boot
  tareas: any[] = [];
  mensaje: string = '';

  // Molde para capturar los datos
  nuevaTarea: any = {
    titulo: '',
    curso: '',
    fecha: '',
    estado: 'Pendiente',
    prioridad: 'Media'
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.listarTareas();
  }

  listarTareas(): void {
    this.http.get<any[]>(this.apiUrl).subscribe(res => {
      this.tareas = res;
    });
  }

  registrarTarea(): void {
    // 1. Validamos que los campos de texto y fecha no estén vacíos
    if (!this.nuevaTarea.titulo || !this.nuevaTarea.curso || !this.nuevaTarea.fecha) {
      this.mensaje = '❌ ERROR: Por favor completa el Título, Curso y Fecha.';
      setTimeout(() => this.mensaje = '', 3000);
      return; // El "return" hace que la función se detenga aquí y no envíe nada a Java
    }

    // 2. Si todo está lleno, procedemos a guardar normal
    this.http.post(this.apiUrl, this.nuevaTarea).subscribe(() => {
      this.mensaje = '✅ ¡Tarea guardada con éxito!';
      this.listarTareas(); 
      this.nuevaTarea = { titulo: '', curso: '', fecha: '', estado: 'Pendiente', prioridad: 'Media' };
      setTimeout(() => this.mensaje = '', 3000);
    });
  }

  eliminarTarea(id: number): void {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      this.mensaje = 'Tarea eliminada correctamente';
      this.listarTareas();
      setTimeout(() => this.mensaje = '', 3000);
    });
  }
}