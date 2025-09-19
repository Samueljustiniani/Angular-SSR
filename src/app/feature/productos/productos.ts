import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-productos',
  imports: [RouterLink],
  templateUrl: './productos.html',
  styleUrl: './productos.scss'
})
export class ProductosComponent implements OnInit {
  private meta = inject(Meta);
  private title = inject(Title);

  ngOnInit() {
    // Configurar metatags para la página de productos/servicios
    this.title.setTitle('Servicios de TechSolutions - Desarrollo Web, Apps Móviles y Más');
    
    this.meta.updateTag({ 
      name: 'description', 
      content: 'Descubre nuestros servicios: desarrollo web con Angular/React, aplicaciones móviles nativas, soluciones cloud, automatización, ciberseguridad y business intelligence.' 
    });
    
    this.meta.updateTag({ 
      name: 'keywords', 
      content: 'desarrollo web Angular React, aplicaciones móviles iOS Android, soluciones cloud AWS Azure, automatización RPA, ciberseguridad, business intelligence' 
    });
    
    // Open Graph tags
    this.meta.updateTag({ property: 'og:title', content: 'Servicios de TechSolutions - Soluciones Tecnológicas Completas' });
    this.meta.updateTag({ property: 'og:description', content: 'Desarrollo web, apps móviles, cloud, automatización, ciberseguridad y BI. Soluciones tecnológicas completas para tu empresa.' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: 'https://techsolutions.com/productos' });
    this.meta.updateTag({ property: 'og:image', content: 'https://techsolutions.com/assets/services-image.jpg' });
    
    // Twitter Card tags
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: 'Servicios TechSolutions' });
    this.meta.updateTag({ name: 'twitter:description', content: 'Desarrollo web, apps móviles, cloud y más soluciones tecnológicas' });
    this.meta.updateTag({ name: 'twitter:image', content: 'https://techsolutions.com/assets/services-image.jpg' });
    
    // Structured data for services
    this.meta.updateTag({ name: 'author', content: 'TechSolutions' });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
  }
}
