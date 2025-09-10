import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section class="container">
      <h1>Portal de Notícias</h1>
      <p>Frontend Angular ok.</p>
      <p>Status da API: {{ apiStatus }}</p>
      <button (click)="checkApi()">Checar API</button>
    </section>
  `,
  styles: [`
    .container{max-width:960px;margin:2rem auto;padding:1rem}
    h1{margin-bottom:.5rem}
    button{padding:.5rem 1rem;cursor:pointer;border:1px solid #ccc;border-radius:.5rem;background:#f8f8f8}
    button:hover{background:#eee}
  `]
})
export class HomeComponent {
  apiStatus = '...';
  async checkApi() {
    try {
      const res = await fetch('http://localhost:4000/health');
      const data = await res.json();
      this.apiStatus = data.status || 'ok';
    } catch {
      this.apiStatus = 'OFF';
    }
  }
}
