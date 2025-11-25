import { Component, AfterViewInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CardWorkoutComponent } from './shared/components/card-workout/card-workout.component';

declare const lucide: any;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CardWorkoutComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewInit{
  title = 'workout-tracker-app';

ngAfterViewInit() {
  lucide.createIcons();
}

}