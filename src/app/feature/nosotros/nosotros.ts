import { Component, OnInit, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-nosotros',
  imports: [],
  templateUrl: './nosotros.html',
  styleUrl: './nosotros.scss'
})
export class NosotrosComponent implements OnInit {
  private meta = inject(Meta);
  private title = inject(Title);

  ngOnInit() {
    // Configurar metatags para la página nosotros
    this.title.setTitle('Sobre TechSolutions - Empresa Líder en Tecnología');
    
    this.meta.updateTag({ 
      name: 'description', 
      content: 'Conoce más sobre TechSolutions, empresa líder en soluciones tecnológicas con más de 10 años de experiencia. Nuestra misión, visión, valores y equipo experto.' 
    });
    
    this.meta.updateTag({ 
      name: 'keywords', 
      content: 'empresa tecnología, equipo experto, misión visión valores, TechSolutions, experiencia desarrollo, liderazgo tecnológico' 
    });
    
    // Open Graph tags
    this.meta.updateTag({ property: 'og:title', content: 'Sobre TechSolutions - Empresa Líder en Tecnología' });
    this.meta.updateTag({ property: 'og:description', content: 'Empresa líder en soluciones tecnológicas con más de 10 años de experiencia transformando digitalmente las empresas.' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: 'https://techsolutions.com/nosotros' });
    this.meta.updateTag({ property: 'og:image', content: 'https://techsolutions.com/assets/team-image.jpg' });
    
    // Twitter Card tags
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: 'Sobre TechSolutions' });
    this.meta.updateTag({ name: 'twitter:description', content: '10+ años transformando digitalmente las empresas' });
    this.meta.updateTag({ name: 'twitter:image', content: 'https://techsolutions.com/assets/team-image.jpg' });
    
    // Structured data
    this.meta.updateTag({ name: 'author', content: 'TechSolutions' });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
  }
}
