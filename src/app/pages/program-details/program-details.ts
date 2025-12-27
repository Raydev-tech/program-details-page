import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-program-details',
  standalone: true,
  templateUrl: './program-details.component.html',
  styleUrls: ['./program-details.component.css']
})
export class ProgramDetailsComponent {
  expanded = signal(false);

  toggleRead() {
    this.expanded.update(v => !v);
  }
}
