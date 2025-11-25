import { Component } from '@angular/core';

@Component({
  selector: 'app-card-workout',
  imports: [],
  templateUrl: './card-workout.component.html',
})
export class CardWorkoutComponent {
  workout = {
    id: 1,
    title: 'Upper Body Strength',
    type: 'Strength Training',
    duration: '45-60 minutes',
    exerciseCount: 6,
    lastPerformed: 'Today',
    description: 'Complete upper body workout focusing on chest, back, shoulders, and arms'
  };

  isDropdownOpen = false;
  isHovered = false;

  onStartWorkout() {
    console.log('Iniciando Workout:', this.workout.title);
  }


  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
    console.log('Dropdown estado:', this.isDropdownOpen ? 'abierto' : 'cerrrado');
  }


  onCardHover() {
    this.isHovered = true;
    console.log('Mouse sobre la tarjeta:', this.workout.title);
  }

  onCardLeave() {
    this.isHovered = false;
    console.log('Mouse fuera de la tarjeta')
  }
}