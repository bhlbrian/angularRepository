import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'menu-page',
  imports: [CommonModule, RouterLink, RouterOutlet],
  templateUrl: './menu-page.html',
  standalone: true,
})
export class MenuPage {

}
