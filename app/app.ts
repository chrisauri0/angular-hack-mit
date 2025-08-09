import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ViewAgentAi } from '../componentes/view-agent-ai/view-agent-ai';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ViewAgentAi],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('hack-mit-angular');
}
