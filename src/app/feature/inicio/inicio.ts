import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss'
})
export class InicioComponent implements OnInit {
  private meta = inject(Meta);
  private title = inject(Title);

  ngOnInit() {
    // Configurar metatags para la página de inicio
    this.title.setTitle('TechSolutions - Innovación Digital para tu Empresa');
    
    this.meta.updateTag({ 
      name: 'description', 
      content: 'TechSolutions transforma ideas en soluciones tecnológicas. Especialistas en desarrollo web, aplicaciones móviles y consultoría digital con más de 10 años de experiencia.' 
    });
    
    this.meta.updateTag({ 
      name: 'keywords', 
      content: 'desarrollo web, aplicaciones móviles, consultoría digital, Angular, React, transformación digital, tecnología' 
    });
    
    // Open Graph tags
    this.meta.updateTag({ property: 'og:title', content: 'TechSolutions - Innovación Digital para tu Empresa' });
    this.meta.updateTag({ property: 'og:description', content: 'Transformamos ideas en soluciones tecnológicas que impulsan el crecimiento de tu negocio.' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: 'https://techsolutions.com' });
    this.meta.updateTag({ property: 'og:image', content: 'https://techsolutions.com/assets/hero-image.jpg' });
    
    // Twitter Card tags
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: 'TechSolutions - Innovación Digital' });
    this.meta.updateTag({ name: 'twitter:description', content: 'Soluciones tecnológicas que impulsan el crecimiento empresarial' });
    this.meta.updateTag({ name: 'twitter:image', content: 'https://techsolutions.com/assets/hero-image.jpg' });
    
    // Structured data
    this.meta.updateTag({ name: 'author', content: 'TechSolutions' });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
  }
}
